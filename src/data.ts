import { 
  BarChart3, 
  MessageSquare, 
  BrainCircuit, 
  Search, 
  Database, 
  Megaphone, 
  FileSignature, 
  LayoutGrid, 
  Phone,
  LayoutDashboard
} from 'lucide-react';

export type SlideData = {
  id: number;
  title: string;
  subtitle?: string;
  icon?: any;
  content: { label: string; text: string }[];
  type: 'cover' | 'content' | 'grid' | 'contact';
};

export const slides: SlideData[] = [
  {
    id: 1,
    title: "VYRA CRM AI",
    subtitle: "Plataforma Operacional de Atendimento, Vendas, Gestão e Inteligência Artificial",
    content: [],
    type: "cover"
  },
  {
    id: 2,
    title: "Visão Geral",
    icon: LayoutDashboard,
    content: [
      { label: "O que é", text: "Plataforma que une CRM, Atendimento, Vendas, Agentes de IA, Contratos, Campanhas, Clientes e Gestão em um só lugar." },
      { label: "Objetivo", text: "Transformar a IA em um colaborador digital capaz de atender, vender, analisar, acompanhar e executar processos completos." }
    ],
    type: "content"
  },
  {
    id: 3,
    title: "Dashboard",
    icon: BarChart3,
    content: [
      { label: "Indicadores chave", text: "Total de Conversas, Atendimentos Ativos, Leads em Vendas, Clientes Ativos, Contratos, Receita." },
      { label: "Widgets", text: "Relógio, KPIs do Dia, Próximos Eventos." }
    ],
    type: "content"
  },
  {
    id: 4,
    title: "Conversas",
    icon: MessageSquare,
    content: [
      { label: "Central", text: "Central de atendimento integrada ao WhatsApp." },
      { label: "Recursos", text: "Atendimento por IA e Humano, Histórico, Transferência IA ↔ Humano, Memória, Score e Temperatura do Lead." },
      { label: "Inteligência", text: "Mente (análise estratégica), Quem (dados do contato), Financeiro, Operação, Compromissos." }
    ],
    type: "content"
  },
  {
    id: 5,
    title: "Agente IA",
    icon: BrainCircuit,
    content: [
      { label: "Centro", text: "Centro de criação e gestão dos agentes." },
      { label: "Identidade", text: "Nome, Foto, Modo, Tom, Persona." },
      { label: "Cargos", text: "Funções assumidas (SDR, Vendedor, Suporte...) com Objetivo, Regras, Processo e Métricas." },
      { label: "Conhecimento", text: "Base utilizada (Produtos, FAQs, Scripts)." }
    ],
    type: "content"
  },
  {
    id: 6,
    title: "Consulta Inteligente",
    icon: Search,
    content: [
      { label: "Consulta", text: "Consulta integrada vendida pela própria IA." },
      { label: "Fluxo", text: "Solicitação > Oferta > Pagamento > Processamento > Entrega." },
      { label: "Entregas", text: "Pendências, Restrições, Score, Histórico." }
    ],
    type: "content"
  },
  {
    id: 7,
    title: "Base de Dados",
    icon: Database,
    content: [
      { label: "Banco de dados", text: "Banco de dados central da operação." },
      { label: "Armazena", text: "Leads, Clientes, Arquivados, Consumido." },
      { label: "Informações", text: "Nome, Telefone, Tags, Memórias, Histórico, Contratos, Compras, Conversas." }
    ],
    type: "content"
  },
  {
    id: 8,
    title: "Campanhas",
    icon: Megaphone,
    content: [
      { label: "Sistema", text: "Sistema de aquisição e conversão." },
      { label: "Estrutura", text: "Identidade, Objetivo, Entrega, Descrição, Briefing." },
      { label: "Métricas", text: "Leads Ativos, Fechados, Desistentes, Conversão." }
    ],
    type: "content"
  },
  {
    id: 9,
    title: "Contratos",
    icon: FileSignature,
    content: [
      { label: "Gestão", text: "Gestão documental." },
      { label: "Recursos", text: "Gerador, Templates, Histórico, Validade, Assinatura." },
      { label: "Indicadores", text: "Assinados, Pendentes, Em validação." }
    ],
    type: "content"
  },
  {
    id: 10,
    title: "Outros Recursos",
    icon: LayoutGrid,
    content: [
      { label: "Chat de Teste", text: "Ambiente isolado para testes." },
      { label: "Mentor", text: "Assistente executivo com acesso contextual." },
      { label: "Empresa Virtual", text: "Representação 3D interativa da operação." },
      { label: "Produtos", text: "Catálogo central de produtos e serviços." },
      { label: "Clientes", text: "CRM de carteira com indicadores e cadastro." },
      { label: "Loja", text: "Marketplace interno com Planos e Pacotes." },
      { label: "Equipe", text: "Gestão de usuários, cargos e permissões." },
      { label: "Utilitários", text: "Notas, Agenda, Reuniões e Calculadora integrados." },
      { label: "Configurações", text: "Personalização da conta, notificações e aparência." }
    ],
    type: "grid"
  },
  {
    id: 11,
    title: "Contato",
    icon: Phone,
    content: [
      { label: "Próximos Passos", text: "Inicie a implantação da plataforma Vyra na sua empresa." },
      { label: "Fale Conosco", text: "Entre em contato com nossa equipe comercial para agendar uma demonstração customizada." }
    ],
    type: "contact"
  }
];
