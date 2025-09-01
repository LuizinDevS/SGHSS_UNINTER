import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Calendar,
  FileText,
  Video,
  User,
  LogOut,
  Bell,
  Heart,
  Clock,
  Pill,
  Plus,
  Zap,
} from "lucide-react";
import { PatientAppointmentsModule } from "./modules/PatientAppointmentsModule";
import { PatientPrescriptionsModule } from "./modules/PatientPrescriptionsModule";
import { PatientTelemedicineModule } from "./modules/PatientTelemedicineModule";

interface PatientDashboardProps {
  onLogout: () => void;
}

export function PatientDashboard({ onLogout }: PatientDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const patientInfo = {
    name: "João Silva",
    age: 45,
    phone: "(11) 99999-9999",
    email: "joao.silva@email.com",
    healthPlan: "Unimed",
  };

  const upcomingAppointments = [
    {
      date: "2024-02-01",
      time: "14:00",
      doctor: "Dr. João Silva",
      specialty: "Cardiologia",
      type: "Consulta",
    },
    {
      date: "2024-02-05",
      time: "10:30",
      doctor: "Dra. Maria Santos",
      specialty: "Pediatria",
      type: "Retorno",
    },
  ];

  const recentPrescriptions = [
    {
      medication: "Atenolol 50mg",
      frequency: "1x ao dia",
      doctor: "Dr. João Silva",
      date: "2024-01-15",
    },
    {
      medication: "Omeprazol 20mg",
      frequency: "1x ao dia",
      doctor: "Dr. João Silva",
      date: "2024-01-15",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-green-600 p-2 rounded-lg">
              <Heart className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg">{patientInfo.name}</h1>
              <p className="text-sm text-muted-foreground">
                {patientInfo.age} anos - {patientInfo.healthPlan}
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
          {/* Patient Info Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                Meus Dados
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Nome:</span>
                <span>{patientInfo.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Idade:</span>
                <span>{patientInfo.age} anos</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Telefone:</span>
                <span>{patientInfo.phone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Email:</span>
                <span>{patientInfo.email}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Convênio:</span>
                <span>{patientInfo.healthPlan}</span>
              </div>
            </CardContent>
          </Card>

          {/* Instant Telemedicine Banner */}
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-600 p-2 rounded-lg">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-green-800">
                      Teleconsulta Instantânea
                    </p>
                    <p className="text-xs text-green-600">
                      3 médicos online agora
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => setActiveTab("telemedicine")}
                >
                  <Zap className="h-4 w-4 mr-1" />
                  Conectar
                </Button>
              </div>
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
                  onClick={() => setActiveTab("appointments")}
                >
                  <Plus className="h-5 w-5" />
                  <span className="text-xs">Agendar Consulta</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("telemedicine")}
                >
                  <Video className="h-5 w-5" />
                  <span className="text-xs">Teleconsulta</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("prescriptions")}
                >
                  <FileText className="h-5 w-5" />
                  <span className="text-xs">Minhas Receitas</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                >
                  <Heart className="h-5 w-5" />
                  <span className="text-xs">Meu Histórico</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Appointments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Próximas Consultas</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setActiveTab("appointments")}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Agendar
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingAppointments.length > 0 ? (
                upcomingAppointments.map((appointment, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">
                          {new Date(appointment.date).toLocaleDateString(
                            "pt-BR"
                          )}
                        </span>
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{appointment.time}</span>
                      </div>
                      <p className="text-sm">{appointment.doctor}</p>
                      <p className="text-xs text-muted-foreground">
                        {appointment.specialty} - {appointment.type}
                      </p>
                    </div>
                    <Badge variant="outline">Agendado</Badge>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Nenhuma consulta agendada</p>
                  <Button
                    size="sm"
                    className="mt-2"
                    onClick={() => setActiveTab("appointments")}
                  >
                    Agendar primeira consulta
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Recent Prescriptions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Receitas Recentes</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setActiveTab("prescriptions")}
                >
                  Ver todas
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentPrescriptions.length > 0 ? (
                recentPrescriptions.map((prescription, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Pill className="h-3 w-3 text-blue-600" />
                        <span className="text-sm">
                          {prescription.medication}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {prescription.frequency}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Por {prescription.doctor}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">Ativo</Badge>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(prescription.date).toLocaleDateString(
                          "pt-BR"
                        )}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-muted-foreground">
                  <Pill className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Nenhuma receita ativa</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Health Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="h-4 w-4 mr-2" />
                Dicas de Saúde
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm">
                  💊 Lembre-se de tomar seus medicamentos nos horários corretos
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm">
                  🏃‍♂️ Pratique exercícios regularmente conforme orientação médica
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="text-sm">
                  📅 Não esqueça de suas consultas de acompanhamento
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appointments">
          <PatientAppointmentsModule />
        </TabsContent>

        <TabsContent value="prescriptions">
          <PatientPrescriptionsModule />
        </TabsContent>

        <TabsContent value="telemedicine">
          <PatientTelemedicineModule />
        </TabsContent>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <TabsList className="w-full grid grid-cols-4 h-16 bg-transparent">
            <TabsTrigger
              value="overview"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-green-50"
            >
              <Heart className="h-4 w-4" />
              <span className="text-xs">Início</span>
            </TabsTrigger>
            <TabsTrigger
              value="appointments"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-green-50"
            >
              <Calendar className="h-4 w-4" />
              <span className="text-xs">Consultas</span>
            </TabsTrigger>
            <TabsTrigger
              value="prescriptions"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-green-50"
            >
              <FileText className="h-4 w-4" />
              <span className="text-xs">Receitas</span>
            </TabsTrigger>
            <TabsTrigger
              value="telemedicine"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-green-50"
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
