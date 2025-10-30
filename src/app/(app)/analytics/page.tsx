"use client";

import React, { useState, useMemo } from 'react';
import { mockResources } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { BarChart, BookOpen, Clock } from "lucide-react";
import { CategoryPieChart } from "@/components/analytics/category-pie-chart";
import { OverviewChart } from "@/components/analytics/overview-chart";
import { type Resource, type Category, categories, progressStatuses } from "@/lib/types";
import { useReactTable, getCoreRowModel, getFilteredRowModel, getFacetedRowModel, getFacetedUniqueValues, type Table } from "@tanstack/react-table";
import { AiAssistant } from '@/components/dashboard/ai-assistant';
import { useAuth } from '@/hooks/use-auth';
import { DataTableFacetedFilter } from '@/components/dashboard/data-table-faceted-filter';

// We need a minimal columns definition for the table to work with filters
const columns = [
  { accessorKey: 'category' },
  { accessorKey: 'progress' }
];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [data, setData] = useState<Resource[]>(mockResources);

  const [columnFilters, setColumnFilters] = React.useState([])

  const table = useReactTable({
    data,
    columns,
    state: {
      columnFilters,
    },
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  const filteredData = table.getFilteredRowModel().rows.map(row => row.original);

  const totalResources = filteredData.length;
  const totalTimeSpent = filteredData.reduce((acc, curr) => acc + curr.timeSpent, 0);
  const timeInHours = (totalTimeSpent / 3600).toFixed(1);
  const completedResources = filteredData.filter(r => r.progress === 'Completed').length;

  const categoryData = filteredData.reduce((acc, resource) => {
    const category = resource.category;
    const existing = acc.find(item => item.category === category);
    if(existing) {
      existing.count++;
      existing.timeSpent += resource.timeSpent;
    } else {
      acc.push({ category: category, count: 1, timeSpent: resource.timeSpent });
    }
    return acc;
  }, [] as { category: Category, count: number, timeSpent: number }[]);

  const timeData = categoryData.map(item => ({
    name: item.category,
    total: Math.floor(item.timeSpent / 60) // in minutes
  }));
  
  const addResource = (newResource: Omit<Resource, 'id' | 'createdAt' | 'timeSpent'>) => {
    const resource: Resource = {
      ...newResource,
      id: (data.length + 1).toString(),
      createdAt: new Date().toISOString(),
      timeSpent: 0,
    };
    setData(prev => [resource, ...prev]);
  };

  const categoryOptions = categories.map(c => ({ label: c, value: c }))
  const progressOptions = progressStatuses.map(p => ({ label: p, value: p }))

  if (!user) {
    return null;
  }

  return (
    <div className="container flex-1 space-y-4 py-8">
      <PageHeader
        title="Analytics"
        description="Visualize your learning journey and track your progress over time."
      />
       <Card>
        <CardHeader>
            <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium">Category</h4>
                {table.getColumn("category") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("category")}
                        title="Category"
                        options={categoryOptions}
                    />
                )}
            </div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-medium">Progress</h4>
                {table.getColumn("progress") && (
                    <DataTableFacetedFilter
                        column={table.getColumn("progress")}
                        title="Progress"
                        options={progressOptions}
                    />
                )}
            </div>
        </CardContent>
    </Card>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Resources
              </CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalResources}</div>
              <p className="text-xs text-muted-foreground">
                items in your library
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Time Spent
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{timeInHours} hours</div>
              <p className="text-xs text-muted-foreground">
                across all resources
              </p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed Resources</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+{completedResources}</div>
              <p className="text-xs text-muted-foreground">
                {totalResources > 0 ? ((completedResources / totalResources) * 100).toFixed(0) : 0}% completion rate
              </p>
            </CardContent>
          </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Time Spent Overview</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <OverviewChart data={timeData} />
            </CardContent>
          </Card>
          <Card className="col-span-4 lg:col-span-3">
            <CardHeader>
              <CardTitle>Resources by Category</CardTitle>
            </CardHeader>
            <CardContent>
                <CategoryPieChart data={categoryData} />
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-4">
            <AiAssistant onAddResource={addResource} user={user} />
        </div>
    </div>
  );
}
