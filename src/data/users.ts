import type { User } from '@/types';
import { isoDay } from './helpers';

export const demoUser: User = {
  id: 'u-1',
  name: 'Rizky Pratama',
  email: 'rizky@motocare.id',
  phone: '0812-3456-7890',
  role: 'CUSTOMER',
  defaultBranchId: 'br-jkt',
  memberSince: isoDay(-420),
};
