export interface SessionInfo {
  authenticated: boolean;
  userId?: string;
  roles?: string[];
  tokenExp?: string; // ISO
}

export type AuthState =
  | { status: 'unknown' }
  | { status: 'authenticated'; userId: string; roles: string[]; exp?: Date }
  | { status: 'unauthenticated' };
