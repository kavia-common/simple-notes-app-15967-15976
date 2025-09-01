export const dynamic = "error";
/**
 * PUBLIC_INTERFACE
 * Route segment config for the app.
 * - dynamic: "error" enforces static rendering for all routes by default.
 * - revalidate: false ensures no ISR; pages are fully static, compatible with output: "export".
 * Note: Keep these exports in a server file (not a Client Component).
 */
export const revalidate = false as const;
