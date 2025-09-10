import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, RotateCcw, Trophy, BookOpen, Clock, Home } from "lucide-react";

interface Pergunta {
  id: number;
  pergunta: string;
  opcoes: string[];
  resposta_correta: number;
  explicacao: string;
  dificuldade: "facil" | "dificil";
}

const perguntasBase: Pergunta[] = [
  // Perguntas Fáceis (10 perguntas)
  {
    id: 1,
    pergunta: "O que é racismo ambiental?",
    opcoes: [
      "Discriminação contra árvores",
      "Exposição desproporcional de grupos raciais a riscos ambientais",
      "Poluição do ar nas cidades",
      "Falta de parques nas periferias"
    ],
    resposta_correta: 1,
    explicacao: "Racismo ambiental é a exposição desproporcional de comunidades racializadas a riscos ambientais e falta de acesso a recursos ambientais saudáveis.",
    dificuldade: "facil"
  },
  {
    id: 2,
    pergunta: "Qual região de Brasília possui MAIOR cobertura de saneamento segundo os dados?",
    opcoes: ["Plano Piloto", "Sol Nascente", "Ceilândia", "Paranoá"],
    resposta_correta: 0,
    explicacao: "O Plano Piloto possui 98% de cobertura de saneamento, sendo a região com melhor infraestrutura do DF.",
    dificuldade: "facil"
  },
  {
    id: 3,
    pergunta: "Doenças relacionadas à falta de saneamento incluem:",
    opcoes: ["Dengue e câncer", "Diarreia e hepatite A", "Diabetes e hipertensão", "Gripe e resfriado"],
    resposta_correta: 1,
    explicacao: "A falta de saneamento está diretamente relacionada a doenças de veiculação hídrica como diarreia, hepatite A, cólera e verminoses.",
    dificuldade: "facil"
  },
  {
    id: 4,
    pergunta: "Qual a importância das áreas verdes urbanas?",
    opcoes: [
      "Apenas embelezamento da cidade",
      "Regulação climática e qualidade do ar",
      "Aumentar o valor dos imóveis",
      "Criar espaços para construção"
    ],
    resposta_correta: 1,
    explicacao: "Áreas verdes urbanas são essenciais para regulação climática, purificação do ar, controle de enchentes e bem-estar da população.",
    dificuldade: "facil"
  },
  {
    id: 5,
    pergunta: "A correlação entre raça e saneamento em Brasília mostra que:",
    opcoes: [
      "Não há diferença entre as regiões",
      "Regiões com população majoritariamente branca têm melhor saneamento",
      "Todas as regiões têm saneamento igual",
      "A raça não influencia o acesso ao saneamento"
    ],
    resposta_correta: 1,
    explicacao: "Os dados mostram clara correlação: regiões com população majoritariamente branca (Plano Piloto, Lago Sul) têm melhor saneamento que regiões com população majoritariamente negra (Sol Nascente, Fercal).",
    dificuldade: "facil"
  },
  {
    id: 6,
    pergunta: "Qual é a principal causa da diferença de saneamento entre regiões do DF?",
    opcoes: [
      "Diferenças geográficas naturais",
      "Desigualdade socioeconômica histórica",
      "Preferências da população",
      "Disponibilidade de água"
    ],
    resposta_correta: 1,
    explicacao: "A diferença no saneamento reflete desigualdades socioeconômicas históricas, onde áreas de maior renda receberam investimentos prioritários.",
    dificuldade: "facil"
  },
  {
    id: 7,
    pergunta: "O saneamento básico inclui:",
    opcoes: [
      "Apenas água potável",
      "Água, esgoto, lixo e drenagem urbana",
      "Só coleta de lixo",
      "Apenas tratamento de esgoto"
    ],
    resposta_correta: 1,
    explicacao: "Saneamento básico engloba quatro serviços: abastecimento de água, esgotamento sanitário, manejo de resíduos sólidos e drenagem urbana.",
    dificuldade: "facil"
  },
  {
    id: 8,
    pergunta: "A Lei 11.445/2007 estabelece:",
    opcoes: [
      "Proibição do saneamento privado",
      "Diretrizes nacionais para o saneamento básico",
      "Criação da CAESB",
      "Fim das desigualdades raciais"
    ],
    resposta_correta: 1,
    explicacao: "A Lei 11.445/2007 é o Marco Legal do Saneamento, estabelecendo diretrizes nacionais para o saneamento básico no Brasil.",
    dificuldade: "facil"
  },
  {
    id: 9,
    pergunta: "Qual órgão é responsável pelo saneamento no Distrito Federal?",
    opcoes: ["IBAMA", "CAESB", "ANVISA", "FUNASA"],
    resposta_correta: 1,
    explicacao: "A CAESB (Companhia de Saneamento Ambiental do Distrito Federal) é responsável pelos serviços de abastecimento de água e esgotamento sanitário no DF.",
    dificuldade: "facil"
  },
  {
    id: 10,
    pergunta: "O que caracteriza uma região ambientalmente vulnerável?",
    opcoes: [
      "Alto índice de criminalidade",
      "Falta de transporte público",
      "Exposição a riscos ambientais e poucos recursos para enfrentá-los",
      "Muitas indústrias na região"
    ],
    resposta_correta: 2,
    explicacao: "Vulnerabilidade ambiental se caracteriza pela exposição a riscos ambientais (poluição, falta de saneamento) combinada com baixa capacidade de resposta e adaptação.",
    dificuldade: "facil"
  },

  // Perguntas Difíceis (10 perguntas)
  {
    id: 11,
    pergunta: "Analisando os dados do DF, qual é a principal correlação entre IDH e acesso ao saneamento?",
    opcoes: [
      "IDH alto = saneamento precário",
      "IDH e saneamento não se correlacionam",
      "IDH alto = melhor saneamento (r > 0.8)",
      "IDH médio = melhor saneamento"
    ],
    resposta_correta: 2,
    explicacao: "Existe forte correlação positiva (r > 0.8) entre IDH e saneamento: regiões como Lago Sul (IDH 0.942, saneamento 97%) versus Sol Nascente (IDH 0.545, saneamento 32%).",
    dificuldade: "dificil"
  },
  {
    id: 12,
    pergunta: "O conceito de 'vulnerabilidade socioambiental' no contexto do DF considera:",
    opcoes: [
      "Apenas fatores econômicos",
      "Interseção entre classe, raça e exposição ambiental",
      "Somente a localização geográfica",
      "Apenas fatores climáticos"
    ],
    resposta_correta: 1,
    explicacao: "Vulnerabilidade socioambiental analisa como fatores socioeconômicos (renda, raça, educação) se interseccionam com riscos ambientais, criando desigualdades na exposição a poluição e acesso a recursos.",
    dificuldade: "dificil"
  },
  {
    id: 13,
    pergunta: "Qual fator mais impacta a incidência de doenças relacionadas ao saneamento?",
    opcoes: [
      "Idade da população",
      "Densidade populacional apenas",
      "Combinação de saneamento precário + baixa renda + pouco acesso à saúde",
      "Localização geográfica apenas"
    ],
    resposta_correta: 2,
    explicacao: "A incidência de doenças resulta da combinação de múltiplos fatores: saneamento inadequado, baixa renda (que limita acesso à saúde preventiva) e vulnerabilidade social.",
    dificuldade: "dificil"
  },
  {
    id: 14,
    pergunta: "No contexto das políticas públicas de saneamento no DF, qual estratégia seria mais eficaz para reduzir o racismo ambiental?",
    opcoes: [
      "Construir mais parques no Plano Piloto",
      "Priorizar investimentos em regiões com piores indicadores socioeconômicos",
      "Focar apenas em soluções tecnológicas",
      "Ignorar fatores raciais nas políticas"
    ],
    resposta_correta: 1,
    explicacao: "A equidade racial exige priorização de investimentos em regiões com piores indicadores (Sol Nascente, Fercal, SCIA), combinando saneamento, saúde e desenvolvimento socioeconômico.",
    dificuldade: "dificil"
  },
  /*{
    id: 15,
    pergunta: "A 'gentrificação verde' é um risco porque:",
    opcoes: [
      "Áreas verdes são ruins para a população",
      "Pode expulsar população original após valorização imobiliária",
      "Verde atrai muitos turistas",
      "Plantas consomem muita água"
    ],
    resposta_correta: 1,
    explicacao: "Gentrificação verde ocorre quando melhorias ambientais valorizam imóveis, expulsando população de baixa renda. É crucial implementar melhorias mantendo acessibilidade habitacional.",
    dificuldade: "dificil"
  },*/
  {
    id: 16,
    pergunta: "No contexto do DF, qual indicador melhor demonstra racismo ambiental?",
    opcoes: [
      "Diferença de temperatura entre regiões",
      "Correlação inversa entre % população negra e cobertura de saneamento",
      "Quantidade de parques por região",
      "Número de hospitais"
    ],
    resposta_correta: 1,
    explicacao: "Dados mostram correlação inversa significativa: quanto maior o percentual de população negra, menor a cobertura de saneamento (Sol Nascente 80% negros, 32% saneamento vs. Lago Sul 15% negros, 97% saneamento).",
    dificuldade: "dificil"
  },
  {
    id: 17,
    pergunta: "Qual estratégia de políticas públicas seria mais eficaz para combater o racismo ambiental no saneamento do DF?",
    opcoes: [
      "Investimento proporcional igual em todas as regiões",
      "Ação afirmativa priorizando regiões com maiores vulnerabilidades",
      "Privatização total dos serviços",
      "Foco apenas em soluções tecnológicas"
    ],
    resposta_correta: 1,
    explicacao: "Políticas eficazes requerem ação afirmativa, priorizando investimentos em regiões com maiores vulnerabilidades socioambientais para corrigir desigualdades históricas.",
    dificuldade: "dificil"
  },
  {
    id: 18,
    pergunta: "A interseccionalidade no racismo ambiental significa que:",
    opcoes: [
      "Diferentes formas de discriminação se combinam",
      "Apenas a raça importa nas questões ambientais",
      "Classe social não influencia exposição ambiental",
      "Gênero não afeta vulnerabilidade ambiental"
    ],
    resposta_correta: 0,
    explicacao: "Interseccionalidade reconhece que raça, classe, gênero e outros fatores se combinam, criando múltiplas camadas de discriminação e vulnerabilidade ambiental.",
    dificuldade: "dificil"
  },
  {
    id: 19,
    pergunta: "Qual conceito explica melhor a distribuição desigual de riscos ambientais no DF?",
    opcoes: [
      "Determinismo geográfico",
      "Racismo estrutural e segregação urbana",
      "Preferências individuais de moradia",
      "Acaso histórico"
    ],
    resposta_correta: 1,
    explicacao: "A distribuição desigual resulta de racismo estrutural e segregação urbana histórica, que concentraram população negra em áreas periféricas com menor infraestrutura.",
    dificuldade: "dificil"
  },
  {
    id: 20,
    pergunta: "No modelo de 'justiça ambiental', qual princípio é fundamental?",
    opcoes: [
      "Eficiência econômica acima de tudo",
      "Distribuição equitativa de benefícios e riscos ambientais",
      "Crescimento urbano sem limites",
      "Prioridade para áreas centrais"
    ],
    resposta_correta: 1,
    explicacao: "Justiça ambiental baseia-se na distribuição equitativa de benefícios e riscos ambientais, garantindo que nenhum grupo suporte desproporcionalmente os custos ambientais.",
    dificuldade: "dificil"
  }
];

