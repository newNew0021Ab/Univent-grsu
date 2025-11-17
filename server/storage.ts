import { type User, type InsertUser, type Event, type InsertEvent, type Registration, type InsertRegistration } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  
  // Events
  getEvent(id: string): Promise<Event | undefined>;
  getAllEvents(): Promise<Event[]>;
  getEventsByOrganizer(organizerId: string): Promise<Event[]>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, event: Partial<InsertEvent>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;
  
  // Registrations
  getRegistration(id: string): Promise<Registration | undefined>;
  getRegistrationsByEvent(eventId: string): Promise<Registration[]>;
  getRegistrationsByUser(userId: string): Promise<Registration[]>;
  getUserEventRegistration(userId: string, eventId: string): Promise<Registration | undefined>;
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  updateRegistration(id: string, data: Partial<Registration>): Promise<Registration | undefined>;
  deleteRegistration(id: string): Promise<boolean>;
  
  // Stats
  getStats(): Promise<{
    totalStudents: number;
    totalEvents: number;
    totalAttendances: number;
    engagementRate: number;
    categoryStats: Array<{ category: string; count: number }>;
    topEvents: Array<{ id: string; title: string; participants: number }>;
    riskStudents: Array<{ id: string; fullName: string; course: number; faculty: string; eventsAttended: number }>;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private events: Map<string, Event>;
  private registrations: Map<string, Registration>;

  constructor() {
    this.users = new Map();
    this.events = new Map();
    this.registrations = new Map();
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Create demo users
    const demoUsers = [
      {
        email: "student@grsu.by",
        password: "demo123",
        role: "student",
        fullName: "Иванов Пётр Сергеевич",
        faculty: "МиИ",
        course: 2,
      },
      {
        email: "organizer@grsu.by",
        password: "demo123",
        role: "organizer",
        fullName: "Петрова Анна Владимировна",
        faculty: "Экономика",
        course: null,
      },
      {
        email: "admin@grsu.by",
        password: "demo123",
        role: "admin",
        fullName: "Сидоров Игорь Александрович",
        faculty: null,
        course: null,
      },
    ];

    const userIds: string[] = [];
    demoUsers.forEach((userData) => {
      const id = randomUUID();
      userIds.push(id);
      this.users.set(id, { ...userData, id, avatarUrl: null });
    });

    const organizerId = userIds[1]; // Organizer

    // Create demo events
    const demoEvents = [
      {
        title: "Конференция «AI в медицине»",
        category: "science",
        date: "2025-12-05",
        time: "14:00",
        location: "Аудитория 301",
        format: "in-person",
        description: "Научная конференция с участием студентов и преподавателей по применению искусственного интеллекта в медицине",
        maxParticipants: 60,
        organizerId,
      },
      {
        title: "Волонтёрская акция «Помощь приюту»",
        category: "volunteer",
        date: "2025-11-18",
        time: "10:00",
        location: "Приют для животных",
        format: "in-person",
        description: "Помощь городскому приюту для животных: уборка территории, кормление, выгул собак",
        maxParticipants: 40,
        organizerId,
      },
      {
        title: "Кубок первокурсника",
        category: "sports",
        date: "2025-11-20",
        time: "16:00",
        location: "Спортзал ГрГУ",
        format: "in-person",
        description: "Спортивные соревнования между факультетами для студентов первого курса",
        maxParticipants: 200,
        organizerId,
      },
      {
        title: "Мастер-класс по дизайну",
        category: "culture",
        date: "2025-11-22",
        time: "18:00",
        location: "Онлайн (Zoom)",
        format: "online",
        description: "Мастер-класс по современным принципам UX/UI дизайна от профессионалов индустрии",
        maxParticipants: 100,
        organizerId,
      },
      {
        title: "Встреча с IT-компанией EPAM",
        category: "career",
        date: "2025-11-25",
        time: "15:00",
        location: "Конференц-зал",
        format: "hybrid",
        description: "Карьерная встреча с представителями EPAM: стажировки, вакансии, советы по трудоустройству",
        maxParticipants: 150,
        organizerId,
      },
      {
        title: "Встреча с ветеранами",
        category: "patriotic",
        date: "2025-11-28",
        time: "12:00",
        location: "Актовый зал",
        format: "in-person",
        description: "Патриотическая встреча с ветеранами Великой Отечественной войны",
        maxParticipants: 100,
        organizerId,
      },
      {
        title: "Хакатон по Python",
        category: "science",
        date: "2025-12-01",
        time: "09:00",
        location: "Компьютерный класс",
        format: "in-person",
        description: "24-часовой хакатон по разработке на Python с призами от партнёров",
        maxParticipants: 50,
        organizerId,
      },
      {
        title: "Концерт студенческих групп",
        category: "culture",
        date: "2025-12-03",
        time: "19:00",
        location: "Концертный зал",
        format: "in-person",
        description: "Большой концерт творческих коллективов университета",
        maxParticipants: 300,
        organizerId,
      },
    ];

    const eventIds: string[] = [];
    demoEvents.forEach((eventData) => {
      const id = randomUUID();
      eventIds.push(id);
      this.events.set(id, { ...eventData, id, imageUrl: null, createdAt: new Date() });
    });

    // Create demo registrations (student registered for first 2 events)
    const studentId = userIds[0];
    [0, 1].forEach((index) => {
      const regId = randomUUID();
      this.registrations.set(regId, {
        id: regId,
        eventId: eventIds[index],
        userId: studentId,
        registeredAt: new Date(),
        attended: false,
        qrCode: `QR${regId.slice(0, 8).toUpperCase()}`,
      });
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find((user) => user.email === email);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      avatarUrl: null,
      faculty: insertUser.faculty ?? null,
      course: insertUser.course ?? null,
    };
    this.users.set(id, user);
    return user;
  }

  // Events
  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async getEventsByOrganizer(organizerId: string): Promise<Event[]> {
    return Array.from(this.events.values()).filter((event) => event.organizerId === organizerId);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = { 
      ...insertEvent, 
      id, 
      imageUrl: null, 
      createdAt: new Date(),
      maxParticipants: insertEvent.maxParticipants ?? null,
    };
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id: string, updateData: Partial<InsertEvent>): Promise<Event | undefined> {
    const event = this.events.get(id);
    if (!event) return undefined;

    const updated = { ...event, ...updateData };
    this.events.set(id, updated);
    return updated;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  // Registrations
  async getRegistration(id: string): Promise<Registration | undefined> {
    return this.registrations.get(id);
  }

  async getRegistrationsByEvent(eventId: string): Promise<Registration[]> {
    return Array.from(this.registrations.values()).filter((reg) => reg.eventId === eventId);
  }

  async getRegistrationsByUser(userId: string): Promise<Registration[]> {
    return Array.from(this.registrations.values()).filter((reg) => reg.userId === userId);
  }

  async getUserEventRegistration(userId: string, eventId: string): Promise<Registration | undefined> {
    return Array.from(this.registrations.values()).find(
      (reg) => reg.userId === userId && reg.eventId === eventId
    );
  }

  async createRegistration(insertReg: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = {
      ...insertReg,
      id,
      registeredAt: new Date(),
      attended: false,
      qrCode: `QR${id.slice(0, 8).toUpperCase()}`,
    };
    this.registrations.set(id, registration);
    return registration;
  }

  async updateRegistration(id: string, data: Partial<Registration>): Promise<Registration | undefined> {
    const registration = this.registrations.get(id);
    if (!registration) return undefined;

    const updated = { ...registration, ...data };
    this.registrations.set(id, updated);
    return updated;
  }

  async deleteRegistration(id: string): Promise<boolean> {
    return this.registrations.delete(id);
  }

  // Stats
  async getStats() {
    const users = Array.from(this.users.values()).filter(u => u.role === "student");
    const events = Array.from(this.events.values());
    const registrations = Array.from(this.registrations.values());
    const attendances = registrations.filter(r => r.attended).length;

    // Calculate engagement rate (students with at least 1 event)
    const activeStudents = new Set(registrations.map(r => r.userId)).size;
    const engagementRate = users.length > 0 ? Math.round((activeStudents / users.length) * 100) : 0;

    // Category stats
    const categoryCounts = new Map<string, number>();
    registrations.forEach(reg => {
      const event = this.events.get(reg.eventId);
      if (event) {
        categoryCounts.set(event.category, (categoryCounts.get(event.category) || 0) + 1);
      }
    });

    const categoryStats = Array.from(categoryCounts.entries())
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count);

    // Top events by participants
    const eventParticipants = new Map<string, number>();
    registrations.forEach(reg => {
      eventParticipants.set(reg.eventId, (eventParticipants.get(reg.eventId) || 0) + 1);
    });

    const topEvents = Array.from(eventParticipants.entries())
      .map(([eventId, count]) => {
        const event = this.events.get(eventId);
        return event ? { id: eventId, title: event.title, participants: count } : null;
      })
      .filter((e): e is { id: string; title: string; participants: number } => e !== null)
      .sort((a, b) => b.participants - a.participants)
      .slice(0, 5);

    // Risk students (0 events)
    const userEventCounts = new Map<string, number>();
    registrations.forEach(reg => {
      userEventCounts.set(reg.userId, (userEventCounts.get(reg.userId) || 0) + 1);
    });

    const riskStudents = users
      .filter(user => (userEventCounts.get(user.id) || 0) === 0)
      .slice(0, 10)
      .map(user => ({
        id: user.id,
        fullName: user.fullName,
        course: user.course || 1,
        faculty: user.faculty || "Не указан",
        eventsAttended: 0,
      }));

    return {
      totalStudents: users.length,
      totalEvents: events.length,
      totalAttendances: attendances,
      engagementRate,
      categoryStats,
      topEvents,
      riskStudents,
    };
  }
}

export const storage = new MemStorage();
