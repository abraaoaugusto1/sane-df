import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Map, FileText, Download, Droplets, BarChart3, Users } from "lucide-react";
import heroImage from "@/assets/hero-environmental-justice.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-earth bg-clip-text text-transparent leading-tight">
                Sane DF
              </h1>
              <h2 className="text-2xl md:text-3xl text-accent font-medium">
                Saneamento e Justiça Ambiental no Distrito Federal
              </h2>
            </div>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explorando as desigualdades no acesso ao saneamento básico e sua relação 
              com o racismo ambiental no Distrito Federal
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link to="/mapa">
                <Button size="lg" className="gap-2 shadow-earth hover:shadow-glow transition-all duration-300">
                  <Map className="h-5 w-5" />
                  Explorar Mapa Interativo
                </Button>
              </Link>
              <Link to="/racismo-ambiental">
                <Button variant="secondary" size="lg" className="gap-2">
                  <FileText className="h-5 w-5" />
                  Entender o Problema
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Dados em Destaque</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Números que revelam as disparidades no acesso ao saneamento básico
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center border-accent/20 hover:border-accent/40 transition-colors">
              <CardHeader>
                <Droplets className="h-12 w-12 text-water-clean mx-auto mb-4" />
                <CardTitle className="text-3xl font-bold text-accent">85%</CardTitle>
                <CardDescription>
                  Cobertura de água tratada em áreas centrais
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-warning-urgent/20 hover:border-warning-urgent/40 transition-colors">
              <CardHeader>
                <Users className="h-12 w-12 text-warning-urgent mx-auto mb-4" />
                <CardTitle className="text-3xl font-bold text-warning-urgent">45%</CardTitle>
                <CardDescription>
                  Cobertura de esgoto em regiões periféricas
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center border-nature-vibrant/20 hover:border-nature-vibrant/40 transition-colors">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-nature-vibrant mx-auto mb-4" />
                <CardTitle className="text-3xl font-bold text-nature-vibrant">60%</CardTitle>
                <CardDescription>
                  Diferença entre regiões mais e menos atendidas
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Explore a Plataforma</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ferramentas e recursos para entender e combater as desigualdades ambientais
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="group hover:shadow-earth transition-all duration-300">
              <CardHeader>
                <Map className="h-12 w-12 text-accent group-hover:scale-110 transition-transform" />
                <CardTitle>Mapa Interativo</CardTitle>
                <CardDescription>
                  Visualize dados de saneamento por região administrativas do Distrito Federal
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/mapa">
                  <Button className="w-full">Explorar Mapa</Button>
                </Link>
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground font-medium">📋 Fontes e Arquivos:</p>
                  <div className="text-xs text-muted-foreground mt-2 space-y-1">
                    <input type="file" className="hidden" id="mapa-files" multiple />
                    <textarea 
                      placeholder="Cole aqui links para dados IBGE/CAESB, shapefiles georeferenciados, planilhas de análise..."
                      className="w-full p-2 text-xs bg-background border rounded resize-none"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-earth transition-all duration-300">
              <CardHeader>
                <FileText className="h-12 w-12 text-accent group-hover:scale-110 transition-transform" />
                <CardTitle>Racismo Ambiental</CardTitle>
                <CardDescription>
                  Entenda os conceitos e evidências da discriminação ambiental
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link to="/racismo-ambiental">
                  <Button className="w-full">Ler Conteúdo</Button>
                </Link>
                <div className="mt-4 p-3 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground font-medium">📚 Fontes e Arquivos:</p>
                  <div className="text-xs text-muted-foreground mt-2 space-y-1">
                    <input type="file" className="hidden" id="racismo-files" multiple />
                    <textarea 
                      placeholder="Cole aqui links para estudos acadêmicos, relatórios governamentais, bibliografia especializada..."
                      className="w-full p-2 text-xs bg-background border rounded resize-none"
                      rows={3}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;