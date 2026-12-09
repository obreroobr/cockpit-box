# syntax=docker/dockerfile:1
# Image "Box" : Rocky Linux 10 + systemd + Cockpit + K3S
# Les images applicatives (front/api) sont construites en amont puis
# importées dans K3S au démarrage (air-gap) depuis /opt/box/images.

ARG ROCKY_VERSION=10

FROM rockylinux/rockylinux:${ROCKY_VERSION}

ARG K3S_VERSION=v1.37.1+k3s1
ARG TARGETARCH
ARG ADMIN_PASSWORD=changeme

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
 && systemctl set-default multi-user.target

# Cockpit : configuration HTTP sans TLS
RUN mkdir -p /etc/cockpit && cat > /etc/cockpit/cockpit.conf <<'EOF'
[WebService]
AllowUnencrypted=true
Origins=http://localhost:9090 ws://localhost:9090
EOF

# Cockpit : service direct (remplace cockpit.socket / cockpit-tls)
# Service Cockpit HTTP direct sur 9090, avec le socket de session
RUN cat > /etc/systemd/system/cockpit-ws-direct.service <<'EOF'
[Unit]
Description=Cockpit WS (no TLS, direct)
Wants=cockpit-session.socket
After=cockpit-session.socket

[Service]
ExecStartPre=/usr/bin/systemctl start cockpit-session.socket
ExecStart=/usr/libexec/cockpit-ws --no-tls -p 9090 -a 0.0.0.0
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

RUN systemctl enable cockpit-ws-direct.service

# Utilisateur admin pour Cockpit
RUN useradd -m -s /bin/bash -G wheel admin \
 && echo "admin:${ADMIN_PASSWORD}" | chpasswd \
 && sed -i '/^admin$/d' /etc/cockpit/disallowed-users 2>/dev/null || true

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

# Images applicatives pré-chargées (optionnel)
RUN mkdir -p /var/lib/rancher/k3s/agent/images /opt/box/images

EXPOSE 9090 6443 80 443
VOLUME ["/var/lib/rancher/k3s", "/var/lib/kubelet", "/var/log"]

STOPSIGNAL SIGRTMIN+3
CMD ["/usr/sbin/init"]