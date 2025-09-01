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
import { Switch } from "../ui/switch";
import {
  DollarSign,
  Edit,
  Users,
  Stethoscope,
  Video,
  Calendar,
  Settings,
  Percent,
} from "lucide-react";

interface PricingRule {
  id: string;
  type: "specialty" | "professional" | "consultation_type";
  targetId: string;
  targetName: string;
  basePrice: number;
  telemedicinePrice: number;
  urgentConsultationMultiplier: number;
  weekendMultiplier: number;
  isActive: boolean;
  updatedAt: string;
  updatedBy: string;
}

interface GlobalSettings {
  telemedicineDiscount: number;
  urgentConsultationFee: number;
  weekendFee: number;
  cancellationFeePercentage: number;
  lateCancellationHours: number;
  allowDynamicPricing: boolean;
}

const mockPricingRules: PricingRule[] = [
  {
    id: "1",
    type: "specialty",
    targetId: "cardiologia",
    targetName: "Cardiologia",
    basePrice: 120,
    telemedicinePrice: 100,
    urgentConsultationMultiplier: 1.5,
    weekendMultiplier: 1.3,
    isActive: true,
    updatedAt: "2024-01-29",
    updatedBy: "Admin",
  },
  {
    id: "2",
    type: "specialty",
    targetId: "pediatria",
    targetName: "Pediatria",
    basePrice: 110,
    telemedicinePrice: 90,
    urgentConsultationMultiplier: 1.4,
    weekendMultiplier: 1.2,
    isActive: true,
    updatedAt: "2024-01-29",
    updatedBy: "Admin",
  },
  {
    id: "3",
    type: "professional",
    targetId: "dr-joao-silva",
    targetName: "Dr. João Silva",
    basePrice: 150,
    telemedicinePrice: 120,
    urgentConsultationMultiplier: 1.6,
    weekendMultiplier: 1.4,
    isActive: true,
    updatedAt: "2024-01-28",
    updatedBy: "Admin",
  },
];

const mockGlobalSettings: GlobalSettings = {
  telemedicineDiscount: 15,
  urgentConsultationFee: 50,
  weekendFee: 30,
  cancellationFeePercentage: 20,
  lateCancellationHours: 24,
  allowDynamicPricing: true,
};

