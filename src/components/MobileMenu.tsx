import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Home, Map, FileText, Menu } from "lucide-react";

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
    { path: "/", label: "Início", icon: Home },
    { path: "/mapa", label: "Mapa Interativo", icon: Map },
    { path: "/racismo-ambiental", label: "Racismo Ambiental", icon: FileText },
    { path: "/video", label: "Vídeo", icon: "🎥" },
    { path: "/quiz", label: "Quiz", icon: "🧠" },
  ];

  return (
    <div className="md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="sm">
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[280px] sm:w-[350px]">
          <nav className="flex flex-col space-y-4 mt-6">
            {menuItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path} 
                onClick={() => setIsOpen(false)}
                className="w-full"
              >
                <Button 
                  variant={isActive(item.path) ? "default" : "ghost"} 
                  size="lg" 
                  className="w-full justify-start gap-3"
                >
                  {typeof item.icon === "string" ? (
                    <span className="text-lg">{item.icon}</span>
                  ) : (
                    <item.icon className="h-5 w-5" />
                  )}
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileMenu;