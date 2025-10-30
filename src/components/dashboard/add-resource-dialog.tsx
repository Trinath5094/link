"use client"

import React, { useState } from 'react';
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { PlusCircle, Loader2, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { useToast } from "@/hooks/use-toast"
import { categories, type Category } from "@/lib/types"
import { summarizeLearningResource } from "@/ai/flows/summarize-learning-resource"

const formSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters long."),
  url: z.string().url("Please enter a valid URL."),
  category: z.enum(categories),
  tags: z.string().refine(value => {
    if (value === "") return true;
    const tags = value.split(',').map(tag => tag.trim());
    return tags.every(tag => tag.length > 0);
  }, { message: "Tags must be a comma-separated list." }),
  summary: z.string().optional(),
})

interface AddResourceDialogProps {
  onAddResource: (resource: z.infer<typeof formSchema>) => void;
}

export function AddResourceDialog({ onAddResource }: AddResourceDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryPoints, setSummaryPoints] = useState<string[] | null>(null);
  const [selectedPoints, setSelectedPoints] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      url: "",
      category: "Blog Post",
      tags: "",
      summary: "",
    },
  });
  
  const resetFormAndState = () => {
    form.reset();
    setSummaryPoints(null);
    setSelectedPoints(new Set());
  }

  const onOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      resetFormAndState();
    }
  }

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const resourceData = {
      ...values,
      tags: values.tags.split(',').map(tag => tag.trim()).filter(Boolean)
    }
    onAddResource(resourceData as any);
    toast({
      title: "Resource Added",
      description: `"${values.title}" has been added to your dashboard.`,
    });
    setOpen(false);
    resetFormAndState();
  }

  const handleGenerateSummary = async () => {
    const url = form.getValues("url");
    if (!url || !z.string().url().safeParse(url).success) {
      form.setError("url", { type: "manual", message: "A valid URL is required to generate a summary." });
      return;
    }
    
    setIsSummarizing(true);
    setSummaryPoints(null);

    try {
      // Simulate AI call for demonstration
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real scenario, you would use:
      // const result = await summarizeLearningResource({ url });
      // const summaryText = result.summary;
      // For this demo, we'll use a placeholder.
      const placeholderSummary = `This resource on ${form.getValues('title') || 'the provided URL'} covers several key topics. The main points include:\n- An introduction to the core concepts of the subject.\n- A deep dive into advanced techniques and best practices.\n- Practical examples and real-world case studies.\n- A concluding summary of key takeaways.`;

      const points = placeholderSummary
        .split('\n')
        .map(p => p.trim())
        .filter(p => p.startsWith('- '))
        .map(p => p.substring(2).trim());

      if (points.length > 0) {
        setSummaryPoints(points);
        const initialSelection = new Set(points);
        setSelectedPoints(initialSelection);
        form.setValue("summary", Array.from(initialSelection).join("\n"));
        toast({
          title: "Summary Generated!",
          description: "Review and select key points to include in your summary.",
        });
      } else {
        form.setValue("summary", placeholderSummary);
        toast({
          title: "Summary Generated!",
          description: "The AI summary has been added to the form.",
        });
      }

    } catch (error) {
      console.error("Summarization error:", error);
      toast({
        variant: "destructive",
        title: "Summarization Failed",
        description: "Could not generate a summary for this URL. Please try again.",
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="h-8">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Resource
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>Add a New Resource</DialogTitle>
          <DialogDescription>
            Fill in the details of your learning material below.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Ultimate Guide to Next.js" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL</FormLabel>
                  <FormControl>
                    <Input placeholder="https://example.com/article" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map(cat => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="tags"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tags</FormLabel>
                    <FormControl>
                      <Input placeholder="React, Web Dev" {...field} />
                    </FormControl>
                     <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
                control={form.control}
                name="summary"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between">
                        <FormLabel>AI Summary</FormLabel>
                        <Button type="button" variant="outline" size="sm" className="text-xs h-7" onClick={handleGenerateSummary} disabled={isSummarizing}>
                            {isSummarizing ? (
                                <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-3 w-3 text-yellow-500" />
                            )}
                            Generate
                        </Button>
                    </div>
                    <FormControl>
                      <Textarea placeholder="Click 'Generate' to create an AI summary, or write your own." className="min-h-[100px]" {...field} />
                    </FormControl>
                    {summaryPoints && summaryPoints.length > 0 && (
                      <div className="space-y-3 pt-3">
                        <p className="text-sm font-medium text-muted-foreground">Select key points to include:</p>
                        <div className="space-y-2 rounded-md border bg-muted/50 p-4">
                          {summaryPoints.map((point, index) => (
                            <div key={index} className="flex items-start space-x-3">
                              <Checkbox
                                id={`point-${index}`}
                                checked={selectedPoints.has(point)}
                                onCheckedChange={(checked) => {
                                  const newSelectedPoints = new Set(selectedPoints);
                                  if (checked) {
                                    newSelectedPoints.add(point);
                                  } else {
                                    newSelectedPoints.delete(point);
                                  }
                                  setSelectedPoints(newSelectedPoints);
                                  form.setValue("summary", Array.from(newSelectedPoints).join("\n"));
                                }}
                                className="mt-1 flex-shrink-0"
                              />
                              <label
                                htmlFor={`point-${index}`}
                                className="text-sm text-muted-foreground leading-snug cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              >
                                {point}
                              </label>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                     <FormMessage />
                  </FormItem>
                )}
              />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Add Resource</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
