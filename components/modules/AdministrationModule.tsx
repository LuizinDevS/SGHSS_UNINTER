import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import { Bed, DollarSign, Package, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Clock, Users, FileText, BarChart3 } from "lucide-react";

interface BedInfo {
  id: string;
  number: string;
  ward: string;
  status: "occupied" | "available" | "maintenance" | "cleaning";
  patient?: string;
  admissionDate?: string;
}

interface SupplyItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  unit: string;
  status: "ok" | "low" | "critical";
}

const mockBeds: BedInfo[] = [
  {
    id: "1",
    number: "101",
    ward: "UTI",
    status: "occupied",
    patient: "João Silva",
    admissionDate: "2024-01-10",
  },
  {
    id: "2",
    number: "102",
    ward: "UTI",
    status: "occupied",
    patient: "Maria Santos",
    admissionDate: "2024-01-12",
  },
  { id: "3", number: "103", ward: "UTI", status: "available" },
  {
    id: "4",
    number: "201",
    ward: "Enfermaria A",
    status: "occupied",
    patient: "Pedro Costa",
    admissionDate: "2024-01-15",
  },
  { id: "5", number: "202", ward: "Enfermaria A", status: "cleaning" },
  { id: "6", number: "203", ward: "Enfermaria A", status: "maintenance" },
];

const mockSupplies: SupplyItem[] = [
  {
    id: "1",
    name: "Luvas Descartáveis",
    category: "EPI",
    currentStock: 150,
    minStock: 100,
    unit: "caixas",
    status: "ok",
  },
  {
    id: "2",
    name: "Seringas 10ml",
    category: "Material Hospitalar",
    currentStock: 50,
    minStock: 80,
    unit: "unidades",
    status: "low",
  },
  {
    id: "3",
    name: "Gaze Estéril",
    category: "Curativo",
    currentStock: 25,
    minStock: 50,
    unit: "pacotes",
    status: "critical",
  },
  {
    id: "4",
    name: "Álcool 70%",
    category: "Higienização",
    currentStock: 200,
    minStock: 100,
    unit: "frascos",
    status: "ok",
  },
];

export function AdministrationModule() {
  const [beds] = useState<BedInfo[]>(mockBeds);
  const [supplies] = useState<SupplyItem[]>(mockSupplies);

  const bedStats = {
    total: beds.length,
    occupied: beds.filter((bed) => bed.status === "occupied").length,
    available: beds.filter((bed) => bed.status === "available").length,
    maintenance: beds.filter((bed) => bed.status === "maintenance").length,
    cleaning: beds.filter((bed) => bed.status === "cleaning").length,
  };

  const occupancyRate = Math.round((bedStats.occupied / bedStats.total) * 100);

  const getBedStatusColor = (status: string) => {
    switch (status) {
      case "occupied":
        return "bg-red-100 text-red-600";
      case "available":
        return "bg-green-100 text-green-600";
      case "maintenance":
        return "bg-orange-100 text-orange-600";
      case "cleaning":
        return "bg-blue-100 text-blue-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getBedStatusText = (status: string) => {
    switch (status) {
      case "occupied":
        return "Ocupado";
      case "available":
        return "Disponível";
      case "maintenance":
        return "Manutenção";
      case "cleaning":
        return "Limpeza";
      default:
        return "Desconhecido";
    }
  };

  const getSupplyStatusColor = (status: string) => {
    switch (status) {
      case "ok":
        return "text-green-600";
      case "low":
        return "text-orange-600";
      case "critical":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const getSupplyIcon = (status: string) => {
    switch (status) {
      case "ok":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "low":
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      case "critical":
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Administração</h2>
      </div>

      <Tabs defaultValue="beds" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="beds">Leitos</TabsTrigger>
          <TabsTrigger value="financial">Financeiro</TabsTrigger>
          <TabsTrigger value="supplies">Suprimentos</TabsTrigger>
        </TabsList>

        <TabsContent value="beds" className="space-y-4">
          {/* Estatísticas dos Leitos */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Bed className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Total de Leitos
                    </p>
                    <p className="text-lg">{bedStats.total}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <Users className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ocupados</p>
                    <p className="text-lg">{bedStats.occupied}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center justify-between">
                Taxa de Ocupação
                <span className="text-lg">{occupancyRate}%</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Progress value={occupancyRate} className="w-full" />
              <div className="flex justify-between text-sm text-muted-foreground mt-2">
                <span>Disponíveis: {bedStats.available}</span>
                <span>Manutenção: {bedStats.maintenance}</span>
              </div>
            </CardContent>
          </Card>

          {/* Lista de Leitos */}
          <div className="space-y-3">
            <h3>Status dos Leitos</h3>
            {Object.entries(
              beds.reduce((acc, bed) => {
                if (!acc[bed.ward]) acc[bed.ward] = [];
                acc[bed.ward].push(bed);
                return acc;
              }, {} as Record<string, BedInfo[]>)
            ).map(([ward, wardBeds]) => (
              <Card key={ward}>
                <CardHeader>
                  <CardTitle className="text-base">{ward}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {wardBeds.map((bed) => (
                    <div
                      key={bed.id}
                      className="flex items-center justify-between p-2 border rounded"
                    >
                      <div>
                        <p className="text-sm">Leito {bed.number}</p>
                        {bed.patient && (
                          <p className="text-xs text-muted-foreground">
                            {bed.patient} - Desde{" "}
                            {new Date(bed.admissionDate!).toLocaleDateString(
                              "pt-BR"
                            )}
                          </p>
                        )}
                      </div>
                      <Badge className={getBedStatusColor(bed.status)}>
                        {getBedStatusText(bed.status)}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          {/* Indicadores Financeiros */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">
                      Receita Mensal
                    </p>
                    <p className="text-lg">R$ 285.400</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Despesas</p>
                    <p className="text-lg">R$ 198.200</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                Resultado Financeiro
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-green-600 mb-2">R$ 87.200</div>
              <p className="text-sm text-muted-foreground">
                Lucro líquido este mês
              </p>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Consultas</span>
                  <span className="text-sm">R$ 156.000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Exames</span>
                  <span className="text-sm">R$ 89.400</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Procedimentos</span>
                  <span className="text-sm">R$ 40.000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Relatórios */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Relatórios Disponíveis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Relatório de Faturamento
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <BarChart3 className="h-4 w-4 mr-2" />
                Análise de Custos
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <TrendingUp className="h-4 w-4 mr-2" />
                Performance Mensal
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="supplies" className="space-y-4">
          {/* Resumo dos Suprimentos */}
          <div className="grid grid-cols-3 gap-2">
            <Card>
              <CardContent className="p-3 text-center">
                <CheckCircle className="h-4 w-4 text-green-600 mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">OK</p>
                <p className="text-sm">
                  {supplies.filter((s) => s.status === "ok").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 text-center">
                <AlertCircle className="h-4 w-4 text-orange-600 mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">Baixo</p>
                <p className="text-sm">
                  {supplies.filter((s) => s.status === "low").length}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3 text-center">
                <AlertCircle className="h-4 w-4 text-red-600 mx-auto mb-1" />
                <p className="text-xs text-muted-foreground">Crítico</p>
                <p className="text-sm">
                  {supplies.filter((s) => s.status === "critical").length}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Suprimentos */}
          <div className="space-y-3">
            <h3>Controle de Estoque</h3>
            {supplies.map((supply) => (
              <Card key={supply.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-sm">{supply.name}</h4>
                        {getSupplyIcon(supply.status)}
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {supply.category}
                      </p>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Estoque atual:</span>
                          <span className={getSupplyStatusColor(supply.status)}>
                            {supply.currentStock} {supply.unit}
                          </span>
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Estoque mínimo:</span>
                          <span>
                            {supply.minStock} {supply.unit}
                          </span>
                        </div>
                      </div>
                      <Progress
                        value={(supply.currentStock / supply.minStock) * 100}
                        className="mt-2 h-2"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Ações de Suprimentos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Package className="h-4 w-4 mr-2" />
                Solicitar Reposição
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Relatório de Consumo
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
