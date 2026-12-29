// Placar de todos: Cloudflare Pages Function + banco D1 ligado com o nome DB.
// GET  /api/placar  devolve os dez melhores
// POST /api/placar  recebe {id, nome, tempos:[6 inteiros, em segundos]}
import { limpa, ofensivo } from '../_filtro.js';

const TABELA = `CREATE TABLE IF NOT EXISTS placar (
  id TEXT PRIMARY KEY, nome TEXT NOT NULL, t INTEGER NOT NULL, tempos TEXT NOT NULL,
  criado TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`;
// Menos que isso em cada fase não é possível subindo de verdade.
const MINIMO = [12, 25, 25, 20, 20, 30];
const GUARDA = 200;

const json = (corpo, status = 200) =>
  Response.json(corpo, { status, headers: { 'cache-control': 'no-store' } });

// Na primeira vez a tabela ainda não existe: cria e tenta de novo.
async function comTabela(db, f) {
  try { return await f(); } catch (e) {
    if (!/no such table/i.test(String(e))) throw e;
    await db.prepare(TABELA).run();
    return f();
  }
}
const dez = async db =>
  (await db.prepare('SELECT id, nome, t FROM placar ORDER BY t, criado, id LIMIT 10').all()).results;

export async function onRequestGet({ env }) {
  if (!env.DB) return json({ erro: 'sem-banco' }, 503);
  return json({ lista: await comTabela(env.DB, () => dez(env.DB)) });
}

export async function onRequestPost({ env, request }) {
  if (!env.DB) return json({ erro: 'sem-banco' }, 503);
  const origem = request.headers.get('origin');
  if (origem && origem !== new URL(request.url).origin) return json({ erro: 'origem' }, 403);
  const texto = await request.text();
  if (texto.length > 500) return json({ erro: 'dados' }, 400);
  let p; try { p = JSON.parse(texto); } catch { return json({ erro: 'dados' }, 400); }
  if (typeof p?.id !== 'string' || !/^[\w-]{4,40}$/.test(p.id) || typeof p.nome !== 'string') return json({ erro: 'dados' }, 400);
  const tp = p.tempos;
  if (!Array.isArray(tp) || tp.length !== 6 || !tp.every((s, i) => Number.isInteger(s) && s >= MINIMO[i] && s < 36000))
    return json({ erro: 'tempo' }, 400);
  const nome = limpa(p.nome);
  if (!nome || ofensivo(nome)) return json({ erro: 'nome' }, 422);
  const t = tp.reduce((a, b) => a + b, 0), db = env.DB;
  const lista = await comTabela(db, async () => {
    await db.prepare('INSERT OR IGNORE INTO placar (id, nome, t, tempos) VALUES (?, ?, ?, ?)').bind(p.id, nome, t, tp.join(',')).run();
    await db.prepare('DELETE FROM placar WHERE id NOT IN (SELECT id FROM placar ORDER BY t, criado, id LIMIT ?)').bind(GUARDA).run();
    return dez(db);
  });
  return json({ lista, entrou: lista.some(q => q.id === p.id) });
}
