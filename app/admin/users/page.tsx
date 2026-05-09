"use client";

import React, { useState, useEffect } from "react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/api/admin/users", {
          credentials: "include",
        });
        const text = await res.text();

        let data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          console.error("Invalid JSON response:", text);
          throw new Error("Server returned invalid response");
        }

        console.log("ADMIN USERS API RESPONSE:", data);

        if (!res.ok) {
          throw new Error(data.error || "Failed to fetch users");
        }

        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        alert("Failed to load users");
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ userId, isActive: !currentStatus }),
      });
      if (res.ok) {
        setUsers(
          users.map((u: any) =>
            u._id === userId ? { ...u, isActive: !currentStatus } : u,
          ),
        );
      }
    } catch (err) {
      alert("Failed to update user status");
    }
  };

  const deleteUser = async (userId: string) => {
    if (!confirm("Are you sure you want to soft-delete this user?")) return;
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      });
      if (res.ok) {
        setUsers(users.filter((u: any) => u._id !== userId));
      }
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  if (loading) return <div className="text-center py-10">Loading users...</div>;

  return (
    <div className="space-y-6">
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
      <h1 className="text-3xl font-bold mb-8">User Management</h1>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="p-4 font-semibold text-gray-600">Name</th>
                <th className="p-4 font-semibold text-gray-600">Email</th>
                <th className="p-4 font-semibold text-gray-600">Role</th>
                <th className="p-4 font-semibold text-gray-600">Status</th>
                <th className="p-4 font-semibold text-gray-600 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(users) &&
                users.map((user: any) => (
                  <tr
                    key={user._id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-4 font-medium">{user.name}</td>
                    <td className="p-4 text-gray-500">{user.email}</td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-bold px-2 py-1 rounded-full ${user.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}
                      >
                        {user.role.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`text-xs font-medium ${
                          user.deletedAt
                            ? "text-gray-500"
                            : user.isActive
                              ? "text-green-600"
                              : "text-red-600"
                        }`}
                      >
                        {user.deletedAt
                          ? "Deleted"
                          : user.isActive
                            ? "Active"
                            : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() =>
                            toggleUserStatus(user._id, user.isActive)
                          }
                          className="text-xs bg-gray-100 px-3 py-1 rounded-lg hover:bg-gray-200"
                        >
                          Toggle Status
                        </button>
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded-lg hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
