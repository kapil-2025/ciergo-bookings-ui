export type ServiceType = 'flight' | 'accommodation' | 'transportation' | 'package';
export type PaymentStatus = 'Paid' | 'Partially Paid' | 'Pending';

export type Owner = {
  initials: string;
  /** Accent colour used for the avatar ring + initials */
  color: string;
};

export type Booking = {
  id: string;
  leadPax: string;
  travelStart: string;
  travelEnd: string;
  service: ServiceType;
  /** Destination shown above the package chip (packages only) */
  destination?: string;
  packageName?: string;
  paymentStatus: PaymentStatus;
  amount: string;
  /** "give" = money going out (red), "get" = money coming in (green) */
  direction: 'give' | 'get';
  owner: Owner;
  openTasks: number;
};

const YM: Owner = { initials: 'YM', color: '#FF2D55' };
const AK: Owner = { initials: 'AK', color: '#AF52DE' };

export const BOOKINGS: Booking[] = [
  { id: 'OS-ABC12', leadPax: 'Anand Mishra', travelStart: '05 Mar ‘26', travelEnd: '25 Mar ‘26', service: 'flight', paymentStatus: 'Paid', amount: '24,580.00', direction: 'give', owner: YM, openTasks: 1 },
  { id: 'OS-ABC13', leadPax: 'Sumit Jha', travelStart: '05 Mar ‘26', travelEnd: '25 Mar ‘26', service: 'accommodation', paymentStatus: 'Partially Paid', amount: '24,580.00', direction: 'give', owner: YM, openTasks: 1 },
  { id: 'LS-ABC12', leadPax: 'Anand Mishra', travelStart: '05 Mar ‘26', travelEnd: '25 Mar ‘26', service: 'package', destination: 'UAE', packageName: 'Explore UAE', paymentStatus: 'Pending', amount: '24,580.00', direction: 'get', owner: AK, openTasks: 1 },
  { id: 'OS-ABC14', leadPax: 'Zaheer', travelStart: '05 Mar ‘26', travelEnd: '25 Mar ‘26', service: 'transportation', paymentStatus: 'Pending', amount: '24,580.00', direction: 'get', owner: YM, openTasks: 1 },
  { id: 'OS-ABC15', leadPax: 'Gaurav Kapoor', travelStart: '05 Mar ‘26', travelEnd: '25 Mar ‘26', service: 'flight', paymentStatus: 'Paid', amount: '24,580.00', direction: 'give', owner: YM, openTasks: 0 },
  { id: 'OS-ABC16', leadPax: 'Shirish Pandey', travelStart: '05 Mar ‘26', travelEnd: '25 Mar ‘26', service: 'flight', paymentStatus: 'Pending', amount: '24,580.00', direction: 'give', owner: YM, openTasks: 1 },
];

export const TOTAL_BOOKINGS = 78;

export const SUMMARY = {
  net: '4,870',
  youGive: '70,580',
  youGet: '75,450',
};
