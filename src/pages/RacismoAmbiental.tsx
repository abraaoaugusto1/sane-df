import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Users, MapPin, AlertTriangle, FileText, Download } from "lucide-react";

const RacismoAmbiental = () => {
  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Racismo Ambiental e Saneamento
          </h1>
          <p className="text-lg text-muted-foreground">
            Compreendendo as desigualdades ambientais no acesso ao saneamento básico em Brasília
          </p>
        </div>

        {/* Definição */}
        <Card className="mb-8 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <FileText className="h-6 w-6" />
              O que é Racismo Ambiental?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground leading-relaxed">
              O <strong>racismo ambiental</strong> refere-se à distribuição desproporcional de riscos ambientais 
              e falta de acesso a recursos naturais essenciais que afeta predominantemente comunidades 
              negras e de baixa renda. No contexto do saneamento, manifesta-se através de:
            </p>
            <ul className="space-y-2 text-muted-foreground ml-6">
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                Distribuição desigual de infraestrutura de água e esgoto
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                Localização de comunidades vulneráveis em áreas sem saneamento adequado
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                Menor prioridade política para expansão de serviços em áreas periféricas
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                Impactos desproporcionais na saúde de populações negras e pobres
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Dados de Brasília */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-6 w-6" />
              Evidências em Brasília
            </CardTitle>
            <CardDescription>
              Dados que demonstram as disparidades no acesso ao saneamento
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Áreas Centrais vs Periféricas */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Áreas Centrais (Plano Piloto, Lago Sul/Norte)</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Acesso à água tratada</span>
                    <Badge variant="default">95-98%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Coleta de esgoto</span>
                    <Badge variant="default">90-95%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">População majoritária</span>
                    <Badge variant="secondary">Branca/Alta renda</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">Áreas Periféricas (Ceilândia, Planaltina, São Sebastião)</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Acesso à água tratada</span>
                    <Badge variant="destructive">60-75%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Coleta de esgoto</span>
                    <Badge variant="destructive">35-60%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">População majoritária</span>
                    <Badge variant="secondary">Negra/Baixa renda</Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Impactos na Saúde */}
        <Card className="mb-8 border-warning-urgent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning-urgent">
              <AlertTriangle className="h-6 w-6" />
              Impactos na Saúde Pública
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-foreground">
              A falta de saneamento adequado gera consequências desproporcionais para a saúde 
              das populações mais vulneráveis:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-sm mb-2">Doenças Hídricas</h5>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Diarreia infantil</li>
                  <li>• Hepatite A</li>
                  <li>• Parasitoses</li>
                  <li>• Cólera</li>
                </ul>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-sm mb-2">Vulnerabilidades</h5>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Crianças menores de 5 anos</li>
                  <li>• Idosos</li>
                  <li>• Gestantes</li>
                  <li>• Imunodeprimidos</li>
                </ul>
              </div>
              
              <div className="bg-muted/50 p-4 rounded-lg">
                <h5 className="font-semibold text-sm mb-2">Custos Sociais</h5>
                <ul className="text-xs space-y-1 text-muted-foreground">
                  <li>• Gastos com tratamento</li>
                  <li>• Perda de produtividade</li>
                  <li>• Ausência escolar</li>
                  <li>• Perpetuação da pobreza</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Fatores Contribuintes */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-6 w-6" />
              Fatores que Perpetuam as Desigualdades
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h4 className="font-semibold text-accent">1. Planejamento Urbano Histórico</h4>
              <p className="text-sm text-muted-foreground">
                O modelo de ocupação de Brasília concentrou infraestrutura no Plano Piloto, 
                relegando as cidades satélites a um segundo plano no investimento público.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-semibold text-accent">2. Segregação Socioespacial</h4>
              <p className="text-sm text-muted-foreground">
                A distribuição da população por renda e raça no DF reflete padrões de segregação 
                que limitam o acesso equitativo à infraestrutura urbana.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-semibold text-accent">3. Priorização de Investimentos</h4>
              <p className="text-sm text-muted-foreground">
                Histórico de priorização de obras em áreas centrais e de maior poder político, 
                deixando as periferias para etapas posteriores dos planos de saneamento.
              </p>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-semibold text-accent">4. Capacidade de Mobilização</h4>
              <p className="text-sm text-muted-foreground">
                Diferenças na capacidade de organização e pressão política entre diferentes 
                grupos socioeconômicos para demandar melhorias na infraestrutura.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Estudos de Caso */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6" />
              Estudos de Caso
            </CardTitle>
            <CardDescription>
              Exemplos concretos das disparidades no acesso ao saneamento
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="border-l-4 border-accent pl-4">
              <h4 className="font-semibold mb-2">Ceilândia vs. Lago Sul</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Enquanto o Lago Sul (renda média de R$ 8.000) possui 98% de cobertura de esgoto, 
                Ceilândia (renda média de R$ 1.200) tem apenas 55% de cobertura, apesar de ter 
                uma população 10 vezes maior.
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <strong>Lago Sul:</strong>
                  <br />População: ~45.000
                  <br />Renda: R$ 8.000
                  <br />Esgoto: 98%
                </div>
                <div>
                  <strong>Ceilândia:</strong>
                  <br />População: ~450.000
                  <br />Renda: R$ 1.200
                  <br />Esgoto: 55%
                </div>
              </div>
            </div>

            <div className="border-l-4 border-warning-urgent pl-4">
              <h4 className="font-semibold mb-2">São Sebastião: Desafios Estruturais</h4>
              <p className="text-sm text-muted-foreground">
                Região com 62% de população negra e alta vulnerabilidade social apresenta 
                apenas 38% de cobertura de esgoto, resultando em altos índices de doenças 
                relacionadas à falta de saneamento.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Fontes e Arquivos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              📚 Fontes e Arquivos de Pesquisa
            </CardTitle>
            <CardDescription>
              Documentação, estudos e bibliografia utilizada nesta análise
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">📊 Fontes de Dados:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• <strong>IBGE:</strong> Censo 2022 - Dados socioeconômicos</li>
                  <li>• <strong>IPEA:</strong> Atlas da Vulnerabilidade Social</li>
                  <li>• <strong>CAESB:</strong> Relatórios de Universalização</li>
                  <li>• <strong>MS/SVS:</strong> Dados de morbidade por doenças hídricas</li>
                  <li>• <strong>PDAD:</strong> Pesquisa Distrital por Amostra de Domicílios</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-3">📚 Bibliografia Acadêmica:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Bullard, R. (1990). Dumping in Dixie</li>
                  <li>• Acselrad, H. (2004). Justiça Ambiental</li>
                  <li>• Porto, M.F. (2007). Saúde e Ambiente</li>
                  <li>• Herculano, S. (2002). Racismo Ambiental</li>
                  <li>• Silva, J. (2019). Saneamento no DF</li>
                </ul>
              </div>
            </div>

            {/* 
            <Separator className="my-6" />

            <div>
              <h4 className="font-semibold mb-3">📁 Arquivos Disponíveis para Download:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                  <Download className="h-4 w-4" />
                  Relatório Completo (.pdf)
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                  <Download className="h-4 w-4" />
                  Dados Estatísticos (.xlsx)
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                  <Download className="h-4 w-4" />
                  Bibliografia Completa (.bib)
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                  <Download className="h-4 w-4" />
                  Metodologia (.docx)
                </Button>
              </div>
            </div>
            */}
          </CardContent>
        </Card>

        {/* TODO: Seção para fontes e arquivos será implementada futuramente
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>📋 Fontes e Arquivos Adicionais</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Aqui estarão disponíveis dados detalhados, shapefiles georeferenciados e 
              planilhas de análise espacial para download.
            </p>
          </CardContent>
        </Card>
        */}
      </div>
    </div>
  );
};

export default RacismoAmbiental;