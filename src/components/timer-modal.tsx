"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Timer } from 'lucide-react';
import type { Resource } from '@/lib/types';

interface TimerModalProps {
  resource: Resource | null;
  isOpen: boolean;
  onClose: (timeSpent: number) => void;
}

export function TimerModal({ resource, isOpen, onClose }: TimerModalProps) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isOpen) {
      setTime(0); // Reset timer on open
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else if (interval) {
      clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isOpen]);
  
  const handleClose = useCallback(() => {
      onClose(time);
  }, [onClose, time]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = Math.round(seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Timer className="text-primary" />
            Study Session in Progress
          </DialogTitle>
          <DialogDescription>
            You are currently studying: <span className="font-semibold text-foreground">{resource?.title}</span>
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center gap-4 py-8">
            <p className="text-6xl font-bold font-mono tracking-tighter text-primary">
                {formatTime(time)}
            </p>
            <p className="text-muted-foreground text-sm">Total time already spent: {formatTime(resource?.timeSpent ?? 0)}</p>
        </div>
        <DialogFooter>
          <Button onClick={handleClose} className='w-full'>Finish Session</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
