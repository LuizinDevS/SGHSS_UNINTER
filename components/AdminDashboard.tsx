import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Users,
  Bed,
  DollarSign,
  Package,
  Shield,
  LogOut,
  Bell,
  UserCog,
  Database,
  Settings,
  Stethoscope,
  Receipt,
} from "lucide-react";
import { AdministrationModule } from "./modules/AdministrationModule";
import { ComplianceModule } from "./modules/ComplianceModule";
import { UserManagementModule } from "./modules/UserManagementModule";
import { SpecialtiesModule } from "./modules/SpecialtiesModule";
import { PricingModule } from "./modules/PricingModule";

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  const stats = [
    {
      label: "Total Usuários",
      value: "156",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Especialidades",
      value: "12",
      icon: Stethoscope,
      color: "bg-green-100 text-green-600",
    },
    {
      label: "Consultas Hoje",
      value: "47",
      icon: Receipt,
      color: "bg-purple-100 text-purple-600",
    },
    {
      label: "Receita Diária",
      value: "R$ 5.2K",
      icon: DollarSign,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-600 p-2 rounded-lg">
              <UserCog className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg">Administração Hospitalar</h1>
              <p className="text-sm text-muted-foreground">
                Ana Administradora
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

          {/* Quick Admin Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Ações Administrativas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("users")}
                >
                  <Users className="h-5 w-5" />
                  <span className="text-xs">Usuários</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("specialties")}
                >
                  <Stethoscope className="h-5 w-5" />
                  <span className="text-xs">Especialidades</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("pricing")}
                >
                  <Receipt className="h-5 w-5" />
                  <span className="text-xs">Preços</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("hospital")}
                >
                  <Bed className="h-5 w-5" />
                  <span className="text-xs">Hospital</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                  onClick={() => setActiveTab("compliance")}
                >
                  <Shield className="h-5 w-5" />
                  <span className="text-xs">Compliance</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-16 flex flex-col items-center justify-center space-y-1"
                >
                  <Database className="h-5 w-5" />
                  <span className="text-xs">Backup</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* System Status */}
          <Card>
            <CardHeader>
              <CardTitle>Status do Sistema</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Servidor Principal</p>
                  <p className="text-xs text-muted-foreground">
                    Última verificação: há 2 min
                  </p>
                </div>
                <Badge className="bg-green-100 text-green-600">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Backup Automático</p>
                  <p className="text-xs text-muted-foreground">
                    Último backup: hoje às 02:00
                  </p>
                </div>
                <Badge className="bg-green-100 text-green-600">OK</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Compliance LGPD</p>
                  <p className="text-xs text-muted-foreground">Score: 87%</p>
                </div>
                <Badge className="bg-blue-100 text-blue-600">Conforme</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <UserManagementModule />
        </TabsContent>

        <TabsContent value="specialties">
          <SpecialtiesModule />
        </TabsContent>

        <TabsContent value="pricing">
          <PricingModule />
        </TabsContent>

        <TabsContent value="hospital">
          <AdministrationModule />
        </TabsContent>

        <TabsContent value="compliance">
          <ComplianceModule />
        </TabsContent>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
          <TabsList className="w-full grid grid-cols-5 h-16 bg-transparent">
            <TabsTrigger
              value="overview"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-purple-50"
            >
              <Settings className="h-4 w-4" />
              <span className="text-xs">Início</span>
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-purple-50"
            >
              <Users className="h-4 w-4" />
              <span className="text-xs">Usuários</span>
            </TabsTrigger>
            <TabsTrigger
              value="specialties"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-purple-50"
            >
              <Stethoscope className="h-4 w-4" />
              <span className="text-xs">Especialid.</span>
            </TabsTrigger>
            <TabsTrigger
              value="pricing"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-purple-50"
            >
              <Receipt className="h-4 w-4" />
              <span className="text-xs">Preços</span>
            </TabsTrigger>
            <TabsTrigger
              value="compliance"
              className="flex flex-col items-center space-y-1 data-[state=active]:bg-purple-50"
            >
              <Shield className="h-4 w-4" />
              <span className="text-xs">Config</span>
            </TabsTrigger>
          </TabsList>
        </div>
      </Tabs>
    </div>
  );
}
