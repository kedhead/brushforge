import { useRoute } from "wouter";
import { PROJECTS } from "@/lib/constants";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PaintSwatch } from "@/components/ui/PaintSwatch";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Tag, Edit3, Share2, MoreVertical, Plus } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export function ProjectDetail() {
  const [match, params] = useRoute("/project/:id");
  const project = PROJECTS.find((p) => p.id === params?.id);

  if (!project) {
    return <div className="p-10 text-center">Project not found</div>;
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header Image */}
      <div className="h-[40vh] relative group">
        <img
          src={project.coverImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <Link href="/">
          <a className="absolute top-6 left-6 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/60 transition-colors border border-white/10">
            <ArrowLeft className="w-5 h-5" />
          </a>
        </Link>
        <div className="absolute top-6 right-6 z-10 flex gap-2">
            <Button variant="secondary" size="icon" className="rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60">
                <Share2 className="w-4 h-4 text-white" />
            </Button>
            <Button variant="secondary" size="icon" className="rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-black/60">
                <MoreVertical className="w-4 h-4 text-white" />
            </Button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-card rounded-xl border border-border shadow-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <StatusBadge status={project.status} />
                        <span className="text-xs text-muted-foreground uppercase tracking-widest">{project.manufacturer}</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">{project.title}</h1>
                    <p className="text-lg text-muted-foreground mt-1">{project.modelType}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>Started {project.startedDate}</span>
                    </div>
                    <div className="text-xs text-muted-foreground opacity-60">
                        Last updated {project.lastUpdate}
                    </div>
                </div>
            </div>

            <div className="prose prose-invert max-w-none mb-8">
                <p className="font-hand text-xl text-muted-foreground/90 leading-relaxed">
                    "{project.description}"
                </p>
            </div>

            <div className="flex gap-2 flex-wrap mb-8">
                {project.tags.map(tag => (
                    <div key={tag} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 border border-border text-xs font-medium text-secondary-foreground">
                        <Tag className="w-3 h-3" />
                        {tag}
                    </div>
                ))}
            </div>

            <Tabs defaultValue="log" className="w-full">
                <TabsList className="w-full justify-start border-b border-border bg-transparent p-0 h-auto gap-6 mb-6">
                    <TabsTrigger
                        value="log"
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground px-0 py-2 text-muted-foreground transition-all text-base"
                    >
                        Progress Log
                    </TabsTrigger>
                    <TabsTrigger
                        value="colors"
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground px-0 py-2 text-muted-foreground transition-all text-base"
                    >
                        Palette & Recipes
                    </TabsTrigger>
                    <TabsTrigger
                        value="techniques"
                        className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground px-0 py-2 text-muted-foreground transition-all text-base"
                    >
                        Techniques
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="log" className="mt-0">
                    <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-0 before:w-0.5 before:bg-border">
                        {/* Add Entry Button */}
                        <div className="flex items-center gap-4 group cursor-pointer hover:opacity-80 transition-opacity">
                             <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/20 z-10 relative">
                                <Plus className="w-6 h-6 text-primary-foreground" />
                             </div>
                             <div className="text-sm font-medium text-primary uppercase tracking-wide">Add Log Entry</div>
                        </div>

                        {/* Mock Entries */}
                        {[1, 2].map((entry) => (
                            <motion.div
                                key={entry}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: entry * 0.1 }}
                                className="flex gap-6"
                            >
                                <div className="w-10 h-10 rounded-full bg-card border-2 border-border flex flex-col items-center justify-center z-10 relative shrink-0">
                                    <span className="text-[10px] font-bold text-muted-foreground leading-none">FEB</span>
                                    <span className="text-sm font-bold leading-none">{28 - entry}</span>
                                </div>
                                <div className="bg-secondary/30 rounded-lg p-5 flex-1 border border-border/50">
                                    <h4 className="font-bold text-foreground mb-2">Basecoating & Shading</h4>
                                    <p className="text-sm text-muted-foreground mb-4">Applied the base coat of Mephiston Red. It took about 3 thin coats to get solid coverage. Washed with Nuln Oil, focusing on the recesses.</p>
                                    <div className="flex gap-2">
                                        <div className="h-20 w-20 rounded-md bg-muted/50 overflow-hidden">
                                            {/* Placeholder for entry image */}
                                            <div className="w-full h-full bg-white/5 animate-pulse" />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="colors" className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-secondary/20 p-6 rounded-lg border border-border">
                            <h3 className="font-display font-bold mb-4 flex items-center gap-2">
                                <Palette className="w-4 h-4 text-primary" />
                                Base Paints
                            </h3>
                            <div className="space-y-3">
                                {project.colors.filter(c => c.type === 'base').map(paint => (
                                    <div key={paint.id} className="flex items-center justify-between p-2 rounded hover:bg-white/5 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <PaintSwatch paint={paint} />
                                            <div>
                                                <div className="font-medium text-sm">{paint.name}</div>
                                                <div className="text-xs text-muted-foreground">{paint.brand}</div>
                                            </div>
                                        </div>
                                        <div className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground border border-white/5">Base</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-secondary/20 p-6 rounded-lg border border-border">
                            <h3 className="font-display font-bold mb-4 flex items-center gap-2">
                                <Palette className="w-4 h-4 text-primary" />
                                Recipes & Mixes
                            </h3>
                            <div className="p-4 bg-card rounded border border-border border-dashed text-center text-muted-foreground text-sm">
                                <p>No custom mixes recorded yet.</p>
                                <Button variant="link" className="text-primary mt-1 h-auto p-0">Create Recipe</Button>
                            </div>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="techniques">
                    <div className="text-center py-10 text-muted-foreground">
                        <p>Technique notes coming soon.</p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
}

import { Palette } from "lucide-react";
