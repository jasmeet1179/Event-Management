export default function AuthCard({ title, children, footer }) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4 py-8 text-slate-900">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
        {children}
        <p className="mt-6 text-sm text-slate-600">{footer}</p>
      </div>
    </main>
  );
}