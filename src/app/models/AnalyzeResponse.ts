import { ClaimResult } from './ClaimResult';

export interface AnalysisResponse {
  inputType: string;
  claims: ClaimResult[];
}
