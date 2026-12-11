export interface Project {
  id: string
  title: string
  category: string
  description: string
  featuredImage?: string
  technologies: string[]
  context: string
  solution: string
  deliverables: string[]
  gallery: { src: string; caption: string }[]
}

export const projects: Project[] = [
  {
    id: 'kaizen',
    title: 'Kaizen — gestão de melhorias em Oracle APEX',
    category: 'Melhoria contínua',
    description: 'A equipe registra uma ideia, a área responsável avalia a proposta e os aprovadores decidem se ela segue para execução. Ao final, é possível consultar as economias registradas e as melhorias reconhecidas na premiação.',
    featuredImage: '/kaizen-screenshots/kaizen-criacao.png',
    technologies: ['Oracle APEX', 'PL/SQL', 'JavaScript'],
    context: 'Quem propõe uma melhoria precisa saber se a ideia foi aprovada. Quem a avalia precisa acompanhar o que foi executado e quais resultados a equipe registrou.',
    solution: 'O Kaizen reúne proposta, responsáveis, aprovações e plano de ação. Depois da execução, a equipe avalia o encerramento da melhoria e pode verificar se o resultado se sustenta ao longo do tempo.',
    deliverables: [
      'Validação pela área responsável e aprovação por nível.',
      'Plano de ação para acompanhar a execução da melhoria.',
      'Indicadores por período, unidade e situação, com consulta às economias registradas.',
      'Avaliação de encerramento, acompanhamento da sustentabilidade da melhoria e consulta à premiação.',
    ],
    gallery: [
      { src: '/kaizen-screenshots/kaizen-criacao.png', caption: 'Criação de Kaizen e consulta das ideias de melhoria. Registros e totais ocultados.' },
      { src: '/kaizen-screenshots/kaizen-indicadores.png', caption: 'Indicadores de melhorias por mês e por unidade. Dados dos gráficos ocultados.' },
      { src: '/kaizen-screenshots/kaizen-premiacao.png', caption: 'Premiação Kaizen com consulta por finalização. Registros e classificações ocultados.' },
    ],
  },
  {
    id: 'report-service',
    title: 'Ferramenta de extração de dados',
    category: 'Dados e relatórios',
    description: 'A equipe solicita relatórios de módulos como Kaizen, GPRO e Auditoria 5S e recebe os dados do Oracle em planilhas Excel prontas para análise.',
    technologies: ['Python', 'FastAPI', 'Oracle Database', 'SQLAlchemy', 'XlsxWriter', 'Amazon S3', 'Docker'],
    context: 'As equipes precisam cruzar dados de diferentes módulos e consultar registros fora do sistema. Cada relatório exige filtros e uma organização de dados próprios, e algumas extrações envolvem grandes volumes de registros.',
    solution: 'O Report Service é uma API que recebe os filtros enviados pelo sistema, consulta o Oracle e gera o Excel em segundo plano. Quando o arquivo fica pronto, o serviço o envia ao Amazon S3 e avisa a aplicação que solicitou o relatório.',
    deliverables: [
      'Relatórios por processo, com filtros como empresa, unidade e período.',
      'Planilhas Excel com abas e filtros nas colunas para facilitar a análise.',
      'Leitura e escrita dos dados em lotes para reduzir o consumo de memória em extrações grandes.',
      'Controle de quantos relatórios podem ser gerados ao mesmo tempo, com fila de espera para novas solicitações.',
    ],
    gallery: [],
  },
  {
    id: 'treinamento',
    title: 'Gestão de Treinamentos',
    category: 'Capacitação',
    description: 'Foi o primeiro módulo que desenvolvi em Oracle APEX. Nele, a equipe organiza turmas, registra a presença dos participantes e avalia a eficácia dos treinamentos.',
    technologies: ['Oracle APEX', 'PL/SQL'],
    context: 'Para planejar as capacitações, a equipe precisa consultar quais treinamentos cada cargo exige e acompanhar quem já participou.',
    solution: 'O módulo reúne a matriz de treinamentos por cargo, a formação de turmas e a inscrição de participantes. Depois de cada turma, a equipe pode consultar certificados e registrar a avaliação de eficácia.',
    deliverables: [
      'Cadastro de treinamentos, conteúdo programático e instrutores.',
      'Criação de turmas, inscrição em lote e lista de presença.',
      'Consulta de certificados e relatórios por turma.',
    ],
    gallery: [],
  },
  {
    id: 'gat',
    title: 'Gestão de Ativos (GAT)',
    category: 'Equipamentos',
    description: 'Do cadastro à movimentação, a equipe acompanha por onde cada equipamento passou e consulta seu histórico de calibração.',
    technologies: ['Oracle APEX', 'PL/SQL'],
    context: 'Quando um equipamento muda de local, quem o recebe precisa conferir suas condições e consultar as movimentações anteriores.',
    solution: 'O GAT reúne o cadastro do equipamento, as solicitações de movimentação e os checklists de entrada e saída. Também permite solicitar manutenção ou calibração.',
    deliverables: [
      'Cadastro de equipamentos por categoria e classe.',
      'Conferência de entrada e saída com registro de evidências.',
      'Consulta ao histórico de movimentações e calibrações de cada ativo.',
    ],
    gallery: [],
  },
  {
    id: 'gpro',
    title: 'Gestão de Tarefas (GPRO)',
    category: 'Planejamento',
    description: 'A equipe distribui tarefas e subtarefas entre responsáveis, acompanha o andamento no Kanban e consulta os prazos no gráfico de Gantt.',
    technologies: ['Oracle APEX', 'PL/SQL'],
    context: 'Um projeto reúne atividades com responsáveis e prazos diferentes. A equipe precisa enxergar tanto o trabalho de cada pessoa quanto o cronograma do conjunto.',
    solution: 'O GPRO organiza projetos em tarefas e subtarefas. O quadro Kanban mostra o andamento das atividades, enquanto o Gantt permite acompanhar sua distribuição no tempo.',
    deliverables: [
      'Atribuição de tarefas e subtarefas aos responsáveis.',
      'Acompanhamento das atividades por status e cronograma.',
      'Registro de evidências e anexos de encerramento.',
    ],
    gallery: [],
  },
  {
    id: 'auditoria-5s',
    title: 'Auditoria 5S',
    category: 'Qualidade',
    description: 'Auditores planejam visitas, avaliam cada senso por meio de questionários e registram planos de ação para os desvios encontrados.',
    technologies: ['Oracle APEX', 'PL/SQL'],
    context: 'As áreas precisam saber quando serão avaliadas, quais critérios serão observados e quais pontos exigem acompanhamento depois da auditoria.',
    solution: 'O módulo conecta o calendário de pré-auditorias e auditorias aos questionários por senso. Os resultados alimentam o placar do programa e orientam os planos de ação.',
    deliverables: [
      'Agendamento de pré-auditorias e auditorias por área.',
      'Registro das avaliações por senso e das assinaturas da auditoria.',
      'Consulta ao placar do programa e acompanhamento dos planos de ação.',
    ],
    gallery: [],
  },
  {
    id: 'indicadores',
    title: 'Indicadores de performance',
    category: 'Dados e acompanhamento',
    description: 'Dashboards para acompanhar indicadores empresariais e apoiar a análise de desempenho.',
    technologies: ['Oracle APEX', 'PL/SQL', 'JavaScript'],
    context: 'Reunir indicadores de negócio em uma interface de consulta para apoiar a tomada de decisão.',
    solution: 'Plataforma de monitoramento de KPIs em Oracle APEX, com dashboards, alertas automáticos e análise de tendências.',
    deliverables: ['Dashboards de indicadores de performance.', 'Monitoramento de KPIs empresariais.', 'Alertas e análise de tendências.'],
    gallery: [],
  },
  {
    id: 'suporte',
    title: 'Suporte e evolução de aplicações',
    category: 'Serviços Oracle APEX',
    description: 'Manutenção, correção de bugs e otimização de aplicações e consultas em Oracle APEX.',
    technologies: ['Oracle APEX', 'PL/SQL', 'JavaScript'],
    context: 'Manter aplicações empresariais em funcionamento e atender às necessidades de evolução dos sistemas.',
    solution: 'Suporte técnico e consultoria para investigar problemas, corrigir falhas e otimizar o desempenho de sistemas Oracle APEX.',
    deliverables: ['Correção de bugs em aplicações Oracle APEX.', 'Otimização de performance de banco de dados.', 'Manutenção e consultoria técnica.'],
    gallery: [],
  },
]
