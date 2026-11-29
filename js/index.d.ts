export type SaIdFailure = 'format' | 'date_of_birth' | 'citizenship' | 'checksum';

export interface SaIdResult {
  valid: boolean;
  /** Why the number failed, or null when it passed. */
  reason: SaIdFailure | null;
  /** ISO date (YYYY-MM-DD) read from the first six digits. */
  dateOfBirth: string | null;
  age: number | null;
  gender: 'female' | 'male' | null;
  citizenship: 'citizen' | 'permanent_resident' | 'refugee' | null;
}

export function validateSaId(input: string, options?: { today?: Date }): SaIdResult;
export function isValidSaId(input: string, options?: { today?: Date }): boolean;
