// Lê o Diário (treino, inglês, leitura...) e o faturamento do Notion na hora do build.
// A chave fica no segredo NOTION_TOKEN do GitHub (nunca no código).
// Sem a chave, ou se o Notion falhar, a página usa os dados de src/data/jornada.ts.
import { faturamento as fatLocal, treinos as treinosLocal } from '../data/jornada';

const bases = {
  diario: '439ff64d9fc481219347dcb9f8c8c1e5', // Painel de controle > Corpo e mente > Diário
  faturamento: '439ff64d9fc481568807e1bd398356fb',
};

const token = process.env.NOTION_TOKEN;

async function linhas(id: string): Promise<any[] | null> {
  if (!token) return null;
  const todas: any[] = [];
  let cursor: string | undefined;
  try {
    do {
      const r = await fetch(`https://api.notion.com/v1/databases/${id}/query`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
        body: JSON.stringify({ page_size: 100, start_cursor: cursor }),
      });
      if (!r.ok) { console.warn(`Notion ${id}: HTTP ${r.status}`); return null; }
      const j = await r.json();
      todas.push(...j.results);
      cursor = j.has_more ? j.next_cursor : undefined;
    } while (cursor);
    return todas;
  } catch (e) {
    console.warn('Notion indisponível:', e);
    return null;
  }
}

let diarioCache: Promise<any[] | null> | undefined;
const diario = () => (diarioCache ??= linhas(bases.diario));

const data = (p: any) => p?.date?.start?.slice(0, 10) as string | undefined;
const num = (p: any) => (typeof p?.number === 'number' ? p.number : null);

/** Treinos no formato 'AAAA-MM-DD' (caixinha "Treino" marcada no Diário). */
export async function treinosNotion(): Promise<string[]> {
  const rs = await diario();
  if (!rs) return treinosLocal;
  const dias = new Set<string>();
  for (const r of rs) {
    const d = data(r.properties.Data);
    if (d && r.properties.Treino?.checkbox) dias.add(d);
  }
  return [...dias].sort();
}

/** Minutos de inglês e de leitura por dia: { 'AAAA-MM-DD': { ingles, leitura } }. */
export type Estudo = { ingles: number; leitura: number };
export async function estudosNotion(): Promise<Map<string, Estudo>> {
  const dias = new Map<string, Estudo>();
  const rs = await diario();
  if (!rs) return dias;
  for (const r of rs) {
    const d = data(r.properties.Data);
    if (!d) continue;
    const e = dias.get(d) ?? { ingles: 0, leitura: 0 };
    e.ingles += num(r.properties['Inglês (min)']) ?? 0;
    e.leitura += num(r.properties['Leitura (min)']) ?? 0;
    dias.set(d, e);
  }
  return dias;
}

/** Faturamento e investimento por mês (Jan a Dez). */
export async function faturamentoNotion(): Promise<typeof fatLocal> {
  const rs = await linhas(bases.faturamento);
  if (!rs) return fatLocal;
  const meses = fatLocal.map((m) => ({ ...m, valor: null as number | null, investimento: null as number | null }));
  for (const r of rs) {
    const i = num(r.properties['Nº']);
    if (!i || i < 1 || i > 12) continue;
    meses[i - 1].valor = num(r.properties.Faturamento);
    meses[i - 1].investimento = num(r.properties.Investimento);
  }
  return meses;
}
