export interface FormValue {
  email: string;
  password: string;
}
export interface SubmittedPayload extends FormValue {
  submittedAt: number;
}

export type Status = 'idle' | 'submitting' | 'success' | 'error';
