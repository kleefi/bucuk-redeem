"use client";

import { useEffect, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  getPaginationRowModel,
  getFilteredRowModel,
  createColumnHelper,
} from "@tanstack/react-table";
import {
  getParticipants,
  updateParticipant,
  deleteParticipant,
} from "@/lib/api/participants";

const columnHelper = createColumnHelper();

export default function GetParticipants() {
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const [globalFilter, setGlobalFilter] = useState("");
  const [data, setData] = useState([]);
  const [sorting, setSorting] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    const { data: participants } = await getParticipants();
    setData(participants || []);
    setIsLoading(false);
  };

  const handleEdit = (row) => {
    setEditingId(row.original.id);
    setForm({ ...row.original });
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    await updateParticipant(editingId, form);
    setEditingId(null);
    fetchData();
  };

  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus data ini?")) {
      await deleteParticipant(id);
      fetchData();
    }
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
    columnHelper.accessor("foto_kode_unik", {
      header: "Foto",
      cell: ({ getValue }) => (
        <img
          src={getValue()}
          alt="kode unik"
          className="h-12 w-12 rounded object-cover"
        />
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
          hour: "2-digit",
          minute: "2-digit",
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
              className="rounded bg-green-500 px-2 py-1 text-white text-sm"
              onClick={handleSave}
            >
              Simpan
            </button>
            <button
              className="rounded bg-gray-400 px-2 py-1 text-white text-sm"
              onClick={() => setEditingId(null)}
            >
              Batal
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button
              className="rounded bg-blue-500 px-2 py-1 text-white text-sm"
              onClick={() => handleEdit(row)}
            >
              Edit
            </button>
            <button
              className="rounded bg-red-500 px-2 py-1 text-white text-sm"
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
    state: { sorting, pagination, globalFilter },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="overflow-x-auto">
      {isLoading ? (
        <p className="text-center text-bold">Loading...</p>
      ) : data.length === 0 ? (
        <p className="text-center text-bold">Data masih kosong</p>
      ) : (
        <>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Cari nama atau email..."
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="w-full max-w-sm rounded border px-3 py-2"
            />
          </div>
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
              {data.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="py-4 text-center text-gray-500"
                  >
                    Tidak ada data peserta.
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.original.id} className="even:bg-gray-50">
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="border px-4 py-2 align-top">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
          <div className="mt-4 flex items-center gap-[10px] justify-center text-sm">
            <button
              className="rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </button>

            <span>
              Halaman {table.getState().pagination.pageIndex + 1} dari{" "}
              {table.getPageCount()}
            </span>

            <button
              className="rounded bg-gray-200 px-3 py-1 hover:bg-gray-300"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
