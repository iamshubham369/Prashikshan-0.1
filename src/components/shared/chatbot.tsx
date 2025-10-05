
'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const ChatbotClient = dynamic(() => import('./chatbot-client').then(mod => mod.ChatbotClient), {
  ssr: false,
  loading: () => (
    <div className="fixed bottom-6 right-6 z-50">
        <Skeleton className="h-14 w-14 rounded-full" />
    </div>
  )
});


export function Chatbot() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
     return (
        <div className="fixed bottom-6 right-6 z-50">
            <Button size="icon" className="rounded-full h-14 w-14 shadow-lg" disabled>
                <MessageSquare className="h-6 w-6" />
            </Button>
        </div>
    );
  }

  return <ChatbotClient />;
}

