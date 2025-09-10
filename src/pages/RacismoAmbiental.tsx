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
              O <strong>racismo ambiental</strong> refere-se à distribuição desproporcional de riscos ambientais, alocação territorial em áreas sabidamente insalubres e falta de acesso a recursos naturais essenciais (arborização, água limpa, esgotamento, exposição à gases nocivos) que afetam predominantemente comunidades negras e de baixa renda (JESUS, 2020). Bullard (2004) exemplifica casos como: o vazamento de gás venenoso chamado metil isocianato (MIC) na fábrica da Union Carbide em Bhopal, na Índia, em 1984, matou milhares de pessoas, sendo considerado o pior acidente industrial da história. Outro exemplo famoso é a região chamada "Cancer Alley", na Louisiana, nos Estados Unidos, onde muitas comunidades afro-americanas vivem próximas a refinarias de petróleo. 
              <br />
              <br />
              O autor também discute que o movimento pela justiça ambiental começou a ganhar força em Warren County, na Carolina do Norte, em 1982. Tudo começou quando um aterro com bifenil policlorado (PCB), foi instalado na região, gerando protestos e até mais de 500 prisões. Esse episódio levou a um estudo do U.S. General Accounting Office em 1983. O resultado foi: 75% dos aterros de resíduos perigosos no Sudeste dos Estados Unidos estavam localizados em comunidades afro-americanas, mesmo que estas representassem apenas 20% da população da região (BULLARD, 2004).
              <br />
              <br /> 
              No Brasil, o cenário espanta quando observamos que a cor da pele ainda determina quem tem direito ao básico para viver. A ausência de saneamento atinge com maior força a população negra, e os dados mostram que são justamente essas pessoas as que mais sofrem com doenças evitáveis, hospitalizações e mortes. Como afirma Victor de Jesus, “é como se não bastasse o genocídio por homicídios dos jovens negros de periferia, a morte por saneamento tem afetado enormemente bebês e idosos negros, além dos jovens. É como se morrer fosse o nosso destino, na infância por saneamento, na juventude por bala, na velhice por saneamento” (JESUS, 2020, p.10) 
              <br />
              <br />
              Essa realidade se confirma nos gráficos trazidos pelo autor: enquanto quase metade da população branca vive sem acesso a condições adequadas de abastecimento de água, esgotamento sanitário e coleta de resíduos, os números são ainda mais graves para pretos e pardos, que aparecem em maior proporção em todas as categorias de privação. Em situações extremas, como a falta de banheiro em casa, 79% dos afetados são pessoas negras.
              <br />
              <br />
              A boa notícia é que já existem movimentos de resistência. Nos anos 80, nos EUA, comunidades se uniram para protestar contra aterros de resíduos tóxicos. Isso deu origem ao movimento de justiça ambiental, que não só luta contra a poluição, mas também por melhores condições de saúde, trabalho, moradia e transporte. O objetivo é garantir que todos, independente de cor, renda ou origem, tenham direito a um ambiente seguro e saudável.
              <br />
              <br />
              O retrato é claro: o racismo ambiental, aliado à desigualdade social, transforma a ausência de saneamento em sentença de morte. Se na juventude a bala é o símbolo da violência, na infância e na velhice a falta de infraestrutura mínima assume o mesmo papel, perpetuando o ciclo de vulnerabilidade. Combater esse cenário exige reconhecer que a justiça social começa no saneamento, pois sem ele não há saúde, dignidade ou futuro.
              O presente trabalho buscou adicionar à discussão sobre as temáticas acima, sem pretensão de esgotá-las. Acreditamos que, conforme investigações sobre a interface entre desigualdades e raça/cor aconteçam, mais subsídio haverá para a sua superação. Dentro das escolas, essa discussão torna-se ainda mais importante, dado o papel formativo dos espaços educacionais no enfrentamento de problemas sociais.
              <br />
              <br />
              No Brasil, o cenário espanta quando observamos que a cor da pele ainda determina quem tem direito ao básico para viver. A ausência de saneamento atinge com maior força a população negra, e os dados mostram que são justamente essas pessoas as que mais sofrem com doenças evitáveis, hospitalizações e mortes. Como afirma o trecho de Victor Jesus (2020), “É como se não bastasse o genocídio por homicídios dos jovens negros de periferia, a morte por saneamento tem afetado enormemente bebês e idosos negros, além dos jovens. É como se morrer fosse o nosso destino, na infância por saneamento, na juventude por bala, na velhice por saneamento”.
              <br />
              <br />
              Essa realidade se confirma nos gráficos: enquanto quase metade da população branca vive sem acesso a condições adequadas de abastecimento de água, esgotamento sanitário e coleta de resíduos, os números são ainda mais graves para pretos e pardos, que aparecem em maior proporção em todas as categorias de privação. Em situações extremas, como a falta de banheiro em casa, 79% dos afetados são pessoas negras.
              O retrato é claro: o racismo ambiental, aliado à desigualdade social, transforma a ausência de saneamento em sentença de morte. Se na juventude a bala é o símbolo da violência, na infância e na velhice a falta de infraestrutura mínima assume o mesmo papel, perpetuando o ciclo de vulnerabilidade. Combater esse cenário exige reconhecer que a justiça social começa no saneamento, pois sem ele não há saúde, dignidade ou futuro.


            </p>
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
        <Card className="mb-8 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-accent">
              <FileText className="h-6 w-6" />
              Conclusão
            </CardTitle>
          <p>O presente trabalho não busca esgotar o tema, mas contribuir para a reflexão sobre como o racismo ambiental atravessa a vida das populações mais vulneráveis no Brasil. O que está em jogo não é apenas a falta de saneamento, mas a forma como a exclusão histórica coloca comunidades negras e pobres sempre em contato mais direto com os riscos ambientais. São bairros localizados em áreas de enchentes, morros sujeitos a deslizamentos, casas construídas perto de lixões ou em regiões sem acesso a serviços básicos.
            <br />
            <br />
          Essa realidade revela que o meio ambiente, longe de ser um bem comum, é distribuído de maneira desigual. Enquanto alguns grupos vivem em espaços planejados, com infraestrutura e proteção, outros enfrentam diariamente a insegurança de não saber se terão água limpa, coleta de lixo ou um teto seguro quando chove. Isso mostra que o racismo ambiental é também uma forma de negar cidadania, pois retira das pessoas o direito de viver com dignidade.
          <br />
          <br />
          Romper com esse padrão exige mais do que obras pontuais: é preciso enfrentar a lógica que normaliza a precariedade quando ela atinge corpos negros e periféricos. Justiça ambiental significa garantir que ninguém seja condenado a viver em áreas de risco ou em condições insalubres por conta de sua cor ou condição social. É sobre reconstruir um modelo de sociedade que entenda o ambiente saudável como um direito coletivo, e não como um privilégio de poucos.
          </p>
          </CardHeader>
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

export default RacismoAmbiental;