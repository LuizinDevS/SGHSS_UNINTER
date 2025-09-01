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
import { Textarea } from "../ui/textarea";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Stethoscope,
  Users,
  DollarSign,
} from "lucide-react";

interface Specialty {
  id: string;
  name: string;
  description: string;
  category: "clinical" | "surgical" | "diagnostic" | "support";
  isActive: boolean;
  professionalCount: number;
  basePrice: number;
  createdAt: string;
}

const mockSpecialties: Specialty[] = [
  {
    id: "1",
    name: "Cardiologia",
    description:
      "Especialidade médica que se dedica ao diagnóstico e tratamento das doenças do coração e do sistema circulatório.",
    category: "clinical",
    isActive: true,
    professionalCount: 5,
    basePrice: 120,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Pediatria",
    description:
      "Ramo da medicina que se dedica à assistência médica de crianças e adolescentes.",
    category: "clinical",
    isActive: true,
    professionalCount: 3,
    basePrice: 110,
    createdAt: "2024-01-15",
  },
  {
    id: "3",
    name: "Cirurgia Geral",
    description:
      "Especialidade médica que se dedica ao tratamento cirúrgico de diversas patologias.",
    category: "surgical",
    isActive: true,
    professionalCount: 4,
    basePrice: 200,
    createdAt: "2024-01-15",
  },
  {
    id: "4",
    name: "Radiologia",
    description:
      "Especialidade médica que utiliza métodos de imagem para diagnóstico.",
    category: "diagnostic",
    isActive: true,
    professionalCount: 2,
    basePrice: 80,
    createdAt: "2024-01-15",
  },
  {
    id: "5",
    name: "Enfermagem",
    description:
      "Profissão na área da saúde que se dedica ao cuidado e assistência aos pacientes.",
    category: "support",
    isActive: true,
    professionalCount: 12,
    basePrice: 60,
    createdAt: "2024-01-15",
  },
  {
    id: "6",
    name: "Endocrinologia",
    description:
      "Especialidade que estuda os hormônios e as glândulas que os produzem.",
    category: "clinical",
    isActive: false,
    professionalCount: 0,
    basePrice: 130,
    createdAt: "2024-01-10",
  },
];

