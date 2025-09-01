import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Calendar,
  Clock,
  User,
  Video,
  Phone,
  CheckCircle,
  XCircle,
  Edit,
  Eye,
} from "lucide-react";

interface Appointment {
  id: string;
  time: string;
  patient: string;
  type: "consultation" | "return" | "telemedicine" | "exam";
  status: "scheduled" | "confirmed" | "in-progress" | "completed" | "cancelled";
  duration: number;
  notes?: string;
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    time: "08:00",
    patient: "Ana Silva",
    type: "consultation",
    status: "confirmed",
    duration: 30,
    notes: "Primeira consulta",
  },
  {
    id: "2",
    time: "08:30",
    patient: "João Santos",
    type: "return",
    status: "confirmed",
    duration: 20,
    notes: "Retorno pós-cirúrgico",
  },
  {
    id: "3",
    time: "09:00",
    patient: "Maria Costa",
    type: "telemedicine",
    status: "scheduled",
    duration: 30,
  },
  {
    id: "4",
    time: "09:30",
    patient: "Pedro Oliveira",
    type: "exam",
    status: "scheduled",
    duration: 45,
    notes: "Ecocardiograma",
  },
  {
    id: "5",
    time: "14:00",
    patient: "Carlos Lima",
    type: "consultation",
    status: "completed",
    duration: 30,
  },
  {
    id: "6",
    time: "14:30",
    patient: "Lucia Ferreira",
    type: "return",
    status: "cancelled",
    duration: 20,
  },
];