export function PricingModule() {
  const [pricingRules, setPricingRules] =
    useState<PricingRule[]>(mockPricingRules);
  const [globalSettings, setGlobalSettings] =
    useState<GlobalSettings>(mockGlobalSettings);
  const [editingRule, setEditingRule] = useState<PricingRule | null>(null);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "specialty":
        return <Stethoscope className="h-4 w-4" />;
      case "professional":
        return <Users className="h-4 w-4" />;
      case "consultation_type":
        return <Calendar className="h-4 w-4" />;
      default:
        return <DollarSign className="h-4 w-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "specialty":
        return "Especialidade";
      case "professional":
        return "Profissional";
      case "consultation_type":
        return "Tipo de Consulta";
      default:
        return "Desconhecido";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "specialty":
        return "bg-blue-100 text-blue-600";
      case "professional":
        return "bg-green-100 text-green-600";
      case "consultation_type":
        return "bg-purple-100 text-purple-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const PricingRuleForm = ({ rule }: { rule?: PricingRule }) => {
    const [formData, setFormData] = useState({
      type: rule?.type || "specialty",
      targetName: rule?.targetName || "",
      basePrice: rule?.basePrice || 100,
      telemedicinePrice: rule?.telemedicinePrice || 80,
      urgentConsultationMultiplier: rule?.urgentConsultationMultiplier || 1.5,
      weekendMultiplier: rule?.weekendMultiplier || 1.3,
      isActive: rule?.isActive ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const ruleData: PricingRule = {
        id: rule?.id || Date.now().toString(),
        targetId: formData.targetName.toLowerCase().replace(/\s+/g, "-"),
        updatedAt: new Date().toISOString().split("T")[0],
        updatedBy: "Admin",
        ...formData,
      };

      if (rule) {
        setPricingRules((prev) =>
          prev.map((r) => (r.id === rule.id ? ruleData : r))
        );
        setEditingRule(null);
      } else {
        setPricingRules((prev) => [...prev, ruleData]);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="rule-type">Tipo</Label>
          <select
            id="rule-type"
            value={formData.type}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, type: e.target.value as any }))
            }
            className="w-full p-2 border rounded-lg"
          >
            <option value="specialty">Especialidade</option>
            <option value="professional">Profissional</option>
            <option value="consultation_type">Tipo de Consulta</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="rule-target">Nome</Label>
          <Input
            id="rule-target"
            value={formData.targetName}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, targetName: e.target.value }))
            }
            placeholder="Ex: Cardiologia, Dr. João Silva"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="rule-base-price">Preço Presencial (R$)</Label>
            <Input
              id="rule-base-price"
              type="number"
              value={formData.basePrice}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  basePrice: Number(e.target.value),
                }))
              }
              min="0"
              step="10"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rule-tele-price">Preço Telemedicina (R$)</Label>
            <Input
              id="rule-tele-price"
              type="number"
              value={formData.telemedicinePrice}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  telemedicinePrice: Number(e.target.value),
                }))
              }
              min="0"
              step="10"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-2">
            <Label htmlFor="rule-urgent">Multiplicador Urgência</Label>
            <Input
              id="rule-urgent"
              type="number"
              value={formData.urgentConsultationMultiplier}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  urgentConsultationMultiplier: Number(e.target.value),
                }))
              }
              min="1"
              step="0.1"
              placeholder="1.5"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rule-weekend">Multiplicador Fim de Semana</Label>
            <Input
              id="rule-weekend"
              type="number"
              value={formData.weekendMultiplier}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  weekendMultiplier: Number(e.target.value),
                }))
              }
              min="1"
              step="0.1"
              placeholder="1.3"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Switch
            id="rule-active"
            checked={formData.isActive}
            onCheckedChange={(checked) =>
              setFormData((prev) => ({ ...prev, isActive: checked }))
            }
          />
          <Label htmlFor="rule-active">Regra ativa</Label>
        </div>

        <Button type="submit" className="w-full">
          {rule ? "Atualizar Regra" : "Criar Regra"}
        </Button>
      </form>
    );
  };

  const GlobalSettingsForm = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="tele-discount">Desconto Telemedicina (%)</Label>
          <Input
            id="tele-discount"
            type="number"
            value={globalSettings.telemedicineDiscount}
            onChange={(e) =>
              setGlobalSettings((prev) => ({
                ...prev,
                telemedicineDiscount: Number(e.target.value),
              }))
            }
            min="0"
            max="50"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="urgent-fee">Taxa Urgência (R$)</Label>
          <Input
            id="urgent-fee"
            type="number"
            value={globalSettings.urgentConsultationFee}
            onChange={(e) =>
              setGlobalSettings((prev) => ({
                ...prev,
                urgentConsultationFee: Number(e.target.value),
              }))
            }
            min="0"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <Label htmlFor="weekend-fee">Taxa Fim de Semana (R$)</Label>
          <Input
            id="weekend-fee"
            type="number"
            value={globalSettings.weekendFee}
            onChange={(e) =>
              setGlobalSettings((prev) => ({
                ...prev,
                weekendFee: Number(e.target.value),
              }))
            }
            min="0"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="cancellation-fee">Taxa Cancelamento (%)</Label>
          <Input
            id="cancellation-fee"
            type="number"
            value={globalSettings.cancellationFeePercentage}
            onChange={(e) =>
              setGlobalSettings((prev) => ({
                ...prev,
                cancellationFeePercentage: Number(e.target.value),
              }))
            }
            min="0"
            max="100"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cancellation-hours">Prazo Cancelamento (horas)</Label>
        <Input
          id="cancellation-hours"
          type="number"
          value={globalSettings.lateCancellationHours}
          onChange={(e) =>
            setGlobalSettings((prev) => ({
              ...prev,
              lateCancellationHours: Number(e.target.value),
            }))
          }
          min="1"
          max="72"
        />
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="dynamic-pricing"
          checked={globalSettings.allowDynamicPricing}
          onCheckedChange={(checked) =>
            setGlobalSettings((prev) => ({
              ...prev,
              allowDynamicPricing: checked,
            }))
          }
        />
        <Label htmlFor="dynamic-pricing">Permitir preços dinâmicos</Label>
      </div>

      <Button className="w-full">Salvar Configurações</Button>
    </div>
  );

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Gestão de Preços</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <DollarSign className="h-4 w-4 mr-2" />
              Nova Regra
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nova Regra de Preço</DialogTitle>
            </DialogHeader>
            <PricingRuleForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="rules" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="rules">Regras</TabsTrigger>
          <TabsTrigger value="settings">Configurações</TabsTrigger>
          <TabsTrigger value="preview">Simulador</TabsTrigger>
        </TabsList>

        <TabsContent value="rules" className="space-y-4">
          <div className="space-y-3">
            {pricingRules.map((rule) => (
              <Card key={rule.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{rule.targetName}</h3>
                        <Badge className={getTypeColor(rule.type)}>
                          <div className="flex items-center space-x-1">
                            {getTypeIcon(rule.type)}
                            <span>{getTypeLabel(rule.type)}</span>
                          </div>
                        </Badge>
                        <Badge
                          className={
                            rule.isActive
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }
                        >
                          {rule.isActive ? "Ativa" : "Inativa"}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">
                              Presencial:
                            </span>
                            <span>R$ {rule.basePrice}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">
                              Telemedicina:
                            </span>
                            <span>R$ {rule.telemedicinePrice}</span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">
                              Urgência:
                            </span>
                            <span>{rule.urgentConsultationMultiplier}x</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-muted-foreground">
                              Fim de semana:
                            </span>
                            <span>{rule.weekendMultiplier}x</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 text-xs text-muted-foreground">
                        Atualizado em{" "}
                        {new Date(rule.updatedAt).toLocaleDateString("pt-BR")}{" "}
                        por {rule.updatedBy}
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingRule(rule)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Editar Regra de Preço</DialogTitle>
                          </DialogHeader>
                          <PricingRuleForm rule={rule} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Settings className="h-4 w-4 mr-2" />
                Configurações Globais
              </CardTitle>
            </CardHeader>
            <CardContent>
              <GlobalSettingsForm />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Simulador de Preços</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <select className="w-full p-2 border rounded-lg">
                  <option>Selecione uma especialidade</option>
                  <option value="cardiologia">Cardiologia</option>
                  <option value="pediatria">Pediatria</option>
                </select>

                <select className="w-full p-2 border rounded-lg">
                  <option>Tipo de consulta</option>
                  <option value="presencial">Presencial</option>
                  <option value="telemedicina">Telemedicina</option>
                </select>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Consulta urgente</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">Fim de semana</span>
                  </label>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="mb-3">Cálculo do Preço:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Preço base:</span>
                    <span>R$ 120,00</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Desconto telemedicina (-15%):</span>
                    <span>- R$ 18,00</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Taxa urgência (+50%):</span>
                    <span>+ R$ 51,00</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between">
                    <span>Total:</span>
                    <span>R$ 153,00</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
