import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS, Project } from "@/lib/constants";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { PaintSwatch } from "@/components/ui/PaintSwatch";
import { Search, Filter, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/moody_miniature_painting_workstation.png";

export function Dashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filter === "all" || project.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <div className="relative h-64 md:h-80 overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-2 drop-shadow-lg">My Gallery</h2>
            <p className="text-muted-foreground max-w-xl text-lg font-light">
              "Every mini tells a story. Keep track of yours."
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 md:p-10 -mt-8 relative z-10">
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search projects, techniques..."
              className="pl-10 bg-card border-border/50 shadow-sm focus:ring-primary"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {["all", "planning", "in-progress", "completed"].map((status) => (
              <Button
                key={status}
                variant={filter === status ? "default" : "outline"}
                onClick={() => setFilter(status)}
                className="capitalize whitespace-nowrap"
              >
                {status.replace("-", " ")}
              </Button>
            ))}
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProjects.map((project) => (
            <Link key={project.id} href={`/project/${project.id}`}>
              <a className="block group">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -5 }}
                  className="bg-card rounded-xl overflow-hidden border border-border shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300 h-full flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden relative">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3">
                      <StatusBadge status={project.status} />
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-display font-bold text-lg mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{project.modelType}</p>

                    <div className="flex gap-2 flex-wrap mb-4">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {project.colors.slice(0, 4).map((paint, i) => (
                          <PaintSwatch key={i} paint={paint} size="sm" className="border-card" />
                        ))}
                        {project.colors.length > 4 && (
                          <div className="w-4 h-4 rounded-full bg-muted border border-card flex items-center justify-center text-[8px] text-muted-foreground z-10">
                            +{project.colors.length - 4}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{project.lastUpdate}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </a>
            </Link>
          ))}

          {/* New Project Card */}
          <Link href="/new">
            <a className="block h-full min-h-[300px]">
              <div className="h-full border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-card/50 transition-all cursor-pointer p-6">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-4xl font-light">+</span>
                </div>
                <h3 className="font-display font-bold text-lg">New Project</h3>
                <p className="text-sm opacity-70">Start a new journey</p>
              </div>
            </a>
          </Link>
        </div>
      </div>
    </div>
  );
}
