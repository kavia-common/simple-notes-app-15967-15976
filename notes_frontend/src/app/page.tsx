"use client";

import { useEffect, useMemo, useState } from "react";

// Types
type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
};

// Helpers
const formatDate = (ts: number) =>
  new Date(ts).toLocaleString(undefined, {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

const generateId = () => crypto.randomUUID();

// Local storage keys
const LS_KEY = "notes_app__notes";
const LS_SELECTED_KEY = "notes_app__selected";

// Colors from requirements
const COLORS = {
  primary: "#2563eb",
  secondary: "#64748b",
  accent: "#f59e42",
};

export const dynamic = "error";
export const revalidate = false;
export const fetchCache = "only-no-store";

export default function Home() {
  // Notes state
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedNote = useMemo(
    () => notes.find((n) => n.id === selectedId) || null,
    [notes, selectedId]
  );

  // Draft state for editor
  const [titleDraft, setTitleDraft] = useState("");
  const [contentDraft, setContentDraft] = useState("");

  // Load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      const parsed: Note[] | null = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed)) {
        // sort by updatedAt desc
        const sorted = [...parsed].sort((a, b) => b.updatedAt - a.updatedAt);
        setNotes(sorted);
        const selRaw = localStorage.getItem(LS_SELECTED_KEY);
        const sel = selRaw ? JSON.parse(selRaw) : null;
        if (sel && sorted.some((n) => n.id === sel)) {
          setSelectedId(sel);
        } else if (sorted.length > 0) {
          setSelectedId(sorted[0].id);
        }
      }
    } catch {
      // ignore malformed data
    }
  }, []);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(LS_SELECTED_KEY, JSON.stringify(selectedId));
  }, [selectedId]);

  // Sync drafts when selected note changes
  useEffect(() => {
    if (selectedNote) {
      setTitleDraft(selectedNote.title);
      setContentDraft(selectedNote.content);
    } else {
      setTitleDraft("");
      setContentDraft("");
    }
  }, [selectedNote?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // CRUD operations
  const createNote = () => {
    const now = Date.now();
    const newNote: Note = {
      id: generateId(),
      title: "Untitled",
      content: "",
      updatedAt: now,
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    setSelectedId(newNote.id);
  };

  const deleteNote = (id: string) => {
    const filtered = notes.filter((n) => n.id !== id);
    setNotes(filtered);
    if (selectedId === id) {
      setSelectedId(filtered.length ? filtered[0].id : null);
    }
  };

  const updateSelectedNote = (fields: Partial<Pick<Note, "title" | "content">>) => {
    if (!selectedNote) return;
    const now = Date.now();
    setNotes((prev) => {
      const updated = prev.map((n) =>
        n.id === selectedNote.id ? { ...n, ...fields, updatedAt: now } : n
      );
      // Ensure most recently updated bubble to top
      return updated.sort((a, b) => b.updatedAt - a.updatedAt);
    });
  };

  const onSave = () => {
    updateSelectedNote({ title: titleDraft, content: contentDraft });
  };

  const onTitleBlur = () => {
    if (titleDraft !== selectedNote?.title) {
      onSave();
    }
  };

  const onContentBlur = () => {
    if (contentDraft !== selectedNote?.content) {
      onSave();
    }
  };

  // UI Components (inline for simplicity)

  const EmptyState = () => (
    <div className="h-full w-full flex flex-col items-center justify-center text-center px-6">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
        style={{ backgroundColor: "rgba(37, 99, 235, 0.08)" }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill={COLORS.primary}>
          <path d="M19 3H5a2 2 0 0 0-2 2v14l4-4h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"></path>
        </svg>
      </div>
      <h2 className="text-[1.25rem] font-semibold mb-1" style={{ color: "#0f172a" }}>
        No notes yet
      </h2>
      <p className="text-sm" style={{ color: "#475569" }}>
        Create your first note to get started.
      </p>
    </div>
  );

  return (
    <main
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#f8fafc", // light slate-50
        color: "#0f172a", // slate-900
      }}
    >
      {/* Top bar */}
      <header
        className="w-full border-b backdrop-blur supports-[backdrop-filter]:bg-white/70"
        style={{
          borderColor: "rgba(2,6,23,0.06)",
          backgroundColor: "rgba(255,255,255,0.7)",
        }}
      >
        <div className="mx-auto max-w-[1200px] px-4 md:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center"
              style={{ backgroundColor: COLORS.primary }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff">
                <path d="M19 3H5a2 2 0 0 0-2 2v14l4-4h12a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z"></path>
              </svg>
            </div>
            <span className="text-sm font-semibold tracking-tight">Notes</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={createNote}
              className="h-9 px-3 rounded-md text-sm font-medium transition-colors"
              style={{
                backgroundColor: COLORS.primary,
                color: "#fff",
              }}
              aria-label="Create new note"
            >
              + New note
            </button>
          </div>
        </div>
      </header>

      {/* Content area */}
      <section className="mx-auto max-w-[1200px] px-4 md:px-6 py-4 md:py-6">
        <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-4 md:gap-6">
          {/* Sidebar */}
          <aside
            className="overflow-hidden rounded-lg border"
            style={{
              borderColor: "rgba(2,6,23,0.06)",
              backgroundColor: "#ffffff",
            }}
          >
            <div className="p-3 border-b" style={{ borderColor: "rgba(2,6,23,0.06)" }}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search notes…"
                  className="w-full h-9 pl-9 pr-3 rounded-md text-sm outline-none"
                  style={{
                    backgroundColor: "#f1f5f9",
                    color: "#0f172a",
                  }}
                  onChange={(e) => {
                    const q = e.target.value.toLowerCase();
                    const raw = localStorage.getItem(LS_KEY);
                    const list: Note[] = raw ? JSON.parse(raw) : [];
                    const filtered = list
                      .filter(
                        (n) =>
                          n.title.toLowerCase().includes(q) ||
                          n.content.toLowerCase().includes(q)
                      )
                      .sort((a, b) => b.updatedAt - a.updatedAt);
                    setNotes(filtered);
                    if (filtered.length > 0) {
                      setSelectedId((prev) =>
                        filtered.some((n) => n.id === prev) ? prev : filtered[0].id
                      );
                    } else {
                      setSelectedId(null);
                    }
                  }}
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={COLORS.secondary}>
                    <path d="M21 21l-4.35-4.35M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z" stroke={COLORS.secondary} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            </div>
            <div className="max-h-[calc(100vh-12rem)] overflow-auto">
              {notes.length === 0 ? (
                <div className="p-6">
                  <p className="text-sm" style={{ color: "#64748b" }}>
                    No notes found.
                  </p>
                </div>
              ) : (
                <ul className="divide-y" style={{ borderColor: "rgba(2,6,23,0.06)" }}>
                  {notes.map((n) => {
                    const isActive = n.id === selectedId;
                    return (
                      <li
                        key={n.id}
                        className="group"
                        style={{
                          backgroundColor: isActive ? "rgba(37,99,235,0.06)" : "#ffffff",
                        }}
                      >
                        <button
                          onClick={() => setSelectedId(n.id)}
                          className="w-full text-left p-3 flex items-start gap-2 hover:bg-slate-50 transition-colors"
                        >
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <p
                                className="truncate text-sm font-medium"
                                style={{
                                  color: isActive ? COLORS.primary : "#0f172a",
                                }}
                                title={n.title || "Untitled"}
                              >
                                {n.title || "Untitled"}
                              </p>
                              <span className="shrink-0 text-[11px]" style={{ color: "#94a3b8" }}>
                                {formatDate(n.updatedAt)}
                              </span>
                            </div>
                            <p className="truncate text-xs mt-0.5" style={{ color: "#64748b" }}>
                              {n.content ? n.content : "No content"}
                            </p>
                          </div>
                        </button>
                        <div className="px-3 pb-2 -mt-1">
                          <button
                            className="text-xs text-red-600 hover:text-red-700"
                            onClick={() => deleteNote(n.id)}
                            aria-label={`Delete note ${n.title || "Untitled"}`}
                          >
                            Delete
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>

          {/* Editor */}
          <section
            className="rounded-lg border min-h-[60vh] flex flex-col"
            style={{
              borderColor: "rgba(2,6,23,0.06)",
              backgroundColor: "#ffffff",
            }}
          >
            {selectedNote ? (
              <>
                <div className="p-4 border-b" style={{ borderColor: "rgba(2,6,23,0.06)" }}>
                  <input
                    value={titleDraft}
                    onChange={(e) => setTitleDraft(e.target.value)}
                    onBlur={onTitleBlur}
                    placeholder="Title"
                    className="w-full text-xl md:text-2xl font-semibold outline-none placeholder-slate-400"
                    style={{ color: "#0f172a" }}
                  />
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={onSave}
                      className="h-8 px-3 rounded-md text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: COLORS.accent,
                        color: "#0b0b0b",
                      }}
                    >
                      Save
                    </button>
                    <span className="text-xs" style={{ color: "#64748b" }}>
                      Last edited: {formatDate(selectedNote.updatedAt)}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex-1">
                  <textarea
                    value={contentDraft}
                    onChange={(e) => setContentDraft(e.target.value)}
                    onBlur={onContentBlur}
                    placeholder="Write your note here..."
                    className="w-full h-[50vh] md:h-[60vh] resize-none outline-none text-sm leading-6"
                    style={{
                      color: "#0f172a",
                    }}
                  />
                </div>
              </>
            ) : (
              <EmptyState />
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
