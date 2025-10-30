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
import { type Resource, type Category } from "@/lib/types";

export default function AnalyticsPage() {
  const data: Resource[] = mockResources;

  const totalResources = data.length;
  const totalTimeSpent = data.reduce((acc, curr) => acc + curr.timeSpent, 0);
  const timeInHours = (totalTimeSpent / 3600).toFixed(1);

  const completedResources = data.filter(r => r.progress === 'Completed').length;
  
  const categoryData = data.reduce((acc, resource) => {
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


  return (
    <div className="container flex-1 space-y-4">
      <PageHeader
        title="Analytics"
        description="Visualize your learning journey and track your progress over time."
      />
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
                {((completedResources / totalResources) * 100).toFixed(0)}% completion rate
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
    </div>
  );
}
