import type { UserInterface } from './user.types';

export interface CompanyInterface {
  id: string;
  name: string;
  website?: string;
  description?: string;
  owner?: UserInterface;
}
