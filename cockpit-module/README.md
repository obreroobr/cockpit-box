# Module Cockpit — Cockpit Box

Affiche l'interface Cockpit Box dans le menu du Cockpit d'un hôte Linux (iframe).

## Installation

```bash
sudo make install
echo "https://box.example.org" | sudo tee /etc/cockpit-box/url   # optionnel
```

Par défaut l'iframe pointe sur `http://localhost:8080`.
Si Cockpit est servi en HTTPS, servez aussi Cockpit Box en HTTPS (contenu mixte bloqué sinon).
