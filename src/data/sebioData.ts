import {
  CommitteeGroup,
  EditionMilestone,
  EventInfo,
  GalleryPhoto,
  ProceedingsVolume,
  RegistrationTier,
  ScheduleActivity,
  SiteContent,
  SubmissionDocument,
} from '../types/sebio';

export const EVENT_INFO: EventInfo = {
  shortName: 'V SEBio',
  fullName: 'V Simpósio de Engenharia Bioquímica e Bioprocessos',
  institution: 'Universidade Federal do Rio Grande — FURG',
  location: 'Campus Carreiros · Rio Grande, RS',
  datesLabel: 'Edição V SEBio · Datas oficiais em breve',
  announcement:
    'V SEBio — Prepare seu resumo expandido ou trabalho completo! Acompanhe as atualizações do edital e inscrições pela plataforma SINSC FURG.',
  heroLead:
    'Conectando estudantes, pesquisadores e profissionais da bioindústria em torno dos avanços em Engenharia Bioquímica, Bioprocessos e Biotecnologia — com palestras, mesas-redondas, minicursos e Jornada Científica com publicação em Anais.',
  aboutParagraph1:
    'O curso de Engenharia Bioquímica da Universidade Federal do Rio Grande (FURG) entrou em funcionamento em março de 2010, formando engenheiros que atuam em programas de pós-graduação de excelência pelo país e em indústrias de base biotecnológica, química e de alimentos.',
  aboutParagraph2:
    'Consolidado desde 2012, o Simpósio de Engenharia Bioquímica e Bioprocessos (SEBio) promove a integração e troca de experiências entre profissionais do setor industrial, docentes e estudantes de Engenharia Bioquímica, Engenharia Química, Engenharia de Alimentos, Química e áreas correlatas de todo o Brasil.',
  sinscUrl: 'https://sinsc.furg.br',
  furgUrl: 'https://www.furg.br',
  sebioLegacyUrl: 'https://sebio.furg.br',
  facebookUrl: 'https://www.facebook.com/IV-SEBio-285650048444378/',
  instagramUrl: '',
  contactEmail: 'sebio@furg.br',
  courseFoundingYear: 2010,
};

export const ORGANIZERS_AND_SUPPORT = {
  organization: [
    {
      acronym: 'GTTEB',
      name: 'Grupo de Trabalho Tutorial de Engenharia Bioquímica',
      role: 'Organização',
    },
    {
      acronym: 'DAEB',
      name: 'Diretório Acadêmico da Engenharia Bioquímica',
      role: 'Organização',
    },
  ],
  support: [
    {
      acronym: 'FURG',
      name: 'Universidade Federal do Rio Grande',
      logo: './images/logo-furg.png',
      url: 'https://www.furg.br',
    },
    {
      acronym: 'EQA',
      name: 'Escola de Química e Alimentos — FURG',
      url: 'https://eqa.furg.br',
    },
  ],
};

export const EDITIONS_TIMELINE: EditionMilestone[] = [
  {
    edition: 'I SEBio',
    year: '2012',
    highlight:
      'Primeira edição promovendo integração entre indústria, professores e estudantes de Engenharia Bioquímica, Química e Alimentos.',
  },
  {
    edition: 'II SEBio',
    year: '2014',
    highlight:
      'Consolidação regional em Rio Grande com forte participação acadêmica, apresentação de trabalhos científicos e premiação de destaques.',
  },
  {
    edition: 'III SEBio',
    year: '2016',
    highlight:
      'Publicação dos Anais da Jornada Científica com ISBN (978-85-7566-45-5) e ampliação das áreas de bioprocessos e biotecnologia.',
  },
  {
    edition: 'IV SEBio',
    year: '2018',
    highlight:
      'Submissão nas modalidades resumo expandido e trabalho completo, sessões de pôsteres, palestras e mesas-redondas com profissionais da área.',
  },
  {
    edition: 'V SEBio',
    year: 'Nova Edição',
    highlight:
      'Identidade visual renovada, nova plataforma digital interativa, jornada científica, minicursos e conexão ampliada entre academia e bioindústria.',
    current: true,
  },
];

