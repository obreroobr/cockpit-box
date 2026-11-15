# syntax=docker/dockerfile:1
# Image "Box" : Rocky Linux 10 + systemd + Cockpit + K3S
# Les images applicatives (front/api) sont construites en amont puis
# importées dans K3S au démarrage (air-gap) depuis /opt/box/images.

ARG ROCKY_VERSION=10

# ---------- Étape 1 : build des images applicatives ----------
FROM rockylinux/rockylinux:${ROCKY_VERSION} AS cockpit-module
COPY cockpit-module /build/cockpit-module

# ---------- Étape 2 : image finale ----------
FROM rockylinux/rockylinux:${ROCKY_VERSION}

ARG K3S_VERSION=v1.37.1+k3s1
ARG TARGETARCH

ENV container=docker \
    K3S_VERSION=${K3S_VERSION}

# Paquets de base + Cockpit
RUN dnf -y install epel-release \
 && dnf -y install \
      systemd systemd-sysv \
      cockpit cockpit-ws cockpit-system cockpit-networkmanager \
      cockpit-storaged cockpit-podman \
      curl ca-certificates iptables iproute procps-ng \
      container-selinux tar gzip openssl \
 && dnf clean all \
 && rm -rf /var/cache/dnf

# Nettoyage systemd (nécessaire pour un systemd fonctionnel en conteneur)
RUN find /etc/systemd/system /lib/systemd/system/sysinit.target.wants \
      -type l -not -name 'systemd-tmpfiles-setup*' -delete 2>/dev/null || true \
 && systemctl set-default multi-user.target \
 && systemctl enable cockpit.socket

# K3S : binaire (amd64 ou arm64)
RUN set -eux; \
    case "${TARGETARCH:-$(uname -m)}" in \
      amd64|x86_64)  SUFFIX="";        ;; \
      arm64|aarch64) SUFFIX="-arm64";  ;; \
      *) echo "architecture non supportée"; exit 1 ;; \
    esac; \
    curl -fsSL -o /usr/local/bin/k3s \
      "https://github.com/k3s-io/k3s/releases/download/${K3S_VERSION}/k3s${SUFFIX}"; \
    chmod +x /usr/local/bin/k3s; \
    ln -s /usr/local/bin/k3s /usr/local/bin/kubectl; \
    ln -s /usr/local/bin/k3s /usr/local/bin/crictl

# Module Cockpit "Box"
COPY cockpit-module/ /usr/share/cockpit/box/

# Manifests de la stack (appliqués automatiquement par K3S)
COPY box/k8s/ /var/lib/rancher/k3s/server/manifests/box/

# Scripts et services de démarrage
COPY box/scripts/box-firstboot.sh /usr/local/bin/box-firstboot.sh
COPY box/systemd/k3s.service /etc/systemd/system/k3s.service
COPY box/systemd/box-firstboot.service /etc/systemd/system/box-firstboot.service
RUN chmod +x /usr/local/bin/box-firstboot.sh \
 && systemctl enable k3s.service box-firstboot.service

# Images applicatives pré-chargées (optionnel : fournies à la construction)
RUN mkdir -p /var/lib/rancher/k3s/agent/images /opt/box/images

EXPOSE 9090 6443 80 443
VOLUME ["/var/lib/rancher/k3s", "/var/lib/kubelet", "/var/log"]

STOPSIGNAL SIGRTMIN+3
CMD ["/usr/sbin/init"]
