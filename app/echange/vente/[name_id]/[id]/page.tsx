import ReservationPage from '@/app/ui/reservation-page';

export const dynamic = 'force-dynamic';

export default async function Page({
  params,
}: {
  params: Promise<{ name_id: string; id: string }>;
}) {
  const { name_id, id } = await params;
  return <ReservationPage id={Number(id)} nameId={name_id} />;
}
