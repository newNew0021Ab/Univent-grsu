import { useState } from "react";
import { useLocation } from "wouter";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Plus, Eye, BarChart } from "lucide-react";

const organizerEvents = [
  {
    id: "1",
    title: "Конференция «AI в медицине»",
    category: "science",
    date: "2025-12-05",
    time: "14:00",
    location: "Аудитория 301",
    registered: 42,
    attended: 38,
    maxParticipants: 60,
  },
  {
    id: "2",
    title: "Хакатон по Python",
    category: "science",
    date: "2025-12-01",
    time: "09:00",
    location: "Компьютерный класс",
    registered: 48,
    attended: 45,
    maxParticipants: 50,
  },
  {
    id: "3",
    title: "Мастер-класс по дизайну",
    category: "culture",
    date: "2025-11-22",
    time: "18:00",
    location: "Онлайн (Zoom)",
    registered: 85,
    attended: 0,
    maxParticipants: 100,
  },
];

export default function OrganizerEvents() {
  const [, setLocation] = useLocation();

  const getAttendancePercentage = (attended: number, registered: number) => {
    if (registered === 0) return 0;
    return Math.round((attended / registered) * 100);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Мои мероприятия" notificationCount={5} />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Мои мероприятия</h1>
            <p className="text-muted-foreground">
              Управляйте созданными мероприятиями и отслеживайте участников
            </p>
          </div>
          
          <Button
            size="lg"
            className="gap-2"
            onClick={() => setLocation("/organizer/create")}
            data-testid="button-create-event"
          >
            <Plus className="w-5 h-5" />
            Создать мероприятие
          </Button>
        </div>

        <div className="space-y-4">
          {organizerEvents.map((event) => {
            const attendancePercent = getAttendancePercentage(event.attended, event.registered);
            const isUpcoming = new Date(event.date) > new Date();

            return (
              <Card key={event.id} className="hover-elevate" data-testid={`card-organizer-event-${event.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1 space-y-4">
                      <div>
                        <Badge className="mb-2">{event.category}</Badge>
                        <h3 className="text-2xl font-bold">{event.title}</h3>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}, {event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-3 gap-4 pt-2">
                        <div className="bg-muted/50 rounded-lg p-4">
                          <div className="text-sm text-muted-foreground mb-1">Зарегистрировано</div>
                          <div className="text-2xl font-bold text-primary">
                            {event.registered}
                            {event.maxParticipants && (
                              <span className="text-sm text-muted-foreground"> / {event.maxParticipants}</span>
                            )}
                          </div>
                        </div>

                        {!isUpcoming && (
                          <>
                            <div className="bg-muted/50 rounded-lg p-4">
                              <div className="text-sm text-muted-foreground mb-1">Пришло</div>
                              <div className="text-2xl font-bold text-success">{event.attended}</div>
                            </div>

                            <div className="bg-muted/50 rounded-lg p-4">
                              <div className="text-sm text-muted-foreground mb-1">Посещаемость</div>
                              <div className="text-2xl font-bold">{attendancePercent}%</div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex lg:flex-col gap-2">
                      <Button
                        variant="outline"
                        className="gap-2 flex-1"
                        onClick={() => setLocation(`/organizer/events/${event.id}/participants`)}
                        data-testid={`button-view-participants-${event.id}`}
                      >
                        <Eye className="w-4 h-4" />
                        <span className="hidden sm:inline">Участники</span>
                      </Button>
                      <Button
                        variant="outline"
                        className="gap-2 flex-1"
                        data-testid={`button-stats-${event.id}`}
                      >
                        <BarChart className="w-4 h-4" />
                        <span className="hidden sm:inline">Статистика</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {organizerEvents.length === 0 && (
          <Card>
            <CardContent className="py-16 text-center">
              <p className="text-muted-foreground text-lg mb-4">
                У вас пока нет созданных мероприятий
              </p>
              <Button
                size="lg"
                className="gap-2"
                onClick={() => setLocation("/organizer/create")}
              >
                <Plus className="w-5 h-5" />
                Создать первое мероприятие
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
