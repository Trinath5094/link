"use client"

import { Cross2Icon } from "@radix-ui/react-icons"
import type { Table } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DataTableFacetedFilter } from "./data-table-faceted-filter"
import { AddResourceDialog } from "./add-resource-dialog"
import { categories, progressStatuses } from "@/lib/types"

interface DataTableToolbarProps<TData> {
  table: Table<TData>
  onAddResource: (resource: any) => void;
}

export function DataTableToolbar<TData>({
  table,
  onAddResource,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0

  const categoryOptions = categories.map(c => ({ label: c, value: c }))
  const progressOptions = progressStatuses.map(p => ({ label: p, value: p }))

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        <Input
          placeholder="Filter resources..."
          value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("title")?.setFilterValue(event.target.value)
          }
          className="h-8 w-[150px] lg:w-[250px]"
        />
        {table.getColumn("category") && (
          <DataTableFacetedFilter
            column={table.getColumn("category")}
            title="Category"
            options={categoryOptions}
          />
        )}
        {table.getColumn("progress") && (
          <DataTableFacetedFilter
            column={table.getColumn("progress")}
            title="Progress"
            options={progressOptions}
          />
        )}
        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            Reset
            <Cross2Icon className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <AddResourceDialog onAddResource={onAddResource} />
    </div>
  )
}
