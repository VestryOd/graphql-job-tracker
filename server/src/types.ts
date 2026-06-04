// TypeScript mirror of the GraphQL schema — keep in sync manually for now.
// (Code Generator will automate this later.)

export type ApplicationStatus = 'APPLIED' | 'INTERVIEW' | 'OFFER' | 'REJECTED';

export interface Application {
  id: string;
  company: string;
  position: string;
  status: ApplicationStatus;
  createdAt: string; // ISO 8601
}
