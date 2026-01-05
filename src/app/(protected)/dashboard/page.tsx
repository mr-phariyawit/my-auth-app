import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { logout } from "@/actions/auth";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <h1 className="text-xl font-bold">My App</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">
                {session.user.email}
              </span>
              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
                >
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-lg bg-white p-6 shadow">
          <h2 className="text-lg font-medium">
            Welcome, {session.user.name || "User"}!
          </h2>
          <p className="mt-2 text-gray-600">
            You are now logged in. This is your protected dashboard.
          </p>

          <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700">
              Your Profile Info:
            </h3>
            <dl className="mt-2 divide-y divide-gray-100">
              <div className="flex justify-between py-2">
                <dt className="text-sm text-gray-500">Name</dt>
                <dd className="text-sm text-gray-900">
                  {session.user.name || "Not set"}
                </dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-sm text-gray-500">Email</dt>
                <dd className="text-sm text-gray-900">{session.user.email}</dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}
