import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Search, Plus, User, Calendar, FileText, Edit, Eye, Phone, Mail, MapPin } from "lucide-react";

interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  email: string;
  address: string;
  lastVisit: string;
  status: "active" | "inactive";
  nextAppointment?: string;
}

const mockPatients: Patient[] = [
  {
    id: "1",
    name: "João Silva",
    age: 45,
    phone: "(11) 99999-9999",
    email: "joao@email.com",
    address: "Rua das Flores, 123",
    lastVisit: "2024-01-15",
    status: "active",
    nextAppointment: "2024-02-01",
  },
  {
    id: "2",
    name: "Maria Santos",
    age: 32,
    phone: "(11) 88888-8888",
    email: "maria@email.com",
    address: "Av. Principal, 456",
    lastVisit: "2024-01-10",
    status: "active",
  },
  {
    id: "3",
    name: "Pedro Costa",
    age: 28,
    phone: "(11) 77777-7777",
    email: "pedro@email.com",
    address: "Rua Central, 789",
    lastVisit: "2023-12-20",
    status: "inactive",
  },
];

export function PatientsModule() {
  const [searchTerm, setSearchTerm] = useState("");
  const [patients] = useState<Patient[]>(mockPatients);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = patients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const MedicalRecordForm = () => (
    <div className="space-y-4">

      <div className="space-y-2">
        <Label htmlFor="patient">Paciente</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o paciente" />
          </SelectTrigger>
          <SelectContent>
            {patients.map((patient) => (
              <SelectItem key={patient.id} value={patient.id}>
                {patient.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Histórico clínico</Label>
        <Textarea id="notes" placeholder="Histórico clínico do paciente, como doenças, alergias, internações passadas, etc..." />
      </div>
      <Button className="w-full">Salvar</Button>
    </div>
  );

  const PatientForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nome Completo</Label>
          <Input id="name" placeholder="Nome do paciente" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Idade</Label>
          <Input id="age" type="number" placeholder="30" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Telefone</Label>
        <Input id="phone" placeholder="(11) 99999-9999" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="paciente@email.com" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Endereço</Label>
        <Textarea id="address" placeholder="Rua, número, bairro, cidade" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="insurance">Convênio</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o convênio" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sus">SUS</SelectItem>
            <SelectItem value="unimed">Unimed</SelectItem>
            <SelectItem value="bradesco">Bradesco Saúde</SelectItem>
            <SelectItem value="particular">Particular</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button className="w-full">Salvar</Button>
    </div>
  );

  const AppointmentForm = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="patient">Paciente</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o paciente" />
          </SelectTrigger>
          <SelectContent>
            {patients.map((patient) => (
              <SelectItem key={patient.id} value={patient.id}>
                {patient.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Data</Label>
          <Input id="date" type="date" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="time">Horário</Label>
          <Input id="time" type="time" />
        </div>      
      </div>

      <div className="space-y-2">
        <Label htmlFor="doctor">Médico</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o médico" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="dr-silva">
              Dr. João Silva - Cardiologia
            </SelectItem>
            <SelectItem value="dra-santos">
              Dra. Maria Santos - Pediatria
            </SelectItem>
            <SelectItem value="dr-costa">
              Dr. Pedro Costa - Clínica Geral
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Tipo de Consulta</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Selecione o tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="routine">Consulta de Rotina</SelectItem>
            <SelectItem value="followup">Retorno</SelectItem>
            <SelectItem value="emergency">Urgência</SelectItem>
            <SelectItem value="exam">Exame</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Observações</Label>
        <Textarea id="notes" placeholder="Informações adicionais..." />
      </div>

      <Button className="w-full">Salvar</Button>
    </div>
  );

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Pacientes</h2>
      </div>

      <Tabs defaultValue="patients" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="patients">Pacientes</TabsTrigger>
          <TabsTrigger value="consultation">Consultas</TabsTrigger>
          <TabsTrigger value="records">Prontuários</TabsTrigger>
        </TabsList>

        <TabsContent value="patients" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3>Pacientes</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Paciente
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Novo Paciente</DialogTitle>
                </DialogHeader>
                <PatientForm />
              </DialogContent>
            </Dialog>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar pacientes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="space-y-3">
            {filteredPatients.map((patient) => (
              <Card key={patient.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{patient.name}</h3>
                        <Badge
                          variant={
                            patient.status === "active"
                              ? "default"
                              : "secondary"
                          }
                        >
                          {patient.status === "active" ? "Ativo" : "Inativo"}
                        </Badge>
                      </div>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <User className="h-3 w-3" />
                          <span>{patient.age} anos</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-3 w-3" />
                          <span>{patient.phone}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            Última visita:{" "}
                            {new Date(patient.lastVisit).toLocaleDateString(
                              "pt-BR"
                            )}
                          </span>
                        </div>
                        {patient.nextAppointment && (
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-3 w-3 text-green-600" />
                            <span className="text-green-600">
                              Próxima consulta:{" "}
                              {new Date(
                                patient.nextAppointment
                              ).toLocaleDateString("pt-BR")}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedPatient(patient)}
                      >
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

        <TabsContent value="consultation" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>Consultas</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Nova Consulta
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

          <div className="space-y-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4>João Silva</h4>
                    <p className="text-sm text-muted-foreground">
                      Dr. João Silva - Cardiologia
                    </p>
                    <p className="text-sm text-muted-foreground">
                      01/02/2024 às 14:00
                    </p>
                  </div>
                  <Badge>Agendado</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4>Maria Santos</h4>
                    <p className="text-sm text-muted-foreground">
                      Dra. Maria Santos - Pediatria
                    </p>
                    <p className="text-sm text-muted-foreground">
                      02/02/2024 às 09:30
                    </p>
                  </div>
                  <Badge variant="outline">Confirmado</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="records" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3>Prontuários</h3>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Novo Prontuário
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Novo Prontuário</DialogTitle>
                </DialogHeader>
                <MedicalRecordForm />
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
                      Última atualização: 15/01/2024
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Histórico clínico: Hipertensão, Diabetes tipo 2
                    </p>
                  </div>

                  <Button variant="ghost" size="sm">
                    <FileText className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4>Maria Santos</h4>
                    <p className="text-sm text-muted-foreground">
                      Última atualização: 10/01/2024
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Histórico clínico: Asma, Alergia medicamentosa
                    </p>
                  </div>

                  <Button variant="ghost" size="sm">
                    <FileText className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
