
export interface Rule {
  id: string;
  text: string;
}

export interface Playbook {
  id: string;
  name: string;
  description: string;
  rules: Rule[];
  riskRules: Rule[];
  disciplineScore: number;
}

export interface TranscriptionResult {
  text: string;
  analysis?: string;
}

export interface ImageAnalysisResult {
  summary: string;
  conformance: string;
  suggestions: string[];
}
