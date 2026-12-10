import os

import httpx
from fastapi import APIRouter

router = APIRouter(tags=["sante"])

APP_VERSION = "0.1.0"

SA_DIR = "/var/run/secrets/kubernetes.io/serviceaccount"
K8S_HOST = os.getenv("KUBERNETES_SERVICE_HOST", "kubernetes.default.svc")
K8S_PORT = os.getenv("KUBERNETES_SERVICE_PORT", "443")
K8S_URL = f"https://{K8S_HOST}:{K8S_PORT}"


def _namespace() -> str:
    try:
        with open(f"{SA_DIR}/namespace") as f:
            return f.read().strip()
    except OSError:
        return os.getenv("POD_NAMESPACE", "box")


@router.get("/health")
def health():
    return {"status": "ok", "version": APP_VERSION}


@router.get("/ready")
def ready():
    # TODO: vérifier DB et Redis
    return {"status": "ready"}


@router.get("/health/cluster")
def cluster():
    """État du cluster Kubernetes (lecture seule via le ServiceAccount du pod)."""
    try:
        with open(f"{SA_DIR}/token") as f:
            token = f.read().strip()
    except OSError:
        return {"available": False, "error": "ServiceAccount non monté (hors cluster ?)"}

    headers = {"Authorization": f"Bearer {token}"}
    ns = _namespace()
    result = {"available": True, "namespace": ns, "nodes": [], "pods": [], "errors": []}

    try:
        with httpx.Client(
            base_url=K8S_URL, headers=headers, verify=f"{SA_DIR}/ca.crt", timeout=5.0
        ) as c:
            # Nœuds
            r = c.get("/api/v1/nodes")
            if r.status_code == 200:
                for n in r.json().get("items", []):
                    conds = {x["type"]: x["status"] for x in n["status"].get("conditions", [])}
                    result["nodes"].append(
                        {
                            "name": n["metadata"]["name"],
                            "ready": conds.get("Ready") == "True",
                            "version": n["status"].get("nodeInfo", {}).get("kubeletVersion"),
                        }
                    )
            else:
                result["errors"].append(f"nodes: {r.status_code}")

            # Pods du namespace
            r = c.get(f"/api/v1/namespaces/{ns}/pods")
            if r.status_code == 200:
                for p in r.json().get("items", []):
                    statuses = p["status"].get("containerStatuses", [])
                    result["pods"].append(
                        {
                            "name": p["metadata"]["name"],
                            "phase": p["status"].get("phase"),
                            "ready": bool(statuses) and all(s.get("ready") for s in statuses),
                            "restarts": sum(s.get("restartCount", 0) for s in statuses),
                        }
                    )
            else:
                result["errors"].append(f"pods: {r.status_code}")
    except httpx.HTTPError as e:
        return {"available": False, "error": f"API Kubernetes injoignable: {e}"}

    result["healthy"] = (
        not result["errors"]
        and all(n["ready"] for n in result["nodes"])
        and all(p["ready"] and p["phase"] == "Running" for p in result["pods"])
    )
    return result
