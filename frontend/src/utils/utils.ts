import type { EmploymentType } from '../types/job.types';
import type { UserInterface } from '../types/user.types';

export const getCurrentUser = (): UserInterface | null => {
  return null;
  return {
    id: '',
    name: 'asd',
    email: 'asdfa',
    role: 'CANDIDATE',
  };
};

export const formatDateIST = (timestamp: string): string => {
  const date = new Date(Number(timestamp));

  const formattedDate = date.toLocaleString('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  return formattedDate.replace(',', '').toUpperCase();
};

export const jobType = (type: EmploymentType): string => {
  const jobTypes: Record<EmploymentType, string> = {
    FULL_TIME: 'Full Time',
    PART_TIME: 'Part Time',
    CONTRACT: 'Contract',
    INTERNSHIP: 'Internship',
  };

  return jobTypes[type];
};