export const SCHEDULE_ITEMS: ScheduleActivity[] = [
  {
    id: 'd1-1',
    day: 1,
    dayLabel: 'Dia 1 · Abertura & Bioprocessos',
    time: '08:00 – 09:00',
    title: 'Credenciamento e Entrega de Materiais',
    location: 'Hall do CIDEC-Sul · Campus Carreiros',
    type: 'abertura',
    description: 'Recepção dos participantes inscritos via SINSC FURG e retirada de crachás.',
  },
  {
    id: 'd1-2',
    day: 1,
    dayLabel: 'Dia 1 · Abertura & Bioprocessos',
    time: '09:00 – 10:00',
    title: 'Cerimônia de Abertura do V SEBio',
    speaker: 'Coordenação do V SEBio, EQA e Reitoria FURG',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'abertura',
    description: 'Boas-vindas oficiais, histórico do curso de Engenharia Bioquímica e apresentação da programação.',
  },
  {
    id: 'd1-3',
    day: 1,
    dayLabel: 'Dia 1 · Abertura & Bioprocessos',
    time: '10:00 – 11:30',
    title: 'Palestra de Abertura: Fronteiras da Engenharia Bioquímica e Bioeconomia',
    speaker: 'Palestrante convidado (a confirmar)',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'palestra',
    description: 'Desafios industriais em biorreatores, escalonamento de bioprocessos e sustentabilidade.',
  },
  {
    id: 'd1-4',
    day: 1,
    dayLabel: 'Dia 1 · Abertura & Bioprocessos',
    time: '14:00 – 17:30',
    title: 'Minicursos Temáticos — Bloco I',
    speaker: 'Docentes e pesquisadores convidados',
    location: 'Salas e Laboratórios da EQA / FURG',
    type: 'minicurso',
    description: 'Atividades práticas e teóricas em modelagem de bioprocessos, cultivo de microalgas e purificação de bioprodutos.',
  },
  {
    id: 'd2-1',
    day: 2,
    dayLabel: 'Dia 2 · Jornada Científica & Indústria',
    time: '08:30 – 10:00',
    title: 'Palestra: Fermentação Industrial, Biorrefinarias e Bioprodutos de Alto Valor',
    speaker: 'Especialista do setor bioindustrial (a confirmar)',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'palestra',
    description: 'Estudos de caso de engenharia de bioprocessos aplicados à bioenergia, alimentos e fármacos.',
  },
  {
    id: 'd2-2',
    day: 2,
    dayLabel: 'Dia 2 · Jornada Científica & Indústria',
    time: '10:00 – 10:30',
    title: 'Coffee Break & Networking',
    location: 'Foyer CIDEC-Sul',
    type: 'intervalo',
    description: 'Momento de integração entre participantes, professores e representantes da indústria.',
  },
  {
    id: 'd2-3',
    day: 2,
    dayLabel: 'Dia 2 · Jornada Científica & Indústria',
    time: '10:30 – 12:00',
    title: 'Mesa-Redonda: Atuação do Engenheiro Bioquímico na Indústria e Pós-Graduação',
    speaker: 'Egressos da FURG e profissionais convidados',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'mesa-redonda',
    description: 'Troca de experiências sobre carreira industrial, inovação tecnológica e pesquisa acadêmica.',
  },
  {
    id: 'd2-4',
    day: 2,
    dayLabel: 'Dia 2 · Jornada Científica & Indústria',
    time: '14:00 – 17:30',
    title: 'Jornada Científica — Sessão de Pôsteres e Apresentações de Trabalhos',
    speaker: 'Autores de Resumos Expandidos (Graduação) e Trabalhos Completos (Pós-Graduação)',
    location: 'Espaço de Exposições · CIDEC-Sul',
    type: 'posteres',
    description: 'Apresentação e avaliação pelo Comitê Científico dos trabalhos aprovados no V SEBio.',
  },
  {
    id: 'd3-1',
    day: 3,
    dayLabel: 'Dia 3 · Inovação & Encerramento',
    time: '09:00 – 10:30',
    title: 'Palestra: Automação, Controle de Biorreatores e Ciência de Dados em Bioprocessos',
    speaker: 'Pesquisador convidado (a confirmar)',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'palestra',
    description: 'Monitoramento em tempo real, modelagem matemática e inteligência artificial na otimização de cultivos.',
  },
  {
    id: 'd3-2',
    day: 3,
    dayLabel: 'Dia 3 · Inovação & Encerramento',
    time: '10:30 – 12:00',
    title: 'Apresentações Orais de Trabalhos Destaque',
    speaker: 'Trabalhos selecionados pelo Comitê Científico',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'posteres',
    description: 'Exposição dos melhores trabalhos de graduação e pós-graduação submetidos à Jornada Científica.',
  },
  {
    id: 'd3-3',
    day: 3,
    dayLabel: 'Dia 3 · Inovação & Encerramento',
    time: '14:00 – 16:00',
    title: 'Premiação de Destaques e Cerimônia de Encerramento',
    speaker: 'Comissão Organizadora do V SEBio',
    location: 'Auditório Principal · CIDEC-Sul',
    type: 'abertura',
    description: 'Entrega das menções honrosas aos trabalhos destaque e encerramento oficial do simpósio.',
  },
];

