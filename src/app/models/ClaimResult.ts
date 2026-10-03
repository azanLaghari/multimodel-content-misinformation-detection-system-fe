import { EvidenceItem } from './EvidenceItem';

export interface ClaimResult {
  claim: string;
  verdict: string;
  confidence: number;
  evidence: EvidenceItem[];
}
