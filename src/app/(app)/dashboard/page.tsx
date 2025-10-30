"use client";

import React, { useState, useMemo } from 'react';
import { DataTable } from "@/components/dashboard/data-table";
import { columns } from "@/components/dashboard/columns";
import { mockResources } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { DataTableToolbar } from "@/components/dashboard/data-table-toolbar";
import { TimerModal } from "@/components/timer-modal";
import type { Resource } from "@/lib/types";
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { useAuth } from '@/hooks/use-auth';

export default function DashboardPage() {
  const [data, setData] = useState<Resource[]>(mockResources);
  const [timerResource, setTimerResource] = useState<Resource | null>(null);
  const { user } = useAuth();

  const addResource = (newResource: Omit<Resource, 'id' | 'createdAt' | 'timeSpent'>) => {
    const resource: Resource = {
      ...newResource,
      id: (data.length + 1).toString(),
      createdAt: new Date().toISOString(),
      timeSpent: 0,
    };
    setData(prev => [resource, ...prev]);
  };
  
  const updateResource = (updatedResource: Resource) => {
    setData(prev => prev.map(r => r.id === updatedResource.id ? updatedResource : r));
    if (timerResource && timerResource.id === updatedResource.id) {
      setTimerResource(updatedResource);
    }
  };

  const deleteResource = (resourceId: string) => {
    setData(prev => prev.filter(r => r.id !== resourceId));
  };
  
  const startTimer = (resource: Resource) => {
    setTimerResource(resource);
  };

  const stopTimer = (timeSpent: number) => {
    if (timerResource) {
      const updatedResource = {
        ...timerResource,
        timeSpent: timerResource.timeSpent + timeSpent,
        progress: timerResource.progress === 'Not Started' ? 'In Progress' : timerResource.progress
      } as Resource;
      updateResource(updatedResource);
      setTimerResource(null);
    }
  };

  const memoizedColumns = useMemo(() => columns({
    onStartTimer: startTimer,
    onUpdate: updateResource,
    onDelete: deleteResource
  }), [data]);


  return (
    <div className="container flex-1 space-y-4">
       <PageHeader
        title="Dashboard"
        description="Here's your collection of learning resources. Stay organized and keep learning!"
      >
        {user && <AiAssistant onAddResource={addResource} user={user} />}
      </PageHeader>
      <DataTable
        columns={memoizedColumns}
        data={data}
        toolbar={(table) => <DataTableToolbar table={table} onAddResource={addResource} />}
      />
      <TimerModal
        resource={timerResource}
        isOpen={!!timerResource}
        onClose={stopTimer}
      />
    </div>
  );
}
