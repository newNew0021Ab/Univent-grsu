import { useState } from "react";
import { AppHeader } from "@/components/app-header";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Download, Mail, Award, QrCode, Check, X, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const participants = [
  {
    id: "1",
    fullName: "Иванов Пётр Сергеевич",
    faculty: "МиИ",
    email: "ivanov@grsu.by",
    registeredAt: "2025-11-15T10:30:00",
    attended: true,
  },
  {
    id: "2",
    fullName: "Петрова Анна Владимировна",
    faculty: "Экономика",
    email: "petrova@grsu.by",
    registeredAt: "2025-11-15T11:20:00",
    attended: true,
  },
  {
    id: "3",
    fullName: "Сидоров Игорь Александрович",
    faculty: "История",
    email: "sidorov@grsu.by",
    registeredAt: "2025-11-15T14:45:00",
    attended: false,
  },
  {
    id: "4",
    fullName: "Козлова Мария Ивановна",
    faculty: "Филология",
    email: "kozlova@grsu.by",
    registeredAt: "2025-11-16T09:10:00",
    attended: true,
  },
];

export default function EventParticipants() {
  const { toast } = useToast();
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scannedUser, setScannedUser] = useState<typeof participants[0] | null>(null);

  const attendedParticipants = participants.filter(p => p.attended);
  const registeredParticipants = participants;

  const handleExport = () => {
    toast({
      title: "Экспорт начат",
      description: "Список участников будет загружен в Excel через несколько секунд",
    });
  };

  const handleNotifyAll = () => {
    toast({
      title: "Уведомления отправлены",
      description: "Все участники получат уведомление на email",
    });
  };

  const handleGenerateCertificates = () => {
    toast({
      title: "Сертификаты генерируются",
      description: `Создаём ${attendedParticipants.length} сертификатов для пришедших участников`,
    });
  };

  const simulateScan = () => {
    setScanning(true);
    setTimeout(() => {
      const randomParticipant = participants[Math.floor(Math.random() * participants.length)];
      setScannedUser(randomParticipant);
      setScanning(false);
    }, 2000);
  };

  const confirmAttendance = () => {
    if (scannedUser) {
      toast({
        title: "Присутствие отмечено",
        description: `${scannedUser.fullName} успешно отмечен(а)`,
      });
      setScannedUser(null);
      setShowQRScanner(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Участники мероприятия" />

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Конференция «AI в медицине»</h1>
          <p className="text-muted-foreground">
            5 декабря 2025, 14:00 • Аудитория 301
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Dialog open={showQRScanner} onOpenChange={setShowQRScanner}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-success hover:bg-success/90" data-testid="button-qr-scanner">
                <QrCode className="w-4 h-4" />
                Открыть сканер QR
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Сканирование QR-кода</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4 py-4">
                {!scannedUser ? (
                  <>
                    <div className="relative aspect-square bg-muted rounded-lg flex items-center justify-center overflow-hidden">
                      {scanning ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/80">
                          <div className="w-full h-1 bg-success animate-pulse" style={{
                            animation: 'scan 2s ease-in-out infinite',
                          }}></div>
                        </div>
                      ) : (
                        <div className="text-center p-8">
                          <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            Наведите камеру на QR-код студента
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <Button
                      className="w-full"
                      onClick={simulateScan}
                      disabled={scanning}
                      data-testid="button-simulate-scan"
                    >
                      {scanning ? "Сканирование..." : "Симулировать сканирование"}
                    </Button>
                  </>
                ) : (
                  <Card>
                    <CardContent className="p-6 space-y-4">
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-4 flex items-center justify-center">
                          <span className="text-3xl font-bold text-primary">
                            {scannedUser.fullName.charAt(0)}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{scannedUser.fullName}</h3>
                        <p className="text-muted-foreground">{scannedUser.faculty}</p>
                      </div>

                      <div className="text-center pt-4">
                        <p className="text-sm text-muted-foreground mb-4">
                          Отметить присутствие?
                        </p>
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => setScannedUser(null)}
                            data-testid="button-scan-cancel"
                          >
                            Отмена
                          </Button>
                          <Button
                            className="flex-1 bg-success hover:bg-success/90"
                            onClick={confirmAttendance}
                            data-testid="button-scan-confirm"
                          >
                            Подтвердить
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" className="gap-2" onClick={handleExport} data-testid="button-export">
            <Download className="w-4 h-4" />
            Экспорт в Excel
          </Button>
          
          <Button variant="outline" className="gap-2" onClick={handleNotifyAll} data-testid="button-notify">
            <Mail className="w-4 h-4" />
            Уведомить всех
          </Button>
          
          <Button variant="outline" className="gap-2" onClick={handleGenerateCertificates} data-testid="button-certificates">
            <Award className="w-4 h-4" />
            Сгенерировать сертификаты
          </Button>
        </div>

        {/* Participants Table */}
        <Tabs defaultValue="registered" className="space-y-4">
          <TabsList>
            <TabsTrigger value="registered" data-testid="tab-registered">
              Зарегистрированные ({registeredParticipants.length})
            </TabsTrigger>
            <TabsTrigger value="attended" data-testid="tab-attended">
              Пришедшие ({attendedParticipants.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="registered">
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Список зарегистрированных участников</h3>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ФИО</TableHead>
                      <TableHead>Факультет</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead className="text-center">Статус</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {registeredParticipants.map((participant) => (
                      <TableRow key={participant.id} data-testid={`row-participant-${participant.id}`}>
                        <TableCell className="font-medium">{participant.fullName}</TableCell>
                        <TableCell>{participant.faculty}</TableCell>
                        <TableCell className="text-muted-foreground">{participant.email}</TableCell>
                        <TableCell className="text-center">
                          {participant.attended ? (
                            <Badge className="bg-success gap-1">
                              <Check className="w-3 h-3" />
                              Пришёл
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="gap-1">
                              <X className="w-3 h-3" />
                              Не пришёл
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="attended">
            <Card>
              <CardHeader>
                <h3 className="font-semibold">Список пришедших участников</h3>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ФИО</TableHead>
                      <TableHead>Факультет</TableHead>
                      <TableHead>Email</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendedParticipants.map((participant) => (
                      <TableRow key={participant.id}>
                        <TableCell className="font-medium">{participant.fullName}</TableCell>
                        <TableCell>{participant.faculty}</TableCell>
                        <TableCell className="text-muted-foreground">{participant.email}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(400px); }
        }
      `}</style>
    </div>
  );
}
