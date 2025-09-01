import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Pill,
  Clock,
  User,
  Calendar,
  FileText,
  Download,
  Share,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

interface Prescription {
  id: string;
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  doctor: string;
  specialty: string;
  prescribedDate: string;
  startDate: string;
  endDate: string;
  status: "active" | "completed" | "expired";
  pharmacy?: string;
  notes?: string;
}

const mockPrescriptions: Prescription[] = [
  {
    id: "1",
    medication: "Atenolol 50mg",
    dosage: "50mg",
    frequency: "1x ao dia",
    duration: "30 dias",
    instructions: "Tomar pela manhã, em jejum",
    doctor: "Dr. João Silva",
    specialty: "Cardiologia",
    prescribedDate: "2024-01-15",
    startDate: "2024-01-15",
    endDate: "2024-02-14",
    status: "active",
  },
  {
    id: "2",
    medication: "Omeprazol 20mg",
    dosage: "20mg",
    frequency: "1x ao dia",
    duration: "14 dias",
    instructions: "Tomar 30 minutos antes do café da manhã",
    doctor: "Dr. João Silva",
    specialty: "Cardiologia",
    prescribedDate: "2024-01-15",
    startDate: "2024-01-15",
    endDate: "2024-01-29",
    status: "completed",
    pharmacy: "Farmácia Central",
  },
  {
    id: "3",
    medication: "Metformina 850mg",
    dosage: "850mg",
    frequency: "2x ao dia",
    duration: "90 dias",
    instructions: "Tomar durante as refeições (almoço e jantar)",
    doctor: "Dra. Maria Santos",
    specialty: "Endocrinologia",
    prescribedDate: "2024-01-10",
    startDate: "2024-01-10",
    endDate: "2024-04-10",
    status: "active",
  },
  {
    id: "4",
    medication: "Amoxicilina 500mg",
    dosage: "500mg",
    frequency: "3x ao dia",
    duration: "7 dias",
    instructions: "Tomar de 8 em 8 horas",
    doctor: "Dr. Pedro Costa",
    specialty: "Clínica Geral",
    prescribedDate: "2023-12-20",
    startDate: "2023-12-20",
    endDate: "2023-12-27",
    status: "expired",
    notes: "Tratamento para infecção respiratória",
  },
];

