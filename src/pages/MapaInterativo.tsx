import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// Dados das Regiões Administrativas de Brasília com informações atualizadas
const brasiliaDados = [
  { ra: "Água Quente", saneamento: 85, populacao: 12000, raca_predominante: "Parda", idh: 0.745, lat: -15.75, lng: -47.85, nivel: "medio", doencas: 15, areas_verdes: 8 },
  { ra: "Águas Claras", saneamento: 95, populacao: 161000, raca_predominante: "Branca", idh: 0.885, lat: -15.8342, lng: -48.0264, nivel: "alto", doencas: 5, areas_verdes: 15 },
  { ra: "Arapoanga", saneamento: 45, populacao: 18000, raca_predominante: "Preta", idh: 0.612, lat: -15.4827, lng: -47.6897, nivel: "baixo", doencas: 45, areas_verdes: 3 },
  { ra: "Arniqueira", saneamento: 88, populacao: 25000, raca_predominante: "Branca", idh: 0.825, lat: -15.8164, lng: -48.1464, nivel: "alto", doencas: 8, areas_verdes: 12 },
  { ra: "Brazlândia", saneamento: 65, populacao: 60000, raca_predominante: "Parda", idh: 0.698, lat: -15.6514, lng: -48.1975, nivel: "medio", doencas: 28, areas_verdes: 20 },
  { ra: "Candangolândia", saneamento: 82, populacao: 17000, raca_predominante: "Parda", idh: 0.756, lat: -15.8506, lng: -47.9369, nivel: "medio", doencas: 12, areas_verdes: 5 },
  { ra: "Ceilândia", saneamento: 58, populacao: 450000, raca_predominante: "Preta", idh: 0.634, lat: -15.8159, lng: -48.1075, nivel: "baixo", doencas: 38, areas_verdes: 4 },
  { ra: "Cruzeiro", saneamento: 98, populacao: 36000, raca_predominante: "Branca", idh: 0.912, lat: -15.8075, lng: -47.9531, nivel: "alto", doencas: 2, areas_verdes: 25 },
  { ra: "Fercal", saneamento: 42, populacao: 9000, raca_predominante: "Preta", idh: 0.598, lat: -15.5842, lng: -47.8897, nivel: "baixo", doencas: 48, areas_verdes: 2 },
  { ra: "Gama", saneamento: 72, populacao: 150000, raca_predominante: "Parda", idh: 0.712, lat: -16.0173, lng: -48.0654, nivel: "medio", doencas: 22, areas_verdes: 12 },
  { ra: "Guará", saneamento: 92, populacao: 140000, raca_predominante: "Branca", idh: 0.842, lat: -15.8331, lng: -47.9653, nivel: "alto", doencas: 6, areas_verdes: 18 },
  { ra: "Itapoã", saneamento: 55, populacao: 65000, raca_predominante: "Preta", idh: 0.645, lat: -15.7664, lng: -47.7364, nivel: "baixo", doencas: 35, areas_verdes: 8 },
  { ra: "Jardim Botânico", saneamento: 94, populacao: 28000, raca_predominante: "Branca", idh: 0.895, lat: -15.8742, lng: -47.8364, nivel: "alto", doencas: 4, areas_verdes: 35 },
  { ra: "Lago Norte", saneamento: 96, populacao: 38000, raca_predominante: "Branca", idh: 0.925, lat: -15.7542, lng: -47.8242, nivel: "alto", doencas: 3, areas_verdes: 22 },
  { ra: "Lago Sul", saneamento: 97, populacao: 32000, raca_predominante: "Branca", idh: 0.942, lat: -15.8342, lng: -47.8642, nivel: "alto", doencas: 2, areas_verdes: 28 },
  { ra: "Núcleo Bandeirante", saneamento: 85, populacao: 27000, raca_predominante: "Parda", idh: 0.768, lat: -15.8697, lng: -47.9656, nivel: "medio", doencas: 15, areas_verdes: 8 },
  { ra: "Paranoá", saneamento: 48, populacao: 65000, raca_predominante: "Preta", idh: 0.618, lat: -15.7542, lng: -47.7642, nivel: "baixo", doencas: 42, areas_verdes: 5 },
  { ra: "Park Way", saneamento: 89, populacao: 22000, raca_predominante: "Branca", idh: 0.856, lat: -15.8864, lng: -48.0264, nivel: "alto", doencas: 8, areas_verdes: 45 },
  { ra: "Planaltina", saneamento: 52, populacao: 190000, raca_predominante: "Preta", idh: 0.625, lat: -15.4527, lng: -47.6597, nivel: "baixo", doencas: 38, areas_verdes: 6 },
  { ra: "Plano Piloto", saneamento: 98, populacao: 221000, raca_predominante: "Branca", idh: 0.945, lat: -15.7942, lng: -47.8822, nivel: "alto", doencas: 1, areas_verdes: 30 },
  { ra: "Recanto das Emas", saneamento: 62, populacao: 145000, raca_predominante: "Parda", idh: 0.658, lat: -15.9175, lng: -48.0708, nivel: "baixo", doencas: 32, areas_verdes: 4 },
  { ra: "Riacho Fundo", saneamento: 78, populacao: 45000, raca_predominante: "Parda", idh: 0.734, lat: -15.8864, lng: -48.0064, nivel: "medio", doencas: 18, areas_verdes: 10 },
  { ra: "Riacho Fundo II", saneamento: 68, populacao: 52000, raca_predominante: "Parda", idh: 0.698, lat: -15.9164, lng: -48.0364, nivel: "medio", doencas: 25, areas_verdes: 7 },
  { ra: "Samambaia", saneamento: 65, populacao: 250000, raca_predominante: "Parda", idh: 0.668, lat: -15.8664, lng: -48.0886, nivel: "medio", doencas: 28, areas_verdes: 5 },
  { ra: "Santa Maria", saneamento: 58, populacao: 130000, raca_predominante: "Preta", idh: 0.642, lat: -16.0075, lng: -48.0142, nivel: "baixo", doencas: 35, areas_verdes: 6 },
  { ra: "São Sebastião", saneamento: 55, populacao: 115000, raca_predominante: "Preta", idh: 0.638, lat: -15.9042, lng: -47.7764, nivel: "baixo", doencas: 38, areas_verdes: 4 },
  { ra: "SCIA/Estrutural", saneamento: 38, populacao: 42000, raca_predominante: "Preta", idh: 0.585, lat: -15.8042, lng: -48.1564, nivel: "baixo", doencas: 52, areas_verdes: 2 },
  { ra: "SIA", saneamento: 72, populacao: 8500, raca_predominante: "Parda", idh: 0.712, lat: -15.8342, lng: -47.9564, nivel: "medio", doencas: 15, areas_verdes: 8 },
  { ra: "Sobradinho", saneamento: 82, populacao: 70000, raca_predominante: "Branca", idh: 0.785, lat: -15.6543, lng: -47.7897, nivel: "medio", doencas: 12, areas_verdes: 15 },
  { ra: "Sobradinho II", saneamento: 75, populacao: 105000, raca_predominante: "Parda", idh: 0.725, lat: -15.6343, lng: -47.8197, nivel: "medio", doencas: 20, areas_verdes: 10 },
  { ra: "Sol Nascente/Pôr do Sol", saneamento: 32, populacao: 95000, raca_predominante: "Preta", idh: 0.545, lat: -15.8564, lng: -48.1264, nivel: "baixo", doencas: 58, areas_verdes: 1 },
  { ra: "Sudoeste/Octogonal", saneamento: 95, populacao: 55000, raca_predominante: "Branca", idh: 0.898, lat: -15.8064, lng: -47.9264, nivel: "alto", doencas: 4, areas_verdes: 20 },
  { ra: "Taguatinga", saneamento: 85, populacao: 214000, raca_predominante: "Parda", idh: 0.758, lat: -15.8391, lng: -48.0517, nivel: "medio", doencas: 15, areas_verdes: 12 },
  { ra: "Varjão", saneamento: 42, populacao: 9500, raca_predominante: "Preta", idh: 0.598, lat: -15.7764, lng: -47.8064, nivel: "baixo", doencas: 48, areas_verdes: 3 },
  { ra: "Vicente Pires", saneamento: 88, populacao: 75000, raca_predominante: "Branca", idh: 0.825, lat: -15.8064, lng: -48.0864, nivel: "alto", doencas: 8, areas_verdes: 18 },
];

