"use client";

import React, { useState, useMemo } from 'react';
import { DataTable } from "@/components/dashboard/data-table";
import { columns } from "@/components/dashboard/columns";
import { mockResources } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { TimerModal } from "@/components/timer-modal";
import type { Resource } from "@/lib/types";
import { useAuth } from '@/hooks/use-auth';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { DataTableToolbar } from '@/components/dashboard/data-table-toolbar';
import { useReactTable, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, getFacetedRowModel, getFacetedUniqueValues } from "@tanstack/react-table";

export default function DashboardPage() {
  const [data, setData] = useState<Resource[]>(mockResources);
  const [timerResource, setTimerResource] = useState<Resource | null>(null);
  const { user } = useAuth();
  
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] = React.useState({})
  const [columnFilters, setColumnFilters] = React.useState([])
  const [sorting, setSorting] = React.useState([])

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

  const table = useReactTable({
    data,
    columns: memoizedColumns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })


  return (
    <div className="container grid lg:grid-cols-[1fr_340px] lg:gap-8 items-start">
      <div className="py-8 space-y-4">
        <PageHeader
          title="Dashboard"
          description="Here's your collection of learning resources. Stay organized and keep learning!"
        />
        <DataTable
          table={table}
          columns={memoizedColumns}
          data={data}
          toolbar={(table) => <DataTableToolbar table={table} onAddResource={addResource} />}
        />
      </div>
       {user && (
         <DashboardSidebar table={table} onAddResource={addResource} user={user} />
       )}
      <TimerModal
        resource={timerResource}
        isOpen={!!timerResource}
        onClose={stopTimer}
      />
    </div>
  );
}
