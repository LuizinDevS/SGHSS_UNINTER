import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Video,
  Phone,
  Calendar,
  Clock,
  User,
  Plus,
  VideoOff,
  Mic,
  MicOff,
  Monitor,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  Zap,
  Star,
  Circle,
} from "lucide-react";

interface TeleConsultation {
  id: string;
  doctor: string;
  specialty: string;
  scheduledTime: string;
  duration: number;
  status: "scheduled" | "in-progress" | "completed" | "cancelled";
  type: "video" | "audio";
  notes?: string;
  prescriptionIssued?: boolean;
}

const mockConsultations: TeleConsultation[] = [
  {
    id: "1",
    doctor: "Dr. João Silva",
    specialty: "Cardiologia",
    scheduledTime: "2024-02-01T14:00:00",
    duration: 30,
    status: "scheduled",
    type: "video",
  },
  {
    id: "2",
    doctor: "Dra. Maria Santos",
    specialty: "Endocrinologia",
    scheduledTime: "2024-02-01T15:30:00",
    duration: 45,
    status: "scheduled",
    type: "video",
  },
  {
    id: "3",
    doctor: "Dr. Pedro Costa",
    specialty: "Clínica Geral",
    scheduledTime: "2024-01-30T10:00:00",
    duration: 30,
    status: "completed",
    type: "video",
    notes: "Consulta de acompanhamento realizada. Paciente apresenta melhora.",
    prescriptionIssued: true,
  },
];

const availableDoctors = [
  {
    id: "1",
    name: "Dr. João Silva",
    specialty: "Cardiologia",
    available: true,
    nextSlot: "2024-02-08T14:00:00",
    onlineNow: false,
    lastSeen: "2024-01-29T13:45:00",
    rating: 4.8,
    consultationPrice: "R$ 120,00",
  },
  {
    id: "2",
    name: "Dra. Maria Santos",
    specialty: "Endocrinologia",
    available: true,
    nextSlot: "2024-02-07T16:00:00",
    onlineNow: true,
    lastSeen: "2024-01-29T15:28:00",
    rating: 4.9,
    consultationPrice: "R$ 150,00",
  },
  {
    id: "3",
    name: "Dr. Pedro Costa",
    specialty: "Clínica Geral",
    available: false,
    nextSlot: "2024-02-09T09:00:00",
    onlineNow: true,
    lastSeen: "2024-01-29T15:30:00",
    rating: 4.7,
    consultationPrice: "R$ 100,00",
  },
  {
    id: "4",
    name: "Dra. Ana Oliveira",
    specialty: "Pediatria",
    available: true,
    nextSlot: "2024-02-08T10:00:00",
    onlineNow: true,
    lastSeen: "2024-01-29T15:25:00",
    rating: 4.6,
    consultationPrice: "R$ 130,00",
  },
];

