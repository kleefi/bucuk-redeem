"use client";

import { useEffect, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
} from "@tanstack/react-table";
import { getContacts, deleteContact, updateContact } from "@/lib/api/contact";

const columnHelper = createColumnHelper();

export default function GetContact() {
  const [data, setData] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: contacts } = await getContacts();
    setData(contacts || []);
  };

  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus kontak ini?")) {
      await deleteContact(id);
      fetchData();
    }
  };

  const handleEdit = (row) => {
    setEditingId(row.id);
    setForm(row);
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    await updateContact(editingId, form);
    setEditingId(null);
    fetchData();
  };

  const columns = [
    columnHelper.accessor("fullname", {
      header: "Nama",
      cell: ({ row, getValue }) =>
        row.original.id === editingId ? (
          <input
            className="w-full rounded border px-2 py-1"
            value={form.fullname}
            onChange={(e) => handleChange("fullname", e.target.value)}
          />
        ) : (
          getValue()
        ),
    }),
    columnHelper.accessor("email", {
      header: "Email",
      cell: ({ row, getValue }) =>
        row.original.id === editingId ? (
          <input
            className="w-full rounded border px-2 py-1"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        ) : (
          getValue()
        ),
    }),
    columnHelper.accessor("phone", {
      header: "Telepon",
      cell: ({ row, getValue }) =>
        row.original.id === editingId ? (
          <input
            className="w-full rounded border px-2 py-1"
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
        ) : (
          getValue()
        ),
    }),
    columnHelper.accessor("category", {
      header: "Kategori",
      cell: ({ row, getValue }) =>
        row.original.id === editingId ? (
          <input
            className="w-full rounded border px-2 py-1"
            value={form.category}
            onChange={(e) => handleChange("category", e.target.value)}
          />
        ) : (
          getValue()
        ),
    }),
    columnHelper.accessor("message", {
      header: "Pesan",
      cell: ({ row, getValue }) =>
        row.original.id === editingId ? (
          <textarea
            className="w-full rounded border px-2 py-1"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
          />
        ) : (
          getValue()
        ),
    }),
    columnHelper.accessor("created_at", {
      header: "Waktu",
      cell: ({ getValue }) => {
        const date = new Date(getValue());
        return date.toLocaleString("id-ID", {
          timeZone: "Asia/Jakarta",
          day: "2-digit",
          month: "long",
          year: "numeric",
        });
      },
    }),
    columnHelper.display({
      id: "actions",
      header: "Aksi",
      cell: ({ row }) =>
        row.original.id === editingId ? (
          <div className="flex gap-2">
            <button
              className="rounded bg-green-500 px-2 py-1 text-white hover:bg-green-600 text-sm"
              onClick={handleSave}
            >
              Simpan
            </button>
            <button
              className="rounded bg-gray-400 px-2 py-1 text-white hover:bg-gray-500 text-sm"
              onClick={() => setEditingId(null)}
            >
              Batal
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              className="rounded bg-blue-500 px-2 py-1 text-white hover:bg-blue-600 text-sm"
              onClick={() => handleEdit(row.original)}
            >
              Edit
            </button>
            <button
              className="rounded bg-red-500 px-2 py-1 text-white hover:bg-red-600 text-sm"
              onClick={() => handleDelete(row.original.id)}
            >
              Hapus
            </button>
          </div>
        ),
    }),
  ];

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse border text-sm">
        <thead className="bg-gray-100">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="border px-4 py-2 text-left"
                  onClick={header.column.getToggleSortingHandler?.()}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                  {header.column.getIsSorted() === "asc"
                    ? " 🔼"
                    : header.column.getIsSorted() === "desc"
                    ? " 🔽"
                    : ""}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="even:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="border px-4 py-2 align-top">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {data.length === 0 && (
        <div className="mt-4 text-center text-gray-500">
          Tidak ada data kontak.
        </div>
      )}
    </div>
  );
}
