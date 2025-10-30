"use client"

import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import type { Row } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import type { Resource } from "@/lib/types"

export interface RowActionsProps {
  onStartTimer: (resource: Resource) => void;
  onUpdate: (resource: Resource) => void;
  onDelete: (id: string) => void;
}

interface DataTableRowActionsProps<TData> extends RowActionsProps {
  row: Row<TData>
}

export function DataTableRowActions<TData>({
  row,
  onStartTimer,
  onUpdate,
  onDelete
}: DataTableRowActionsProps<TData>) {
  const resource = row.original as Resource;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
        >
          <DotsHorizontalIcon className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <DropdownMenuItem onClick={() => onStartTimer(resource)}>Start Timer</DropdownMenuItem>
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem 
            className="text-destructive focus:text-destructive focus:bg-destructive/10"
            onClick={() => onDelete(resource.id)}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