export const REGISTRATION_TIERS: RegistrationTier[] = [
  {
    category: 'Ouvintes',
    audience: 'Estudantes de graduação, pós-graduação, professores e profissionais',
    lot1Price: 'R$ 30,00',
    lot2Price: 'R$ 50,00',
    highlights: [
      'Acesso a todas as palestras e mesas-redondas',
      'Certificado oficial de participação emitido pela FURG',
      'Acesso à sessão de pôsteres e espaços de networking',
      'Inscrição realizada diretamente via plataforma SINSC FURG',
    ],
  },
  {
    category: 'Apresentadores de Trabalhos',
    audience: 'Autores com submissão de Resumo Expandido (Graduação) ou Trabalho Completo (Pós)',
    lot1Price: 'R$ 50,00',
    lot2Price: 'R$ 80,00',
    featured: true,
    highlights: [
      'Todos os benefícios da categoria Ouvinte',
      'Direito à submissão e apresentação de 1 trabalho por inscrição',
      'Publicação do trabalho aprovado nos Anais do V SEBio (com ISBN)',
      'Elegibilidade à premiação de Trabalhos Destaque da Jornada Científica',
    ],
  },
];

export const SUBMISSION_DOCUMENTS: SubmissionDocument[] = [
  {
    title: 'Template — Resumo Expandido (Graduação)',
    description:
      'Modelo oficial em formato Word (.doc) com normas e orientações para submissão de resumos expandidos voltados a estudantes de graduação.',
    format: 'DOC · Normas Oficiais',
    url: 'https://sebio.furg.br/images/stories/template-resumo-expandido-iv-sebio.doc',
    category: 'template',
  },
  {
    title: 'Template — Trabalho Completo (Pós-Graduação)',
    description:
      'Modelo oficial em formato Word (.doc) com normas e orientações para submissão de trabalhos completos voltados a estudantes de pós-graduação.',
    format: 'DOC · Normas Oficiais',
    url: 'https://sebio.furg.br/images/stories/template-trabalho-completo-iv-sebio.doc',
    category: 'template',
  },
  {
    title: 'Trabalhos Aceitos em Edições Anteriores (Referência)',
    description:
      'Relação oficial dos trabalhos aceitos para apresentação em edições anteriores do SEBio para consulta de temas e áreas.',
    format: 'PDF · Histórico',
    url: 'https://sebio.furg.br/images/pdf/trabalhos-aceitos-para-apresentacao-no-iii-sebio.pdf',
    category: 'historico',
  },
];

