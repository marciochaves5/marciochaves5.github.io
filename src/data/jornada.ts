// Tudo o que aparece na página sai daqui. Para atualizar, edite só este arquivo.
// Regra: só número real. Se não sabe, deixe null (aparece vazio).

// (a data de atualização agora vem do horário do build)

export const perfil = {
  nome: 'Márcio Chaves',
  github: 'marciochaves5',
  foto: '/eu.webp',
  bio: 'Construo coisas e mostro os números, inclusive os zeros.',
  // TODO: adicionar WhatsApp, Instagram ou X, se quiser.
  links: [
    { nome: 'GitHub', url: 'https://github.com/marciochaves5' },
    { nome: 'Selari', url: 'https://selari.com.br' },
  ],
};

// Cada mês de 2027, em reais. null = ainda não aconteceu ou não sei.
// valor: quanto entrou (faturamento). investimento: quanto você gastou para crescer
// (tráfego pago, ferramentas, domínio...). Investimento aparece como barra para baixo.
export const faturamento: { mes: string; valor: number | null; investimento: number | null }[] = [
  { mes: 'Jan', valor: null, investimento: null },
  { mes: 'Fev', valor: null, investimento: null },
  { mes: 'Mar', valor: null, investimento: null },
  { mes: 'Abr', valor: null, investimento: null },
  { mes: 'Mai', valor: null, investimento: null },
  { mes: 'Jun', valor: null, investimento: null },
  { mes: 'Jul', valor: null, investimento: null },
  { mes: 'Ago', valor: null, investimento: null },
  { mes: 'Set', valor: null, investimento: null },
  { mes: 'Out', valor: null, investimento: null },
  { mes: 'Nov', valor: null, investimento: null },
  { mes: 'Dez', valor: null, investimento: null },
];

export const startups: {
  nome: string;
  logo?: string; // imagem em /public
  icone?: string; // emoji, se não tiver logo
  selo: string;
  ativa: boolean;
  descricao: string;
  url?: string;
  clientes?: number; // só número real
  faturamentoTotal?: number; // para projetos encerrados
}[] = [
  {
    nome: 'Selari',
    logo: '/selari.png',
    selo: 'No ar',
    ativa: true,
    descricao: 'Sites e landing pages para pequenos negócios.',
    url: 'https://selari.com.br',
    clientes: 2,
  },
  {
    nome: 'Focuz',
    logo: '/focuz.jpg',
    selo: 'Encerrado',
    ativa: false,
    descricao: 'Fazia o paciente da nutricionista voltar para o retorno, sem lembrete manual.',
    faturamentoTotal: 0,
  },
];

// Metas do card "Corpo e mente" (minutos por dia). Leitura veio do seu Notion de hábitos (45 min/dia).
export const metaLeituraDia = 45;
export const metaInglesDia = 30;

// Treinos (página /treinos). Depois de treinar, acrescente a data (AAAA-MM-DD).
// Intensidade opcional: '2027-01-05:1' (leve) até ':4' (pesado). Sem número = normal (3).
export const treinoInicio = '2027-01-01';
export const treinos: string[] = [];
export const metaTreinosSemana = 4;
