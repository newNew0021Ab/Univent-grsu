import { useState } from "react";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, MapPin, Clock, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const myEvents = [
  {
    id: "1",
    title: "Конференция «AI в медицине»",
    category: "science",
    date: "2025-12-05",
    time: "14:00",
    location: "Аудитория 301",
    status: "upcoming",
    qrCode: "QR123456",
  },
  {
    id: "2",
    title: "Встреча с IT-компанией EPAM",
    category: "career",
    date: "2025-11-25",
    time: "15:00",
    location: "Конференц-зал",
    status: "upcoming",
    qrCode: "QR789012",
  },
  {
    id: "3",
    title: "Хакатон по Python",
    category: "science",
    date: "2025-10-15",
    time: "09:00",
    location: "Компьютерный класс",
    status: "past",
    attended: true,
  },
  {
    id: "4",
    title: "Волонтёрская акция",
    category: "volunteer",
    date: "2025-10-08",
    time: "10:00",
    location: "Городской парк",
    status: "past",
    attended: true,
  },
];

export default function MyEvents() {
  const { toast } = useToast();
  const [events, setEvents] = useState(myEvents);

  const upcomingEvents = events.filter(e => e.status === "upcoming");
  const pastEvents = events.filter(e => e.status === "past");

  const handleCancelRegistration = (eventId: string, eventTitle: string) => {
    setEvents(prev => prev.filter(e => e.id !== eventId));
    toast({
      title: "Регистрация отменена",
      description: `Вы отменили регистрацию на "${eventTitle}"`,
      variant: "destructive",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Мои мероприятия" notificationCount={2} />

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Мои мероприятия</h1>
          <p className="text-muted-foreground">
            Управляйте своими регистрациями и просматривайте историю посещений
          </p>
        </div>

        <Tabs defaultValue="upcoming" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="upcoming" data-testid="tab-upcoming">
              Предстоящие ({upcomingEvents.length})
            </TabsTrigger>
            <TabsTrigger value="past" data-testid="tab-past">
              Прошедшие ({pastEvents.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4">
            {upcomingEvents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    У вас нет предстоящих мероприятий
                  </p>
                  <Button variant="outline" className="mt-4">
                    Найти мероприятие
                  </Button>
                </CardContent>
              </Card>
            ) : (
              upcomingEvents.map((event) => (
                <Card key={event.id} className="hover-elevate" data-testid={`card-my-event-${event.id}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1 space-y-4">
                        <div>
                          <Badge className="mb-2">{event.category}</Badge>
                          <h3 className="text-xl font-bold">{event.title}</h3>
                        </div>

                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(event.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleCancelRegistration(event.id, event.title)}
                          className="gap-2"
                          data-testid={`button-cancel-${event.id}`}
                        >
                          <X className="w-4 h-4" />
                          Отменить участие
                        </Button>
                      </div>

                      <div className="flex flex-col items-center justify-center bg-muted/50 rounded-lg p-6 md:w-48">
                        <div className="text-sm font-medium mb-2 text-center">QR-код для отметки</div>
                        <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center border-2 border-border">
                          <div className="text-xs text-center text-muted-foreground p-4">
                            QR-код<br/>будет активен<br/>в день события
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2">
                          {event.qrCode}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="past" className="space-y-4">
            {pastEvents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    У вас пока нет посещённых мероприятий
                  </p>
                </CardContent>
              </Card>
            ) : (
              pastEvents.map((event) => (
                <Card key={event.id} className="opacity-90" data-testid={`card-past-event-${event.id}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                      <div className="flex-1 space-y-3">
                        <div>
                          <Badge variant="secondary" className="mb-2">{event.category}</Badge>
                          <h3 className="text-xl font-bold">{event.title}</h3>
                        </div>

                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(event.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        {event.attended && (
                          <Badge variant="default" className="bg-success">
                            ✓ Посещено
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
