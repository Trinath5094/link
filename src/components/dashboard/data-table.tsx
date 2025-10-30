"use client"

import * as React from "react"
import Image from "next/image"
import {
  ColumnDef,
  flexRender,
  useReactTable,
  type Table as TableType,
} from "@tanstack/react-table"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { DataTablePagination } from "./data-table-pagination"
import { placeholderImages } from "@/lib/placeholder-images.json"

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[],
  toolbar?: (table: TableType<TData>) => React.ReactNode,
  table: TableType<TData>
}

export function DataTable<TData, TValue>({
  columns,
  data,
  toolbar,
  table,
}: DataTableProps<TData, TValue>) {

  const emptyStateImage = placeholderImages.find(p => p.id === "empty-dashboard");

  return (
    <div className="space-y-4">
      {toolbar && toolbar(table)}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-96 text-center"
                >
                  <div className="flex flex-col items-center justify-center gap-4">
                    {emptyStateImage && (
                       <Image
                        src={emptyStateImage.imageUrl}
                        width={300}
                        height={200}
                        alt={emptyStateImage.description}
                        data-ai-hint={emptyStateImage.imageHint}
                        className="rounded-lg"
                      />
                    )}
                    <h3 className="text-2xl font-bold tracking-tight">
                      No resources yet
                    </h3>
                    <p className="text-muted-foreground">
                      Start by adding your first learning resource.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <DataTablePagination table={table} />
    </div>
  )
}

/** This is a helper component for the table, but it's not exported */
DataTable.Pagination = DataTablePagination
