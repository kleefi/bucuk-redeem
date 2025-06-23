"use client";
import Link from "next/link";
import { useState } from "react";
import { signUp } from "@/lib/api/auth";
import toast from "react-hot-toast";

export default function RegisterForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await signUp(email, password, fullName, username);
      toast.success("Pendaftaran berhasil! Cek email untuk verifikasi.");
      setEmail("");
      setPassword("");
      setFullName("");
      setUsername("");
    } catch (err) {
      toast.error(err.message || "Gagal mendaftar.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
        Register
      </h2>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label
            htmlFor="name"
            className="mb-2 block font-semibold text-gray-700"
          >
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="John Doe"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="username"
            className="mb-2 block font-semibold text-gray-700"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="johndoe123"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-semibold text-gray-700"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-2 block font-semibold text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full cursor-pointer rounded-lg py-3 font-semibold text-white shadow-md transition 
            ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-600 to-teal-500 hover:from-indigo-700 hover:to-teal-600"
            }`}
        >
          {isSubmitting ? "Memproses..." : "Sign up"}
        </button>
      </form>

      <p className="mt-6 text-center text-gray-600">
        <span>Already have an account? </span>
        <Link
          href="/login"
          className="font-semibold text-indigo-600 hover:underline"
        >
          Log In
        </Link>
      </p>
    </div>
  );
}