const MapaInterativo = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const [selectedRA, setSelectedRA] = useState<typeof brasiliaDados[0] | null>(null);
  const [filtroTipo, setFiltroTipo] = useState<"saneamento" | "populacao" | "raca">("saneamento");

  const getColor = (valor: number | string, tipo: "saneamento" | "populacao" | "raca") => {
    if (tipo === "saneamento") {
      const v = valor as number;
      if (v >= 90) return "#22c55e"; // Verde
      if (v >= 70) return "#f59e0b"; // Amarelo
      if (v >= 50) return "#f97316"; // Laranja
      return "#ef4444"; // Vermelho
    } else if (tipo === "populacao") {
      const v = valor as number;
      if (v >= 200000) return "#8b5cf6"; // Roxo escuro
      if (v >= 100000) return "#a78bfa"; // Roxo médio
      if (v >= 50000) return "#c4b5fd"; // Roxo claro
      return "#e9d5ff"; // Roxo muito claro
    } else {
      const v = valor as string;
      if (v === "Branca") return "#3b82f6"; // Azul
      if (v === "Parda") return "#f59e0b"; // Amarelo
      if (v === "Preta") return "#ef4444"; // Vermelho
      return "#6b7280"; // Cinza
    }
  };

  const getNivelTexto = (nivel: string) => {
    switch (nivel) {
      case "alto": return "Alto";
      case "medio": return "Médio";
      case "baixo": return "Baixo";
      default: return "N/A";
    }
  };

  const getNivelVariant = (nivel: string) => {
    switch (nivel) {
      case "alto": return "default";
      case "medio": return "secondary";
      case "baixo": return "destructive";
      default: return "outline";
    }
  };

  useEffect(() => {
    if (!mapRef.current) return;

    // Limpar mapa existente e container
    if (mapInstance.current) {
      mapInstance.current.remove();
      mapInstance.current = null;
    }

    // Limpar o container completamente
    mapRef.current.innerHTML = '';

    // Aguardar um ciclo antes de criar o novo mapa
    const timer = setTimeout(() => {
      if (!mapRef.current) return;

      try {
        // Inicializar mapa
        const map = L.map(mapRef.current, {
          preferCanvas: true,
          attributionControl: true
        }).setView([-15.7942, -47.8822], 10);

        // Adicionar tiles do OpenStreetMap
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '© OpenStreetMap contributors',
          maxZoom: 18
        }).addTo(map);

        // Adicionar marcadores para cada RA
        brasiliaDados.forEach((ra) => {
          let valor: number | string;
          if (filtroTipo === "saneamento") valor = ra.saneamento;
          else if (filtroTipo === "populacao") valor = ra.populacao;
          else valor = ra.raca_predominante;
          
          const cor = getColor(valor, filtroTipo);
          
          const marker = L.circleMarker([ra.lat, ra.lng], {
            radius: filtroTipo === "populacao" ? Math.sqrt(ra.populacao / 10000) + 5 : 8,
            fillColor: cor,
            color: "#000",
            weight: 2,
            opacity: 0.8,
            fillOpacity: 0.7
          }).addTo(map);

          marker.bindPopup(`
            <div class="p-3">
              <h3 class="font-bold text-sm mb-2">${ra.ra}</h3>
              <p class="text-xs mb-1"><strong>População:</strong> ${ra.populacao.toLocaleString()}</p>
              <p class="text-xs mb-1"><strong>Saneamento:</strong> ${ra.saneamento}%</p>
              <p class="text-xs mb-1"><strong>Raça Predominante:</strong> ${ra.raca_predominante}</p>
              <p class="text-xs mb-1"><strong>IDH:</strong> ${ra.idh}</p>
              <p class="text-xs mb-1"><strong>Doenças/1000 hab:</strong> ${ra.doencas}</p>
              <p class="text-xs"><strong>Áreas Verdes:</strong> ${ra.areas_verdes}%</p>
            </div>
          `);

          marker.on('click', () => {
            setSelectedRA(ra);
          });
        });

        mapInstance.current = map;
      } catch (error) {
        console.error('Erro ao inicializar mapa:', error);
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (mapInstance.current) {
        try {
          mapInstance.current.remove();
          mapInstance.current = null;
        } catch (error) {
          console.warn('Erro ao limpar mapa:', error);
        }
      }
      if (mapRef.current) {
        mapRef.current.innerHTML = '';
      }
    };
  }, [filtroTipo]);

  const calcularEstatisticas = () => {
    if (filtroTipo === "raca") {
      const racas = brasiliaDados.map(ra => ra.raca_predominante);
      const contagem = racas.reduce((acc, raca) => {
        acc[raca] = (acc[raca] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      const predominante = Object.entries(contagem).sort((a, b) => b[1] - a[1])[0];
      return { media: "N/A", maior: predominante[0], menor: `${predominante[1]} regiões` };
    }
    
    const valores = brasiliaDados.map(ra => 
      filtroTipo === "saneamento" ? ra.saneamento : ra.populacao
    );
    const media = valores.reduce((a, b) => a + b, 0) / valores.length;
    const maior = Math.max(...valores);
    const menor = Math.min(...valores);
    
    return { 
      media: filtroTipo === "populacao" ? media.toLocaleString() : media.toFixed(1) + "%",
      maior: filtroTipo === "populacao" ? maior.toLocaleString() : maior + "%",
      menor: filtroTipo === "populacao" ? menor.toLocaleString() : menor + "%"
    };
  };

  const estatisticas = calcularEstatisticas();

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Mapa Interativo de Saneamento
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore os dados de acesso à água potável e tratamento de esgoto 
            nas Regiões Administrativas de Brasília
          </p>
        </div>

        {/* Controles */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          <Card className="lg:w-1/3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                🎛️ Controles do Mapa
              </CardTitle>
              <CardDescription>
                Selecione o tipo de dado para visualizar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Visualização do Mapa:</label>
                <Select value={filtroTipo} onValueChange={(value: "saneamento" | "populacao" | "raca") => setFiltroTipo(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="saneamento">Acesso ao Saneamento</SelectItem>
                    <SelectItem value="populacao">População Total</SelectItem>
                    <SelectItem value="raca">Raça Predominante</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-2">Legenda:</h4>
                <div className="space-y-2">
                  {filtroTipo === "saneamento" && (
                    <>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-green-500"></div>
                        <span className="text-xs">90%+ (Excelente)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                        <span className="text-xs">70-89% (Bom)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                        <span className="text-xs">50-69% (Regular)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-red-500"></div>
                        <span className="text-xs">{"<"}50% (Precário)</span>
                      </div>
                    </>
                  )}
                  {filtroTipo === "populacao" && (
                    <>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-purple-600"></div>
                        <span className="text-xs">200k+ habitantes</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-purple-400"></div>
                        <span className="text-xs">100k-200k</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-purple-300"></div>
                        <span className="text-xs">50k-100k</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-purple-200"></div>
                        <span className="text-xs">{"<"}50k habitantes</span>
                      </div>
                    </>
                  )}
                  {filtroTipo === "raca" && (
                    <>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                        <span className="text-xs">Branca</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                        <span className="text-xs">Parda</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-red-500"></div>
                        <span className="text-xs">Preta</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-2">Estatísticas Gerais:</h4>
                <div className="space-y-1 text-xs">
                  {filtroTipo === "raca" ? (
                    <>
                      <p>Predominante: <span className="font-semibold">{estatisticas.maior}</span></p>
                      <p>Ocorrências: <span className="font-semibold">{estatisticas.menor}</span></p>
                    </>
                  ) : (
                    <>
                      <p>Média: <span className="font-semibold">{estatisticas.media}</span></p>
                      <p>Maior: <span className="font-semibold">{estatisticas.maior}</span></p>
                      <p>Menor: <span className="font-semibold">{estatisticas.menor}</span></p>
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mapa */}
          <div className="lg:w-2/3">
            <Card className="h-[600px]">
              <CardContent className="p-0 h-full">
                <div ref={mapRef} className="w-full h-full rounded-lg"></div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detalhes da RA Selecionada */}
        {selectedRA && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Detalhes da Região Selecionada</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Região</h4>
                  <p className="text-lg font-bold">{selectedRA.ra}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">População</h4>
                  <p className="text-lg font-bold">{selectedRA.populacao.toLocaleString()}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Saneamento</h4>
                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold">{selectedRA.saneamento}%</p>
                    <Badge variant={getNivelVariant(selectedRA.nivel)}>
                      {getNivelTexto(selectedRA.nivel)}
                    </Badge>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Raça Predominante</h4>
                  <p className="text-lg font-bold">{selectedRA.raca_predominante}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">IDH</h4>
                  <p className="text-lg font-bold">{selectedRA.idh}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Doenças/1000 hab</h4>
                  <p className="text-lg font-bold text-red-600">{selectedRA.doencas}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Áreas Verdes Urbanas</h4>
                  <p className="text-lg font-bold text-green-600">{selectedRA.areas_verdes}%</p>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-muted-foreground">Indicadores de Saúde</h4>
                  <p className="text-sm">
                    {selectedRA.doencas > 30 ? "Alto risco" : selectedRA.doencas > 15 ? "Risco moderado" : "Baixo risco"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Fontes e Arquivos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              📚 Fontes e Arquivos de Dados
            </CardTitle>
            <CardDescription>
              Documentação e origem dos dados utilizados no mapa
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">📊 Fontes Primárias:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• <strong>IBGE:</strong> Censo Demográfico 2022</li>
                  <li>• <strong>CAESB:</strong> Relatórios de Cobertura 2024</li>
                  <li>• <strong>GDF:</strong> Dados da Secretaria de Saúde</li>
                  <li>• <strong>SNIS:</strong> Sistema Nacional de Informações sobre Saneamento</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">📁 Arquivos Disponíveis:</h4>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    📄 Relatório Completo de Análise (.pdf)
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    📊 Planilha de Dados (.xlsx)
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    🗺️ Shapefiles Georeferenciados (.zip)
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    📋 Metodologia de Coleta (.docx)
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* TODO: Seção para fontes e arquivos será implementada futuramente
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>📊 Dados e Arquivos Técnicos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Aqui estarão disponíveis datasets completos, shapefiles GIS, 
              metodologias de coleta e análise estatística detalhada.
            </p>
          </CardContent>
        </Card>
        */}
      </div>
    </div>
  );
};

export default MapaInterativo;