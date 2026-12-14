// Adresse de l'API. En local, vide : Vite redirige /api vers le serveur Node (voir vite.config.js).
// En production, le front est hébergé à part (OVH) et appelle l'API Render : VITE_API_URL est
// fourni au moment du build (voir .github/workflows/deploy-ovh.yml).
export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export const apiUrl = (path) => `${API_URL}${path}`;

// L'API gratuite de Render s'endort après 15 min d'inactivité et met jusqu'à ~1 min à redémarrer.
// Le contenu du site est intégré au build ; l'API ne sert plus qu'au formulaire de contact.
// On la réveille dès l'arrivée sur la page, sans attendre ni afficher d'erreur.
export function wakeApi() {
  fetch(apiUrl('/api/health')).catch(() => {});
}
