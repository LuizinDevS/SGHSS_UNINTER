import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import {
  Shield,
  Lock,
  Eye,
  UserCheck,
  FileText,
  AlertTriangle,
  CheckCircle,
  Clock,
  Key,
  Database,
  Activity,
} from "lucide-react";

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  status: "success" | "warning" | "error";
  ip: string;
}

interface AccessControl {
  id: string;
  user: string;
  role: string;
  permissions: string[];
  lastAccess: string;
  status: "active" | "inactive" | "suspended";
}

const mockAuditLogs: AuditLog[] = [
  {
    id: "1",
    timestamp: "2024-01-29 14:30:25",
    user: "Dr. João Silva",
    action: "Visualizar Prontuário",
    resource: "Paciente: Maria Santos",
    status: "success",
    ip: "192.168.1.100",
  },
  {
    id: "2",
    timestamp: "2024-01-29 14:28:15",
    user: "Enf. Pedro Costa",
    action: "Atualizar Medicação",
    resource: "Paciente: João Silva",
    status: "success",
    ip: "192.168.1.105",
  },
  {
    id: "3",
    timestamp: "2024-01-29 14:25:45",
    user: "Dra. Maria Santos",
    action: "Tentativa de acesso negada",
    resource: "Módulo Financeiro",
    status: "warning",
    ip: "192.168.1.110",
  },
  {
    id: "4",
    timestamp: "2024-01-29 14:20:12",
    user: "Admin Sistema",
    action: "Backup de Dados",
    resource: "Base de Dados Completa",
    status: "success",
    ip: "192.168.1.1",
  },
];

const mockAccessControls: AccessControl[] = [
  {
    id: "1",
    user: "Dr. João Silva",
    role: "Médico",
    permissions: [
      "Visualizar Pacientes",
      "Editar Prontuários",
      "Prescrever Medicamentos",
    ],
    lastAccess: "2024-01-29 14:30:25",
    status: "active",
  },
  {
    id: "2",
    user: "Dra. Maria Santos",
    role: "Médica",
    permissions: [
      "Visualizar Pacientes",
      "Editar Prontuários",
      "Prescrever Medicamentos",
    ],
    lastAccess: "2024-01-29 13:45:10",
    status: "active",
  },
  {
    id: "3",
    user: "Enf. Pedro Costa",
    role: "Enfermeiro",
    permissions: ["Visualizar Pacientes", "Atualizar Sinais Vitais"],
    lastAccess: "2024-01-29 14:28:15",
    status: "active",
  },
  {
    id: "4",
    user: "Ana Administradora",
    role: "Administrador",
    permissions: ["Acesso Total"],
    lastAccess: "2024-01-28 16:20:30",
    status: "suspended",
  },
];

