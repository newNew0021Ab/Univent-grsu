import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award, Calendar, Heart, Trophy, Briefcase, Flag, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const stats = [
  { label: "Посещено мероприятий", value: 12, icon: Calendar, color: "text-primary" },
  { label: "Часов волонтёрства", value: 24, icon: Heart, color: "text-success" },
  { label: "Научных конференций", value: 3, icon: Trophy, color: "text-chart-3" },
  { label: "Карьерных встреч", value: 2, icon: Briefcase, color: "text-chart-4" },
];

const categoryStats = [
  { category: "Наука", count: 3, icon: Trophy },
  { category: "Волонтёрство", count: 5, icon: Heart },
  { category: "Спорт", count: 2, icon: Flag },
  { category: "Культура", count: 2, icon: Award },
];

const achievements = [
  {
    id: "1",
    title: "Научная конференция «AI в медицине»",
    date: "2025-10-15",
    category: "Наука",
    hasCertificate: true,
  },
  {
    id: "2",
    title: "Волонтёрская акция «Чистый город»",
    date: "2025-10-08",
    category: "Волонтёрство",
    hasCertificate: true,
  },
  {
    id: "3",
    title: "Хакатон по Python",
    date: "2025-09-20",
    category: "Наука",
    hasCertificate: true,
  },
  {
    id: "4",
    title: "Концерт студенческих групп",
    date: "2025-09-15",
    category: "Культура",
    hasCertificate: false,
  },
];

export default function Portfolio() {
  const { toast } = useToast();

  const handleExportPortfolio = () => {
    toast({
      title: "Экспорт начат",
      description: "Ваше портфолио будет загружено в формате PDF через несколько секунд",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Цифровое портфолио" notificationCount={1} />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Моё цифровое портфолио</h1>
          <p className="text-muted-foreground">
            Здесь собраны все ваши достижения и активность во внеучебной деятельности
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover-elevate">
              <CardContent className="p-6 text-center">
                <stat.icon className={`w-12 h-12 mx-auto mb-4 ${stat.color}`} />
                <div className="text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Categories */}
        <Card className="mb-8">
          <CardHeader>
            <h2 className="text-2xl font-bold">Категории участий</h2>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {categoryStats.map((cat, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <cat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-semibold">{cat.category}</div>
                    <div className="text-2xl font-bold text-primary">{cat.count}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements Timeline */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Достижения</h2>
              <Badge variant="secondary">{achievements.length} записей</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start gap-4 p-4 rounded-lg border hover-elevate"
                  data-testid={`achievement-${achievement.id}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg mb-1">{achievement.title}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-2">
                      <span>{new Date(achievement.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                      <Badge variant="secondary" className="text-xs">{achievement.category}</Badge>
                    </div>
                    {achievement.hasCertificate && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 mt-2"
                        data-testid={`button-download-cert-${achievement.id}`}
                      >
                        <Download className="w-4 h-4" />
                        Скачать сертификат (PDF)
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Export Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            className="gap-2 px-8"
            onClick={handleExportPortfolio}
            data-testid="button-export-portfolio"
          >
            <Download className="w-5 h-5" />
            Экспортировать портфолио в PDF
          </Button>
        </div>
      </div>
    </div>
  );
}
