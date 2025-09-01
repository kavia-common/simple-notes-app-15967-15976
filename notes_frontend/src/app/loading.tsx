export default function Loading() {
  // Minimal loading state for app router
  return (
    <main className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#f8fafc", color: "#0f172a" }}>
      <div className="text-sm" role="status" aria-live="polite">
        Loading…
      </div>
    </main>
  );
}
