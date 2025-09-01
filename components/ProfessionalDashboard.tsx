import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar, FileText, Video, Users, LogOut, Bell, Stethoscope, Clock, UserCheck } from "lucide-react";
import { PatientsModule } from "./modules/PatientsModule";
import { TelemedicineModule } from "./modules/TelemedicineModule";
import { ProfessionalScheduleModule } from "./modules/ProfessionalScheduleModule";

interface ProfessionalDashboardProps {
  onLogout: () => void;
}

export function ProfessionalDashboard({
  onLogout,
}: ProfessionalDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const todayStats = [
    {
      label: "Consultas Hoje",
      value: "8",
      icon: Calendar,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Próxima Consulta",
      value: "14:30",
      icon: Clock,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Pacientes Ativos",
      value: "45",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Teleconsultas",
      value: "3",
      icon: Video,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const upcomingAppointments = [
    {
      time: "14:30",
      patient: "João Silva",
      type: "Consulta de Rotina",
      duration: "30 min",
    },
    {
      time: "15:00",
      patient: "Maria Santos",
      type: "Retorno",
      duration: "20 min",
    },
    {
      time: "15:30",
      patient: "Pedro Costa",
      type: "Teleconsulta",
      duration: "30 min",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Stethoscope className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg">Dr. João Silva</h1>
              <p className="text-sm text-muted-foreground">
                Cardiologia - CRM 12345-SP
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onLogout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsContent value="overview" className="p-4 space-y-6">
          {/* Today's Stats */}
          <div className="grid grid-cols-2 gap-4">
            {todayStats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${stat.color}`}>
                      <stat.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {stat.label}
                      </p>
                      <p className="text-lg">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Agenda de Hoje</span>
                <span className="text-sm text-muted-foreground">
                  {new Date().toLocaleDateString("pt-BR")}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAppointments.map((appointment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm">{appointment.time}</span>
                      <Badge variant="outline">{appointment.duration}</Badge>
                    </div>
                    <p className="text-sm">{appointment.patient}</p>
                    <p className="text-xs text-muted-foreground">
                      {appointment.type}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    {appointment.type === "Teleconsulta" ? (
                      <Button size="sm" variant="outline">
                        <Video className="h-4 w-4 mr-1" />
                        Iniciar
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline">
                        <UserCheck className="h-4 w-4 mr-1" />
                        Atender
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("patients")}
                >
                  <Users className="h-5 w-5" />
                  <span className="text-xs">Pacientes</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("schedule")}
                >
                  <Calendar className="h-5 w-5" />
                  <span className="text-xs">Agenda</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("telemedicine")}
                >
                  <Video className="h-5 w-5" />
                  <span className="text-xs">Telemedicina</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("prescriptions")}
                >
                  <FileText className="h-5 w-5" />
                  <span className="text-xs">Prescrições</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patients">
          <PatientsModule />
        </TabsContent>

        <TabsContent value="schedule">
          <ProfessionalScheduleModule />
        </TabsContent>

        <TabsContent value="telemedicine">
          <TelemedicineModule />
        </TabsContent>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <TabsList className="w-full grid grid-cols-4 h-16 bg-transparent">
            <TabsTrigger
              value="overview"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Stethoscope className="h-4 w-4" />
              <span className="text-xs">Início</span>
            </TabsTrigger>
            <TabsTrigger
              value="patients"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Users className="h-4 w-4" />
              <span className="text-xs">Pacientes</span>
            </TabsTrigger>
            <TabsTrigger
              value="schedule"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Calendar className="h-4 w-4" />
              <span className="text-xs">Agenda</span>
            </TabsTrigger>
            <TabsTrigger
              value="telemedicine"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Video className="h-4 w-4" />
              <span className="text-xs">Telemedicina</span>
            </TabsTrigger>
          </TabsList>
        </div>
      </Tabs>
    </div>
  );
}
