import { BookingsScreen } from '@/components/bookings/BookingsScreen';

type PageProps = { searchParams: Promise<{ booking?: string }> };

export default async function PayOutPage({ searchParams }: PageProps) {
  const { booking } = await searchParams;
  return <BookingsScreen panel="pay-out" panelBookingId={booking ?? 'OS-ABC12'} />;
}
