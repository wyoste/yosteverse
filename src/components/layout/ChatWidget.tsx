'use client';

import { useState, useRef, useEffect, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { getSuggestions } from '@/lib/actions';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MessageCircle, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

const chatSchema = z.object({
  prompt: z.string().min(1, { message: 'Message cannot be empty.' }),
});

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        "Hello! I can help you find what you're looking for. What are you interested in?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof chatSchema>>({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
             viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (values: z.infer<typeof chatSchema>) => {
    const userMessage: Message = { role: 'user', content: values.prompt };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    form.reset();

    try {
      const suggestions = await getSuggestions(values.prompt);
      const assistantMessage: Message = {
        role: 'assistant',
        content: `Based on your interest, you might want to check out: ${suggestions.join(', ')}.`,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get suggestions. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TooltipProvider>
      <div className="fixed bottom-4 right-4 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <Card className="w-[350px] h-[500px] flex flex-col shadow-2xl">
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="font-headline flex items-center gap-2">
                      <Bot className="text-primary" /> Yoste-Bot
                    </CardTitle>
                    <CardDescription>Your personal content guide</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden p-0">
                  <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
                    <div className="space-y-4">
                      {messages.map((message, index) => (
                        <div
                          key={index}
                          className={cn(
                            'flex items-start gap-3',
                            message.role === 'user' ? 'justify-end' : 'justify-start'
                          )}
                        >
                          {message.role === 'assistant' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="w-5 h-5"/></AvatarFallback>
                            </Avatar>
                          )}
                          <div
                            className={cn(
                              'max-w-[80%] rounded-lg p-3 text-sm',
                              message.role === 'user'
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-secondary'
                            )}
                          >
                            {message.content}
                          </div>
                           {message.role === 'user' && (
                            <Avatar className="w-8 h-8">
                                <AvatarFallback><User className="w-5 h-5"/></AvatarFallback>
                            </Avatar>
                          )}
                        </div>
                      ))}
                      {isLoading && (
                         <div className="flex items-start gap-3 justify-start">
                             <Avatar className="w-8 h-8">
                                <AvatarFallback className="bg-primary text-primary-foreground"><Bot className="w-5 h-5"/></AvatarFallback>
                            </Avatar>
                             <div className="bg-secondary rounded-lg p-3 flex items-center space-x-2">
                                <Loader2 className="w-4 h-4 animate-spin"/>
                                <span>Thinking...</span>
                             </div>
                         </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
                <CardFooter>
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(handleSubmit)}
                      className="flex w-full items-start space-x-2"
                    >
                      <FormField
                        control={form.control}
                        name="prompt"
                        render={({ field }) => (
                          <FormItem className="flex-1">
                            <FormControl>
                              <Textarea
                                placeholder="e.g., show me your projects"
                                className="resize-none"
                                {...field}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    form.handleSubmit(handleSubmit)();
                                  }
                                }}
                                disabled={isLoading}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" size="icon" disabled={isLoading}>
                        <Send className="h-4 w-4" />
                      </Button>
                    </form>
                  </Form>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <Tooltip>
           <TooltipTrigger asChild>
                <Button
                    size="icon"
                    className="rounded-full w-14 h-14 shadow-lg"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle chat widget"
                    style={{ display: isOpen ? 'none' : 'flex' }}
                >
                    <MessageCircle className="w-7 h-7" />
                </Button>
            </TooltipTrigger>
            <TooltipContent side="left">
                <p>Chat with Yoste-Bot</p>
            </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
