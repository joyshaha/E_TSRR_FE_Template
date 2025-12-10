import React, { useState } from "react";
import { UserTable } from "../components/users/UserTable";
import { Plus } from "lucide-react";
import { useGetUsersQuery, useDeleteUserMutation } from "@/features/user/userApi";
import { useNavigate } from "react-router";


function Users() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const { data: users, isLoading, isSuccess, isError, error } = useGetUsersQuery();
  const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();

  const filtered = users?.users.filter(
    (u) =>
      u.username.toLowerCase().includes(search.toLowerCase()) &&
      (roleFilter === "all" || u.role === roleFilter)
  );

  const handleAddUser = () => {
    navigate("/users/add");
  };

  const handleDeleteUser = async (user) => {
    try {
      await deleteUser(user._id).unwrap();
      alert("User deleted successfully!");
    } catch (error) {
      console.error("Error deleting user:", error);
      alert(`Error: ${error?.data?.message || "Failed to delete user"}`);
    }
  };
    
  return (
    <div className="container mx-auto py-4 px-4 sm:py-6 sm:px-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Users</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Manage your user accounts
          </p>
        </div>
        <button onClick={handleAddUser} className="w-full sm:w-auto bg-gray-500 hover:bg-gray-600 text-white p-2 rounded">
          <div className="flex items-center justify-center">
            <Plus className="mr-2 h-4 w-4" />
            Add User
          </div>
        </button>
      </div>
      <div className="mb-4">
        {isLoading && <p>Loading...</p>}
        {isError && <p className="text-sm text-center text-red-500">Error: {error.message}</p>}
        {isSuccess && (
          <p className="text-sm sm:text-base text-muted-foreground">
            <span>Total Number of Users: </span>
            <span className="font-semibold">{users?.count}</span>
          </p>
        )}
      </div>
      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-4 rounded-lg">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700"
        />

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700"
        >
          <option value="all">All Roles</option>
          <option value="Admin">admin</option>
          <option value="User">user</option>
          <option value="Manager">manager</option>
        </select>
      </div>

      {/* Table */}
      {isSuccess && <UserTable users={filtered} onDelete={handleDeleteUser} />}
    </div>
  );
}

export default Users;
