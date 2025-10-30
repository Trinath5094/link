import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="container py-8">
      <div className="space-y-4">
        <Skeleton className="h-9 w-1/4" />
        <Skeleton className="h-10 w-full" />
        <div className="border rounded-md">
            <Skeleton className="h-12 w-full" />
            <div className="p-4 space-y-2 border-t">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
            </div>
        </div>
      </div>
    </div>
  );
}
