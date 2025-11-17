import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEventSchema, insertRegistrationSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth endpoints
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: "Email и пароль обязательны" });
      }

      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(401).json({ error: "Неверный email или пароль" });
      }

      // In demo mode, we accept any password for demo accounts
      if (password !== "demo123" && user.password !== password) {
        return res.status(401).json({ error: "Неверный email или пароль" });
      }

      // Return user without password
      const { password: _, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Внутренняя ошибка сервера" });
    }
  });

  // Get current user (mock endpoint for demo)
  app.get("/api/auth/me", async (req, res) => {
    // In a real app, this would use session/JWT
    const userId = req.query.userId as string;
    
    if (!userId) {
      return res.status(401).json({ error: "Не авторизован" });
    }

    const user = await storage.getUser(userId);
    
    if (!user) {
      return res.status(404).json({ error: "Пользователь не найден" });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  });

  // Events endpoints
  app.get("/api/events", async (req, res) => {
    try {
      const events = await storage.getAllEvents();
      
      // Add registration counts
      const eventsWithCounts = await Promise.all(
        events.map(async (event) => {
          const registrations = await storage.getRegistrationsByEvent(event.id);
          return {
            ...event,
            registeredCount: registrations.length,
            attendedCount: registrations.filter(r => r.attended).length,
          };
        })
      );
      
      res.json({ events: eventsWithCounts });
    } catch (error) {
      console.error("Get events error:", error);
      res.status(500).json({ error: "Не удалось загрузить мероприятия" });
    }
  });

  app.get("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.getEvent(req.params.id);
      
      if (!event) {
        return res.status(404).json({ error: "Мероприятие не найдено" });
      }

      const registrations = await storage.getRegistrationsByEvent(event.id);
      
      res.json({
        event: {
          ...event,
          registeredCount: registrations.length,
          attendedCount: registrations.filter(r => r.attended).length,
        }
      });
    } catch (error) {
      console.error("Get event error:", error);
      res.status(500).json({ error: "Не удалось загрузить мероприятие" });
    }
  });

  app.post("/api/events", async (req, res) => {
    try {
      const validated = insertEventSchema.parse(req.body);
      const event = await storage.createEvent(validated);
      res.status(201).json({ event });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Неверные данные", details: error.errors });
      }
      console.error("Create event error:", error);
      res.status(500).json({ error: "Не удалось создать мероприятие" });
    }
  });

  app.put("/api/events/:id", async (req, res) => {
    try {
      const event = await storage.updateEvent(req.params.id, req.body);
      
      if (!event) {
        return res.status(404).json({ error: "Мероприятие не найдено" });
      }

      res.json({ event });
    } catch (error) {
      console.error("Update event error:", error);
      res.status(500).json({ error: "Не удалось обновить мероприятие" });
    }
  });

  app.delete("/api/events/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteEvent(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Мероприятие не найдено" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Delete event error:", error);
      res.status(500).json({ error: "Не удалось удалить мероприятие" });
    }
  });

  // Get events by organizer
  app.get("/api/organizer/:organizerId/events", async (req, res) => {
    try {
      const events = await storage.getEventsByOrganizer(req.params.organizerId);
      
      const eventsWithCounts = await Promise.all(
        events.map(async (event) => {
          const registrations = await storage.getRegistrationsByEvent(event.id);
          return {
            ...event,
            registeredCount: registrations.length,
            attendedCount: registrations.filter(r => r.attended).length,
          };
        })
      );
      
      res.json({ events: eventsWithCounts });
    } catch (error) {
      console.error("Get organizer events error:", error);
      res.status(500).json({ error: "Не удалось загрузить мероприятия" });
    }
  });

  // Registrations endpoints
  app.get("/api/registrations/user/:userId", async (req, res) => {
    try {
      const registrations = await storage.getRegistrationsByUser(req.params.userId);
      
      // Populate with event data
      const registrationsWithEvents = await Promise.all(
        registrations.map(async (reg) => {
          const event = await storage.getEvent(reg.eventId);
          return { ...reg, event };
        })
      );
      
      res.json({ registrations: registrationsWithEvents });
    } catch (error) {
      console.error("Get user registrations error:", error);
      res.status(500).json({ error: "Не удалось загрузить регистрации" });
    }
  });

  app.get("/api/registrations/event/:eventId", async (req, res) => {
    try {
      const registrations = await storage.getRegistrationsByEvent(req.params.eventId);
      
      // Populate with user data
      const registrationsWithUsers = await Promise.all(
        registrations.map(async (reg) => {
          const user = await storage.getUser(reg.userId);
          return { ...reg, user };
        })
      );
      
      res.json({ registrations: registrationsWithUsers });
    } catch (error) {
      console.error("Get event registrations error:", error);
      res.status(500).json({ error: "Не удалось загрузить участников" });
    }
  });

  app.post("/api/registrations", async (req, res) => {
    try {
      const validated = insertRegistrationSchema.parse(req.body);
      
      // Check if already registered
      const existing = await storage.getUserEventRegistration(validated.userId, validated.eventId);
      if (existing) {
        return res.status(400).json({ error: "Вы уже зарегистрированы на это мероприятие" });
      }

      const registration = await storage.createRegistration(validated);
      res.status(201).json({ registration });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Неверные данные", details: error.errors });
      }
      console.error("Create registration error:", error);
      res.status(500).json({ error: "Не удалось зарегистрироваться" });
    }
  });

  app.delete("/api/registrations/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteRegistration(req.params.id);
      
      if (!deleted) {
        return res.status(404).json({ error: "Регистрация не найдена" });
      }

      res.json({ success: true });
    } catch (error) {
      console.error("Delete registration error:", error);
      res.status(500).json({ error: "Не удалось отменить регистрацию" });
    }
  });

  app.patch("/api/registrations/:id/attendance", async (req, res) => {
    try {
      const { attended } = req.body;
      
      if (typeof attended !== "boolean") {
        return res.status(400).json({ error: "Поле 'attended' должно быть boolean" });
      }

      const registration = await storage.updateRegistration(req.params.id, { attended });
      
      if (!registration) {
        return res.status(404).json({ error: "Регистрация не найдена" });
      }

      res.json({ registration });
    } catch (error) {
      console.error("Update attendance error:", error);
      res.status(500).json({ error: "Не удалось обновить присутствие" });
    }
  });

  // Stats endpoint for admin
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getStats();
      res.json(stats);
    } catch (error) {
      console.error("Get stats error:", error);
      res.status(500).json({ error: "Не удалось загрузить статистику" });
    }
  });

  // Portfolio endpoint
  app.get("/api/portfolio/:userId", async (req, res) => {
    try {
      const registrations = await storage.getRegistrationsByUser(req.params.userId);
      const attended = registrations.filter(r => r.attended);
      
      // Calculate stats
      const categoryCounts = new Map<string, number>();
      let volunteerHours = 0;
      let scienceConferences = 0;
      let careerMeetings = 0;

      for (const reg of attended) {
        const event = await storage.getEvent(reg.eventId);
        if (event) {
          categoryCounts.set(event.category, (categoryCounts.get(event.category) || 0) + 1);
          
          if (event.category === "volunteer") volunteerHours += 3; // Assume 3 hours per event
          if (event.category === "science") scienceConferences++;
          if (event.category === "career") careerMeetings++;
        }
      }

      const categoryStats = Array.from(categoryCounts.entries()).map(([category, count]) => ({
        category,
        count,
      }));

      // Get achievements (attended events)
      const achievements = await Promise.all(
        attended.map(async (reg) => {
          const event = await storage.getEvent(reg.eventId);
          return event ? {
            id: reg.id,
            title: event.title,
            date: event.date,
            category: event.category,
            hasCertificate: true,
          } : null;
        })
      );

      res.json({
        totalEvents: attended.length,
        volunteerHours,
        scienceConferences,
        careerMeetings,
        categoryStats,
        achievements: achievements.filter(a => a !== null),
      });
    } catch (error) {
      console.error("Get portfolio error:", error);
      res.status(500).json({ error: "Не удалось загрузить портфолио" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
