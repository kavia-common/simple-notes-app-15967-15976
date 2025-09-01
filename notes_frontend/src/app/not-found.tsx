export default function NotFound() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center" style={{ backgroundColor: "#f8fafc", color: "#0f172a" }}>
      <div className="text-center px-6">
        <h1 className="text-2xl font-semibold mb-2">Page not found</h1>
        <p className="text-sm text-slate-600">The page you are looking for doesn’t exist.</p>
      </div>
    </main>
  );
}
