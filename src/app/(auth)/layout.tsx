import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="text-2xl font-bold text-[var(--primary)]"
          >
            Talents
          </Link>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-white p-8 shadow-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
