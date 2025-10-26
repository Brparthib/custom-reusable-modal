import { useState } from "react";
import Modal from "./components/Modal";
import CreateForm from "./components/CreateForm";
import UpdateForm from "./components/UpdateForm";

interface User {
  id: number;
  name: string;
  email: string;
}

const App = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"create" | "update">("create");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleCreate = (data: { name: string; email: string }) => {
    const newUser: User = { id: users.length + 1, ...data };
    setUsers([...users, newUser]);
    setIsModalOpen(false);
  };

  const handleUpdate = (data: User) => {
    const updatedUsers = users.map((user) =>
      user.id === data.id ? data : user
    );
    setUsers(updatedUsers);
    setIsModalOpen(false);
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-5">Custom Modal Example</h1>

      <div className="flex gap-3 mb-5">
        <button
          onClick={() => {
            setModalType("create");
            setIsModalOpen(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create User
        </button>
      </div>

      {/* Table */}
      <table className="w-full border-collapse border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">ID</th>
            <th className="border px-3 py-2">Name</th>
            <th className="border px-3 py-2">Email</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: User) => (
            <tr key={user.id}>
              <td className="border px-3 py-2">{user.id}</td>
              <td className="border px-3 py-2">{user.name}</td>
              <td className="border px-3 py-2">{user.email}</td>
              <td className="border px-3 py-2">
                <button
                  onClick={() => {
                    setModalType("update");
                    setIsModalOpen(true);
                    setSelectedUser(user);
                  }}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Edit User
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalType === "create" ? "Create User" : "Update User"}
      >
        {modalType === "create" ? (
          <CreateForm onSubmit={handleCreate} />
        ) : (
          <UpdateForm onSubmit={handleUpdate} existingData={selectedUser} />
        )}
      </Modal>
    </div>
  );
};

export default App;
