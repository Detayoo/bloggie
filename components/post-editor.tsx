// ─────────────────────────────────────────────────────────────
// PostEditor — Tiptap WYSIWYG Editor
// ─────────────────────────────────────────────────────────────
// A minimal, beautifully-styled rich text editor for writing
// blog posts. Includes a floating toolbar with formatting options.
//
// ─── Base-style Tokens (spacing, colors) ───
// All spacing, borders, and typography follow the token system.
// ─────────────────────────────────────────────────────────────

"use client"

import { useEditor, EditorContent, type Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Placeholder from "@tiptap/extension-placeholder"
import Underline from "@tiptap/extension-underline"
import { motion } from "motion/react"

interface PostEditorProps {
  /** Called whenever the HTML content changes */
  onChange: (html: string) => void
  /** Initial content (HTML string) */
  initialContent?: string
}

export function PostEditor({ onChange, initialContent = "" }: PostEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Underline,
      Placeholder.configure({
        placeholder: "Start writing your post…",
      }),
    ],
    content: initialContent,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class: "ProseMirror post-editor-content",
        style: [
          "outline: none",
          "min-height: 240px",
          "font-size: 15px",
          "line-height: 1.75",
          "letter-spacing: 0.005em",
          "color: var(--foreground)",
          "padding: var(--space-md)",
        ].join("; "),
      },
    },
  })

  return (
    // ─── motion/react Animation ───
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      style={{
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        background: "var(--card)",
      }}
    >
      {/* ── Toolbar ── */}
      {editor && <EditorToolbar editor={editor} />}

      {/* ── Editor Content ── */}
      {editor ? (
        <EditorContent editor={editor} />
      ) : (
        <div style={{ height: 240, background: "var(--muted)", opacity: 0.5 }} />
      )}

      {/* ── Tiptap Content Styles ── */}
      <style>{`
        .ProseMirror {
          outline: none;
          min-height: 240px;
          padding: var(--space-md);
        }
        .ProseMirror p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: var(--muted-foreground);
          opacity: 0.5;
          pointer-events: none;
          height: 0;
        }
        .ProseMirror p {
          margin: 0 0 0.75em 0;
        }
        .ProseMirror h2 {
          font-size: 20px;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 1.5em 0 0.5em 0;
        }
        .ProseMirror h3 {
          font-size: 17px;
          font-weight: 600;
          letter-spacing: -0.01em;
          margin: 1.25em 0 0.5em 0;
        }
        .ProseMirror ul,
        .ProseMirror ol {
          padding-left: 1.5em;
          margin: 0.5em 0;
        }
        .ProseMirror li {
          margin: 0.25em 0;
        }
        .ProseMirror blockquote {
          border-left: 3px solid var(--border);
          padding-left: var(--space-md);
          margin: 1em 0;
          color: var(--muted-foreground);
          font-style: italic;
        }
        .ProseMirror code {
          background: var(--muted);
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 13px;
          font-family: var(--font-mono);
        }
        .ProseMirror pre {
          background: var(--muted);
          padding: var(--space-md);
          border-radius: var(--radius-md);
          overflow-x: auto;
          margin: 1em 0;
        }
        .ProseMirror pre code {
          background: none;
          padding: 0;
        }
        .ProseMirror strong {
          font-weight: 600;
        }
        .ProseMirror hr {
          border: none;
          border-top: 1px solid var(--border);
          margin: 1.5em 0;
        }
      `}</style>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────
// EditorToolbar — Formatting controls
// ─────────────────────────────────────────────────────────────

function EditorToolbar({ editor }: { editor: Editor }) {
  const tools: {
    label: string
    icon: string
    action: () => void
    isActive: () => boolean
  }[] = [
    {
      label: "Bold",
      icon: "B",
      action: () => editor.chain().focus().toggleBold().run(),
      isActive: () => editor.isActive("bold"),
    },
    {
      label: "Italic",
      icon: "I",
      action: () => editor.chain().focus().toggleItalic().run(),
      isActive: () => editor.isActive("italic"),
    },
    {
      label: "Underline",
      icon: "U",
      action: () => editor.chain().focus().toggleUnderline().run(),
      isActive: () => editor.isActive("underline"),
    },
    {
      label: "Heading 2",
      icon: "H2",
      action: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      isActive: () => editor.isActive("heading", { level: 2 }),
    },
    {
      label: "Heading 3",
      icon: "H3",
      action: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      isActive: () => editor.isActive("heading", { level: 3 }),
    },
    {
      label: "Bullet list",
      icon: "•",
      action: () => editor.chain().focus().toggleBulletList().run(),
      isActive: () => editor.isActive("bulletList"),
    },
    {
      label: "Ordered list",
      icon: "1.",
      action: () => editor.chain().focus().toggleOrderedList().run(),
      isActive: () => editor.isActive("orderedList"),
    },
    {
      label: "Blockquote",
      icon: "❝",
      action: () => editor.chain().focus().toggleBlockquote().run(),
      isActive: () => editor.isActive("blockquote"),
    },
    {
      label: "Code",
      icon: "</>",
      action: () => editor.chain().focus().toggleCodeBlock().run(),
      isActive: () => editor.isActive("codeBlock"),
    },
    {
      label: "Divider",
      icon: "—",
      action: () => editor.chain().focus().setHorizontalRule().run(),
      isActive: () => false,
    },
  ]

  return (
    // ─── Base-style Tokens (spacing, colors) ───
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "2px",
        padding: "var(--space-xs) var(--space-sm)",
        borderBottom: "1px solid var(--border)",
        background: "var(--muted)",
      }}
    >
      {tools.map((tool) => (
        <button
          key={tool.label}
          type="button"
          onClick={tool.action}
          title={tool.label}
          aria-label={tool.label}
          aria-pressed={tool.isActive()}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            borderRadius: "var(--radius-sm)",
            border: "none",
            background: tool.isActive()
              ? "var(--foreground)"
              : "transparent",
            color: tool.isActive()
              ? "var(--background)"
              : "var(--muted-foreground)",
            fontSize: tool.icon.length > 2 ? "11px" : "13px",
            fontWeight: tool.isActive() ? 700 : 500,
            fontFamily:
              tool.icon === "B" || tool.icon === "I" || tool.icon === "U"
                ? "inherit"
                : "var(--font-mono, monospace)",
            fontStyle: tool.icon === "I" ? "italic" : "normal",
            textDecoration: tool.icon === "U" ? "underline" : "none",
            cursor: "pointer",
            transition:
              "background var(--duration-fast) var(--ease-out-expo), color var(--duration-fast) var(--ease-out-expo)",
            flexShrink: 0,
          }}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  )
}
