
export interface LessonPlan {
  title: string;
  indicators: string[];
  learningModel: string;
  characterAssessment: string;
  assessmentType: string;
  openingActivities: string[];
  coreActivities: string[];
  closingActivities: string[];
  equipment: string[];
  learningResources: string[];
}

export interface GenerationState {
  loading: boolean;
  error: string | null;
  result: LessonPlan | null;
}

export interface FormInput {
  topic: string;
  subject: string;
  grade: string;
  learningModel: string;
  additionalContext: string;
  language: 'id' | 'en';
}
