export default async function loginPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  await params;
  return <div>{id}</div>;
}
