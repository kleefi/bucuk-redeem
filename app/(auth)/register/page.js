import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="w-full max-w-md">
      <h2 className="mb-6 text-center text-3xl font-bold text-gray-800">
        Register
      </h2>

      <form id="register-form" className="space-y-5">
        <div>
          <label
            HTMLfor="name"
            className="mb-2 block font-semibold text-gray-700"
          >
            Full Name
          </label>
          <input
            id="full_name"
            type="text"
            placeholder="John Doe"
            required=""
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            HTMLfor="username"
            className="mb-2 block font-semibold text-gray-700"
          >
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="johndoe123"
            required=""
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            HTMLfor="email"
            className="mb-2 block font-semibold text-gray-700"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="user@example.com"
            required=""
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            HTMLfor="password"
            className="mb-2 block font-semibold text-gray-700"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            required=""
            className="w-full rounded-lg border border-gray-300 px-4 py-3 transition focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-gradient-to-r from-indigo-600 to-teal-500 py-3 font-semibold text-white shadow-md transition hover:from-indigo-700 hover:to-teal-600"
        >
          Create Account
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
