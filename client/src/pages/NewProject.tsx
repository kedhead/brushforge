import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Upload, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const formSchema = z.object({
  title: z.string().min(1, "Title is required"),
  modelType: z.string().min(1, "Model type is required"),
  manufacturer: z.string().min(1, "Manufacturer is required"),
  scale: z.string().optional(),
  description: z.string().optional(),
});

export function NewProject() {
  const [step, setStep] = useState(1);
  const [, setLocation] = useLocation();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      modelType: "",
      manufacturer: "",
      scale: "28mm",
      description: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log(data);
    // Simulation of submission
    if (step < 3) {
        setStep(step + 1);
    } else {
        setLocation("/");
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-2xl">
        <div className="flex items-center mb-8">
            <Link href="/">
                <a className="text-muted-foreground hover:text-foreground transition-colors p-2 -ml-2">
                    <ArrowLeft className="w-5 h-5" />
                </a>
            </Link>
            <div className="ml-4">
                <h1 className="text-2xl font-display font-bold">New Project</h1>
                <p className="text-sm text-muted-foreground">Document your journey</p>
            </div>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-10 px-4 relative">
            <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-secondary -z-10" />
            {[1, 2, 3].map((s) => (
                <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${s <= step ? "bg-primary border-primary text-primary-foreground" : "bg-background border-muted-foreground text-muted-foreground"}`}>
                    {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
            ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-6 md:p-8 shadow-xl">
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-xl font-bold">The Basics</h2>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Project Title</Label>
                                    <Input id="title" placeholder="e.g. Ultramarines Captain" {...form.register("title")} className="bg-secondary/30" />
                                    {form.formState.errors.title && <p className="text-destructive text-xs">{form.formState.errors.title.message}</p>}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="modelType">Miniature Name/Type</Label>
                                    <Input id="modelType" placeholder="e.g. Primaris Captain" {...form.register("modelType")} className="bg-secondary/30" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="manufacturer">Manufacturer</Label>
                                        <Input id="manufacturer" placeholder="e.g. Games Workshop" {...form.register("manufacturer")} className="bg-secondary/30" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="scale">Scale</Label>
                                        <Select defaultValue="28mm" onValueChange={(val) => form.setValue("scale", val)}>
                                            <SelectTrigger className="bg-secondary/30">
                                                <SelectValue placeholder="Select scale" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="28mm">28mm</SelectItem>
                                                <SelectItem value="32mm">32mm</SelectItem>
                                                <SelectItem value="75mm">75mm</SelectItem>
                                                <SelectItem value="bust">Bust</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end">
                                <Button type="button" onClick={() => setStep(2)}>Next: Photos</Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-xl font-bold">Initial Photo</h2>
                            <div className="border-2 border-dashed border-border rounded-lg p-10 flex flex-col items-center justify-center text-center hover:bg-secondary/20 transition-colors cursor-pointer min-h-[200px]">
                                <Upload className="w-10 h-10 text-muted-foreground mb-4" />
                                <h3 className="font-medium">Upload photo</h3>
                                <p className="text-sm text-muted-foreground mt-1">Drag and drop or click to browse</p>
                            </div>
                            <div className="pt-4 flex justify-between">
                                <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
                                <Button type="button" onClick={() => setStep(3)}>Next: Description</Button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-6"
                        >
                            <h2 className="text-xl font-bold">Goals & Notes</h2>
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="description">Initial Thoughts</Label>
                                    <Textarea
                                        id="description"
                                        placeholder="What's the plan for this project? Any specific techniques you want to try?"
                                        className="bg-secondary/30 min-h-[150px] font-hand text-lg"
                                        {...form.register("description")}
                                    />
                                </div>
                            </div>
                            <div className="pt-4 flex justify-between">
                                <Button type="button" variant="ghost" onClick={() => setStep(2)}>Back</Button>
                                <Button type="submit">Create Project</Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </form>
        </div>
      </div>
    </div>
  );
}
