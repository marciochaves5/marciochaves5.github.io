// Tudo o que aparece na página sai daqui. Para atualizar, edite só este arquivo.
// Regra: só número real. Se não sabe, deixe null (aparece vazio).

export const atualizadoEm = '17/12/2026';

export const perfil = {
  nome: 'Márcio Chaves',
  cidade: 'Aracaju, SE',
  github: 'marciochaves5',
  foto: '/eu.webp',
  bio: 'Construo coisas e mostro os números, inclusive os zeros.',
  // TODO: adicionar WhatsApp, Instagram ou X, se quiser.
  links: [
    { nome: 'GitHub', url: 'https://github.com/marciochaves5' },
    { nome: 'Selari', url: 'https://selari.com.br' },
  ],
};

// Quanto você faturou em cada mês, em reais. null = ainda não aconteceu ou não sei.
// Ano de 2027, de janeiro a dezembro.
export const faturamento: { mes: string; valor: number | null }[] = [
  { mes: 'Jan', valor: null },
  { mes: 'Fev', valor: null },
  { mes: 'Mar', valor: null },
  { mes: 'Abr', valor: null },
  { mes: 'Mai', valor: null },
  { mes: 'Jun', valor: null },
  { mes: 'Jul', valor: null },
  { mes: 'Ago', valor: null },
  { mes: 'Set', valor: null },
  { mes: 'Out', valor: null },
  { mes: 'Nov', valor: null },
  { mes: 'Dez', valor: null },
];

export const startups: {
  nome: string;
  logo?: string; // imagem em /public
  icone?: string; // emoji, se não tiver logo
  selo: string;
  ativa: boolean;
  descricao: string;
  url?: string;
}[] = [
  {
    nome: 'Selari',
    logo: '/selari.png',
    selo: 'no ar',
    ativa: true,
    descricao: 'Sites para pequenos negócios',
    url: 'https://selari.com.br',
  },
  {
    nome: 'Focuz',
    logo: '/focuz.jpg',
    selo: 'encerrada',
    ativa: false,
    descricao: 'Automação que chamava de volta clientes sumidos',
  },
];

// Treinos (página /treinos). Depois de treinar, acrescente a data (AAAA-MM-DD).
// Intensidade opcional: '2027-01-05:1' (leve) até ':4' (pesado). Sem número = normal (3).
export const treinoInicio = '2027-01-01';
export const treinos: string[] = [];
export const metaTreinosSemana = 4;
