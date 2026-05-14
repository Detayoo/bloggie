"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

type Tool = "text" | "check"
type Annotation = {
  id: string
  type: Tool
  x: number // percentage 0-100
  y: number // percentage 0-100
  width?: number // percentage
  height?: number // percentage
  page: number
  value?: string
  fontSize?: number
}

export default function PDFEditorPage() {
  const [file, setFile] = useState<File | null>(null)
  const [numPages, setNumPages] = useState(0)
  const [activeTool, setActiveTool] = useState<Tool>("text")
  const [currentFontSize, setCurrentFontSize] = useState(16)
  const [annotations, setAnnotations] = useState<Annotation[]>([])
  const [isSaving, setIsSaving] = useState(false)
  const [activeAnnotationId, setActiveAnnotationId] = useState<string | null>(null)
  const [status, setStatus] = useState<any>('')
  
  // Dynamic refs for libraries to avoid SSR crashes
  const pdfjsRef = useRef<any>(null)
  const pdfLibRef = useRef<any>(null)
  
  const containerRef = useRef<HTMLDivElement>(null)
  const [pageDimensions, setPageDimensions] = useState<{ width: number; height: number }[]>([])

  // ─── Initialize Libraries (Client Only) ───
  useEffect(() => {
    const init = async () => {
      const pdfjs = await import("pdfjs-dist")
      const pdfLib = await import("pdf-lib")
      
      // Configure worker
      pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`
      
      pdfjsRef.current = pdfjs
      pdfLibRef.current = pdfLib
    }
    init()
  }, [])

  // ─── File Upload ───
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) {
      setFile(f)
      setAnnotations([])
      setStatus("idle")
    }
  }

  // ─── Render PDF Pages ───
  useEffect(() => {
    const pdfjs = pdfjsRef.current
    if (!file || !pdfjs) return

    const renderPages = async () => {
      const arrayBuffer = await file.arrayBuffer()
      const loadingTask = pdfjs.getDocument({ data: arrayBuffer })
      const pdf = await loadingTask.promise
      setNumPages(pdf.numPages)

      const dims: { width: number; height: number }[] = []
      
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        // High quality scale (2.5x)
        const viewport = page.getViewport({ scale: 2.5 })
        dims.push({ width: viewport.width / 2.5, height: viewport.height / 2.5 })

        setTimeout(async () => {
          const canvas = document.getElementById(`page-${i}`) as HTMLCanvasElement
          if (canvas) {
            const context = canvas.getContext("2d")
            canvas.height = viewport.height
            canvas.width = viewport.width
            // Scale CSS to fit container while maintaining resolution
            canvas.style.width = `${viewport.width / 2.5}px`
            canvas.style.height = `${viewport.height / 2.5}px`
            
            if (context) {
              await page.render({ canvasContext: context, viewport }).promise
            }
          }
        }, 100)
      }
      setPageDimensions(dims)
    }

    renderPages()
  }, [file])

  // ─── Move Annotation ───
  const startDragging = (e: React.MouseEvent, id: string) => {
    if ((e.target as HTMLElement).classList.contains("no-drag")) return
    
    e.preventDefault()
    e.stopPropagation()

    const startX = e.clientX
    const startY = e.clientY
    const ann = annotations.find(a => a.id === id)
    if (!ann) return
    
    const startPosX = ann.x
    const startPosY = ann.y

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = ((moveEvent.clientX - startX) / (window.innerWidth - 256)) * 100
      const deltaY = ((moveEvent.clientY - startY) / window.innerHeight) * 100
      
      setAnnotations(prev => prev.map(a => a.id === id ? {
        ...a,
        x: startPosX + deltaX,
        y: startPosY + deltaY
      } : a))
    }

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseup", onMouseUp)
    }

    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
  }

  // ─── Resize Annotation ───
  const startResizing = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    e.stopPropagation()
    
    const startX = e.clientX
    const startY = e.clientY
    const ann = annotations.find(a => a.id === id)
    if (!ann) return
    
    const startW = ann.width || 20
    const startH = ann.height || 5

    const onMouseMove = (moveEvent: MouseEvent) => {
      const deltaX = ((moveEvent.clientX - startX) / (window.innerWidth - 256)) * 100
      const deltaY = ((moveEvent.clientY - startY) / window.innerHeight) * 100
      
      setAnnotations(prev => prev.map(a => a.id === id ? {
        ...a,
        width: Math.max(2, startW + deltaX),
        height: Math.max(2, startH + deltaY)
      } : a))
    }

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseup", onMouseUp)
    }

    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
  }

  // ─── Add Annotation ───
  const handlePageClick = (e: React.MouseEvent, pageNum: number) => {
    if (status === "saving") return

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100

    const newAnnotation: Annotation = {
      id: Math.random().toString(36).substr(2, 9),
      type: activeTool,
      x,
      y,
      width: activeTool === "text" ? 15 : 4,
      height: activeTool === "text" ? 4 : 4,
      page: pageNum,
      fontSize: currentFontSize,
      value: activeTool === "text" ? "New Text" : undefined,
    }

    setAnnotations([...annotations, newAnnotation])
    setActiveAnnotationId(newAnnotation.id)
  }

  const updateAnnotationValue = (id: string, value: string) => {
    setAnnotations(annotations.map(a => a.id === id ? { ...a, value } : a))
  }

  const removeAnnotation = (id: string) => {
    setAnnotations(annotations.filter(a => a.id !== id))
    if (activeAnnotationId === id) setActiveAnnotationId(null)
  }

  // ─── Save & Download ───
  const savePdf = async () => {
    const pdfLib = pdfLibRef.current
    if (!file || !pdfLib) return
    setIsSaving(true)
    setStatus("saving")

    try {
      const { PDFDocument, rgb, StandardFonts } = pdfLib
      const arrayBuffer = await file.arrayBuffer()
      const pdfDoc = await PDFDocument.load(arrayBuffer)
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica)
      const pages = pdfDoc.getPages()

      for (const ann of annotations) {
        const page = pages[ann.page - 1]
        const { width, height } = page.getSize()
        const pdfX = (ann.x / 100) * width
        const pdfY = height - (ann.y / 100) * height

        if (ann.type === "text") {
          page.drawText(ann.value || "", {
            x: pdfX,
            y: pdfY - (ann.fontSize || 12),
            size: ann.fontSize || 12,
            font,
            color: rgb(0, 0, 0),
            maxWidth: (ann.width || 15) / 100 * width,
            lineHeight: (ann.fontSize || 12) * 1.2,
          })
        } else if (ann.type === "check") {
          const size = (ann.fontSize || 16) * 0.8
          page.drawLine({
            start: { x: pdfX - size/2, y: pdfY - size/2 },
            end: { x: pdfX, y: pdfY - size },
            thickness: 2,
            color: rgb(0, 0.5, 0),
          })
          page.drawLine({
            start: { x: pdfX, y: pdfY - size },
            end: { x: pdfX + size, y: pdfY + size/2 },
            thickness: 2,
            color: rgb(0, 0.5, 0),
          })
        }
      }

      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)
      const link = document.createElement("a")
      link.href = url
      link.download = `edited-${file.name}`
      link.click()
      
      setStatus("done")
      setTimeout(() => setStatus("idle"), 3000)
    } catch (err) {
      console.error(err)
      setStatus("idle")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex bg-zinc-950 text-zinc-100 overflow-hidden font-sans">
      {/* ─── Sidebar ─── */}
      <aside className="w-64 border-r border-zinc-800 bg-zinc-900/50 backdrop-blur-xl flex flex-col p-6 z-20">
        <h2 className="text-xl font-bold tracking-tight mb-8">editor.</h2>
        
        <div className="space-y-6 flex-1">
          <section>
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block">Upload</label>
            <label className="flex items-center justify-center w-full h-12 rounded-xl border border-dashed border-zinc-700 bg-zinc-800/50 hover:bg-zinc-800 hover:border-zinc-500 transition-all cursor-pointer overflow-hidden px-4">
              <span className="text-xs truncate">{file ? file.name : "Select PDF"}</span>
              <input type="file" accept=".pdf" onChange={onFileChange} className="hidden" />
            </label>
          </section>

          {file && (
            <section className="space-y-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-3 block">Tools</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setActiveTool("text")}
                    className={`h-10 rounded-lg flex items-center justify-center gap-2 transition-all ${activeTool === "text" ? "bg-white text-black" : "bg-zinc-800 hover:bg-zinc-700 text-zinc-400"}`}
                  >
                    <span className="text-xs font-semibold">Text</span>
                  </button>
                  <button 
                    onClick={() => setActiveTool("check")}
                    className={`h-10 rounded-lg flex items-center justify-center gap-2 transition-all ${activeTool === "check" ? "bg-white text-black" : "bg-zinc-800 hover:bg-zinc-700 text-zinc-400"}`}
                  >
                    <span className="text-xs font-semibold">Check</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">Size</label>
                  <span className="text-[10px] font-mono text-zinc-400">{currentFontSize}px</span>
                </div>
                <input 
                  type="range" 
                  min="8" 
                  max="72" 
                  value={currentFontSize}
                  onChange={(e) => {
                    const newSize = parseInt(e.target.value)
                    setCurrentFontSize(newSize)
                    if (activeAnnotationId) {
                      setAnnotations(prev => prev.map(a => a.id === activeAnnotationId ? { ...a, fontSize: newSize } : a))
                    }
                  }}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
                />
              </div>
            </section>
          )}
        </div>

        {file && (
          <button
            onClick={savePdf}
            disabled={isSaving}
            className="w-full h-12 rounded-xl bg-white text-black font-bold text-sm flex items-center justify-center gap-2 hover:bg-zinc-200 disabled:opacity-50 transition-all"
          >
            {status === "saving" ? "Processing..." : status === "done" ? "Downloaded ✓" : "Download PDF"}
          </button>
        )}
      </aside>

      {/* ─── Main Viewport ─── */}
      <main 
        className="flex-1 overflow-auto bg-zinc-900/20 relative p-12 flex flex-col items-center gap-8"
        onMouseDown={() => setActiveAnnotationId(null)}
      >
        {!file ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md">
            <div className="w-16 h-16 rounded-3xl bg-zinc-800 flex items-center justify-center mb-6">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg>
            </div>
            <h3 className="text-lg font-semibold mb-2">No PDF loaded</h3>
            <p className="text-sm text-zinc-500">Upload a PDF file to start adding checkmarks and text annotations.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-8 pb-32">
            {Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
              <div 
                key={pageNum} 
                className="relative group shadow-2xl"
                style={{
                  width: pageDimensions[pageNum - 1]?.width || "auto",
                  height: pageDimensions[pageNum - 1]?.height || "auto",
                }}
              >
                <canvas 
                  id={`page-${pageNum}`} 
                  className="bg-white rounded-sm"
                  onMouseDown={(e) => {
                    if (e.button === 0) handlePageClick(e, pageNum)
                  }}
                />
                
                {/* Annotations Layer */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                >
                  {annotations.filter(a => a.page === pageNum).map(ann => (
                    <div
                      key={ann.id}
                      onMouseDown={(e) => {
                        e.stopPropagation()
                        setActiveAnnotationId(ann.id)
                        setCurrentFontSize(ann.fontSize || 16)
                        startDragging(e, ann.id)
                      }}
                      className={`absolute pointer-events-auto group/ann cursor-move rounded-sm transition-all ${activeAnnotationId === ann.id ? "ring-2 ring-blue-500 ring-offset-2 ring-offset-white" : ""}`}
                      style={{
                        left: `${ann.x}%`,
                        top: `${ann.y}%`,
                        width: ann.type === "text" ? `${ann.width}%` : "auto",
                        height: ann.type === "text" ? `${ann.height}%` : "auto",
                        minWidth: "20px",
                        minHeight: "20px",
                      }}
                    >
                      {ann.type === "text" ? (
                        <div className="relative w-full h-full border border-transparent hover:border-blue-500/50 transition-colors rounded-sm overflow-visible">
                          {/* Drag Handle */}
                          <div 
                            className={`absolute -top-6 left-0 h-5 px-1.5 bg-zinc-800 text-zinc-400 rounded-t-md flex items-center gap-1 cursor-grab active:cursor-grabbing hover:bg-zinc-700 transition-all z-10 ${activeAnnotationId === ann.id ? "opacity-100" : "opacity-0 group-hover/ann:opacity-100"}`}
                          >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>
                            <span className="text-[8px] font-bold uppercase tracking-tighter">Drag</span>
                          </div>

                          <textarea
                            value={ann.value}
                            onFocus={() => {
                              setActiveAnnotationId(ann.id)
                              setCurrentFontSize(ann.fontSize || 16)
                            }}
                            onChange={(e) => updateAnnotationValue(ann.id, e.target.value)}
                            className="no-drag w-full h-full bg-transparent border-none text-black font-sans focus:ring-0 resize-none p-1 overflow-hidden leading-tight cursor-text"
                            autoFocus
                            style={{ 
                              fontSize: `${ann.fontSize}px`,
                              fontVariantNumeric: "tabular-nums" 
                            }}
                          />
                          {/* Resize Handle */}
                          <div 
                            onMouseDown={(e) => startResizing(e, ann.id)}
                            className={`no-drag absolute -bottom-1 -right-1 w-3 h-3 bg-blue-500 rounded-full cursor-nwse-resize transition-all z-20 ${activeAnnotationId === ann.id ? "opacity-100" : "opacity-0 group-hover/ann:opacity-100"}`}
                          />
                          <button 
                            onClick={() => removeAnnotation(ann.id)}
                            className={`no-drag absolute -top-3 -right-3 bg-red-500 text-white p-1 rounded-full text-[8px] transition-all z-20 ${activeAnnotationId === ann.id ? "opacity-100" : "opacity-0 group-hover/ann:opacity-100"}`}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <div className="relative group/check">
                          {/* Drag Handle for Check */}
                          <div 
                            className={`absolute -top-6 left-0 h-5 px-1.5 bg-zinc-800 text-zinc-400 rounded-t-md flex items-center gap-1 cursor-grab active:cursor-grabbing hover:bg-zinc-700 transition-all z-10 ${activeAnnotationId === ann.id ? "opacity-100" : "opacity-0 group-hover/ann:opacity-100"}`}
                          >
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><circle cx="9" cy="5" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="19" r="1"/></svg>
                          </div>
                          
                          <div 
                            className="text-green-600 font-bold select-none leading-none"
                            style={{ fontSize: `${(ann.fontSize || 16) * 1.5}px` }}
                          >
                            ✓
                          </div>
                          <button 
                            onClick={() => removeAnnotation(ann.id)}
                            className={`no-drag absolute -top-4 -right-4 bg-red-500 text-white p-1 rounded-full text-[8px] transition-all z-20 ${activeAnnotationId === ann.id ? "opacity-100" : "opacity-0 group-hover/check:opacity-100"}`}
                          >
                            ✕
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ─── Global Overlays ─── */}
      <AnimatePresence>
        {isSaving && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl flex flex-col items-center gap-4 text-center">
              <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              <p className="text-sm font-medium tracking-tight">Generating PDF...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
