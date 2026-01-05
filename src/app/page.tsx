import Link from "next/link";
import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <main className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">Welcome to My App</h1>
        <p className="mt-4 text-lg text-gray-600">
          A Next.js app with authentication
        </p>

        <div className="mt-8 flex gap-4">
          {session?.user ? (
            <Link
              href="/dashboard"
              className="rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="rounded-md border border-gray-300 bg-white px-6 py-3 text-gray-700 hover:bg-gray-50"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