export function ProfessionalScheduleModule() {
  const [appointments] = useState<Appointment[]>(mockAppointments);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "consultation":
        return <User className="h-4 w-4" />;
      case "return":
        return <CheckCircle className="h-4 w-4" />;
      case "telemedicine":
        return <Video className="h-4 w-4" />;
      case "exam":
        return <Eye className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "consultation":
        return "Consulta";
      case "return":
        return "Retorno";
      case "telemedicine":
        return "Telemedicina";
      case "exam":
        return "Exame";
      default:
        return "Agendamento";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "consultation":
        return "bg-blue-100 text-blue-600";
      case "return":
        return "bg-green-100 text-green-600";
      case "telemedicine":
        return "bg-purple-100 text-purple-600";
      case "exam":
        return "bg-orange-100 text-orange-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-yellow-100 text-yellow-600";
      case "confirmed":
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
      case "confirmed":
        return "Confirmado";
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

  const todayAppointments = appointments.filter(
    (apt) => apt.status !== "cancelled"
  );
  const completedToday = appointments.filter(
    (apt) => apt.status === "completed"
  ).length;
  const scheduledToday = appointments.filter(
    (apt) => apt.status === "scheduled" || apt.status === "confirmed"
  ).length;
  const cancelledToday = appointments.filter(
    (apt) => apt.status === "cancelled"
  ).length;

  // Generate week days for weekly view
  const getWeekDays = () => {
    const today = new Date();
    const week = [];
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      week.push(date);
    }
    return week;
  };

  const weekDays = getWeekDays();

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Agenda</h2>
        <div className="text-sm text-muted-foreground">
          {new Date().toLocaleDateString("pt-BR")}
        </div>
      </div>

      <Tabs defaultValue="today" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">Hoje</TabsTrigger>
          <TabsTrigger value="week">Semana</TabsTrigger>
          <TabsTrigger value="stats">Estatísticas</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="space-y-4">
          {/* Today's Summary */}
          <div className="grid grid-cols-3 gap-3">
            <Card>
              <CardContent className="p-3 text-center">
                <Clock className="h-4 w-4 mx-auto mb-1 text-blue-600" />
                <p className="text-xs text-muted-foreground">Agendados</p>
                <p className="text-sm">{scheduledToday}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 text-center">
                <CheckCircle className="h-4 w-4 mx-auto mb-1 text-green-600" />
                <p className="text-xs text-muted-foreground">Concluídos</p>
                <p className="text-sm">{completedToday}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 text-center">
                <XCircle className="h-4 w-4 mx-auto mb-1 text-red-600" />
                <p className="text-xs text-muted-foreground">Cancelados</p>
                <p className="text-sm">{cancelledToday}</p>
              </CardContent>
            </Card>
          </div>

          {/* Today's Appointments */}
          <div className="space-y-3">
            <h3>Agendamentos de Hoje</h3>
            {todayAppointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{appointment.time}</span>
                        </div>
                        <Badge className={getTypeColor(appointment.type)}>
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(appointment.type)}
                            <span>{getTypeLabel(appointment.type)}</span>
                          </div>
                        </Badge>
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusText(appointment.status)}
                        </Badge>
                      </div>
                      <h4 className="text-base mb-1">{appointment.patient}</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>Duração: {appointment.duration} minutos</p>
                        {appointment.notes && <p>Obs: {appointment.notes}</p>}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      {appointment.status === "confirmed" &&
                        appointment.type === "telemedicine" && (
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Video className="h-4 w-4 mr-1" />
                            Iniciar
                          </Button>
                        )}
                      {appointment.status === "confirmed" &&
                        appointment.type !== "telemedicine" && (
                          <Button size="sm" variant="outline">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Atender
                          </Button>
                        )}
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="week" className="space-y-4">
          <h3>Visão Semanal</h3>

          <div className="space-y-3">
            {weekDays.map((day, index) => {
              const isToday = day.toDateString() === new Date().toDateString();
              const dayAppointments =
                index === new Date().getDay()
                  ? appointments.filter((apt) => apt.status !== "cancelled")
                  : [];

              return (
                <Card
                  key={index}
                  className={isToday ? "border-blue-200 bg-blue-50" : ""}
                >
                  <CardHeader>
                    <CardTitle className="text-base flex items-center justify-between">
                      <span>
                        {day.toLocaleDateString("pt-BR", {
                          weekday: "long",
                          day: "numeric",
                          month: "short",
                        })}
                        {isToday && (
                          <Badge className="ml-2 bg-blue-100 text-blue-600">
                            Hoje
                          </Badge>
                        )}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {dayAppointments.length} agendamentos
                      </span>
                    </CardTitle>
                  </CardHeader>
                  {dayAppointments.length > 0 && (
                    <CardContent className="space-y-2">
                      {dayAppointments.slice(0, 3).map((appointment) => (
                        <div
                          key={appointment.id}
                          className="flex items-center justify-between p-2 bg-white rounded text-sm"
                        >
                          <div className="flex items-center space-x-2">
                            <span>{appointment.time}</span>
                            <span>{appointment.patient}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {getTypeLabel(appointment.type)}
                          </Badge>
                        </div>
                      ))}
                      {dayAppointments.length > 3 && (
                        <p className="text-xs text-muted-foreground text-center">
                          +{dayAppointments.length - 3} mais agendamentos
                        </p>
                      )}
                    </CardContent>
                  )}
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="stats" className="space-y-4">
          <h3>Estatísticas da Agenda</h3>

          {/* This Week Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Esta Semana</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span className="text-sm">Total de agendamentos</span>
                </div>
                <span className="text-sm">24</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Consultas concluídas</span>
                </div>
                <span className="text-sm">18</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Video className="h-4 w-4 text-purple-600" />
                  <span className="text-sm">Teleconsultas</span>
                </div>
                <span className="text-sm">6</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <span className="text-sm">Cancelamentos</span>
                </div>
                <span className="text-sm">2</span>
              </div>
            </CardContent>
          </Card>

          {/* Productivity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Produtividade</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Taxa de conclusão</span>
                  <span className="text-green-600">92%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: "92%" }}
                  ></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Pontualidade</span>
                  <span className="text-blue-600">88%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: "88%" }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Week */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Próxima Semana</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Segunda-feira</span>
                <span>6 agendamentos</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Terça-feira</span>
                <span>8 agendamentos</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Quarta-feira</span>
                <span>5 agendamentos</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Quinta-feira</span>
                <span>7 agendamentos</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Sexta-feira</span>
                <span>4 agendamentos</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