export function PatientTelemedicineModule() {
  const [consultations] = useState<TeleConsultation[]>(mockConsultations);
  const [activeCall, setActiveCall] = useState<TeleConsultation | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);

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

  const upcomingConsultations = consultations.filter(
    (c) => new Date(c.scheduledTime) >= new Date() && c.status !== "cancelled"
  );

  const pastConsultations = consultations.filter(
    (c) => new Date(c.scheduledTime) < new Date() || c.status === "completed"
  );

  const onlineDoctors = availableDoctors.filter((doctor) => doctor.onlineNow);

  const startInstantConsultation = (doctor: any) => {
    // Create a new instant consultation
    const instantConsultation: TeleConsultation = {
      id: `instant-${Date.now()}`,
      doctor: doctor.name,
      specialty: doctor.specialty,
      scheduledTime: new Date().toISOString(),
      duration: 30,
      status: "in-progress",
      type: "video",
    };
    setActiveCall(instantConsultation);
  };

  const VideoCallInterface = ({
    consultation,
  }: {
    consultation: TeleConsultation;
  }) => (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Video Area */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900 to-green-700 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="bg-white/20 rounded-full p-6 mb-4 mx-auto w-24 h-24 flex items-center justify-center">
              <User className="h-12 w-12" />
            </div>
            <h3 className="text-xl mb-2">{consultation.doctor}</h3>
            <p className="text-green-200">{consultation.specialty}</p>
            <div className="flex items-center justify-center space-x-2 mt-2">
              {consultation.id.startsWith("instant-") && (
                <>
                  <Zap className="h-4 w-4 text-yellow-400" />
                  <p className="text-green-200">Teleconsulta Instantânea</p>
                </>
              )}
              {!consultation.id.startsWith("instant-") && (
                <p className="text-green-200">
                  Teleconsulta via{" "}
                  {consultation.type === "video" ? "vídeo" : "áudio"}
                </p>
              )}
            </div>
            {consultation.id.startsWith("instant-") && (
              <p className="text-green-300 text-sm mt-1">Conectando...</p>
            )}
          </div>
        </div>

        {/* Doctor Video (Small) */}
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
            <span className="text-sm">12:34</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-900 p-4">
        <div className="flex justify-center space-x-4">
          <Button
            variant="ghost"
            size="lg"
            className={`rounded-full w-12 h-12 ${
              isMuted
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
              className={`rounded-full w-12 h-12 ${
                !isVideoOn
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

  const ScheduleForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm">Médico Disponível</label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Escolha o médico" />
          </SelectTrigger>
          <SelectContent>
            {availableDoctors.map((doctor) => (
              <SelectItem
                key={doctor.id}
                value={doctor.id}
                disabled={!doctor.available}
              >
                <div className="flex items-center justify-between w-full">
                  <span>
                    {doctor.name} - {doctor.specialty}
                  </span>
                  {doctor.available ? (
                    <Badge className="ml-2 bg-green-100 text-green-600">
                      Disponível
                    </Badge>
                  ) : (
                    <Badge className="ml-2 bg-red-100 text-red-600">
                      Ocupado
                    </Badge>
                  )}
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm">Tipo de Consulta</label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="video">
              <div className="flex items-center space-x-2">
                <Video className="h-4 w-4" />
                <span>Videoconferência</span>
              </div>
            </SelectItem>
            <SelectItem value="audio">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>Áudio apenas</span>
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm">Horário Preferido</label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Escolha o horário" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="morning">Manhã (08:00 - 12:00)</SelectItem>
            <SelectItem value="afternoon">Tarde (13:00 - 17:00)</SelectItem>
            <SelectItem value="evening">Noite (18:00 - 20:00)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button className="w-full">Solicitar Teleconsulta</Button>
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
            <ScheduleForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="instant" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="instant">Agora</TabsTrigger>
          <TabsTrigger value="upcoming">Próximas</TabsTrigger>
          <TabsTrigger value="history">Histórico</TabsTrigger>
          <TabsTrigger value="doctors">Médicos</TabsTrigger>
        </TabsList>

        <TabsContent value="instant" className="space-y-4">
          {/* Online Status Banner */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <div>
                  <p className="text-sm">
                    <span className="text-green-700">
                      {onlineDoctors.length} médicos
                    </span>{" "}
                    disponíveis para teleconsulta agora
                  </p>
                  <p className="text-xs text-green-600">
                    Resposta média: 2-3 minutos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Online Doctors */}
          {onlineDoctors.length > 0 ? (
            <div className="space-y-3">
              <h3 className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-green-600" />
                <span>Médicos Online Agora</span>
              </h3>
              {onlineDoctors.map((doctor) => (
                <Card key={doctor.id} className="border-green-100">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <Badge className="bg-green-100 text-green-600">
                              Online
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 text-yellow-500 fill-current" />
                            <span className="text-xs text-muted-foreground">
                              {doctor.rating}
                            </span>
                          </div>
                        </div>
                        <h3 className="mb-1">{doctor.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {doctor.specialty}
                        </p>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                              Valor da consulta:
                            </span>
                            <span>{doctor.consultationPrice}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <Circle className="h-2 w-2 fill-current text-green-500" />
                            <span>
                              Online há{" "}
                              {Math.floor(
                                (new Date().getTime() -
                                  new Date(doctor.lastSeen).getTime()) /
                                  60000
                              )}{" "}
                              min
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => startInstantConsultation(doctor)}
                        >
                          <Zap className="h-4 w-4 mr-1" />
                          Conectar Agora
                        </Button>
                        <Button size="sm" variant="outline" className="text-xs">
                          <Calendar className="h-3 w-3 mr-1" />
                          Agendar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <AlertCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="mb-4">Nenhum médico online no momento</p>
              <p className="text-sm mb-4">
                Tente novamente em alguns minutos ou agende uma consulta
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Calendar className="h-4 w-4 mr-2" />
                    Agendar teleconsulta
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Agendar Teleconsulta</DialogTitle>
                  </DialogHeader>
                  <ScheduleForm />
                </DialogContent>
              </Dialog>
            </div>
          )}

          {/* Quick Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center">
                <Video className="h-4 w-4 mr-2" />
                Como funciona a Teleconsulta Instantânea
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Zap className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm">Conecte-se instantaneamente</p>
                  <p className="text-xs text-muted-foreground">
                    Médicos respondem em até 3 minutos
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  <Video className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm">Consulta completa por vídeo</p>
                  <p className="text-xs text-muted-foreground">
                    Duração média de 15-30 minutos
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-purple-100 p-2 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm">Receita digital imediata</p>
                  <p className="text-xs text-muted-foreground">
                    Válida em qualquer farmácia
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingConsultations.length > 0 ? (
            <div className="space-y-3">
              {upcomingConsultations.map((consultation) => (
                <Card key={consultation.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge
                            className={getStatusColor(consultation.status)}
                          >
                            {getStatusText(consultation.status)}
                          </Badge>
                          <Badge variant="outline">
                            <div className="flex items-center space-x-1">
                              {consultation.type === "video" ? (
                                <Video className="h-3 w-3" />
                              ) : (
                                <Phone className="h-3 w-3" />
                              )}
                              <span>
                                {consultation.type === "video"
                                  ? "Vídeo"
                                  : "Áudio"}
                              </span>
                            </div>
                          </Badge>
                        </div>
                        <h3 className="text-base mb-2">
                          {consultation.doctor}
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <User className="h-3 w-3" />
                            <span>{consultation.specialty}</span>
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
                            <Clock className="h-3 w-3" />
                            <span>Duração: {consultation.duration} min</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        {consultation.status === "scheduled" && (
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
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
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Video className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="mb-4">Você não tem teleconsultas agendadas</p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Agendar teleconsulta
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Nova Teleconsulta</DialogTitle>
                  </DialogHeader>
                  <ScheduleForm />
                </DialogContent>
              </Dialog>
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="space-y-3">
            {pastConsultations.map((consultation) => (
              <Card key={consultation.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getStatusColor(consultation.status)}>
                          {getStatusText(consultation.status)}
                        </Badge>
                        {consultation.prescriptionIssued && (
                          <Badge className="bg-blue-100 text-blue-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Receita emitida
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-base mb-2">{consultation.doctor}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <User className="h-3 w-3" />
                          <span>{consultation.specialty}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(
                              consultation.scheduledTime
                            ).toLocaleDateString("pt-BR")}
                          </span>
                        </div>
                        {consultation.notes && (
                          <div className="mt-2 p-2 bg-blue-50 rounded text-xs">
                            <strong>Observações:</strong> {consultation.notes}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="doctors" className="space-y-4">
          <h3>Todos os Médicos</h3>
          <div className="space-y-3">
            {availableDoctors.map((doctor) => (
              <Card key={doctor.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{doctor.name}</h3>
                        {doctor.onlineNow ? (
                          <Badge className="bg-green-100 text-green-600">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                            Online
                          </Badge>
                        ) : doctor.available ? (
                          <Badge className="bg-blue-100 text-blue-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Disponível
                          </Badge>
                        ) : (
                          <Badge className="bg-red-100 text-red-600">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Ocupado
                          </Badge>
                        )}
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-xs text-muted-foreground">
                            {doctor.rating}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {doctor.specialty}
                      </p>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center justify-between">
                          <span>Valor da consulta:</span>
                          <span>{doctor.consultationPrice}</span>
                        </div>
                        {!doctor.onlineNow && (
                          <p>
                            Próximo horário:{" "}
                            {new Date(doctor.nextSlot).toLocaleDateString(
                              "pt-BR"
                            )}{" "}
                            às{" "}
                            {new Date(doctor.nextSlot).toLocaleTimeString(
                              "pt-BR",
                              { hour: "2-digit", minute: "2-digit" }
                            )}
                          </p>
                        )}
                        {doctor.onlineNow && (
                          <div className="flex items-center space-x-2">
                            <Circle className="h-2 w-2 fill-current text-green-500" />
                            <span>Disponível agora</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col space-x-1 space-y-2">
                      {doctor.onlineNow && (
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => startInstantConsultation(doctor)}
                        >
                          <Zap className="h-4 w-4 mr-1" />
                          Agora
                        </Button>
                      )}
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant={doctor.onlineNow ? "outline" : "default"}
                            disabled={!doctor.available && !doctor.onlineNow}
                          >
                            <Calendar className="h-4 w-4 mr-1" />
                            {doctor.available || doctor.onlineNow
                              ? "Agendar"
                              : "Indisponível"}
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>
                              Teleconsulta com {doctor.name}
                            </DialogTitle>
                          </DialogHeader>
                          <ScheduleForm />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Pricing Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Informações sobre Teleconsulta
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <Zap className="h-5 w-5 mx-auto mb-2 text-green-600" />
              <p className="text-sm">Consulta Instantânea</p>
              <p className="text-xs text-muted-foreground">R$ 100 - R$ 150</p>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <Calendar className="h-5 w-5 mx-auto mb-2 text-blue-600" />
              <p className="text-sm">Consulta Agendada</p>
              <p className="text-xs text-muted-foreground">Mesmos valores</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>⚡ Resposta média (instantânea):</span>
              <span>2-3 minutos</span>
            </div>
            <div className="flex justify-between">
              <span>📅 Horário de funcionamento:</span>
              <span>8h às 20h</span>
            </div>
            <div className="flex justify-between">
              <span>💊 Receita digital:</span>
              <span>Incluída</span>
            </div>
            <div className="flex justify-between">
              <span>🔒 Consulta segura e privada:</span>
              <span>Sempre</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
