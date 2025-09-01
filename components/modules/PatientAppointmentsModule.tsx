import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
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
  Plus,
  Calendar,
  Clock,
  User,
  MapPin,
  Phone,
  CheckCircle,
  XCircle,
  Edit,
} from "lucide-react";

interface Appointment {
  id: string;
  date: string;
  time: string;
  doctor: string;
  specialty: string;
  type: "consultation" | "return" | "exam";
  location: string;
  status: "scheduled" | "confirmed" | "completed" | "cancelled";
  notes?: string;
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    date: "2024-02-01",
    time: "14:00",
    doctor: "Dr. João Silva",
    specialty: "Cardiologia",
    type: "consultation",
    location: "Consultório 201",
    status: "scheduled",
    notes: "Consulta de rotina",
  },
  {
    id: "2",
    date: "2024-02-05",
    time: "10:30",
    doctor: "Dra. Maria Santos",
    specialty: "Endocrinologia",
    type: "return",
    location: "Consultório 105",
    status: "confirmed",
  },
  {
    id: "3",
    date: "2024-01-20",
    time: "09:00",
    doctor: "Dr. Pedro Costa",
    specialty: "Clínica Geral",
    type: "consultation",
    location: "Consultório 301",
    status: "completed",
    notes: "Consulta concluída",
  },
  {
    id: "4",
    date: "2024-01-25",
    time: "15:30",
    doctor: "Dr. João Silva",
    specialty: "Cardiologia",
    type: "exam",
    location: "Sala de Exames A",
    status: "cancelled",
    notes: "Cancelado pelo paciente",
  },
];

const availableDoctors = [
  {
    id: "1",
    name: "Dr. João Silva",
    specialty: "Cardiologia",
    nextSlots: ["2024-02-08 09:00", "2024-02-08 14:00"],
  },
  {
    id: "2",
    name: "Dra. Maria Santos",
    specialty: "Endocrinologia",
    nextSlots: ["2024-02-07 10:00", "2024-02-07 15:30"],
  },
  {
    id: "3",
    name: "Dr. Pedro Costa",
    specialty: "Clínica Geral",
    nextSlots: ["2024-02-06 08:30", "2024-02-06 16:00"],
  },
  {
    id: "4",
    name: "Dra. Ana Oliveira",
    specialty: "Pediatria",
    nextSlots: ["2024-02-09 09:30", "2024-02-09 11:00"],
  },
];

export function PatientAppointmentsModule() {
  const [appointments] = useState<Appointment[]>(mockAppointments);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-yellow-100 text-yellow-600";
      case "confirmed":
        return "bg-blue-100 text-blue-600";
      case "completed":
        return "bg-green-100 text-green-600";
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
      case "completed":
        return "Concluído";
      case "cancelled":
        return "Cancelado";
      default:
        return "Desconhecido";
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case "consultation":
        return "Consulta";
      case "return":
        return "Retorno";
      case "exam":
        return "Exame";
      default:
        return "Agendamento";
    }
  };

  const upcomingAppointments = appointments.filter(
    (apt) => new Date(apt.date) >= new Date() && apt.status !== "cancelled"
  );

  const pastAppointments = appointments.filter(
    (apt) =>
      new Date(apt.date) < new Date() ||
      apt.status === "completed" ||
      apt.status === "cancelled"
  );

  const AppointmentForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="doctor-select">Médico/Especialidade</Label>
        <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
          <SelectTrigger>
            <SelectValue placeholder="Escolha o médico" />
          </SelectTrigger>
          <SelectContent>
            {availableDoctors.map((doctor) => (
              <SelectItem key={doctor.id} value={doctor.id}>
                {doctor.name} - {doctor.specialty}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedDoctor && (
        <>
          <div className="space-y-2">
            <Label htmlFor="appointment-date">Data</Label>
            <Input
              id="appointment-date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="appointment-time">Horário Disponível</Label>
            <Select value={selectedTime} onValueChange={setSelectedTime}>
              <SelectTrigger>
                <SelectValue placeholder="Escolha o horário" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="09:00">09:00</SelectItem>
                <SelectItem value="10:30">10:30</SelectItem>
                <SelectItem value="14:00">14:00</SelectItem>
                <SelectItem value="15:30">15:30</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </>
      )}

      <div className="space-y-2">
        <Label htmlFor="appointment-type">Tipo de Consulta</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="consultation">Primeira Consulta</SelectItem>
            <SelectItem value="return">Retorno</SelectItem>
            <SelectItem value="exam">Exame</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Observações (opcional)</Label>
        <Input
          id="notes"
          placeholder="Descreva brevemente o motivo da consulta"
        />
      </div>

      <Button
        className="w-full"
        disabled={!selectedDoctor || !selectedDate || !selectedTime}
      >
        Confirmar Agendamento
      </Button>
    </div>
  );

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Minhas Consultas</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Agendar
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nova Consulta</DialogTitle>
            </DialogHeader>
            <AppointmentForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="upcoming">Próximas</TabsTrigger>
          <TabsTrigger value="history">Histórico</TabsTrigger>
          <TabsTrigger value="doctors">Médicos</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="space-y-3">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map((appointment) => (
                <Card key={appointment.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={getStatusColor(appointment.status)}>
                            {getStatusText(appointment.status)}
                          </Badge>
                          <Badge variant="outline">
                            {getTypeText(appointment.type)}
                          </Badge>
                        </div>
                        <h3 className="text-base mb-2">{appointment.doctor}</h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-3 w-3" />
                            <span>
                              {new Date(appointment.date).toLocaleDateString(
                                "pt-BR"
                              )}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="h-3 w-3" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <User className="h-3 w-3" />
                            <span>{appointment.specialty}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-3 w-3" />
                            <span>{appointment.location}</span>
                          </div>
                          {appointment.notes && (
                            <p className="text-xs mt-2">{appointment.notes}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        {appointment.status === "scheduled" && (
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                        {appointment.status === "scheduled" && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600"
                          >
                            <XCircle className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="mb-4">Você não tem consultas agendadas</p>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="h-4 w-4 mr-2" />
                      Agendar primeira consulta
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Nova Consulta</DialogTitle>
                    </DialogHeader>
                    <AppointmentForm />
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <div className="space-y-3">
            {pastAppointments.map((appointment) => (
              <Card key={appointment.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusText(appointment.status)}
                        </Badge>
                        <Badge variant="outline">
                          {getTypeText(appointment.type)}
                        </Badge>
                      </div>
                      <h3 className="text-base mb-2">{appointment.doctor}</h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            {new Date(appointment.date).toLocaleDateString(
                              "pt-BR"
                            )}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-3 w-3" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="h-3 w-3" />
                          <span>{appointment.specialty}</span>
                        </div>
                        {appointment.notes && (
                          <p className="text-xs mt-2">{appointment.notes}</p>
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
          <h3>Médicos Disponíveis</h3>
          <div className="space-y-3">
            {availableDoctors.map((doctor) => (
              <Card key={doctor.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-base mb-1">{doctor.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {doctor.specialty}
                      </p>
                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">
                          Próximos horários:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {doctor.nextSlots.map((slot, index) => (
                            <Badge
                              key={index}
                              variant="outline"
                              className="text-xs"
                            >
                              {new Date(slot).toLocaleDateString("pt-BR")}{" "}
                              {new Date(slot).toLocaleTimeString("pt-BR", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm">
                            <Calendar className="h-4 w-4 mr-1" />
                            Agendar
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Agendar com {doctor.name}</DialogTitle>
                          </DialogHeader>
                          <AppointmentForm />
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
    </div>
  );
}
