"use client"

import { ColumnDef } from "@tanstack/react-table"
import { formatDistanceToNow } from 'date-fns'
import { ArrowUpDown, Link as LinkIcon, ExternalLink } from "lucide-react"

import type { Resource, Progress, Category } from "@/lib/types"
import { progressStatuses, categories } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { DataTableRowActions, RowActionsProps } from "./data-table-row-actions"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const formatTime = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.round(seconds % 60);
  return [
    h > 0 ? `${h}h` : '',
    m > 0 ? `${m}m` : '',
    s > 0 && h === 0 && m === 0 ? `${s}s` : ''
  ].filter(Boolean).join(' ') || '0s';
};

const getProgressIcon = (progress: Progress) => {
  switch (progress) {
    case "Completed":
      return <Badge variant="secondary" className="border-green-500/60 text-green-700 dark:text-green-400">Completed</Badge>;
    case "In Progress":
      return <Badge variant="secondary" className="border-blue-500/60 text-blue-700 dark:text-blue-400">In Progress</Badge>;
    case "Not Started":
    default:
      return <Badge variant="secondary" className="border-gray-500/60 text-gray-700 dark:text-gray-400">Not Started</Badge>;
  }
};

const getCategoryIcon = (category: Category) => {
    const categoryStyles: Record<Category, string> = {
        YouTube: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300",
        BlogPost: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300",
        Tutorial: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300",
        PDF: "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300",
        Course: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300",
        Other: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
    }
    return <Badge variant="outline" className={`px-2 py-1 text-xs font-medium ${categoryStyles[category]}`}>{category}</Badge>;
}

export const columns = (props: RowActionsProps): ColumnDef<Resource>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Title
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const resource = row.original;
      return (
        <div className="font-medium max-w-xs truncate">
          <a href={resource.url} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center gap-2">
            {resource.title} <ExternalLink className="h-3 w-3 text-muted-foreground flex-shrink-0" />
          </a>
        </div>
      )
    }
  },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => getCategoryIcon(row.getValue("category")),
    filterFn: (row, id, value) => {
        return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "tags",
    header: "Tags",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1 max-w-[200px]">
        {(row.getValue("tags") as string[]).map((tag) => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
      </div>
    ),
  },
  {
    accessorKey: "progress",
    header: "Progress",
    cell: ({ row }) => {
      const resource = row.original;
      return (
          <Select
            value={resource.progress}
            onValueChange={(value) => props.onUpdate({ ...resource, progress: value as Progress })}
          >
            <SelectTrigger className="w-[120px] h-8 text-xs border-0 focus:ring-0 focus:ring-offset-0 shadow-none bg-transparent">
              <SelectValue asChild>
                <div>{getProgressIcon(resource.progress)}</div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {progressStatuses.map(status => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
      );
    },
    filterFn: (row, id, value) => {
        return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "timeSpent",
    header: "Time Spent",
    cell: ({ row }) => {
      const timeInSeconds = row.getValue("timeSpent") as number
      return <div className="text-sm text-muted-foreground">{formatTime(timeInSeconds)}</div>
    }
  },
  {
    accessorKey: "createdAt",
    header: "Added",
    cell: ({ row }) => {
      const date = new Date(row.getValue("createdAt"))
      return <div className="text-sm text-muted-foreground">{formatDistanceToNow(date, { addSuffix: true })}</div>
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return <DataTableRowActions row={row} {...props} />
    },
  },
]
