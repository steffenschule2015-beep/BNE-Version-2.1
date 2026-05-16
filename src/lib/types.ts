export type ResultType = 'idea' | 'starter' | 'concept';

export type LessonDuration = '45' | '90' | '135' | '180' | 'custom';

export interface LearningField {
  id: string;
  number: number;
  title: string;
  year: '1. Ausbildungsjahr' | '2. Ausbildungsjahr' | '3. Ausbildungsjahr';
  hours: number;
  summary: string;
  kmkReference: string;
  curriculumReference: string;
  bneHooks: string[];
  suggestedSdgIds: number[];
  keywords: string[];
}

export interface SDG {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
  iconPath: string;
}

export interface GeneratedSection {
  heading: string;
  content: string | string[];
}

export interface LessonPlanRow {
  phase: string;
  time: string;
  content: string;
  teacherAction: string;
  studentAction: string;
  socialForm: string;
  media: string;
  comment: string;
}

export interface GeneratedSuggestion {
  type: ResultType;
  title: string;
  plainText: string;
  sections: GeneratedSection[];
  tableRows?: LessonPlanRow[];
  afterTableSections?: GeneratedSection[];
}

export interface FormState {
  learningFieldId: string;
  resultType: ResultType;
  selectedSdgIds: number[];
  duration: LessonDuration;
  customDuration: string;
  trainingYear: string;
  level: string;
  socialForm: string;
  bneFocus: string;
  practiceContext: string;
  method: string;
  outputFormat: string;
  teacherNotes: string;
  uploadedFiles: string[];
  sourceLinks: string[];
}
