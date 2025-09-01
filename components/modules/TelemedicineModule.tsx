import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Video, Phone, Calendar, Clock, User, FileText, Plus, VideoOff, Mic, MicOff, Monitor, MessageSquare } from "lucide-react";

interface TeleConsultation {
  id: string;
  patient: string;
  doctor: string;
  scheduledTime: string;
  duration: number;
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
  type: "video" | "audio";
  notes?: string;
}

const mockConsultations: TeleConsultation[] = [
  {
    id: "1",
    patient: "João Silva",
    doctor: "Dr. João Silva",
    scheduledTime: "2024-02-01T14:00:00",
    duration: 30,
    status: "scheduled",
    type: "video",
  },
  {
    id: "2",
    patient: "Maria Santos",
    doctor: "Dra. Maria Santos",
    scheduledTime: "2024-02-01T15:30:00",
    duration: 45,
    status: "in-progress",
    type: "video",
  },
  {
    id: "3",
    patient: "Pedro Costa",
    doctor: "Dr. João Silva",
    scheduledTime: "2024-01-30T10:00:00",
    duration: 30,
    status: "completed",
    type: "audio",
    notes:
      "Consulta de acompanhamento. Paciente apresenta melhora significativa.",
  },
];

export function TelemedicineModule() {
  const [consultations] = useState<TeleConsultation[]>(mockConsultations);
  const [activeCall, setActiveCall] = useState<TeleConsultation | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

  const PrescriptionForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="patient-prescription">Paciente</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o paciente" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="patient1">João Silva</SelectItem>
            <SelectItem value="patient2">Maria Santos</SelectItem>
            <SelectItem value="patient3">Pedro Costa</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="medication">Medicamento</Label>
        <Input id="medication" placeholder="Nome do medicamento" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="dosage">Dosagem</Label>
          <Input id="dosage" placeholder="500mg" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="frequency">Frequência</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="once">1x ao dia</SelectItem>
              <SelectItem value="twice">2x ao dia</SelectItem>
              <SelectItem value="three">3x ao dia</SelectItem>
              <SelectItem value="four">4x ao dia</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="duration">Duração</Label>
        <Input id="duration" placeholder="7 dias" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="instructions">Instruções</Label>
        <Input id="instructions" placeholder="Tomar após as refeições" />
      </div>
      <Button className="w-full">Emitir Prescrição</Button>
    </div>
  );

  const AppointmentForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="patient">Paciente</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o paciente" />
          </SelectTrigger>
          <SelectContent>
            {consultations.map((consultation) => (
              <SelectItem key={consultation.id} value={consultation.patient}>
                {consultation.patient}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Data</Label>
          <Input id="date" type="date" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Horário</Label>
          <Input id="time" type="time" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="doctor">Médico</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o médico" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dr-silva">
              Dr. João Silva - Cardiologia
            </SelectItem>
            <SelectItem value="dra-santos">
              Dra. Maria Santos - Pediatria
            </SelectItem>
            <SelectItem value="dr-costa">
              Dr. Pedro Costa - Clínica Geral
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Tipo de Consulta</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="routine">Consulta de Rotina</SelectItem>
            <SelectItem value="followup">Retorno</SelectItem>
            <SelectItem value="emergency">Urgência</SelectItem>
            <SelectItem value="exam">Exame</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Observações</Label>
        <Textarea id="notes" placeholder="Informações adicionais..." />
      </div>

      <Button className="w-full">Salvar</Button>
    </div>
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-600";
      case "in-progress":
        return "bg-green-100 text-green-600";
      case "completed":
        return "bg-gray-100 text-gray-600";
      case "cancelled":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "scheduled":
        return "Agendado";
      case "in-progress":
        return "Em Andamento";
      case "completed":
        return "Concluído";
      case "cancelled":
        return "Cancelado";
      default:
        return "Desconhecido";
    }
  };

  const TeleConsultationForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="patient-tele">Paciente</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o paciente" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="patient1">João Silva</SelectItem>
            <SelectItem value="patient2">Maria Santos</SelectItem>
            <SelectItem value="patient3">Pedro Costa</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="doctor-tele">Médico</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o médico" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dr1">Dr. João Silva - Cardiologia</SelectItem>
            <SelectItem value="dr2">Dra. Maria Santos - Pediatria</SelectItem>
            <SelectItem value="dr3">Dr. Pedro Costa - Clínica Geral</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date-tele">Data</Label>
          <Input id="date-tele" type="date" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="time-tele">Horário</Label>
          <Input id="time-tele" type="time" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="duration">Duração (min)</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione a duração" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="30">30 minutos</SelectItem>
            <SelectItem value="45">45 minutos</SelectItem>
            <SelectItem value="60">60 minutos</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="type">Tipo de Consulta</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="video">Videoconferência</SelectItem>
            <SelectItem value="audio">Áudio apenas</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button className="w-full">Agendar Teleconsulta</Button>
    </div>
  );

  const VideoCallInterface = ({
    consultation,
  }: {
    consultation: TeleConsultation;
  }) => (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Video Area */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="bg-white/20 rounded-full p-6 mb-4 mx-auto w-24 h-24 flex items-center justify-center">
              <User className="h-12 w-12" />
            </div>
            <h3 className="text-xl mb-2">{consultation.patient}</h3>
            <p className="text-blue-200">
              Conectado via {consultation.type === "video" ? "vídeo" : "áudio"}
            </p>
          </div>
        </div>

        {/* Patient Video (Small) */}
        <div className="absolute top-4 right-4 w-32 h-24 bg-gray-800 rounded-lg border-2 border-white overflow-hidden">
          <div className="h-full flex items-center justify-center text-white">
            <div className="text-center">
              <User className="h-6 w-6 mx-auto mb-1" />
              <p className="text-xs">Você</p>
            </div>
          </div>
        </div>

        {/* Call Info */}
        <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-2 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm">15:23</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-900 p-4">
        <div className="flex justify-center space-x-4">
          <Button
            variant="ghost"
            size="lg"
            className={`rounded-full w-12 h-12 ${isMuted
                ? "bg-red-500 hover:bg-red-600"
                : "bg-gray-700 hover:bg-gray-600"
              } text-white`}
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? (
              <MicOff className="h-6 w-6" />
            ) : (
              <Mic className="h-6 w-6" />
            )}
          </Button>

          {consultation.type === "video" && (
            <Button
              variant="ghost"
              size="lg"
              className={`rounded-full w-12 h-12 ${!isVideoOn
                  ? "bg-red-500 hover:bg-red-600"
                  : "bg-gray-700 hover:bg-gray-600"
                } text-white`}
              onClick={() => setIsVideoOn(!isVideoOn)}
            >
              {isVideoOn ? (
                <Video className="h-6 w-6" />
              ) : (
                <VideoOff className="h-6 w-6" />
              )}
            </Button>
          )}

          <Button
            variant="ghost"
            size="lg"
            className="rounded-full w-12 h-12 bg-gray-700 hover:bg-gray-600 text-white"
          >
            <Monitor className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="lg"
            className="rounded-full w-12 h-12 bg-gray-700 hover:bg-gray-600 text-white"
          >
            <MessageSquare className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="lg"
            className="rounded-full w-12 h-12 bg-red-500 hover:bg-red-600 text-white"
            onClick={() => setActiveCall(null)}
          >
            <Phone className="h-6 w-6 rotate-[135deg]" />
          </Button>
        </div>
      </div>
    </div>
  );

  if (activeCall) {
    return <VideoCallInterface consultation={activeCall} />;
  }

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Telemedicina</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Agendar
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nova Teleconsulta</DialogTitle>
            </DialogHeader>
            <TeleConsultationForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="consultations" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="consultations">Consultas</TabsTrigger>
          <TabsTrigger value="schedule">Agenda</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescrições</TabsTrigger>
        </TabsList>

        <TabsContent value="consultations" className="space-y-4">
          <div className="space-y-3">
            {consultations.map((consultation) => (
              <Card key={consultation.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{consultation.patient}</h3>
                        <Badge className={getStatusColor(consultation.status)}>
                          {getStatusText(consultation.status)}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <User className="h-3 w-3" />
                          <span>{consultation.doctor}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(
                              consultation.scheduledTime
                            ).toLocaleDateString("pt-BR")}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-3 w-3" />
                          <span>
                            {new Date(
                              consultation.scheduledTime
                            ).toLocaleTimeString("pt-BR", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {consultation.type === "video" ? (
                            <Video className="h-3 w-3" />
                          ) : (
                            <Phone className="h-3 w-3" />
                          )}
                          <span>
                            {consultation.type === "video"
                              ? "Videoconferência"
                              : "Áudio"}
                          </span>
                        </div>
                        {consultation.notes && (
                          <div className="flex items-start space-x-2 mt-2">
                            <FileText className="h-3 w-3 mt-0.5" />
                            <span className="text-xs">
                              {consultation.notes}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col space-y-1">
                      {consultation.status === "scheduled" && (
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => setActiveCall(consultation)}
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Iniciar
                        </Button>
                      )}
                      {consultation.status === "in-progress" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setActiveCall(consultation)}
                        >
                          <Video className="h-4 w-4 mr-1" />
                          Entrar
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <h3>Agenda de Teleconsultas</h3>

          <div className="space-y-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Hoje - {new Date().toLocaleDateString("pt-BR")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <div>
                    <p className="text-sm">14:00 - João Silva</p>
                    <p className="text-xs text-muted-foreground">
                      Cardiologia (Dr. João Silva)
                    </p>
                  </div>
                  <Badge variant="outline">Agendado</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <div>
                    <p className="text-sm">15:30 - Maria Santos</p>
                    <p className="text-xs text-muted-foreground">
                      Pediatria (Dra. Maria Santos)
                    </p>
                  </div>
                  <Badge>Em Andamento</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Amanhã -{" "}
                  {new Date(Date.now() + 86400000).toLocaleDateString("pt-BR")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <div>
                    <p className="text-sm">09:00 - Pedro Costa</p>
                    <p className="text-xs text-muted-foreground">
                      Clínica Geral (Dr. Pedro Costa)
                    </p>
                  </div>
                  <Badge variant="outline">Agendado</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>Prescrições Digitais</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Prescrição
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Nova Prescrição</DialogTitle>
                </DialogHeader>
                <PrescriptionForm />
              </DialogContent>
            </Dialog>
          </div>

          <div className="space-y-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4>João Silva</h4>
                    <p className="text-sm text-muted-foreground">
                      Teleconsulta - 30/01/2024
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Atenolol 50mg - 1x ao dia por 30 dias
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Assinatura digital válida
                    </p>
                  </div>
                  <Badge>Enviada</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4>Maria Santos</h4>
                    <p className="text-sm text-muted-foreground">
                      Teleconsulta - 28/01/2024
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Paracetamol 500mg - Conforme necessário
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Assinatura digital válida
                    </p>
                  </div>
                  <Badge variant="outline">Aviada</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Marcação de Consultas Presenciais
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Durante a teleconsulta, você pode agendar consultas presenciais
                e exames.
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full">
                    <Calendar className="h-4 w-4 mr-2" />
                    Agendar Consulta Presencial
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Nova Consulta</DialogTitle>
                  </DialogHeader>
                  <AppointmentForm />
                </DialogContent>
              </Dialog>

            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