export function SpecialtiesModule() {
  const [specialties, setSpecialties] = useState<Specialty[]>(mockSpecialties);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [editingSpecialty, setEditingSpecialty] = useState<Specialty | null>(
    null
  );

  const filteredSpecialties = specialties.filter((specialty) => {
    const matchesSearch =
      specialty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      specialty.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      categoryFilter === "all" || specialty.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "clinical":
        return "Clínica";
      case "surgical":
        return "Cirúrgica";
      case "diagnostic":
        return "Diagnóstica";
      case "support":
        return "Apoio";
      default:
        return "Desconhecido";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "clinical":
        return "bg-blue-100 text-blue-600";
      case "surgical":
        return "bg-red-100 text-red-600";
      case "diagnostic":
        return "bg-purple-100 text-purple-600";
      case "support":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const SpecialtyForm = ({ specialty }: { specialty?: Specialty }) => {
    const [formData, setFormData] = useState({
      name: specialty?.name || "",
      description: specialty?.description || "",
      category: specialty?.category || "clinical",
      basePrice: specialty?.basePrice || 100,
      isActive: specialty?.isActive ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (specialty) {
        // Update existing specialty
        setSpecialties((prev) =>
          prev.map((s) => (s.id === specialty.id ? { ...s, ...formData } : s))
        );
        setEditingSpecialty(null);
      } else {
        // Create new specialty
        const newSpecialty: Specialty = {
          id: Date.now().toString(),
          ...formData,
          professionalCount: 0,
          createdAt: new Date().toISOString().split("T")[0],
        };
        setSpecialties((prev) => [...prev, newSpecialty]);
      }
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="specialty-name">Nome da Especialidade</Label>
          <Input
            id="specialty-name"
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
            placeholder="Ex: Cardiologia"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialty-description">Descrição</Label>
          <Textarea
            id="specialty-description"
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, description: e.target.value }))
            }
            placeholder="Descreva a especialidade médica..."
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialty-category">Categoria</Label>
          <select
            id="specialty-category"
            value={formData.category}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                category: e.target.value as any,
              }))
            }
            className="w-full p-2 border rounded-lg"
          >
            <option value="clinical">Clínica</option>
            <option value="surgical">Cirúrgica</option>
            <option value="diagnostic">Diagnóstica</option>
            <option value="support">Apoio</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialty-price">Preço Base da Consulta (R$)</Label>
          <Input
            id="specialty-price"
            type="number"
            value={formData.basePrice}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                basePrice: Number(e.target.value),
              }))
            }
            placeholder="100"
            min="0"
            step="10"
            required
          />
        </div>

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="specialty-active"
            checked={formData.isActive}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, isActive: e.target.checked }))
            }
            className="rounded"
          />
          <Label htmlFor="specialty-active">Especialidade ativa</Label>
        </div>

        <Button type="submit" className="w-full">
          {specialty ? "Atualizar Especialidade" : "Criar Especialidade"}
        </Button>
      </form>
    );
  };

  const specialtyStats = {
    total: specialties.length,
    active: specialties.filter((s) => s.isActive).length,
    clinical: specialties.filter((s) => s.category === "clinical").length,
    surgical: specialties.filter((s) => s.category === "surgical").length,
    diagnostic: specialties.filter((s) => s.category === "diagnostic").length,
    support: specialties.filter((s) => s.category === "support").length,
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-xl">Gestão de Especialidades</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Nova Especialidade
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Nova Especialidade</DialogTitle>
            </DialogHeader>
            <SpecialtyForm />
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="specialties" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="specialties">Especialidades</TabsTrigger>
          <TabsTrigger value="stats">Estatísticas</TabsTrigger>
        </TabsList>

        <TabsContent value="specialties" className="space-y-4">
          {/* Filters */}
          <div className="grid grid-cols-1 gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar especialidades..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full p-2 border rounded-lg"
            >
              <option value="all">Todas as categorias</option>
              <option value="clinical">Clínica</option>
              <option value="surgical">Cirúrgica</option>
              <option value="diagnostic">Diagnóstica</option>
              <option value="support">Apoio</option>
            </select>
          </div>

          {/* Specialties List */}
          <div className="space-y-3">
            {filteredSpecialties.map((specialty) => (
              <Card key={specialty.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-base">{specialty.name}</h3>
                        <Badge className={getCategoryColor(specialty.category)}>
                          {getCategoryLabel(specialty.category)}
                        </Badge>
                        <Badge
                          className={
                            specialty.isActive
                              ? "bg-green-100 text-green-600"
                              : "bg-red-100 text-red-600"
                          }
                        >
                          {specialty.isActive ? "Ativa" : "Inativa"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        {specialty.description}
                      </p>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <span>
                            {specialty.professionalCount} profissionais
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="h-3 w-3 text-muted-foreground" />
                          <span>R$ {specialty.basePrice}</span>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Criado em{" "}
                          {new Date(specialty.createdAt).toLocaleDateString(
                            "pt-BR"
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setEditingSpecialty(specialty)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Editar Especialidade</DialogTitle>
                          </DialogHeader>
                          <SpecialtyForm specialty={specialty} />
                        </DialogContent>
                      </Dialog>
                      {specialty.professionalCount === 0 && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600"
                          onClick={() =>
                            setSpecialties((prev) =>
                              prev.filter((s) => s.id !== specialty.id)
                            )
                          }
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
          <h3>Estatísticas das Especialidades</h3>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Stethoscope className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total</p>
                    <p className="text-lg">{specialtyStats.total}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <Stethoscope className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Ativas</p>
                    <p className="text-lg">{specialtyStats.active}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Distribuição por Categoria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded"></div>
                  <span className="text-sm">Clínica</span>
                </div>
                <span className="text-sm">{specialtyStats.clinical}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-sm">Cirúrgica</span>
                </div>
                <span className="text-sm">{specialtyStats.surgical}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-purple-500 rounded"></div>
                  <span className="text-sm">Diagnóstica</span>
                </div>
                <span className="text-sm">{specialtyStats.diagnostic}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm">Apoio</span>
                </div>
                <span className="text-sm">{specialtyStats.support}</span>
              </div>
            </CardContent>
          </Card>

          {/* Price Range */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Faixa de Preços</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Menor preço:</span>
                <span>
                  R$ {Math.min(...specialties.map((s) => s.basePrice))}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Maior preço:</span>
                <span>
                  R$ {Math.max(...specialties.map((s) => s.basePrice))}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Preço médio:</span>
                <span>
                  R${" "}
                  {Math.round(
                    specialties.reduce((sum, s) => sum + s.basePrice, 0) /
                      specialties.length
                  )}
                </span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
