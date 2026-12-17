// Lê o calendário público de contribuições do GitHub na hora do build.
// Não precisa de token. Se falhar, a página sai sem o quadro, sem quebrar.

export type DiaGitHub = { data: string; nivel: number; total: number };

export async function atividadeGitHub(usuario: string): Promise<{ semanas: DiaGitHub[][]; total: number } | null> {
  try {
    const res = await fetch(`https://github.com/users/${usuario}/contributions`);
    if (!res.ok) return null;
    const html = await res.text();

    // quantidade por célula, vinda das dicas ("3 contributions on ...")
    const totais = new Map<string, number>();
    for (const m of html.matchAll(/for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]*)/g)) {
      const n = m[2].match(/^(\d+)\s+contribution/);
      totais.set(m[1], n ? Number(n[1]) : 0);
    }

    const dias: DiaGitHub[] = [];
    for (const m of html.matchAll(/data-date="([\d-]+)"\s+id="(contribution-day-component-\d+-\d+)"\s+data-level="(\d)"/g)) {
      dias.push({ data: m[1], nivel: Number(m[3]), total: totais.get(m[2]) ?? 0 });
    }
    if (!dias.length) return null;
    dias.sort((a, b) => a.data.localeCompare(b.data));

    // agrupa em semanas começando no domingo
    const semanas: DiaGitHub[][] = [];
    let atual: DiaGitHub[] = [];
    for (const d of dias) {
      const dow = new Date(d.data + 'T12:00:00Z').getUTCDay();
      if (dow === 0 && atual.length) { semanas.push(atual); atual = []; }
      atual.push(d);
    }
    if (atual.length) semanas.push(atual);

    return { semanas, total: dias.reduce((s, d) => s + d.total, 0) };
  } catch {
    return null;
  }
}
