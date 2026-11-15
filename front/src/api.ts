// Base de l'API : /api derrière le reverse proxy (Caddy / Nginx / Vite).
const BASE = (window as any).COCKPIT_BOX_API ?? '/api';

export async function api<T = any>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}
