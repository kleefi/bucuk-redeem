"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getUser, updateUser } from "@/lib/api/users";

export default function EditUserPage({ params }) {
  const { id } = use(params); // ⬅️ Ini yang wajib di Next.js 15
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    getUser(id).then(setUser);
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      name: e.target.name.value,
      email: e.target.email.value,
    };

    try {
      await updateUser(id, payload);
      router.push(`/users/${id}`);
    } catch (err) {
      alert("Gagal update!");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <p>Loading user...</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label>Nama:</label>
        <input
          type="text"
          name="name"
          defaultValue={user.name}
          className="border p-2"
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          defaultValue={user.email}
          className="border p-2"
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        disabled={loading}
      >
        {loading ? "Updating..." : "Update"}
      </button>
    </form>
  );
}
