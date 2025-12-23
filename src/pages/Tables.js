// import { useState } from "react";

// const initialUsers = [
//   { id: 1, name: "Arjun", role: "User", tickets: 3 },
//   { id: 2, name: "Sneha", role: "Admin", tickets: 10 },
//   { id: 3, name: "Rahul", role: "User", tickets: 1 },
// ];

// export default function Tables() {
//   const [users, setUsers] = useState(initialUsers);
//   const [filter, setFilter] = useState("");
//   const [page, setPage] = useState(1);

//   const perPage = 2;

//   const filtered = users.filter((u) =>
//     u.name.toLowerCase().includes(filter.toLowerCase())
//   );

//   const paginated = filtered.slice(
//     (page - 1) * perPage,
//     page * perPage
//   );

//   const deleteUser = (id) => {
//     setUsers(users.filter((u) => u.id !== id));
//   };

//   return (
//     <>
//       <h2 className="text-2xl font-bold mb-6">🎬 User Management</h2>

//       {/* Filter */}
//       <input
//         className="mb-4 p-2 border rounded w-64"
//         placeholder="Search users..."
//         value={filter}
//         onChange={(e) => setFilter(e.target.value)}
//       />

//       {/* Table */}
//       <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
//         <table className="w-full">
//           <thead className="bg-gray-100 dark:bg-gray-700">
//             <tr>
//               <th className="p-3 text-left">Seat</th>
//               <th className="p-3 text-left">Name</th>
//               <th className="p-3 text-left">Role</th>
//               <th className="p-3 text-left">Tickets</th>
//               <th className="p-3 text-left">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginated.map((u, i) => (
//               <tr
//                 key={u.id}
//                 className="border-t hover:bg-yellow-50 dark:hover:bg-gray-700"
//               >
//                 <td className="p-3">🎟 Row {i + 1}</td>
//                 <td className="p-3">{u.name}</td>
//                 <td className="p-3">{u.role}</td>
//                 <td className="p-3">{u.tickets}</td>
//                 <td className="p-3">
//                   <button
//                     onClick={() => deleteUser(u.id)}
//                     className="text-red-500"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="flex gap-4 mt-4">
//         <button
//           disabled={page === 1}
//           onClick={() => setPage(page - 1)}
//           className="px-3 py-1 bg-gray-300 rounded"
//         >
//           Prev
//         </button>
//         <button
//           disabled={page * perPage >= filtered.length}
//           onClick={() => setPage(page + 1)}
//           className="px-3 py-1 bg-gray-300 rounded"
//         >
//           Next
//         </button>
//       </div>
//     </>
//   );
// }




import { useState } from "react";

const initialUsers = [
  { id: 1, name: "Arjun", role: "User", tickets: 3 },
  { id: 2, name: "Sneha", role: "Admin", tickets: 10 },
  { id: 3, name: "Rahul", role: "User", tickets: 1 },
];

export default function Tables() {
  const [users, setUsers] = useState(initialUsers);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);

  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ name: "", role: "User", tickets: "" });

  const perPage = 2;

  // FILTER
  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(filter.toLowerCase())
  );

  // PAGINATION
  const paginated = filtered.slice(
    (page - 1) * perPage,
    page * perPage
  );

  // DELETE
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // OPEN ADD MODAL
  const openAdd = () => {
    setEditingUser(null);
    setForm({ name: "", role: "User", tickets: "" });
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const openEdit = (user) => {
    setEditingUser(user);
    setForm(user);
    setShowModal(true);
  };

  // SAVE (ADD / EDIT)
  const saveUser = () => {
    if (editingUser) {
      setUsers(
        users.map((u) => (u.id === editingUser.id ? form : u))
      );
    } else {
      setUsers([
        ...users,
        { ...form, id: Date.now(), tickets: Number(form.tickets) },
      ]);
    }
    setShowModal(false);
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">🎬 User Management</h2>

      {/* TOP BAR */}
      <div className="flex justify-between mb-4">
        <input
          className="p-2 border rounded w-64"
          placeholder="Search users..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        <button
          onClick={openAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add User
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3 text-left">Seat</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Tickets</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((u, i) => (
              <tr
                key={u.id}
                className="border-t hover:bg-yellow-50 dark:hover:bg-gray-700"
              >
                <td className="p-3">🎟 Row {i + 1}</td>
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.role}</td>
                <td className="p-3">{u.tickets}</td>
                <td className="p-3 space-x-2">
                  <button
                    onClick={() => openEdit(u)}
                    className="text-blue-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteUser(u.id)}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex gap-4 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <button
          disabled={page * perPage >= filtered.length}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded w-96">
            <h3 className="text-xl font-bold mb-4">
              {editingUser ? "Edit User" : "Add User"}
            </h3>

            <input
              className="w-full mb-3 p-2 border rounded"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <select
              className="w-full mb-3 p-2 border rounded"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
            >
              <option>User</option>
              <option>Admin</option>
            </select>

            <input
              type="number"
              className="w-full mb-4 p-2 border rounded"
              placeholder="Tickets"
              value={form.tickets}
              onChange={(e) =>
                setForm({ ...form, tickets: e.target.value })
              }
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>
              <button
                onClick={saveUser}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
