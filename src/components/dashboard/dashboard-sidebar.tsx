
"use client";

import { categories, progressStatuses, type Resource } from "@/lib/types";
import { AiAssistant } from "./ai-assistant";
import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/card";
import { type Table } from "@tanstack/react-table";

interface DashboardSidebarProps<TData> {
    table: Table<TData>
    onAddResource: (resource: Omit<Resource, 'id' | 'createdAt' | 'timeSpent'>) => void;
    user: { name?: string | null; image?: string | null, email?: string | null };
}

export function DashboardSidebar<TData>({ table, onAddResource, user }: DashboardSidebarProps<TData>) {
    const categoryOptions = categories.map(c => ({ label: c, value: c }))
    const progressOptions = progressStatuses.map(p => ({ label: p, value: p }))
    return (
        <aside className="sticky top-16 lg:py-8 space-y-6 hidden lg:block">
            <AiAssistant onAddResource={onAddResource} user={user} />
            <Card>
                <CardHeader>
                    <CardTitle>Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <h4 className="text-sm font-medium">Category</h4>
                        {table.getColumn("category") && (
                            <DataTableFacetedFilter
                                column={table.getColumn("category")}
                                title="Category"
                                options={categoryOptions}
                            />
                        )}
                    </div>
                     <div className="space-y-2">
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
        </aside>
    );
}
