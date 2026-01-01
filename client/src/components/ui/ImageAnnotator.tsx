import React, { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { PaintSwatch } from "@/components/ui/PaintSwatch";
import { Paint } from "@/lib/constants";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Annotation {
  id: string;
  x: number;
  y: number;
  label: string;
  colors: Paint[];
}

interface ImageAnnotatorProps {
  src: string;
  alt: string;
  className?: string;
  availablePaints: Paint[];
}

export function ImageAnnotator({ src, alt, className, availablePaints }: ImageAnnotatorProps) {
  const [annotations, setAnnotations] = useState<Annotation[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedAnnotation, setSelectedAnnotation] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleImageClick = (e: React.MouseEvent) => {
    if (!isAdding || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newAnnotation: Annotation = {
      id: Math.random().toString(36).substr(2, 9),
      x,
      y,
      label: "New Area",
      colors: availablePaints.slice(0, 2), // Mocking some initial colors
    };

    setAnnotations([...annotations, newAnnotation]);
    setSelectedAnnotation(newAnnotation.id);
    setIsAdding(false);
  };

  return (
    <div className={cn("relative group select-none", className)}>
      <div 
        ref={containerRef}
        className={cn("relative cursor-crosshair overflow-hidden rounded-lg border border-border shadow-2xl", isAdding && "ring-2 ring-primary ring-offset-2 ring-offset-background")}
        onClick={handleImageClick}
      >
        <img src={src} alt={alt} className="w-full h-auto block" />
        
        {/* Overlay for annotations */}
        <AnimatePresence>
          {annotations.map((anno) => (
            <motion.div
              key={anno.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute z-30"
              style={{ left: `${anno.x}%`, top: `${anno.y}%` }}
            >
              <div className="relative -translate-x-1/2 -translate-y-1/2 group/marker">
                {/* Pointer Arrow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full mb-1">
                   <div className="w-0.5 h-4 bg-white shadow-sm" />
                </div>
                
                {/* Marker Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedAnnotation(selectedAnnotation === anno.id ? null : anno.id);
                  }}
                  className={cn(
                    "w-4 h-4 rounded-full border-2 border-white shadow-lg transition-transform hover:scale-125",
                    selectedAnnotation === anno.id ? "bg-primary scale-125" : "bg-white/50 backdrop-blur-sm"
                  )}
                />

                {/* Annotation Card */}
                <AnimatePresence>
                  {selectedAnnotation === anno.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-card/95 backdrop-blur-md border border-border shadow-2xl rounded-lg p-3 z-40"
                    >
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{anno.label}</span>
                         <button onClick={() => setAnnotations(annotations.filter(a => a.id !== anno.id))}>
                            <X className="w-3 h-3 text-muted-foreground hover:text-destructive" />
                         </button>
                      </div>
                      
                      <div className="flex -space-x-1 mb-2">
                        {anno.colors.map((p, i) => (
                          <PaintSwatch key={i} paint={p} size="sm" className="border-card" />
                        ))}
                      </div>
                      
                      <div className="text-[10px] text-muted-foreground leading-tight italic">
                        {anno.colors.map(p => p.name).join(" + ")}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Instructions Overlay when adding */}
        {isAdding && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-background/90 px-4 py-2 rounded-full border border-primary shadow-xl flex items-center gap-2">
              <MousePointer2 className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-medium">Click on the image to place a marker</span>
            </div>
          </div>
        )}
      </div>

      {/* Toolbar */}
      <div className="mt-4 flex gap-2">
        <Button 
          variant={isAdding ? "default" : "secondary"} 
          size="sm" 
          onClick={() => setIsAdding(!isAdding)}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          {isAdding ? "Cancel" : "Add Recipe Marker"}
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setAnnotations([])}
          disabled={annotations.length === 0}
        >
          Clear All
        </Button>
      </div>
    </div>
  );
}