export const PROCEEDINGS_VOLUMES: ProceedingsVolume[] = [
  {
    edition: 'V SEBio',
    year: 2026,
    title: 'Anais da Jornada Científica do V Simpósio de Engenharia Bioquímica e Bioprocessos',
    isbn: 'Em preparação (publicação pós-evento)',
    status: 'em-breve',
    summary:
      'Reunirá todos os resumos expandidos e trabalhos completos aprovados e efetivamente apresentados durante o V SEBio na FURG.',
  },
  {
    edition: 'III SEBio',
    year: 2016,
    title: 'Anais da Jornada Científica do III SEBio',
    isbn: 'ISBN 978-85-7566-45-5',
    status: 'disponivel',
    downloadUrl: 'https://sebio.furg.br/images/stories/anais%20ii%20sebio.pdf',
    summary:
      'Coletânea oficial de trabalhos científicos apresentados na III edição do Simpósio de Engenharia Bioquímica e Bioprocessos (FURG).',
  },
  {
    edition: 'III SEBio — Lista de Aceitos',
    year: 2016,
    title: 'Relação de Trabalhos Aceitos para Apresentação no III SEBio',
    status: 'disponivel',
    downloadUrl: 'https://sebio.furg.br/images/pdf/trabalhos-aceitos-para-apresentacao-no-iii-sebio.pdf',
    summary:
      'Documento oficial com a relação completa de trabalhos aprovados pelo Comitê Científico na terceira edição.',
  },
];

