import { 
  Cpu, 
  Bot, 
  Workflow, 
  Search, 
  Layers, 
  MessageSquareCode, 
  TrendingUp, 
  DollarSign, 
  Lock,
  Compass
} from 'lucide-react';

export type SlideData = {
  id: number;
  title: string;
  subtitle: string;
  sceneDescription: string;
  type: 'cover' | 'mente' | 'operacao' | 'mentor' | 'unificado' | 'experiencia' | 'dashboard' | 'oferta' | 'fechamento';
  cta?: string;
  icon?: any;
  details?: {
    investment?: string;
    roiMath?: string;
    items?: string[];
  };
};

export const slides: SlideData[] = [
  {
    id: 1,
    title: "Vyra OS: O Sistema Nervoso Central da Sua Empresa.",
    subtitle: "Bem-vindo à era pós-software. Onde a gestão deixa de ser reativa e se torna uma potência autônoma e inteligente.",
    sceneDescription: "Monitor ultrawide em ambiente escuro com iluminação neon violeta.",
    type: "cover",
    cta: "Ativar Vyra OS",
    icon: Cpu
  },
  {
    id: 2,
    title: "Vyra OS: Inteligência que Raciocina antes de Executar.",
    subtitle: "Diferente de IAs comuns, o motor da Vyra OS processa o contexto real do seu negócio para entregar decisões fundamentadas em dados vivos.",
    sceneDescription: "Avatar feminino elegante (Carol) operando hologramas de dados complexos.",
    type: "mente",
    icon: Bot,
    details: {
      items: [
        "Processamento cognitivo multitrefa",
        "Análise preditiva de probabilidade de conversão",
        "Memória profunda de relacionamento com o cliente",
        "Sincronização instantânea com contratos e histórico"
      ]
    }
  },
  {
    id: 3,
    title: "Sua Operação Escalada via Vyra OS.",
    subtitle: "Um ecossistema 3D onde agentes virtuais trabalham em sincronia absoluta, gerando contratos e atendendo clientes 24/7 sem atrito humano.",
    sceneDescription: "Escritório virtual moderno com múltiplos agentes operando em mesas digitais.",
    type: "operacao",
    icon: Workflow,
    details: {
      items: [
        "SDR AI: Qualificação instantânea de leads",
        "Vendedor AI: Apresentações e fechamento autônomo",
        "Suporte AI: Resoluções complexas em segundos",
        "Operações AI: Geração de contratos em tempo real"
      ]
    }
  },
  {
    id: 4,
    title: "O Ecossistema Vyra OS: Conectividade sem Silos.",
    subtitle: "Clientes, Contratos, Finanças e Produtos. Tudo o que importa para o seu caixa, unido por um fluxo contínuo de inteligência.",
    sceneDescription: "Módulos flutuantes da plataforma conectados por linhas de luz neon.",
    type: "unificado",
    icon: Layers,
    details: {
      items: [
        "Contratos inteligentes auto-gerados",
        "Módulo financeiro integrado com conciliação autônoma",
        "CRM de carteira com automação inteligente",
        "Catálogo de produtos dinâmico precificado por IA"
      ]
    }
  },
  {
    id: 5,
    title: "Dashboard Vyra OS: A Sala de Comando do CEO.",
    subtitle: "Receita, conversões e KPIs estratégicos em uma visão macro de alta densidade. A clareza que você precisa para liderar o mercado.",
    sceneDescription: "CEO observando painel gigante com gráficos holográficos estilo 'NASA'.",
    type: "dashboard",
    icon: TrendingUp
  },
  {
    id: 6,
    title: "Vyra OS: O Investimento que se Auto-Financia.",
    subtitle: "Ative sua escala hoje com ROI garantido. Zere sua mensalidade e gere renda passiva através do nosso programa de Early Adopters.",
    sceneDescription: "Representação de engenharia financeira e ROI matemático para parceiros estratégicos.",
    type: "oferta",
    icon: DollarSign,
    details: {
      investment: "R$ 1.000 (Adesão) + R$ 1.000 (Operação)",
      roiMath: "4 indicações = Mensalidade R$ 0. 5 indicações = R$ 500 de lucro mensal."
    }
  },
  {
    id: 7,
    title: "Vyra OS: Instale o Futuro na Sua Empresa.",
    subtitle: "Não espere a inovação chegar. Comande-a.",
    sceneDescription: "Logotipo Vyra OS em destaque com partículas de dados fluindo ao redor.",
    type: "fechamento",
    cta: "Assuma o Comando Agora",
    icon: Compass
  }
];

// Renumbering the IDs to 1-8
export const renumberedSlides = slides.map((s, i) => ({ ...s, id: i + 1 }));

