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
  UserCheck,
  Calendar,
  FileText,
  Edit,
  Eye,
  Phone,
  Mail,
  Clock,
  Stethoscope,
} from "lucide-react";

interface Professional {
  id: string;
  name: string;
  specialty: string;
  crm: string;
  phone: string;
  email: string;
  status: "active" | "inactive";
  schedule: string;
  nextAppointments: number;
}

const mockProfessionals: Professional[] = [
  {
    id: "1",
    name: "Dr. João Silva",
    specialty: "Cardiologia",
    crm: "CRM 12345-SP",
    phone: "(11) 99999-9999",
    email: "joao.silva@hospital.com",
    status: "active",
    schedule: "Segunda a Sexta: 8h-17h",
    nextAppointments: 8,
  },
  {
    id: "2",
    name: "Dra. Maria Santos",
    specialty: "Pediatria",
    crm: "CRM 54321-SP",
    phone: "(11) 88888-8888",
    email: "maria.santos@hospital.com",
    status: "active",
    schedule: "Terça a Sábado: 9h-18h",
    nextAppointments: 12,
  },
  {
    id: "3",
    name: "Enf. Pedro Costa",
    specialty: "Enfermagem",
    crm: "COREN 98765-SP",
    phone: "(11) 77777-7777",
    email: "pedro.costa@hospital.com",
    status: "active",
    schedule: "Plantão 12x36",
    nextAppointments: 0,
  },
];

export function ProfessionalsModule() {
  const [searchTerm, setSearchTerm] = useState("");
  const [professionals] = useState<Professional[]>(mockProfessionals);

  const filteredProfessionals = professionals.filter(
    (professional) =>
      professional.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      professional.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const ProfessionalForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nome Completo</Label>
        <Input id="name" placeholder="Nome do profissional" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="specialty">Especialidade</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Selecione" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="cardiology">Cardiologia</SelectItem>
              <SelectItem value="pediatrics">Pediatria</SelectItem>
              <SelectItem value="general">Clínica Geral</SelectItem>
              <SelectItem value="nursing">Enfermagem</SelectItem>
              <SelectItem value="psychology">Psicologia</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="crm">CRM/COREN</Label>
          <Input id="crm" placeholder="12345-SP" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="phone">Telefone</Label>
        <Input id="phone" placeholder="(11) 99999-9999" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="profissional@hospital.com"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="schedule">Horário de Trabalho</Label>
        <Input id="schedule" placeholder="Segunda a Sexta: 8h-17h" />
      </div>
      <Button className="w-full">Salvar Profissional</Button>
    </div>
  );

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

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Profissionais</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Novo
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Novo Profissional</DialogTitle>
            </DialogHeader>
            <ProfessionalForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="professionals" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="professionals">Equipe</TabsTrigger>
          <TabsTrigger value="schedules">Agendas</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescrições</TabsTrigger>
        </TabsList>

        <TabsContent value="professionals" className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar profissionais..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-3">
            {filteredProfessionals.map((professional) => (
              <Card key={professional.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{professional.name}</h3>
                        <Badge
                          variant={
                            professional.status === "active"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {professional.status === "active"
                            ? "Ativo"
                            : "Inativo"}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Stethoscope className="h-3 w-3" />
                          <span>{professional.specialty}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FileText className="h-3 w-3" />
                          <span>{professional.crm}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-3 w-3" />
                          <span>{professional.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-3 w-3" />
                          <span>{professional.schedule}</span>
                        </div>
                        {professional.nextAppointments > 0 && (
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-3 w-3 text-blue-600" />
                            <span className="text-blue-600">
                              {professional.nextAppointments} consultas
                              agendadas
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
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

        <TabsContent value="schedules" className="space-y-4">
          <h3>Agendas dos Profissionais</h3>

          <div className="grid grid-cols-1 gap-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Dr. João Silva - Cardiologia
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <span className="text-sm">09:00 - João Silva</span>
                  <Badge variant="outline">Confirmado</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="text-sm">10:30 - Maria Santos</span>
                  <Badge>Agendado</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <span className="text-sm">14:00 - Pedro Costa</span>
                  <Badge variant="secondary">Pendente</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Dra. Maria Santos - Pediatria
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                  <span className="text-sm">08:30 - Ana Silva</span>
                  <Badge variant="outline">Confirmado</Badge>
                </div>
                <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                  <span className="text-sm">09:15 - Carlos Santos</span>
                  <Badge>Agendado</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>Prescrições Médicas</h3>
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
                      Dr. João Silva
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Atenolol 50mg - 1x ao dia
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Emitida em: 15/01/2024
                    </p>
                  </div>
                  <Badge>Ativa</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4>Maria Santos</h4>
                    <p className="text-sm text-muted-foreground">
                      Dra. Maria Santos
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Amoxicilina 500mg - 3x ao dia
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Emitida em: 10/01/2024
                    </p>
                  </div>
                  <Badge variant="outline">Concluída</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
