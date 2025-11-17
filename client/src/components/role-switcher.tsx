import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { GraduationCap, Target, BarChart3, RefreshCw } from "lucide-react";

export function RoleSwitcher() {
  const [, setLocation] = useLocation();
  const currentRole = localStorage.getItem("demoRole") || "student";

  const roles = [
    { id: "student", label: "Студент", icon: GraduationCap, color: "text-primary" },
    { id: "organizer", label: "Организатор", icon: Target, color: "text-chart-3" },
    { id: "admin", label: "Администратор", icon: BarChart3, color: "text-success" },
  ];

  const currentRoleData = roles.find(r => r.id === currentRole) || roles[0];
  const CurrentIcon = currentRoleData.icon;

  const switchRole = (roleId: string) => {
    localStorage.setItem("demoRole", roleId);
    setLocation(`/${roleId}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2" data-testid="button-role-switcher">
          <CurrentIcon className={`w-4 h-4 ${currentRoleData.color}`} />
          <span className="hidden sm:inline">{currentRoleData.label}</span>
          <RefreshCw className="w-3 h-3 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Переключить роль</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <DropdownMenuItem
              key={role.id}
              onClick={() => switchRole(role.id)}
              className={currentRole === role.id ? "bg-accent" : ""}
              data-testid={`menuitem-role-${role.id}`}
            >
              <Icon className={`w-4 h-4 mr-2 ${role.color}`} />
              {role.label}
              {currentRole === role.id && (
                <span className="ml-auto text-xs text-muted-foreground">✓</span>
              )}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
