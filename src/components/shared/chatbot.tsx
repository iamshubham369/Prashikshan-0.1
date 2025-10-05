
'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { Loader2, MessageSquare, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { chat } from '@/ai/flows/chatbot-flow';
import { useToast } from '@/hooks/use-toast';
import { nanoid } from 'nanoid';
import { cn } from '@/lib/utils';
import { Logo } from '../icons';
import type { ChatMessage as ChatMessageType } from '@/ai/schemas/chatbot';

const AnimatePresence = dynamic(() => import('framer-motion').then(mod => mod.AnimatePresence), { ssr: false });
const motion = dynamic(() => import('framer-motion').then(mod => mod.motion), { ssr: false });


type ChatMessage = {
    id: string;
    role: 'user' | 'model';
    content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <Suspense fallback={null}>
            <AnimatePresence>
            {!isOpen && (
                <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                >
                <Button size="icon" className="rounded-full h-14 w-14 shadow-lg" onClick={() => setIsOpen(true)}>
                    <MessageSquare className="h-6 w-6" />
                </Button>
                </motion.div>
            )}
            </AnimatePresence>
        </Suspense>
      </div>

       <Suspense fallback={null}>
            <AnimatePresence>
                {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="fixed bottom-6 right-6 z-50"
                >
                    <ChatWindow onClose={() => setIsOpen(false)} />
                </motion.div>
                )}
            </AnimatePresence>
       </Suspense>
    </>
  );
}

function ChatWindow({ onClose }: { onClose: () => void }) {
  const { toast } = useToast();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'model', content: 'Hello! How can I help you with BrightPath today?' },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth',
        });
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { id: nanoid(), role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const historyForAI = messages.map(({role, content}) => ({role, content})).concat({role: 'user', content: input});
        const botResponse = await chat({ history: historyForAI as ChatMessageType[] });
        const botMessage: ChatMessage = { id: nanoid(), role: 'model', content: botResponse };
        setMessages(prev => [...prev, botMessage]);
    } catch (error) {
        console.error("Chatbot error:", error);
        toast({
            variant: 'destructive',
            title: 'Chatbot Error',
            description: 'Could not get a response. Please try again.',
        });
         setMessages(prev => prev.slice(0, -1)); // Remove the user message on error
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card className="w-[380px] h-[600px] flex flex-col shadow-2xl">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-xl">BrightPath Assistant</CardTitle>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="p-6 space-y-4">
                {messages.map((message) => (
                    <div key={message.id} className={cn('flex items-start gap-3', message.role === 'user' ? 'justify-end' : '')}>
                        {message.role === 'model' && (
                            <Avatar className="h-8 w-8 border">
                                <AvatarFallback className="bg-primary text-primary-foreground">
                                    <Logo className="h-5 w-5"/>
                                </AvatarFallback>
                            </Avatar>
                        )}
                        <div className={cn(
                            'rounded-lg px-3 py-2 max-w-[80%]',
                            message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        )}>
                            <p className="text-sm">{message.content}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex items-start gap-3">
                        <Avatar className="h-8 w-8 border">
                            <AvatarFallback className="bg-primary text-primary-foreground">
                                <Logo className="h-5 w-5"/>
                            </AvatarFallback>
                        </Avatar>
                        <div className="bg-muted rounded-lg px-3 py-2 flex items-center">
                            <Loader2 className="h-5 w-5 animate-spin" />
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
          <Input
            placeholder="Ask about BrightPath..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
          />
          <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
            <Send className="h-5 w-5" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
