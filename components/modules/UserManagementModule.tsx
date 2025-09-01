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
  Search,
  Plus,
  User,
  Edit,
  Eye,
  UserCog,
  Stethoscope,
  Heart,
  Key,
  Trash2,
} from "lucide-react";

export type UserRole = "admin" | "professional" | "patient";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  specialty?: string;
  status: "active" | "inactive" | "suspended";
  lastAccess: string;
  permissions: string[];
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Dr. João Silva",
    email: "joao.silva@hospital.com",
    role: "professional",
    specialty: "Cardiologia",
    status: "active",
    lastAccess: "2024-01-29 14:30:25",
    permissions: [
      "Visualizar Pacientes",
      "Editar Prontuários",
      "Prescrever Medicamentos",
    ],
  },
  {
    id: "2",
    name: "Dra. Maria Santos",
    email: "maria.santos@hospital.com",
    role: "professional",
    specialty: "Pediatria",
    status: "active",
    lastAccess: "2024-01-29 13:45:10",
    permissions: [
      "Visualizar Pacientes",
      "Editar Prontuários",
      "Prescrever Medicamentos",
    ],
  },
  {
    id: "3",
    name: "Ana Administradora",
    email: "ana.admin@hospital.com",
    role: "admin",
    status: "active",
    lastAccess: "2024-01-29 15:20:30",
    permissions: ["Acesso Total"],
  },
  {
    id: "4",
    name: "João Paciente",
    email: "joao.paciente@email.com",
    role: "patient",
    status: "active",
    lastAccess: "2024-01-29 12:15:45",
    permissions: ["Visualizar Próprios Dados", "Agendar Consultas"],
  },
  {
    id: "5",
    name: "Enf. Pedro Costa",
    email: "pedro.costa@hospital.com",
    role: "professional",
    specialty: "Enfermagem",
    status: "suspended",
    lastAccess: "2024-01-25 10:30:15",
    permissions: ["Visualizar Pacientes", "Atualizar Sinais Vitais"],
  },
];

