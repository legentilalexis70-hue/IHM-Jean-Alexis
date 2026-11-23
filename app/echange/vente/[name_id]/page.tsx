import AlimentsParNom from '@/app/ui/aliments-par-nom';

export const dynamic = 'force-dynamic';

export default async function Page({
  params,
}: {
  params: Promise<{ name_id: string }>;
}) {
  const { name_id } = await params;
  return <AlimentsParNom nameId={name_id} />;
}
