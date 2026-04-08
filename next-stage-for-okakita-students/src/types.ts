export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  translation: string;
  onePoint: string;
}

export interface Chapter {
  id: string;
  title: string;
  questions: Question[];
}
