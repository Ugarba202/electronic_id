export default function Users() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">Users</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>Name</th>
            <th>Matric</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Usman Umar</td>
            <td>U20CS1234</td>
            <td>Active</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}