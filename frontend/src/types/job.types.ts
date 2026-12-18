import type { CompanyInterface } from './company.types';
import type { UserInterface } from './user.types';

export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERNSHIP';

export interface JobInterface {
  id: string;
  title: string;
  description?: string;
  location?: string;
  employmentType?: EmploymentType;
  category?: string;
  salaryRange?: string;
  company?: CompanyInterface;
  employer?: UserInterface;
  status?: 'OPENED' | 'CLOSED';
  createdAt?: string;
}
