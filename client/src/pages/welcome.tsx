import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Target, BarChart3, ArrowRight, Users, Calendar, Award, TrendingUp, X, CheckCircle } from "lucide-react";

export default function WelcomePage() {
  const [, setLocation] = useLocation();
  const [showVideo, setShowVideo] = useState(false);

  const handleRoleSelect = (role: string) => {
    localStorage.setItem("demoRole", role);
    setLocation(`/${role}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-success/5">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 py-20 max-w-7xl relative z-10">
          <div className="text-center space-y-6 mb-16">
            <div className="inline-flex items-center gap-3 bg-primary/10 px-6 py-3 rounded-full mb-4">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-primary">Интерактивное демо для конкурса «100 идей для Беларуси»</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold text-foreground tracking-tight">
              Uni<span className="text-primary">vent</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-muted-foreground font-medium max-w-3xl mx-auto">
              Единая платформа студенческой жизни
            </p>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Цифровая система управления студенческими мероприятиями для вузов Беларуси
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => setShowVideo(!showVideo)}
                className="gap-2 text-base px-8"
                data-testid="button-watch-demo"
              >
                <Award className="w-5 h-5" />
                Посмотреть концепцию
              </Button>
              <a href="#roles">
                <Button size="lg" variant="outline" className="gap-2 text-base px-8" data-testid="button-try-demo">
                  Попробовать демо
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
            {[
              { value: "156", label: "Мероприятий", icon: Calendar },
              { value: "3,247", label: "Студентов", icon: Users },
              { value: "12,430", label: "Посещений", icon: TrendingUp },
              { value: "68%", label: "Вовлечённость", icon: Target },
            ].map((stat, i) => (
              <Card key={i} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-16 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Решаемая проблема</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <Card className="border-destructive/20">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-destructive/10 flex items-center justify-center">
                    <X className="w-6 h-6 text-destructive" />
                  </div>
                  <h3 className="text-xl font-semibold">До Univent</h3>
                </div>
                
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-destructive mt-1">•</span>
                    <span>Информация разбросана по десяткам каналов (Telegram, VK, сайты)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-destructive mt-1">•</span>
                    <span>Студенты пропускают 60-70% возможностей для развития</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-destructive mt-1">•</span>
                    <span>До 8 часов уходит на создание одного мероприятия</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-destructive mt-1">•</span>
                    <span>Нет данных о реальной вовлечённости студентов</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-destructive mt-1">•</span>
                    <span>Отчёты собираются вручную неделями</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* After */}
            <Card className="border-success/20">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold">С Univent</h3>
                </div>
                
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="text-success mt-1">•</span>
                    <span>Все мероприятия в одном календаре с умными фильтрами</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-success mt-1">•</span>
                    <span>Персональные уведомления о релевантных событиях</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-success mt-1">•</span>
                    <span>Создание мероприятия за 2 минуты с готовыми шаблонами</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-success mt-1">•</span>
                    <span>Аналитика в реальном времени и dashboards для администрации</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-success mt-1">•</span>
                    <span>Автоматическое формирование отчётов одним кликом</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section id="roles" className="py-20 scroll-mt-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Попробуйте платформу</h2>
            <p className="text-lg text-muted-foreground">Выберите роль для демонстрации возможностей</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Student */}
            <Card 
              className="group hover-elevate active-elevate-2 cursor-pointer transition-all border-2 hover:border-primary/50"
              onClick={() => handleRoleSelect("student")}
              data-testid="card-role-student"
            >
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/60 mx-auto flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-10 h-10 text-primary-foreground" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2">Студент</h3>
                  <p className="text-muted-foreground text-sm">
                    Календарь мероприятий, регистрация, цифровое портфолио
                  </p>
                </div>

                <div className="pt-4">
                  <div className="text-xs text-muted-foreground mb-2">Демо-аккаунт:</div>
                  <code className="text-xs bg-muted px-3 py-1 rounded">student@grsu.by</code>
                </div>

                <Button className="w-full gap-2" data-testid="button-enter-student">
                  Войти как студент
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Organizer */}
            <Card 
              className="group hover-elevate active-elevate-2 cursor-pointer transition-all border-2 hover:border-chart-3/50"
              onClick={() => handleRoleSelect("organizer")}
              data-testid="card-role-organizer"
            >
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-chart-3 to-chart-3/60 mx-auto flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <Target className="w-10 h-10 text-white" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2">Организатор</h3>
                  <p className="text-muted-foreground text-sm">
                    Создание событий, управление участниками, отметка присутствия
                  </p>
                </div>

                <div className="pt-4">
                  <div className="text-xs text-muted-foreground mb-2">Демо-аккаунт:</div>
                  <code className="text-xs bg-muted px-3 py-1 rounded">organizer@grsu.by</code>
                </div>

                <Button className="w-full gap-2 bg-chart-3 hover:bg-chart-3/90" data-testid="button-enter-organizer">
                  Войти как организатор
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Admin */}
            <Card 
              className="group hover-elevate active-elevate-2 cursor-pointer transition-all border-2 hover:border-success/50"
              onClick={() => handleRoleSelect("admin")}
              data-testid="card-role-admin"
            >
              <CardContent className="p-8 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-success to-success/60 mx-auto flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <BarChart3 className="w-10 h-10 text-success-foreground" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2">Администратор</h3>
                  <p className="text-muted-foreground text-sm">
                    Статистика, аналитика, выявление студентов группы риска
                  </p>
                </div>

                <div className="pt-4">
                  <div className="text-xs text-muted-foreground mb-2">Демо-аккаунт:</div>
                  <code className="text-xs bg-muted px-3 py-1 rounded">admin@grsu.by</code>
                </div>

                <Button className="w-full gap-2 bg-success hover:bg-success/90" data-testid="button-enter-admin">
                  Войти как администратор
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              💡 Подсказка: вы сможете переключаться между ролями прямо в интерфейсе
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card/30 border-t">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Проект для конкурса «100 идей для Беларуси» • УО «ГрГУ им. Янки Купалы»
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Авторы: Дешко М.А., Романцев А., Климашевский М., Крупович Р.
          </p>
        </div>
      </footer>
    </div>
  );
}
