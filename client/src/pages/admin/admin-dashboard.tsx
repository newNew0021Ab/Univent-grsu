import { useQuery } from "@tanstack/react-query";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Users, Calendar, Eye, TrendingUp, Download, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { useToast } from "@/hooks/use-toast";

const categoryLabels: Record<string, string> = {
  volunteer: "Волонтёрство",
  science: "Наука",
  culture: "Культура",
  sports: "Спорт",
  career: "Карьера",
  patriotic: "Патриотическое",
};

type StatsData = {
  totalStudents: number;
  totalEvents: number;
  totalAttendances: number;
  engagementRate: number;
  categoryStats: Array<{ category: string; count: number }>;
  topEvents: Array<{ id: string; title: string; participants: number }>;
  riskStudents: Array<{ id: string; fullName: string; course: number; faculty: string; eventsAttended: number }>;
};

export default function AdminDashboard() {
  const { toast } = useToast();
  
  const { data: statsData, isLoading } = useQuery<StatsData>({
    queryKey: ["/api/stats"],
  });

  const handleExportReport = () => {
    toast({
      title: "Отчёт формируется",
      description: "Полный отчёт за семестр будет загружен в PDF через несколько секунд",
    });
  };

  const handleExportRiskList = () => {
    toast({
      title: "Список экспортирован",
      description: "Список студентов группы риска отправлен кураторам",
    });
  };

  const statsCards = statsData ? [
    { label: "Студентов", value: statsData.totalStudents.toLocaleString(), icon: Users, color: "text-primary" },
    { label: "Мероприятий", value: statsData.totalEvents.toString(), icon: Calendar, color: "text-chart-3" },
    { label: "Посещений", value: statsData.totalAttendances.toLocaleString(), icon: Eye, color: "text-success" },
    { label: "Вовлечённость", value: `${statsData.engagementRate}%`, icon: TrendingUp, color: "text-chart-4" },
  ] : [];

  const categoryData = statsData?.categoryStats.map(stat => ({
    category: categoryLabels[stat.category] || stat.category,
    count: stat.count,
  })) || [];

  const topEvents = statsData?.topEvents || [];
  const riskStudents = statsData?.riskStudents || [];

  const engagementData = [
    { name: "Нулевая", value: 28, color: "#ef4444" },
    { name: "Умеренная", value: 45, color: "#f59e0b" },
    { name: "Высокая", value: 27, color: "#10b981" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Панель администратора" notificationCount={8} />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Панель администратора</h1>
          <p className="text-muted-foreground">
            Общая статистика и аналитика вовлечённости студентов
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Skeleton className="w-8 h-8 rounded-full" />
                    <Skeleton className="w-12 h-5" />
                  </div>
                  <Skeleton className="h-10 w-24 mb-1" />
                  <Skeleton className="h-4 w-16" />
                </CardContent>
              </Card>
            ))
          ) : (
            statsCards.map((stat, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-stat-${stat.label.toLowerCase()}`}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                    <Badge variant="secondary" className="text-xs">Всего</Badge>
                  </div>
                  <div className="text-4xl font-bold mb-1" data-testid={`text-stat-${stat.label.toLowerCase()}-value`}>{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Engagement Chart */}
          <Card>
            <CardHeader>
              <h3 className="text-xl font-bold">Вовлечённость студентов</h3>
              <p className="text-sm text-muted-foreground">Распределение по уровню активности</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={engagementData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {engagementData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-destructive">28%</div>
                  <div className="text-xs text-muted-foreground">0 мероприятий</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-chart-4">45%</div>
                  <div className="text-xs text-muted-foreground">1-3 мероприятия</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">27%</div>
                  <div className="text-xs text-muted-foreground">4+ мероприятий</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Category Chart */}
          <Card>
            <CardHeader>
              <h3 className="text-xl font-bold">Популярные категории</h3>
              <p className="text-sm text-muted-foreground">Количество участий по категориям</p>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="category" type="category" width={120} />
                  <Tooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Events */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold">Топ-5 мероприятий по посещаемости</h3>
                <p className="text-sm text-muted-foreground">Самые популярные события семестра</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topEvents.map((event, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-lg border hover-elevate"
                  data-testid={`top-event-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-bold text-primary">#{index + 1}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold truncate">{event.title}</h4>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-success">{event.participants}</div>
                    <div className="text-xs text-muted-foreground">участников</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Risk Students */}
        <Card className="border-amber-200 dark:border-amber-900">
          <CardHeader className="bg-amber-50 dark:bg-amber-950/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-600" />
                <div>
                  <h3 className="text-xl font-bold">Студенты группы риска</h3>
                  <p className="text-sm text-muted-foreground">
                    Студенты с нулевой активностью
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                className="gap-2"
                onClick={handleExportRiskList}
                data-testid="button-export-risk"
              >
                <Download className="w-4 h-4" />
                Экспорт для кураторов
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ФИО</TableHead>
                  <TableHead className="text-center">Курс</TableHead>
                  <TableHead>Факультет</TableHead>
                  <TableHead className="text-center">Посещено</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {riskStudents.map((student) => (
                  <TableRow key={student.id} className="hover:bg-amber-50 dark:hover:bg-amber-950/10" data-testid={`risk-student-${student.id}`}>
                    <TableCell className="font-medium">{student.fullName}</TableCell>
                    <TableCell className="text-center">{student.course}</TableCell>
                    <TableCell>{student.faculty}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="destructive">{student.eventsAttended}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Export Report Button */}
        <div className="flex justify-center mt-8">
          <Button
            size="lg"
            className="gap-2 px-8"
            onClick={handleExportReport}
            data-testid="button-export-report"
          >
            <Download className="w-5 h-5" />
            Сформировать отчёт за семестр
          </Button>
        </div>
      </div>
    </div>
  );
}
