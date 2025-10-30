"use client";

import React, { useState } from 'react';
import { Bot, Sparkles, User, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { findLearningResources } from '@/ai/flows/find-learning-resources';
import { useToast } from '@/hooks/use-toast';
import { categories, type Resource } from '@/lib/types';
import type { Category } from '@/lib/types';

interface AiAssistantProps {
  onAddResource: (resource: Omit<Resource, 'id' | 'createdAt' | 'timeSpent'>) => void;
  user: { name?: string | null; image?: string | null, email?: string | null };
}

type Message = {
  role: 'user' | 'assistant' | 'assistant-resources';
  content: string | React.ReactNode;
};

export function AiAssistant({ onAddResource, user }: AiAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await findLearningResources({ query: input });
      
      const assistantMessage: Message = {
        role: 'assistant',
        content: `I found a few resources for "${input}". I hope this is helpful!`,
      };

      const resourceMessage: Message = {
        role: 'assistant-resources',
        content: (
          <div className="space-y-3">
            {result.resources.map((res, index) => (
              <div key={index} className="p-3 rounded-lg border bg-card text-card-foreground shadow-sm">
                <h4 className="font-semibold">{res.title}</h4>
                <p className="text-sm text-muted-foreground mt-1 mb-2">{res.description}</p>
                <div className="flex items-center justify-between">
                   <a href={res.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
                    {res.url}
                  </a>
                  <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => handleAddResource(res)}>
                    Add to Library
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )
      };

      setMessages(prev => [...prev, assistantMessage, resourceMessage]);

    } catch (error) {
      console.error('AI assistant error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: "Sorry, I had trouble finding resources. Please try again.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const getInitials = (name: string) => {
    const names = name.split(' ')
    if (names.length > 1) {
      return names[0][0] + names[names.length - 1][0]
    }
    return names[0].substring(0, 2)
  }

  const getUrlCategory = (url: string): Category => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube';
    if (url.endsWith('.pdf')) return 'PDF';
    if (url.includes('udemy.com') || url.includes('coursera.org')) return 'Course';
    return 'Blog Post';
  }

  const handleAddResource = (resource: { title: string; url: string; description?: string }) => {
    const newResource = {
      title: resource.title,
      url: resource.url,
      summary: resource.description || '',
      category: getUrlCategory(resource.url),
      tags: [],
      progress: 'Not Started',
    } as Omit<Resource, 'id' | 'createdAt' | 'timeSpent'>;
    
    onAddResource(newResource as any);
    toast({
      title: "Resource Added!",
      description: `"${resource.title}" has been added to your dashboard.`,
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button>
          <Sparkles className="mr-2 h-4 w-4" />
          AI Assistant
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader>
          <SheetTitle>AI Learning Assistant</SheetTitle>
          <SheetDescription>
            What do you want to learn about today? I can help you find articles, videos, and tutorials.
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 flex flex-col overflow-hidden">
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="space-y-6 pr-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-start gap-3 ${msg.role.startsWith('assistant') ? 'justify-start' : 'justify-end'}`}>
                  {msg.role.startsWith('assistant') && (
                    <Avatar className="h-8 w-8">
                      <AvatarFallback><Bot /></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`rounded-lg px-4 py-3 max-w-[80%] ${
                    msg.role.startsWith('assistant')
                      ? 'bg-muted'
                      : 'bg-primary text-primary-foreground'
                  }`}>
                    {typeof msg.content === 'string' ? <p className="text-sm">{msg.content}</p> : msg.content}
                  </div>
                   {msg.role === 'user' && user.name && (
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.image ?? undefined} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-3 justify-start">
                   <Avatar className="h-8 w-8">
                      <AvatarFallback><Bot /></AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg px-4 py-3 max-w-[80%] bg-muted flex items-center">
                        <Loader2 className="h-4 w-4 animate-spin"/>
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
        <SheetFooter className="pt-4">
          <form onSubmit={handleSendMessage} className="flex w-full space-x-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="e.g., Learn about React Suspense"
              disabled={isLoading}
            />
            <Button type="submit" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4"/>
            </Button>
          </form>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
