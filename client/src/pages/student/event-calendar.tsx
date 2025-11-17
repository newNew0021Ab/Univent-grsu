import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, MapPin, Users, Search, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { Event } from "@shared/schema";

const categories = [
  { id: "all", label: "Все категории", color: "default" },
  { id: "science", label: "Наука", color: "blue" },
  { id: "sports", label: "Спорт", color: "green" },
  { id: "culture", label: "Культура", color: "purple" },
  { id: "volunteer", label: "Волонтёрство", color: "orange" },
  { id: "career", label: "Карьера", color: "cyan" },
  { id: "patriotic", label: "Патриотическое", color: "red" },
];

const formats = [
  { id: "all", label: "Все форматы" },
  { id: "in-person", label: "Очные" },
  { id: "online", label: "Онлайн" },
  { id: "hybrid", label: "Гибридные" },
];

type EventWithCounts = Event & {
  registeredCount: number;
  attendedCount: number;
};

export default function EventCalendar() {
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const userId = localStorage.getItem("demoUserId") || "student-1";

  const { data: eventsData, isLoading: isLoadingEvents } = useQuery<{ events: EventWithCounts[] }>({
    queryKey: ["/api/events"],
  });

  const { data: registrationsData } = useQuery<{ registrations: Array<{ eventId: string }> }>({
    queryKey: ["/api/registrations/user", userId],
  });

  const registrationMutation = useMutation({
    mutationFn: async (data: { eventId: string; userId: string }) => {
      const res = await apiRequest("POST", "/api/registrations", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/registrations/user", userId] });
    },
  });

  const handleRegister = (eventId: string, eventTitle: string) => {
    registrationMutation.mutate(
      { eventId, userId },
      {
        onSuccess: () => {
          toast({
            title: "Успешно!",
            description: `Вы зарегистрированы на "${eventTitle}". Мы напомним за день до события.`,
          });
        },
        onError: (error: Error) => {
          toast({
            title: "Ошибка",
            description: error.message || "Не удалось зарегистрироваться",
            variant: "destructive",
          });
        },
      }
    );
  };

  const registeredEventIds = new Set(
    registrationsData?.registrations.map((r) => r.eventId) || []
  );

  const events = eventsData?.events || [];
  const filteredEvents = events.filter(event => {
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    const matchesFormat = selectedFormat === "all" || event.format === selectedFormat;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesFormat && matchesSearch;
  });

  const getCategoryColor = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category?.color || "default";
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Календарь мероприятий" notificationCount={3} />

      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-6 flex-shrink-0">
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Поиск</h3>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Найти мероприятие..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                    data-testid="input-search-events"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold">Категории</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {categories.map((category) => (
                  <div key={category.id} className="flex items-center gap-2">
                    <Checkbox
                      id={category.id}
                      checked={selectedCategory === category.id}
                      onCheckedChange={() => setSelectedCategory(category.id)}
                      data-testid={`checkbox-category-${category.id}`}
                    />
                    <label
                      htmlFor={category.id}
                      className="text-sm cursor-pointer flex-1"
                    >
                      {category.label}
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="font-semibold">Формат</h3>
              </CardHeader>
              <CardContent className="space-y-3">
                {formats.map((format) => (
                  <div key={format.id} className="flex items-center gap-2">
                    <Checkbox
                      id={format.id}
                      checked={selectedFormat === format.id}
                      onCheckedChange={() => setSelectedFormat(format.id)}
                      data-testid={`checkbox-format-${format.id}`}
                    />
                    <label
                      htmlFor={format.id}
                      className="text-sm cursor-pointer flex-1"
                    >
                      {format.label}
                    </label>
                  </div>
                ))}
              </CardContent>
            </Card>
          </aside>

          {/* Events Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                {isLoadingEvents ? "Загрузка..." : `Найдено мероприятий: ${filteredEvents.length}`}
              </h2>
            </div>

            {isLoadingEvents ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="flex flex-col">
                    <CardHeader>
                      <Skeleton className="h-6 w-24 mb-3" />
                      <Skeleton className="h-6 w-full" />
                    </CardHeader>
                    <CardContent className="space-y-3 flex-1">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                    <CardFooter>
                      <Skeleton className="h-10 w-full" />
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredEvents.map((event) => {
                  const isRegistered = registeredEventIds.has(event.id);
                  const categoryData = categories.find(c => c.id === event.category);
                  
                  return (
                    <Card key={event.id} className="hover-elevate flex flex-col" data-testid={`card-event-${event.id}`}>
                      <CardHeader>
                        <Badge className="w-fit mb-3" variant={isRegistered ? "default" : "secondary"}>
                          {categoryData?.label || event.category}
                        </Badge>
                        <h3 className="font-bold text-lg leading-tight">{event.title}</h3>
                      </CardHeader>
                      
                      <CardContent className="space-y-3 flex-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })}, {event.time}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span>
                            Участвуют: {event.registeredCount} чел.
                            {event.maxParticipants && ` / ${event.maxParticipants}`}
                          </span>
                        </div>
                      </CardContent>
                      
                      <CardFooter>
                        {isRegistered ? (
                          <Button 
                            className="w-full bg-success hover:bg-success/90 gap-2"
                            disabled
                            data-testid={`button-registered-${event.id}`}
                          >
                            <Check className="w-4 h-4" />
                            Вы зарегистрированы
                          </Button>
                        ) : (
                          <Button
                            className="w-full"
                            onClick={() => handleRegister(event.id, event.title)}
                            disabled={registrationMutation.isPending}
                            data-testid={`button-register-${event.id}`}
                          >
                            {registrationMutation.isPending ? "Регистрация..." : "Участвую"}
                          </Button>
                        )}
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            )}

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  По вашему запросу ничего не найдено
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSelectedFormat("all");
                    setSearchQuery("");
                  }}
                  data-testid="button-reset-filters"
                >
                  Сбросить фильтры
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
