export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1> */}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Product Management
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage products, inventory, and visibility.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm transition-all hover:shadow-md">
          <p className="text-sm font-medium text-gray-500">Total Revenue</p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mt-2">
            $0.00
          </h2>

          <p className="text-xs font-medium text-green-600 mt-3">
            ↑ 0% from last month
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm transition-all hover:shadow-md">
          <p className="text-sm font-medium text-gray-500">Active Orders</p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mt-2">
            0
          </h2>

          <p className="text-xs font-medium text-green-600 mt-3">
            Processing now
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm transition-all hover:shadow-md">
          <p className="text-sm font-medium text-gray-500">Total Customers</p>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mt-2">
            0
          </h2>

          <p className="text-xs font-medium text-blue-600 mt-3">
            Growing steadily
          </p>
        </div>
      </div>
    </div>
  );
}
