export default function Icon() {
  // Render a simple SVG icon as the app favicon. Next.js will rasterize it.
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32">
      <rect width="32" height="32" rx="6" ry="6" fill="#2563eb" />
      <path d="M8 9h16v12a2 2 0 0 1-2 2H8l4-4h10V9H8z" fill="#ffffff" />
    </svg>
  );
}