export const COMMITTEE_GROUPS: CommitteeGroup[] = [
  {
    id: 'professores',
    label: 'Professores (Coordenação)',
    description: 'Docentes responsáveis pela coordenação geral e articulação institucional do simpósio.',
    members: [
      'Ana Priscila Centeno da Rosa',
      'Lucielen Oliveira dos Santos',
      'Susan Hartwig Duarte',
    ],
  },
  {
    id: 'cientifico',
    label: 'Comitê Científico',
    description: 'Pesquisadores responsáveis pela avaliação de resumos expandidos, trabalhos completos e premiações.',
    members: [
      'Profª Dra. Ana Priscila Centeno da Rosa',
      'Prof. Dr. Carlos André Veiga Burkert',
      'Profª Dra. Elisângela Martha Radmann',
      'Profª Dra. Jaqueline Garda Buffon',
      'Profª Dra. Janaína Fernandes de Medeiros Burkert',
      'Profª Dra. Lucielen Oliveira dos Santos',
      'Prof. Dr. Jorge Alberto Vieira Costa',
      'Profª Dra. Michele da Rosa Andrade Zimmermann de Souza',
      'Profª Dra. Michele Greque de Morais',
      'Profª Dra. Susan Hartwig Duarte',
      'Profª Dra. Susana Juliano Kalil',
      'Dra. Joana da Costa Ores',
    ],
  },
  {
    id: 'pos-graduandos',
    label: 'Doutorandos e Pós-Doutorandos',
    description: 'Pesquisadores de pós-graduação integrantes da equipe executiva e de apoio técnico-científico.',
    members: [
      'Bárbara Franco Lucas',
      'Belkis Chalup Sulveira Roesler',
      'Bruna da Silva Vaz',
      'Etiele Greque de Morais',
      'Jessica Hartwig Duarte',
      'Joana da Costa Ores',
      'Juliana Moreira',
      'Kricelle Deamici',
      'Suelen Goettems Kuntzler',
    ],
  },
  {
    id: 'estudantes',
    label: 'Estudantes (GTTEB / DAEB)',
    description: 'Discentes de Engenharia Bioquímica responsáveis pela organização operacional, recepção e divulgação.',
    members: [
      'Allana Comitre',
      'Amanda Moraes',
      'Andressa Pivato',
      'Anechelly Taschetto',
      'Bruna Abel',
      'Bruno Roswag',
      'Cláudia Fetter',
      'Duna Mastrantonio',
      'Gabriela Kurowiski',
      'Geraldo Araújo Silva',
      'Jenyfer Conceição',
      'Júlio Mocelin',
      'Kerolin Spagnol',
      'Maluare Cantele',
      'Mariana Martins',
      'Raí Mendes',
      'Raphael Ramiro Castro do Nascimento',
      'Renata Borges',
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'vsebio-identidade',
    edition: 'V SEBio',
    title: 'Identidade Visual Oficial — V SEBio',
    caption: 'Nova marca oficial do V Simpósio de Engenharia Bioquímica e Bioprocessos (FURG).',
    src: './images/logo-vsebio-white.jpg',
    year: 2026,
  },
  {
    id: 'isebio-1',
    edition: 'I SEBio',
    title: 'Palestra — Profª Eliana',
    caption: 'Apresentação técnica no auditório durante o I Simpósio de Engenharia Bioquímica e Bioprocessos.',
    src: './images/galeria/isebio-palestra-eliana.jpg',
    year: 2012,
  },
  {
    id: 'isebio-2',
    edition: 'I SEBio',
    title: 'Palestra — Prof. Juliano',
    caption: 'Sessão de palestras sobre engenharia bioquímica e processos industriais no I SEBio.',
    src: './images/galeria/isebio-palestra-juliano.jpg',
    year: 2012,
  },
  {
    id: 'isebio-3',
    edition: 'I SEBio',
    title: 'Mesa-Redonda — Debate Técnico',
    caption: 'Discussão com docentes e profissionais do setor produtivo sobre desafios em bioprocessos.',
    src: './images/galeria/isebio-mesa-redonda-1.jpg',
    year: 2012,
  },
  {
    id: 'isebio-4',
    edition: 'I SEBio',
    title: 'Mesa-Redonda — Participação do Público',
    caption: 'Interação entre estudantes de graduação, pós-graduação e convidados na FURG.',
    src: './images/galeria/isebio-mesa-redonda-2.jpg',
    year: 2012,
  },
  {
    id: 'isebio-5',
    edition: 'I SEBio',
    title: 'Mesa-Redonda — Prof. Jorge Alberto Vieira Costa',
    caption: 'Contribuição sobre pesquisa em microalgas e biotecnologia aplicada na FURG.',
    src: './images/galeria/isebio-mesa-redonda-jorge.jpg',
    year: 2012,
  },
  {
    id: 'isebio-6',
    edition: 'I SEBio',
    title: 'Mesa-Redonda — Prof. Lúcio',
    caption: 'Debate sobre formação do Engenheiro Bioquímico e integração universidade-indústria.',
    src: './images/galeria/isebio-mesa-redonda-lucio.jpg',
    year: 2012,
  },
  {
    id: 'isebio-7',
    edition: 'I SEBio',
    title: 'Coffee Break e Integração',
    caption: 'Confraternização e troca de experiências entre participantes nos intervalos das sessões.',
    src: './images/galeria/isebio-coffee-break.jpg',
    year: 2012,
  },
  {
    id: 'isebio-8',
    edition: 'I SEBio',
    title: 'Cerimônia de Encerramento',
    caption: 'Encerramento oficial e registro da comunidade acadêmica participante da primeira edição.',
    src: './images/galeria/isebio-encerramento.jpg',
    year: 2012,
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  eventInfo: EVENT_INFO,
  editionsTimeline: EDITIONS_TIMELINE,
  scheduleItems: SCHEDULE_ITEMS,
  registrationTiers: REGISTRATION_TIERS,
  submissionDocuments: SUBMISSION_DOCUMENTS,
  proceedingsVolumes: PROCEEDINGS_VOLUMES,
  committeeGroups: COMMITTEE_GROUPS,
  galleryPhotos: GALLERY_PHOTOS,
};
