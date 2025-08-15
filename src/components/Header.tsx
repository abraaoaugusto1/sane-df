import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Droplets, Home, Map, FileText, Download } from "lucide-react";

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <Droplets className="h-8 w-8 text-accent transition-colors group-hover:text-accent/80" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-foreground">Sane DF</span>
              <span className="text-sm text-muted-foreground">Justiça Ambiental</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/">
              <Button 
                variant={isActive("/") ? "default" : "ghost"} 
                size="sm" 
                className="gap-2"
              >
                <Home className="h-4 w-4" />
                Início
              </Button>
            </Link>
            <Link to="/mapa">
              <Button 
                variant={isActive("/mapa") ? "default" : "ghost"} 
                size="sm" 
                className="gap-2"
              >
                <Map className="h-4 w-4" />
                Mapa Interativo
              </Button>
            </Link>
            <Link to="/racismo-ambiental">
              <Button 
                variant={isActive("/racismo-ambiental") ? "default" : "ghost"} 
                size="sm" 
                className="gap-2"
              >
                <FileText className="h-4 w-4" />
                Racismo Ambiental
              </Button>
            </Link>
            <Link to="/video">
              <Button 
                variant={isActive("/video") ? "default" : "ghost"} 
                size="sm" 
                className="gap-2"
              >
                🎥
                Vídeo
              </Button>
            </Link>
            <Link to="/quiz">
              <Button 
                variant={isActive("/quiz") ? "default" : "ghost"} 
                size="sm" 
                className="gap-2"
              >
                🧠
                Quiz
              </Button>
            </Link>
          </nav>

          <div className="md:hidden">
            <Button variant="ghost" size="sm">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;