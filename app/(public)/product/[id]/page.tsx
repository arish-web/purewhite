export default function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">
        Product ID: {params.id}
      </h1>
    </div>
  );
}