// Função para sortear perguntas aleatoriamente
const sortearPerguntas = (perguntas: Pergunta[], quantidade: number): Pergunta[] => {
  const perguntasEmbaralhadas = [...perguntas].sort(() => Math.random() - 0.5);
  return perguntasEmbaralhadas.slice(0, quantidade);
};

const Quiz = () => {
  const [modo, setModo] = useState<"selecao" | "facil" | "dificil" | "resultado">("selecao");
  const [perguntaAtual, setPerguntaAtual] = useState(0);
  const [respostas, setRespostas] = useState<number[]>([]);
  const [mostrarExplicacao, setMostrarExplicacao] = useState(false);
  const [respostaSelecionada, setRespostaSelecionada] = useState<number | null>(null);
  const [acertos, setAcertos] = useState(0);
  const [tempoRestante, setTempoRestante] = useState(0);
  const [timerAtivo, setTimerAtivo] = useState(false);
  const [perguntas, setPerguntas] = useState<Pergunta[]>([]);

  const perguntasFiltradas = perguntas;

  const perguntaCorrente = perguntasFiltradas[perguntaAtual];
  const totalPerguntas = perguntasFiltradas.length;
  const progresso = ((perguntaAtual + 1) / totalPerguntas) * 100;

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerAtivo && tempoRestante > 0) {
      interval = setInterval(() => {
        setTempoRestante(tempo => tempo - 1);
      }, 1000);
    } else if (tempoRestante === 0 && timerAtivo) {
      // Tempo esgotado - força resposta incorreta
      setMostrarExplicacao(true);
      setRespostaSelecionada(-1);
      setRespostas([...respostas, -1]);
      setTimerAtivo(false);
    }
    return () => clearInterval(interval);
  }, [timerAtivo, tempoRestante, respostas]);

  const iniciarQuiz = (dificuldade: "facil" | "dificil") => {
    // Filtra perguntas por dificuldade e sorteia
    const perguntasPorDificuldade = perguntasBase.filter(p => p.dificuldade === dificuldade);
    const quantidadePerguntas = dificuldade === "facil" ? 5 : 7; // 5 fáceis, 7 difíceis
    const perguntasSorteadas = sortearPerguntas(perguntasPorDificuldade, quantidadePerguntas);
    
    setPerguntas(perguntasSorteadas);
    setModo(dificuldade);
    setPerguntaAtual(0);
    setRespostas([]);
    setAcertos(0);
    setMostrarExplicacao(false);
    setRespostaSelecionada(null);
    setTempoRestante(dificuldade === "facil" ? 60 : 90); // 1min fácil, 1.5min difícil
    setTimerAtivo(true);
  };

  const responder = (opcao: number) => {
    if (respostaSelecionada !== null) return;
    
    setTimerAtivo(false);
    setRespostaSelecionada(opcao);
    setMostrarExplicacao(true);
    
    const novasRespostas = [...respostas, opcao];
    setRespostas(novasRespostas);
    
    if (opcao === perguntaCorrente.resposta_correta) {
      setAcertos(acertos + 1);
    }
  };

  const proximaPergunta = () => {
    if (perguntaAtual + 1 < totalPerguntas) {
      setPerguntaAtual(perguntaAtual + 1);
      setMostrarExplicacao(false);
      setRespostaSelecionada(null);
      setTempoRestante(modo === "facil" ? 60 : 90);
      setTimerAtivo(true);
    } else {
      setModo("resultado");
      setTimerAtivo(false);
    }
  };

  const reiniciarQuiz = () => {
    setModo("selecao");
    setPerguntaAtual(0);
    setRespostas([]);
    setAcertos(0);
    setMostrarExplicacao(false);
    setRespostaSelecionada(null);
    setTimerAtivo(false);
    setTempoRestante(0);
  };

  const obterMensagemResultado = () => {
    const porcentagem = (acertos / totalPerguntas) * 100;
    if (porcentagem >= 80) return { texto: "Excelente conhecimento!", cor: "text-green-600", emoji: "🏆" };
    if (porcentagem >= 60) return { texto: "Bom conhecimento!", cor: "text-blue-600", emoji: "👍" };
    if (porcentagem >= 40) return { texto: "Conhecimento regular", cor: "text-yellow-600", emoji: "📚" };
    return { texto: "Precisa estudar mais", cor: "text-red-600", emoji: "📖" };
  };

  if (modo === "selecao") {
    return (
      <div className="min-h-screen pt-8 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              🧠 Quiz: Racismo Ambiental e Saneamento
            </h1>
            <p className="text-lg text-muted-foreground">
              Teste seus conhecimentos sobre as desigualdades ambientais no Distrito Federal
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-green-200 hover:border-green-400">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <BookOpen className="h-6 w-6" />
                  Modo Fácil
                </CardTitle>
                <CardDescription>
                  Conceitos básicos sobre racismo ambiental e saneamento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1 mb-4">
                  <li>• 5 perguntas aleatórias conceituais</li>
                  <li>• Conceitos fundamentais</li>
                  <li>• Ideal para iniciantes</li>
                  <li>• Tempo estimado: 5 minutos</li>
                </ul>
                <Button 
                  onClick={() => iniciarQuiz("facil")} 
                  className="w-full"
                  variant="outline"
                >
                  Começar Modo Fácil
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-red-200 hover:border-red-400">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-700">
                  <Trophy className="h-6 w-6" />
                  Modo Difícil
                </CardTitle>
                <CardDescription>
                  Análise crítica e correlações complexas dos dados do DF
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1 mb-4">
                  <li>• 7 perguntas aleatórias analíticas</li>
                  <li>• Correlações estatísticas</li>
                  <li>• Análise de políticas públicas</li>
                  <li>• Tempo estimado: 10 minutos</li>
                </ul>
                <Button 
                  onClick={() => iniciarQuiz("dificil")} 
                  className="w-full"
                  variant="destructive"
                >
                  Aceitar Desafio
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>💡 Dicas para o Quiz</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">🎯 Antes de começar:</h4>
                  <p>Revise os dados do mapa interativo e a seção de racismo ambiental para melhor performance.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🧐 Durante o quiz:</h4>
                  <p>Leia as explicações com atenção - elas contêm informações valiosas sobre o tema.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">📊 Após o quiz:</h4>
                  <p>Use os resultados para identificar áreas de conhecimento que precisam ser aprofundadas.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* TODO: Seção para fontes e arquivos será implementada futuramente
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>📚 Fontes e Materiais de Apoio</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Aqui estarão disponíveis artigos científicos, relatórios técnicos e 
                materiais complementares para aprofundar o conhecimento sobre racismo ambiental.
              </p>
            </CardContent>
          </Card>
          */}
        </div>
      </div>
    );
  }

  if (modo === "resultado") {
    const resultado = obterMensagemResultado();
    const porcentagem = (acertos / totalPerguntas) * 100;

    return (
      <div className="min-h-screen pt-8 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <Card className="text-center">
            <CardHeader>
              <CardTitle className="text-3xl">
                {resultado.emoji} Resultado Final
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className={`text-2xl font-bold ${resultado.cor}`}>
                {resultado.texto}
              </div>
              
              <div className="text-6xl font-bold">
                {acertos}/{totalPerguntas}
              </div>
              
              <Progress value={porcentagem} className="h-4" />
              
              <div className="text-lg">
                Você acertou <span className="font-bold">{porcentagem.toFixed(0)}%</span> das perguntas
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-2xl font-bold text-green-600">{acertos}</div>
                  <div className="text-muted-foreground">Acertos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">{totalPerguntas - acertos}</div>
                  <div className="text-muted-foreground">Erros</div>
                </div>
              </div>

              <div className="flex gap-4 justify-center pt-6">
                <Button onClick={reiniciarQuiz} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Tentar Novamente
                </Button>
                <Button variant="outline" asChild>
                  <a href="/" className="gap-2">
                    <Home className="h-4 w-4" />
                    Voltar ao Início
                  </a>
                </Button>
              </div>

              <div className="mt-8 p-4 bg-muted rounded-lg text-left">
                <h3 className="font-semibold mb-2">📊 Sua Performance:</h3>
                <div className="space-y-1 text-sm">
                  {perguntasFiltradas.map((pergunta, index) => (
                    <div key={pergunta.id} className="flex items-center justify-between">
                      <span className="flex-1">Pergunta {index + 1}</span>
                      {respostas[index] === pergunta.resposta_correta ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Quiz em andamento
  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Cabeçalho */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Badge variant={modo === "facil" ? "default" : "destructive"}>
              Modo {modo === "facil" ? "Fácil" : "Difícil"}
            </Badge>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {Math.floor(tempoRestante / 60)}:{(tempoRestante % 60).toString().padStart(2, '0')}
            </div>
          </div>
          
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Pergunta {perguntaAtual + 1} de {totalPerguntas}
            </span>
            <span className="text-sm text-muted-foreground">
              {progresso.toFixed(0)}% concluído
            </span>
          </div>
          
          <Progress value={progresso} className="h-2" />
        </div>

        {/* Pergunta */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">
              {perguntaCorrente?.pergunta}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Opções */}
            <div className="space-y-3">
              {perguntaCorrente?.opcoes.map((opcao, index) => (
                <Button
                  key={index}
                  variant={
                    respostaSelecionada === null
                      ? "outline"
                      : respostaSelecionada === index
                      ? index === perguntaCorrente.resposta_correta
                        ? "default"
                        : "destructive"
                      : index === perguntaCorrente.resposta_correta && mostrarExplicacao
                      ? "default"
                      : "outline"
                  }
                  className="w-full text-left justify-start h-auto p-4"
                  onClick={() => responder(index)}
                  disabled={respostaSelecionada !== null}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm font-semibold">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="flex-1">{opcao}</span>
                    {mostrarExplicacao && index === perguntaCorrente.resposta_correta && (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    )}
                    {mostrarExplicacao && respostaSelecionada === index && index !== perguntaCorrente.resposta_correta && (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                </Button>
              ))}
            </div>

            {/* Explicação */}
            {mostrarExplicacao && (
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  💡 Explicação:
                </h4>
                <p className="text-sm">{perguntaCorrente.explicacao}</p>
              </div>
            )}

            {/* Botão Próxima */}
            {mostrarExplicacao && (
              <div className="flex justify-center pt-4">
                <Button onClick={proximaPergunta} size="lg">
                  {perguntaAtual + 1 < totalPerguntas ? "Próxima Pergunta" : "Ver Resultado"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Quiz;