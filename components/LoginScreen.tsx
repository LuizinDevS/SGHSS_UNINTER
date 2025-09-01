import React from "react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Hospital,
  Lock,
  User,
  UserCog,
  Stethoscope,
  Heart,
} from "lucide-react";

export type UserRole = "admin" | "professional" | "patient";

interface LoginScreenProps {
  onLogin: (role: UserRole) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("professional");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(selectedRole);
  };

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
        return "Administração";
      case "professional":
        return "Profissional de Saúde";
      case "patient":
        return "Paciente";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="bg-blue-600 p-3 rounded-full">
              <Hospital className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">VidaPlus</CardTitle>
          <p className="text-muted-foreground">Sistema de Gestão Hospitalar</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">Tipo de Acesso</Label>
              <Select
                value={selectedRole}
                onValueChange={(value: UserRole) => setSelectedRole(value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione seu perfil" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="admin" className="cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <UserCog className="h-4 w-4" />
                      <span>Administração</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="professional" className="cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <Stethoscope className="h-4 w-4" />
                      <span>Profissional de Saúde</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="patient" className="cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4" />
                      <span>Paciente</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={
                    selectedRole === "admin"
                      ? "admin@hospital.com"
                      : selectedRole === "professional"
                      ? "medico@hospital.com"
                      : "paciente@email.com"
                  }
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              <div className="flex items-center space-x-2">
                {getRoleIcon(selectedRole)}
                <span>Entrar como {getRoleLabel(selectedRole)}</span>
              </div>
            </Button>
          </form>
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Demo: Use qualquer email e senha</p>
            <p className="mt-1">
              Selecione o perfil para ver a interface específica
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