export function PatientPrescriptionsModule() {
  const [prescriptions] = useState<Prescription[]>(mockPrescriptions);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-600";
      case "completed":
        return "bg-blue-100 text-blue-600";
      case "expired":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo";
      case "completed":
        return "Concluído";
      case "expired":
        return "Expirado";
      default:
        return "Desconhecido";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Pill className="h-4 w-4" />;
      case "completed":
        return <CheckCircle className="h-4 w-4" />;
      case "expired":
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const activePrescriptions = prescriptions.filter(
    (p) => p.status === "active"
  );
  const completedPrescriptions = prescriptions.filter(
    (p) => p.status === "completed"
  );
  const expiredPrescriptions = prescriptions.filter(
    (p) => p.status === "expired"
  );

  const getDaysRemaining = (endDate: string) => {
    const today = new Date();
    const end = new Date(endDate);
    const diffTime = end.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Minhas Receitas</h2>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">
            Ativas ({activePrescriptions.length})
          </TabsTrigger>
          <TabsTrigger value="completed">Concluídas</TabsTrigger>
          <TabsTrigger value="all">Todas</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activePrescriptions.length > 0 ? (
            <div className="space-y-3">
              {activePrescriptions.map((prescription) => {
                const daysRemaining = getDaysRemaining(prescription.endDate);
                return (
                  <Card key={prescription.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge
                              className={getStatusColor(prescription.status)}
                            >
                              <div className="flex items-center space-x-1">
                                {getStatusIcon(prescription.status)}
                                <span>
                                  {getStatusText(prescription.status)}
                                </span>
                              </div>
                            </Badge>
                            {daysRemaining <= 7 && daysRemaining > 0 && (
                              <Badge className="bg-orange-100 text-orange-600">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                {daysRemaining} dias restantes
                              </Badge>
                            )}
                          </div>
                          <h3 className="text-lg mb-1">
                            {prescription.medication}
                          </h3>
                          <div className="space-y-1 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2">
                              <Pill className="h-3 w-3" />
                              <span>
                                {prescription.frequency} - {prescription.dosage}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Clock className="h-3 w-3" />
                              <span>{prescription.duration}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <User className="h-3 w-3" />
                              <span>
                                {prescription.doctor} - {prescription.specialty}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-3 w-3" />
                              <span>
                                Até{" "}
                                {new Date(
                                  prescription.endDate
                                ).toLocaleDateString("pt-BR")}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Share className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm">
                          📋 <strong>Como tomar:</strong>{" "}
                          {prescription.instructions}
                        </p>
                      </div>

                      {prescription.notes && (
                        <div className="mt-3 p-3 bg-yellow-50 rounded-lg">
                          <p className="text-sm">
                            💡 <strong>Observações:</strong>{" "}
                            {prescription.notes}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Pill className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p className="mb-4">Você não tem receitas ativas no momento</p>
              <p className="text-sm">
                As receitas aparecerão aqui quando prescritas pelo médico
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="space-y-3">
            {completedPrescriptions.map((prescription) => (
              <Card key={prescription.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge className={getStatusColor(prescription.status)}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(prescription.status)}
                            <span>{getStatusText(prescription.status)}</span>
                          </div>
                        </Badge>
                      </div>
                      <h3 className="text-base mb-1">
                        {prescription.medication}
                      </h3>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <Pill className="h-3 w-3" />
                          <span>
                            {prescription.frequency} - {prescription.dosage}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="h-3 w-3" />
                          <span>{prescription.doctor}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-3 w-3" />
                          <span>
                            Concluído em{" "}
                            {new Date(prescription.endDate).toLocaleDateString(
                              "pt-BR"
                            )}
                          </span>
                        </div>
                        {prescription.pharmacy && (
                          <div className="flex items-center space-x-2">
                            <FileText className="h-3 w-3" />
                            <span>Retirado na {prescription.pharmacy}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <div className="space-y-3">
            {prescriptions.map((prescription) => {
              const daysRemaining = getDaysRemaining(prescription.endDate);
              return (
                <Card key={prescription.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge
                            className={getStatusColor(prescription.status)}
                          >
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(prescription.status)}
                              <span>{getStatusText(prescription.status)}</span>
                            </div>
                          </Badge>
                          {prescription.status === "active" &&
                            daysRemaining <= 7 &&
                            daysRemaining > 0 && (
                              <Badge className="bg-orange-100 text-orange-600">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                {daysRemaining} dias restantes
                              </Badge>
                            )}
                        </div>
                        <h3 className="text-base mb-1">
                          {prescription.medication}
                        </h3>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-2">
                            <Pill className="h-3 w-3" />
                            <span>
                              {prescription.frequency} - {prescription.dosage}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <User className="h-3 w-3" />
                            <span>
                              {prescription.doctor} - {prescription.specialty}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="h-3 w-3" />
                            <span>
                              {prescription.status === "active"
                                ? "Até"
                                : "Concluído em"}{" "}
                              {new Date(
                                prescription.endDate
                              ).toLocaleDateString("pt-BR")}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                        {prescription.status === "active" && (
                          <Button variant="ghost" size="sm">
                            <Share className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Medication Reminders */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center">
            <Clock className="h-4 w-4 mr-2" />
            Lembretes de Medicação
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">⏰ Atenolol 50mg</p>
                <p className="text-xs text-muted-foreground">
                  Tomar às 08:00 (em jejum)
                </p>
              </div>
              <Badge variant="outline">08:00</Badge>
            </div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">🍽️ Metformina 850mg</p>
                <p className="text-xs text-muted-foreground">Tomar no almoço</p>
              </div>
              <Badge variant="outline">12:00</Badge>
            </div>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">🍽️ Metformina 850mg</p>
                <p className="text-xs text-muted-foreground">Tomar no jantar</p>
              </div>
              <Badge variant="outline">19:00</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
