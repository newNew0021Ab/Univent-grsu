import { Bell, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RoleSwitcher } from "./role-switcher";
import { useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";

interface AppHeaderProps {
  title: string;
  showNotifications?: boolean;
  notificationCount?: number;
}

export function AppHeader({ title, showNotifications = true, notificationCount = 0 }: AppHeaderProps) {
  const [, setLocation] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 hover-elevate px-3 py-2 rounded-lg transition-colors"
            data-testid="button-home"
          >
            <div className="text-2xl font-bold">
              Uni<span className="text-primary">vent</span>
            </div>
          </button>
          
          <div className="hidden md:block h-6 w-px bg-border" />
          
          <h1 className="hidden md:block text-lg font-semibold text-muted-foreground">
            {title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          {showNotifications && (
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              data-testid="button-notifications"
            >
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                >
                  {notificationCount}
                </Badge>
              )}
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLocation("/")}
            data-testid="button-home-icon"
          >
            <Home className="w-5 h-5" />
          </Button>

          <RoleSwitcher />
        </div>
      </div>
    </header>
  );
}