export function UserManagementModule() {
  const [searchTerm, setSearchTerm] = useState("");
  const [users] = useState<User[]>(mockUsers);
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case "admin":
        return <UserCog className="h-4 w-4" />;
      case "professional":
        return <Stethoscope className="h-4 w-4" />;
      case "patient":
        return <Heart className="h-4 w-4" />;
    }
  };

  const getRoleLabel = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "Administrador";
      case "professional":
        return "Profissional";
      case "patient":
        return "Paciente";
    }
  };

  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case "admin":
        return "bg-purple-100 text-purple-600";
      case "professional":
        return "bg-blue-100 text-blue-600";
      case "patient":
        return "bg-green-100 text-green-600";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-600";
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

  const UserForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="user-name">Nome Completo</Label>
        <Input id="user-name" placeholder="Nome do usuário" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="user-email">Email</Label>
        <Input
          id="user-email"
          type="email"
          placeholder="usuario@hospital.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="user-role">Tipo de Usuário</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">
              <div className="flex items-center space-x-2">
                <UserCog className="h-4 w-4" />
                <span>Administrador</span>
              </div>
            </SelectItem>
            <SelectItem value="professional">
              <div className="flex items-center space-x-2">
                <Stethoscope className="h-4 w-4" />
                <span>Profissional de Saúde</span>
              </div>
            </SelectItem>
            <SelectItem value="patient">
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4" />
                <span>Paciente</span>
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="user-specialty">Especialidade (se aplicável)</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione a especialidade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="cardiologia">Cardiologia</SelectItem>
            <SelectItem value="pediatria">Pediatria</SelectItem>
            <SelectItem value="cirurgia-geral">Cirurgia Geral</SelectItem>
            <SelectItem value="endocrinologia">Endocrinologia</SelectItem>
            <SelectItem value="radiologia">Radiologia</SelectItem>
            <SelectItem value="enfermagem">Enfermagem</SelectItem>
            <SelectItem value="clinica-geral">Clínica Geral</SelectItem>
            <SelectItem value="dermatologia">Dermatologia</SelectItem>
            <SelectItem value="ginecologia">Ginecologia</SelectItem>
            <SelectItem value="ortopedia">Ortopedia</SelectItem>
            <SelectItem value="psiquiatria">Psiquiatria</SelectItem>
            <SelectItem value="neurologia">Neurologia</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Necessário apenas para profissionais de saúde. <br />
          <span className="text-blue-600">
            Gerencie especialidades na seção correspondente.
          </span>
        </p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="user-password">Senha Temporária</Label>
        <Input id="user-password" type="password" placeholder="••••••••" />
      </div>
      <Button className="w-full">Criar Usuário</Button>
    </div>
  );

  const userStats = {
    total: users.length,
    active: users.filter((u) => u.status === "active").length,
    suspended: users.filter((u) => u.status === "suspended").length,
    admins: users.filter((u) => u.role === "admin").length,
    professionals: users.filter((u) => u.role === "professional").length,
    patients: users.filter((u) => u.role === "patient").length,
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Gestão de Usuários</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Novo Usuário
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Novo Usuário</DialogTitle>
            </DialogHeader>
            <UserForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="users" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="users">Usuários</TabsTrigger>
          <TabsTrigger value="stats">Estatísticas</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          {/* Filters */}
          <div className="grid grid-cols-1 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar usuários..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Filtrar por tipo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os usuários</SelectItem>
                <SelectItem value="admin">Administradores</SelectItem>
                <SelectItem value="professional">Profissionais</SelectItem>
                <SelectItem value="patient">Pacientes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users List */}
          <div className="space-y-3">
            {filteredUsers.map((user) => (
              <Card key={user.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{user.name}</h3>
                        <Badge className={getRoleColor(user.role)}>
                          <div className="flex items-center space-x-1">
                            {getRoleIcon(user.role)}
                            <span>{getRoleLabel(user.role)}</span>
                          </div>
                        </Badge>
                        <Badge className={getStatusColor(user.status)}>
                          {getStatusText(user.status)}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>{user.email}</p>
                        {user.specialty && (
                          <p>Especialidade: {user.specialty}</p>
                        )}
                        <p>
                          Último acesso:{" "}
                          {new Date(user.lastAccess).toLocaleDateString(
                            "pt-BR"
                          )}{" "}
                          às{" "}
                          {new Date(user.lastAccess).toLocaleTimeString(
                            "pt-BR",
                            { hour: "2-digit", minute: "2-digit" }
                          )}
                        </p>
                        <div className="mt-2">
                          <p className="text-xs mb-1">Permissões:</p>
                          <div className="flex flex-wrap gap-1">
                            {user.permissions
                              .slice(0, 2)
                              .map((permission, index) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {permission}
                                </Badge>
                              ))}
                            {user.permissions.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{user.permissions.length - 2} mais
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Key className="h-4 w-4" />
                      </Button>
                      {user.status !== "suspended" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stats" className="space-y-4">
          <h3>Estatísticas de Usuários</h3>

          {/* User Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <User className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="text-lg">{userStats.total}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ativos</p>
                    <p className="text-lg">{userStats.active}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Role Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Distribuição por Tipo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <UserCog className="h-4 w-4 text-purple-600" />
                  <span className="text-sm">Administradores</span>
                </div>
                <span className="text-sm">{userStats.admins}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Stethoscope className="h-4 w-4 text-blue-600" />
                  <span className="text-sm">Profissionais</span>
                </div>
                <span className="text-sm">{userStats.professionals}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Heart className="h-4 w-4 text-green-600" />
                  <span className="text-sm">Pacientes</span>
                </div>
                <span className="text-sm">{userStats.patients}</span>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Novo usuário criado</p>
                  <p className="text-xs text-muted-foreground">
                    João Paciente - há 2 horas
                  </p>
                </div>
                <Badge variant="secondary">Criado</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Usuário suspenso</p>
                  <p className="text-xs text-muted-foreground">
                    Enf. Pedro Costa - há 4 dias
                  </p>
                </div>
                <Badge className="bg-red-100 text-red-600">Suspenso</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Permissões atualizadas</p>
                  <p className="text-xs text-muted-foreground">
                    Dra. Maria Santos - há 1 semana
                  </p>
                </div>
                <Badge variant="outline">Atualizado</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
