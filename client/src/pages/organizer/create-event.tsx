import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FileText, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { insertEventSchema, type InsertEvent } from "@shared/schema";

const templates = [
  {
    id: "science",
    title: "Научная конференция",
    description: "Шаблон положения для научных конференций, семинаров и симпозиумов",
    fields: {
      category: "science",
      description: "Научная конференция с участием студентов и преподавателей",
    },
  },
  {
    id: "sports",
    title: "Спортивное соревнование",
    description: "Шаблон для спортивных мероприятий, турниров и соревнований",
    fields: {
      category: "sports",
      description: "Спортивное соревнование среди студентов университета",
    },
  },
  {
    id: "volunteer",
    title: "Волонтёрская акция",
    description: "Шаблон для волонтёрских мероприятий и благотворительных акций",
    fields: {
      category: "volunteer",
      description: "Волонтёрская акция с участием студентов-добровольцев",
    },
  },
];

export default function CreateEvent() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [showTemplates, setShowTemplates] = useState(false);
  
  const organizerId = localStorage.getItem("demoUserId") || "organizer-1";
  
  const form = useForm<InsertEvent>({
    resolver: zodResolver(insertEventSchema),
    defaultValues: {
      title: "",
      category: "science",
      date: "",
      time: "",
      location: "",
      format: "in-person",
      description: "",
      maxParticipants: null,
      organizerId,
    },
  });

  const createEventMutation = useMutation({
    mutationFn: async (eventData: InsertEvent) => {
      const res = await apiRequest("POST", "/api/events", eventData);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/organizer", organizerId, "events"] });
    },
  });

  const handleTemplateSelect = (template: typeof templates[0]) => {
    Object.entries(template.fields).forEach(([key, value]) => {
      form.setValue(key as keyof InsertEvent, value);
    });
    setShowTemplates(false);
    toast({
      title: "Шаблон применён",
      description: `Форма заполнена на основе шаблона "${template.title}"`,
    });
  };

  const onSubmit = (data: InsertEvent) => {
    const eventData: InsertEvent = {
      ...data,
      organizerId,
    };

    createEventMutation.mutate(eventData, {
      onSuccess: () => {
        toast({
          title: "Мероприятие опубликовано!",
          description: "Оно видно всем студентам в календаре мероприятий",
        });
        setTimeout(() => {
          setLocation("/organizer");
        }, 1500);
      },
      onError: (error: Error) => {
        toast({
          title: "Ошибка",
          description: error.message || "Не удалось создать мероприятие",
          variant: "destructive",
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Создать мероприятие" />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Создать мероприятие</h1>
          <p className="text-muted-foreground">
            Заполните форму или используйте готовый шаблон положения
          </p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Информация о мероприятии</h2>
              
              <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="gap-2" data-testid="button-show-templates">
                    <FileText className="w-4 h-4" />
                    Выбрать шаблон
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Выберите шаблон положения</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    {templates.map((template) => (
                      <Card
                        key={template.id}
                        className="hover-elevate cursor-pointer"
                        onClick={() => handleTemplateSelect(template)}
                        data-testid={`template-${template.id}`}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Sparkles className="w-6 h-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-bold text-lg mb-2">{template.title}</h3>
                              <p className="text-sm text-muted-foreground">{template.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Название мероприятия *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Например: Конференция «Цифровые технологии»"
                          data-testid="input-title"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Категория *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="Выберите категорию" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="science">Наука</SelectItem>
                            <SelectItem value="sports">Спорт</SelectItem>
                            <SelectItem value="culture">Культура</SelectItem>
                            <SelectItem value="volunteer">Волонтёрство</SelectItem>
                            <SelectItem value="career">Карьера</SelectItem>
                            <SelectItem value="patriotic">Патриотическое</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="format"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Формат *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-format">
                              <SelectValue placeholder="Выберите формат" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="in-person">Очное</SelectItem>
                            <SelectItem value="online">Онлайн</SelectItem>
                            <SelectItem value="hybrid">Гибридное</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Дата *</FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            data-testid="input-date"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Время *</FormLabel>
                        <FormControl>
                          <Input
                            type="time"
                            data-testid="input-time"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Место проведения *</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Например: Аудитория 301 или ссылка на Zoom"
                          data-testid="input-location"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="maxParticipants"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Максимум участников (необязательно)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="Оставьте пустым, если без ограничений"
                          data-testid="input-max-participants"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : null)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Описание *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Подробное описание мероприятия, программа, требования к участникам..."
                          rows={6}
                          data-testid="input-description"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-3 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 bg-success hover:bg-success/90"
                    disabled={createEventMutation.isPending}
                    data-testid="button-publish"
                  >
                    {createEventMutation.isPending ? "Публикация..." : "Опубликовать мероприятие"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setLocation("/organizer")}
                    disabled={createEventMutation.isPending}
                    data-testid="button-cancel"
                  >
                    Отмена
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