export function ComplianceModule() {
  const [auditLogs] = useState<AuditLog[]>(mockAuditLogs);
  const [accessControls] = useState<AccessControl[]>(mockAccessControls);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
      case "active":
        return "bg-green-100 text-green-600";
      case "warning":
        return "bg-yellow-100 text-yellow-600";
      case "error":
        return "bg-red-100 text-red-600";
      case "inactive":
        return "bg-gray-100 text-gray-600";
      case "suspended":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "success":
        return "Sucesso";
      case "warning":
        return "Alerta";
      case "error":
        return "Erro";
      case "active":
        return "Ativo";
      case "inactive":
        return "Inativo";
      case "suspended":
        return "Suspenso";
      default:
        return "Desconhecido";
    }
  };

  const getActionIcon = (action: string) => {
    if (action.includes("Visualizar")) return <Eye className="h-3 w-3" />;
    if (action.includes("Atualizar") || action.includes("Editar"))
      return <FileText className="h-3 w-3" />;
    if (action.includes("negada")) return <AlertTriangle className="h-3 w-3" />;
    if (action.includes("Backup")) return <Database className="h-3 w-3" />;
    return <Activity className="h-3 w-3" />;
  };

  const complianceScore = 87; // Mock compliance score
  const activeUsers = accessControls.filter(
    (ac) => ac.status === "active"
  ).length;
  const suspendedUsers = accessControls.filter(
    (ac) => ac.status === "suspended"
  ).length;
  const totalLogs = auditLogs.length;
  const successfulActions = auditLogs.filter(
    (log) => log.status === "success"
  ).length;

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Compliance & Segurança</h2>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="access">Controle de Acesso</TabsTrigger>
          <TabsTrigger value="audit">Auditoria</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Compliance Score */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center">
                <Shield className="h-4 w-4 mr-2" />
                Score de Compliance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl text-green-600">
                  {complianceScore}%
                </span>
                <Badge className="bg-green-100 text-green-600">Bom</Badge>
              </div>
              <Progress value={complianceScore} className="w-full mb-3" />
              <p className="text-sm text-muted-foreground">
                Sistema em conformidade com LGPD e regulamentações de saúde
              </p>
            </CardContent>
          </Card>

          {/* Security Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <UserCheck className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Usuários Ativos
                    </p>
                    <p className="text-lg">{activeUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Usuários Suspensos
                    </p>
                    <p className="text-lg">{suspendedUsers}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* LGPD Compliance */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Conformidade LGPD</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">
                    Consentimento de dados coletado
                  </span>
                </div>
                <Badge className="bg-green-100 text-green-600">Conforme</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Dados pessoais criptografados</span>
                </div>
                <Badge className="bg-green-100 text-green-600">Conforme</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Política de retenção ativa</span>
                </div>
                <Badge className="bg-green-100 text-green-600">Conforme</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm">Relatório de impacto pendente</span>
                </div>
                <Badge className="bg-yellow-100 text-yellow-600">
                  Pendente
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ações de Segurança</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Key className="h-4 w-4 mr-2" />
                Gerenciar Permissões
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Database className="h-4 w-4 mr-2" />
                Backup de Segurança
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Relatório de Compliance
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="access" className="space-y-4">
          <h3>Controle de Acesso</h3>

          <div className="space-y-3">
            {accessControls.map((control) => (
              <Card key={control.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-base">{control.user}</h4>
                        <Badge className={getStatusColor(control.status)}>
                          {getStatusText(control.status)}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <UserCheck className="h-3 w-3" />
                          <span>{control.role}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-3 w-3" />
                          <span>
                            Último acesso:{" "}
                            {new Date(control.lastAccess).toLocaleDateString(
                              "pt-BR"
                            )}{" "}
                            às{" "}
                            {new Date(control.lastAccess).toLocaleTimeString(
                              "pt-BR",
                              { hour: "2-digit", minute: "2-digit" }
                            )}
                          </span>
                        </div>
                        <div className="mt-2">
                          <p className="text-xs mb-1">Permissões:</p>
                          <div className="flex flex-wrap gap-1">
                            {control.permissions.map((permission, index) => (
                              <Badge
                                key={index}
                                variant="outline"
                                className="text-xs"
                              >
                                {permission}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Key className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Configurações de Segurança
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Autenticação de dois fatores</span>
                <Badge className="bg-green-100 text-green-600">Ativado</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Bloqueio por tentativas</span>
                <Badge className="bg-green-100 text-green-600">Ativado</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Sessão automática (inatividade)</span>
                <Badge className="bg-green-100 text-green-600">30 min</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Criptografia de dados</span>
                <Badge className="bg-green-100 text-green-600">AES-256</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>Registros de Auditoria</h3>
            <div className="text-sm text-muted-foreground">
              {successfulActions}/{totalLogs} ações bem-sucedidas
            </div>
          </div>

          <div className="space-y-3">
            {auditLogs.map((log) => (
              <Card key={log.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getActionIcon(log.action)}
                        <h4 className="text-sm">{log.action}</h4>
                        <Badge className={getStatusColor(log.status)}>
                          {getStatusText(log.status)}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <UserCheck className="h-3 w-3" />
                          <span>{log.user}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-3 w-3" />
                          <span>{log.resource}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-3 w-3" />
                          <span>{log.timestamp}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Activity className="h-3 w-3" />
                          <span>IP: {log.ip}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Exportar Registros</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                Exporte os registros de auditoria para relatórios de compliance
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm">
                  <FileText className="h-4 w-4 mr-2" />
                  PDF
                </Button>
                <Button variant="outline" size="sm">
                  <Database className="h-4 w-4 mr-2" />
                  CSV
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
