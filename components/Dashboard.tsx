import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Users,
  Calendar,
  FileText,
  Video,
  UserCheck,
  Bed,
  DollarSign,
  Package,
  Shield,
  LogOut,
  Bell,
  Search,
  Plus,
} from "lucide-react";
import { PatientsModule } from "./modules/PatientsModule";
import { ProfessionalsModule } from "./modules/ProfessionalsModule";
import { AdministrationModule } from "./modules/AdministrationModule";
import { TelemedicineModule } from "./modules/TelemedicineModule";
import { ComplianceModule } from "./modules/ComplianceModule";

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    {
      label: "Pacientes Ativos",
      value: "1,234",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Consultas Hoje",
      value: "42",
      icon: Calendar,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Leitos Ocupados",
      value: "156/200",
      icon: Bed,
      color: "bg-orange-100 text-orange-600",
    },
    {
      label: "Profissionais",
      value: "89",
      icon: UserCheck,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const quickActions = [
    {
      label: "Nova Consulta",
      icon: Plus,
      action: () => setActiveTab("patients"),
    },
    {
      label: "Agendar Exame",
      icon: Calendar,
      action: () => setActiveTab("patients"),
    },
    {
      label: "Telemedicina",
      icon: Video,
      action: () => setActiveTab("telemedicine"),
    },
    {
      label: "Relatórios",
      icon: FileText,
      action: () => setActiveTab("administration"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Users className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg">VidaPlus</h1>
              <p className="text-sm text-muted-foreground">Dr. Maria Silva</p>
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
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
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

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-16 flex flex-col items-center justify-center space-y-1"
                    onClick={action.action}
                  >
                    <action.icon className="h-5 w-5" />
                    <span className="text-xs">{action.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Atividades Recentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Consulta agendada - João Silva</p>
                  <p className="text-xs text-muted-foreground">há 5 minutos</p>
                </div>
                <Badge variant="secondary">Agendado</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Exame de sangue - Maria Santos</p>
                  <p className="text-xs text-muted-foreground">há 15 minutos</p>
                </div>
                <Badge variant="outline">Concluído</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Prescrição emitida - Pedro Costa</p>
                  <p className="text-xs text-muted-foreground">há 30 minutos</p>
                </div>
                <Badge>Ativo</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patients">
          <PatientsModule />
        </TabsContent>

        <TabsContent value="professionals">
          <ProfessionalsModule />
        </TabsContent>

        <TabsContent value="administration">
          <AdministrationModule />
        </TabsContent>

        <TabsContent value="telemedicine">
          <TelemedicineModule />
        </TabsContent>

        <TabsContent value="compliance">
          <ComplianceModule />
        </TabsContent>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <TabsList className="w-full grid grid-cols-6 h-16 bg-transparent">
            <TabsTrigger
              value="overview"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Users className="h-4 w-4" />
              <span className="text-xs">Início</span>
            </TabsTrigger>
            <TabsTrigger
              value="patients"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <FileText className="h-4 w-4" />
              <span className="text-xs">Pacientes</span>
            </TabsTrigger>
            <TabsTrigger
              value="professionals"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <UserCheck className="h-4 w-4" />
              <span className="text-xs">Equipe</span>
            </TabsTrigger>
            <TabsTrigger
              value="administration"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Bed className="h-4 w-4" />
              <span className="text-xs">Admin</span>
            </TabsTrigger>
            <TabsTrigger
              value="telemedicine"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Video className="h-4 w-4" />
              <span className="text-xs">Telemedicina</span>
            </TabsTrigger>
            <TabsTrigger
              value="compliance"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-blue-50"
            >
              <Shield className="h-4 w-4" />
              <span className="text-xs">Compliance</span>
            </TabsTrigger>
          </TabsList>
        </div>
      </Tabs>
    </div>
  );
}
