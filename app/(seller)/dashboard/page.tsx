// export default function SellerDashboard() {
//   return <h1>Seller Dashboard</h1>;
// }

export default function SellerDashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Seller Dashboard</h1>
        <p className="text-gray-600">
          Overview of today’s milk sales and deliveries
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard
          title="Milk Sold Today"
          value="120 Liters"
        />
        <DashboardCard
          title="Today’s Revenue"
          value="₹6,000"
        />
        <DashboardCard
          title="Active Customers"
          value="48"
        />
      </div>

      {/* Today's Deliveries */}
      <div className="bg-white rounded-lg shadow p-4">
        <h2 className="text-lg font-semibold mb-4">
          Today’s Deliveries
        </h2>

        <table className="w-full text-sm">
          <thead className="text-left text-gray-500 border-b">
            <tr>
              <th className="py-2">Customer</th>
              <th>Quantity</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-2">Ramesh</td>
              <td>2 L</td>
              <td>Cow</td>
              <td className="text-green-600">Delivered</td>
            </tr>
            <tr className="border-b">
              <td className="py-2">Suresh</td>
              <td>1.5 L</td>
              <td>Buffalo</td>
              <td className="text-yellow-600">Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* Reusable card */
function DashboardCard({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}

