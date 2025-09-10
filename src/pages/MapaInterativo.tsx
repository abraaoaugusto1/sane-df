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
  { ra: "Água Quente", populacao: 11306, raca_predominante: "Parda", lat: -15.75, lng: -47.85, renda_percapita: 0, saneamento: 11, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 0, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Águas Claras *2021", populacao: 120107, raca_predominante: "Branca", lat: -15.8342, lng: -48.0264, nivel: "alto", renda_percapita: "4.000 - 5.000", saneamento: 11, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 81.3, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Arapoanga", populacao: 49067, raca_predominante: "Parda", lat: -15.6327, lng: -47.6714, renda_percapita: 0, saneamento: 11, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 0, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Arniqueira", populacao: 44774, raca_predominante: "Parda", lat: -15.8164, lng: -48.1464, renda_percapita: 0, saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 51.7, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Brazlândia", populacao: 41859, raca_predominante: "Parda", lat: -15.6514, lng: -48.1975, nivel: "medio", renda_percapita: "1.000 - 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 51.2, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 }},
  { ra: "Candangolândia", populacao: 14540, raca_predominante: "Parda", lat: -15.8506, lng: -47.9369, nivel: "medio", renda_percapita: "1.000 - 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 74, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Ceilândia", populacao: 287113, raca_predominante: "Parda", lat: -15.8159, lng: -48.1075, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 43.1, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Cruzeiro", populacao: 26435, raca_predominante: "Branca", lat: -15.8075, lng: -47.9531, nivel: "alto", renda_percapita: "3.000 - 4.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 91.3, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Fercal", populacao: 9141, raca_predominante: "Parda", lat: -15.5842, lng: -47.8897, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 0, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Gama", populacao: 133948, raca_predominante: "Parda", lat: -16.0173, lng: -48.0654, nivel: "medio", renda_percapita: "1.000 - 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 54, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 9.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Guará", populacao: 127952, raca_predominante: "Branca", lat: -15.8331, lng: -47.9653, nivel: "alto", renda_percapita: "3.000 - 4.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 72.9, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Itapoã", populacao: 67021, raca_predominante: "Parda", lat: -15.7664, lng: -47.7364, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 13.1, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Jardim Botânico", populacao: 75133, raca_predominante: "Branca", lat: -15.8742, lng: -47.8364, nivel: "alto", renda_percapita: "5.000 - 6.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 85, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Lago Norte", populacao: 43817, raca_predominante: "Branca", lat: -15.7542, lng: -47.8242, nivel: "alto", renda_percapita: "5.000 - 6.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 76.3, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Lago Sul", populacao: 27213, raca_predominante: "Branca", lat: -15.8342, lng: -47.8642, nivel: "alto", renda_percapita: "7.000 - 8.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 75.5, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Núcleo Bandeirante", populacao: 22566, raca_predominante: "Parda", lat: -15.8697, lng: -47.9656, nivel: "medio", renda_percapita: "2.000 - 3.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 76.8, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 }},
  { ra: "Paranoá", populacao: 55551, raca_predominante: "Parda", lat: -15.7542, lng: -47.7642, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 29.8, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Park Way", populacao: 22667, raca_predominante: "Branca", lat: -15.8264, lng: -48.0464, nivel: "alto", renda_percapita: "5.000 - 6.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 69, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Planaltina", populacao: 121856, raca_predominante: "Parda", lat: -15.6131, lng: -47.6514, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 23.4, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Plano Piloto", populacao: 207996, raca_predominante: "Branca", lat: -15.7942, lng: -47.8822, nivel: "alto", renda_percapita: "5.000 - 6.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 94.3, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Recanto das Emas", populacao: 105862, raca_predominante: "Parda", lat: -15.9175, lng: -48.0708, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 44.6, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Riacho Fundo", populacao: 41040, raca_predominante: "Branca", lat: -15.8864, lng: -48.0064, nivel: "medio", renda_percapita: "1.000 - 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 64.9, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Riacho Fundo II", populacao: 70180, raca_predominante: "Parda", lat: -15.9164, lng: -48.0364, nivel: "medio", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 55.2, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Samambaia", populacao: 227118, raca_predominante: "Parda", lat: -15.8664, lng: -48.0886, nivel: "medio", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 46.5, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Santa Maria", populacao: 121635, raca_predominante: "Parda", lat: -16.0075, lng: -48.0142, nivel: "baixo", renda_percapita: "500 - 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 53.5, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "São Sebastião", populacao: 99050, raca_predominante: "Parda", lat: -15.9042, lng: -47.7764, nivel: "baixo", renda_percapita: "1.000 - 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 41.6, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "SCIA/Estrutural", populacao: 38047, raca_predominante: "Parda", lat: -15.8042, lng: -48.1564, nivel: "baixo", renda_percapita: "Até 500", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 9.2, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "SIA", populacao: 5630, raca_predominante: "Parda", lat: -15.8342, lng: -47.9564, nivel: "medio", renda_percapita: "3.000 - R$ 4.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 90.7, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Sobradinho", populacao: 70608, raca_predominante: "Branca", lat: -15.6543, lng: -47.7897, nivel: "medio", renda_percapita: "1.000 - R$ 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 68.7, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Sobradinho II", populacao: 79932, raca_predominante: "Parda", lat: -15.6343, lng: -47.8197, nivel: "medio", renda_percapita: "1.000 - R$ 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 49.3, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Sol Nascente/Pôr do Sol", populacao: 108713, raca_predominante: "Parda", lat: -15.8564, lng: -48.1264, nivel: "baixo", renda_percapita: 0, saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 0, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Sudoeste/Octogonal", populacao: 46004, raca_predominante: "Branca", lat: -15.8064, lng: -47.9264, nivel: "alto", renda_percapita: "6.000 - R$ 7.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 98.4, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Taguatinga", populacao: 201332, raca_predominante: "Branca", lat: -15.8391, lng: -48.0517, nivel: "medio", renda_percapita: "1.000 - R$ 2.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 37.2, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Varjão", populacao: 9017, raca_predominante: "Parda", lat: -15.7764, lng: -47.8064, nivel: "baixo", renda_percapita: "500 – R$ 1.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 59.6, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
  { ra: "Vicente Pires", populacao: 105062, raca_predominante: "Parda", lat: -15.8064, lng: -48.0864, nivel: "alto", renda_percapita: "2.000 - R$ 3.000", saneamento: 1, qualidade_da_agua: 1, consumo_de_agua: 1,  areas_verdes: 24.4, analises: { cloro: 22, coliformes: 28, escherichia: 25, turbidez: 25 }, conformidade: { cloro: 98.2, coliformes: 97.8, escherichia: 100, turbidez: 97.5 } },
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
      if (v === "Branca") return "#ffffffff"; // Azul
      if (v === "Parda") return "#8c423c"; // Amarelo
      if (v === "Preta") return "#000000"; // Vermelho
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
              <p class="text-xs mb-1"><strong>Raça Predominante:</strong> ${ra.raca_predominante}</p>
              <p class="text-xs mb-1"><strong>Renda Per Capita:</strong> R$ ${ra.renda_percapita}</p>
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
              <CardTitle className="flex items-center gap-2">
                📍 Detalhes da Região Selecionada: {selectedRA.ra}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">1) População</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Total:</span> {selectedRA.populacao.toLocaleString()} habitantes</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">2) Raça Predominante</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Predominante:</span> {selectedRA.raca_predominante}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">3) Renda Per Capita</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Valor:</span> R$ {selectedRA.renda_percapita.toLocaleString()}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">7) Áreas Verdes</h4>
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Cobertura:</span> {selectedRA.areas_verdes}%</p>
                  </div>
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
                <h4 className="font-semibold mb-3">📊 Fontes de Dados:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <a href="https://app.powerbi.com/view?r=eyJrIjoiYmRlY2YwMjgtZDc5Ny00MTc1LWJhZWYtNWI3OWM4NjEzZmFmIiwidCI6IjczZGJmMTMyLWE0YTQtNDkwMy1hYzI2LWJiMjhmY2Y3NDdhNCJ9"><li>• CAESB:<strong>Clique aqui</strong>: Acesso em: set. 2025</li></a>
                  <a href="https://www.codeplan.df.gov.br/wp-content/uploads/2018/02/Estudo-Indice-Urbano-de-Desempenho-Ambiental-do-Distrito-Federal-IUDA-DF.pdf"><li>• CODEPLAN: 2021<strong> Clique aqui</strong>, Acesso em: set. 2025</li></a>
                  <a href="https://pdad.ipe.df.gov.br/"><li>• PDAD 2024<strong>Clique aqui</strong>, Acesso em: Jul. 2025</li></a>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-3">📚 Bibliografia Acadêmica:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• BULLARD, R. Enfrentando o racismo ambiental no século XXI. In: ACSELRAD, H.;
                  HERCULANO, S.; PÁDUA, J. A. (Org.). Justiça ambiental e cidadania. Rio de Janeiro: Relume
                  Dumará, 2004. p. 41-68.</li>
                  <br />
                  <br />
                  <strong>Crade of Waters</strong>. Instituto Sociedade, População e Natureza, Brasília, DF. Disponível em:
                  <a href="https://ispn.org.br/en/biomes/cerrado/cerrado-cradle-of-waters/"><strong>Clique aqui</strong></a>. Acesso em 02 ago.2025.
                  DISTRITO FEDERAL. Agência Reguladora de Águas, Energia e Saneamento Básico. <strong>Painel
                  de Informações dos serviços de abastecimento de água e esgoto.</strong> [Brasília], ADASA, 2025.
                  Disponível em:
                  <a href="https://app.powerbi.com/view?r=eyJrIjoiYmRlY2YwMjgtZDc5Ny00MTc1LWJhZWYtNWI3OWM4
                  NjEzZmFmIiwidCI6IjczZGJmMTMyLWE0YTQtNDkwMy1hYzI2LWJiMjhmY2Y3NDdhNCJ9"><strong>Clique aqui</strong></a>
                  Acesso em 02 ago. 2025.
                  <br />
                  <br />
                  _______ LEI Nº 3.833, DE 27 DE MARÇO DE 2006. Dispõe sobre a educação ambiental, institui a
                  Política de Educação Ambiental do Distrito Federal, cria o Programa de Educação Ambiental do
                  Distrito Federal, complementa a Lei Federal nº 9.795/ 99 no âmbito do Distrito Federal, e dá outras
                  providências. Diário Oficial do Distrito Federal, Seção 1, Brasília, DF, Ano XL n° 66, p. 1-3, 27 de
                  março de 2006.
                  Disponível em: <a href="https://www.sinj.df.gov.br/sinj/Norma/54488/Lei_3833_27_03_2006.html"><strong>Clique aqui</strong></a>. Acesso
                  em 02 ago.2025.
                  FEIFEL, Bianca. Berço de bacias hidrográficas, DF tem 200 mil pessoas sem acesso à
                  água potável
                  <br />
                  <br />
                  <strong>Brasil de Fato</strong>, Brasília, DF, 29 de março de 2024. Disponível em:
                  <a href="https://www.brasildefato.com.br/2024/03/29/berco-de-bacias-hidrograficas-df-tem-200-
                  mil-pessoas-sem-acesso-a-agua-potavel/"><strong>Clique aqui</strong></a>. Acesso em 06 ago.2025.
                  <br />
                  <br />
                  FREITAS, Fernando Garcia de; MAGNABOSCO, Ana Lélia. <strong>Saneamento é saúde</strong>. Como a
                  falta de acesso à infraestrutura básica afeta a incidência de doenças relativas ao saneamento
                  ambiental inadequado no Brasil? Instituto Trata Brasil, março de 2025. Disponível em:
                  <a href="https://tratabrasil.org.br/wp-content/uploads/2025/03/ESTUDO-COMPLETO-Saneamento-e-sau
                  de-Como-a-falta-de-acesso-a-infraestrutura-basica-afeta-as-incidencias-de-doencas-relacionad
                  as-ao-saneamento-ambiental-inadequado-no-Brasil-TRATA-BRASIL.pdf"><strong>Clique aqui</strong></a>. Acesso em 06
                  ago.2025
                  <br />
                  <br />
                  JESUS, Victor de. Racializando o olhar (sociológico) sobre a saúde ambiental em saneamento
                  da população negra: um continuum colonial chamado racismo ambiental. <strong>Saúde Soc. São
                  Paulo</strong>, v.29, n.2, e180519, 2020.
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MapaInterativo;