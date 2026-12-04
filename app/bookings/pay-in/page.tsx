import { BookingsScreen } from '@/components/bookings/BookingsScreen';

type PageProps = { searchParams: Promise<{ booking?: string }> };

export default async function PayInPage({ searchParams }: PageProps) {
  const { booking } = await searchParams;
  return <BookingsScreen panel="pay-in" panelBookingId={booking ?? 'OS-ABC12'} />;
}
