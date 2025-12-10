import React from "react";
import { useNavigate } from "react-router";
import { Pencil, Trash2 } from "lucide-react";

export function UserTable({ users, onDelete }) {
    const navigate = useNavigate();

    const handleEdit = (userId) => {
        navigate(`/users/edit/${userId}`);
    };

    const handleDelete = (user) => {
        if (window.confirm(`Are you sure you want to delete user "${user.username}"?`)) {
            if (onDelete) {
                onDelete(user);
            }
        }
    };

    return (
        <div className="overflow-x-auto rounded-md border dark:border-gray-700">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-200 dark:bg-gray-700">
                        <th className="p-3 text-left text-sm font-medium">Name</th>
                        <th className="p-3 text-left text-sm font-medium hidden sm:table-cell">Email</th>
                        <th className="p-3 text-left text-sm font-medium">Role</th>
                        <th className="p-3 text-center text-sm font-medium">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users && users.length > 0 ? (
                        users.map((u) => (
                            <tr
                                key={u._id}
                                className="border-b dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                                <td className="p-3 text-sm">{u.username}</td>
                                <td className="p-3 text-sm hidden sm:table-cell">{u.email}</td>
                                <td className="p-3 text-sm">
                                    <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                        {u.role}
                                    </span>
                                </td>
                                <td className="p-3">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => handleEdit(u._id)}
                                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
                                            title="Edit user"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(u)}
                                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                                            title="Delete user"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr> 
                        ))
                        ) : (
                        <tr>
                            <td colSpan={4} className="p-4 text-center text-sm text-muted-foreground">
                                No users found.
                            </td>
                        </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    );
}