export type PageId =
  | 'home'
  | 'cronograma'
  | 'inscricoes'
  | 'jornada'
  | 'anais'
  | 'comissao'
  | 'galeria'
  | 'contato'
  | 'acesso';

export type ActivityType =
  | 'abertura'
  | 'palestra'
  | 'mesa-redonda'
  | 'minicurso'
  | 'posteres'
  | 'intervalo';

export interface ScheduleActivity {
  id: string;
  day: number;
  dayLabel: string;
  time: string;
  title: string;
  speaker?: string;
  location: string;
  type: ActivityType;
  description: string;
}

export interface RegistrationTier {
  category: string;
  audience: string;
  lot1Price: string;
  lot2Price: string;
  highlights: string[];
  featured?: boolean;
}

export interface SubmissionDocument {
  title: string;
  description: string;
  format: string;
  url: string;
  category: 'template' | 'normas' | 'historico';
}

export interface ProceedingsVolume {
  edition: string;
  year: number;
  title: string;
  isbn?: string;
  status: 'disponivel' | 'em-breve';
  downloadUrl?: string;
  summary: string;
}

export interface CommitteeGroup {
  id: string;
  label: string;
  description: string;
  members: string[];
}

export interface GalleryPhoto {
  id: string;
  edition: 'I SEBio' | 'III SEBio' | 'V SEBio';
  title: string;
  caption: string;
  src: string;
  year: number;
}

export interface EditionMilestone {
  edition: string;
  year: string;
  highlight: string;
  current?: boolean;
}

export interface AuthSession {
  username: string;
  name: string;
  role: 'Participante' | 'Comissão Organizadora';
  remember: boolean;
  loggedAt: string;
}
