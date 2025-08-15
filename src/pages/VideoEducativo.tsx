import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Play, Upload, FileVideo, Users, Clock, BookOpen } from "lucide-react";

const VideoEducativo = () => {
  const [videoUrl, setVideoUrl] = useState("");
  const [videoCarregado, setVideoCarregado] = useState(false);
  const [adminVideoUrl, setAdminVideoUrl] = useState(""); // URL privada do admin

  const carregarVideo = () => {
    if (videoUrl.trim()) {
      setVideoCarregado(true);
    }
  };

  const extrairIdYoutube = (url: string) => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const formatarUrlEmbed = (url: string) => {
    const videoId = extrairIdYoutube(url);
    if (videoId) {
      return `https://www.youtube.com/embed/${videoId}`;
    }
    return url;
  };

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            🎥 Vídeo Educativo
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Assista à explicação especializada sobre racismo ambiental e saneamento básico no Distrito Federal
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Player de Vídeo */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileVideo className="h-6 w-6" />
                  Palestra: Racismo Ambiental no Distrito Federal
                </CardTitle>
                <CardDescription>
                  Análise acadêmica das desigualdades ambientais no Distrito Federal
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!adminVideoUrl ? (
                  <div className="space-y-4">
                    <div className="aspect-video bg-gradient-to-br from-earth-100 to-earth-200 rounded-lg flex flex-col items-center justify-center text-center p-8">
                      <Upload className="h-16 w-16 text-earth-600 mb-4" />
                      <h3 className="text-xl font-semibold mb-2 text-foreground">Vídeo do Professor</h3>
                      <p className="text-muted-foreground mb-4">
                        Vídeo disponível para visualização
                      </p>
                      
                      {/* Área administrativa oculta */}
                      <div className="w-full max-w-md space-y-3" style={{opacity: 0.1}}>
                        <Input
                          type="password"
                          placeholder="URL do vídeo (acesso restrito)"
                          value={videoUrl}
                          onChange={(e) => {
                            setVideoUrl(e.target.value);
                            setAdminVideoUrl(e.target.value);
                          }}
                        />
                        <input 
                          type="file" 
                          accept="video/*" 
                          className="w-full text-xs"
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              setAdminVideoUrl(URL.createObjectURL(e.target.files[0]));
                            }
                          }}
                        />
                        <Button 
                          onClick={() => setVideoCarregado(true)}
                          disabled={!adminVideoUrl}
                          className="w-full"
                          size="sm"
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Configurar
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="aspect-video rounded-lg overflow-hidden">
                      {adminVideoUrl.includes('youtube') || adminVideoUrl.includes('vimeo') ? (
                        <iframe
                          src={formatarUrlEmbed(adminVideoUrl)}
                          title="Vídeo Educativo"
                          className="w-full h-full"
                          allowFullScreen
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        />
                      ) : (
                        <video
                          src={adminVideoUrl}
                          controls
                          className="w-full h-full"
                          title="Vídeo Educativo"
                        />
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Transcrição/Resumo */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>📝 Pontos-Chave da Palestra</CardTitle>
                <CardDescription>
                  Principais conceitos abordados no vídeo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">🎯 Temas Principais:</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start gap-2">
                        <span className="min-w-[20px]">•</span>
                        <span><strong>Definição de Racismo Ambiental:</strong> Como políticas e práticas afetam desproporcionalmente comunidades racializadas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="min-w-[20px]">•</span>
                        <span className="text-foreground"><strong>Caso Distrito Federal:</strong> Análise das disparidades entre Plano Piloto e regiões periféricas</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="min-w-[20px]">•</span>
                        <span><strong>Correlação Raça-Saneamento:</strong> Dados estatísticos que evidenciam desigualdades</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="min-w-[20px]">•</span>
                        <span><strong>Impactos na Saúde:</strong> Como a falta de saneamento afeta mais comunidades negras</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="min-w-[20px]">•</span>
                        <span><strong>Soluções Propostas:</strong> Políticas públicas para equidade ambiental</span>
                      </li>
                    </ul>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-2">💡 Conceitos-Chave:</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Justiça Ambiental</Badge>
                      <Badge variant="secondary">Vulnerabilidade Social</Badge>
                      <Badge variant="secondary">Segregação Urbana</Badge>
                      <Badge variant="secondary">Determinantes Sociais</Badge>
                      <Badge variant="secondary">Políticas Públicas</Badge>
                      <Badge variant="secondary">Equidade Racial</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Sobre o Professor */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Sobre o Professor
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-earth-500 to-earth-700 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold">
                    Prof
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Professor especialista em Geografia Urbana e Políticas Ambientais
                  </p>
                </div>
                
                <Separator />
                
                <div className="space-y-3 text-sm">
                  <div>
                    <h5 className="font-semibold">🎓 Especialização:</h5>
                    <p>Geografia Urbana, Planejamento Territorial, Justiça Ambiental</p>
                  </div>
                  <div>
                    <h5 className="font-semibold">📚 Linha de Pesquisa:</h5>
                    <p>Desigualdades socioambientais em contextos urbanos</p>
                  </div>
                  <div>
                    <h5 className="font-semibold">🏛️ Instituição:</h5>
                    <p>Universidade de Brasília - Departamento de Geografia</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Informações do Vídeo */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Informações
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Duração estimada:</span>
                  <span className="font-semibold">15-20 min</span>
                </div>
                <div className="flex justify-between">
                  <span>Nível:</span>
                  <span className="font-semibold">Intermediário</span>
                </div>
                <div className="flex justify-between">
                  <span>Público-alvo:</span>
                  <span className="font-semibold">Estudantes</span>
                </div>
                <div className="flex justify-between">
                  <span>Idioma:</span>
                  <span className="font-semibold">Português</span>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoEducativo;