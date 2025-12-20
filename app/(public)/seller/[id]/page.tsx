export default function SellerDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">
        Seller Profile: {params.id}
      </h1>
    </div>
  );
}
