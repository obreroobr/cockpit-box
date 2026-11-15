// Module Cockpit : embarque l'interface Cockpit Box dans le Cockpit d'un hôte Linux.
// L'URL est lue depuis /etc/cockpit-box/url (une ligne), sinon valeur par défaut.
const DEFAULT_URL = 'http://localhost:8080';

cockpit.file('/etc/cockpit-box/url').read()
  .then((content) => {
    document.getElementById('box').src = (content || '').trim() || DEFAULT_URL;
  })
  .catch(() => {
    document.getElementById('box').src = DEFAULT_URL;
  });
