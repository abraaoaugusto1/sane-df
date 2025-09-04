import { Separator } from "@/components/ui/separator";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Sane DF</h3>
            <p className="text-muted-foreground text-sm">
              Plataforma dedicada ao estudo e combate ao racismo ambiental 
              relacionado ao saneamento básico no Distrito Federal.
            </p>
          </div>

          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Fontes de Dados</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="space-y-1">
                <p>📊 <strong>IBGE</strong> - Instituto Brasileiro de Geografia e Estatística</p>
                <p className="text-xs">Dados demográficos e socioeconômicos do Distrito Federal</p>
              </div>
              <div className="space-y-1">
                <p>🚰 <strong>CAESB</strong> - Companhia de Saneamento Ambiental do DF</p>
                <p className="text-xs">Informações sobre cobertura de saneamento básico</p>
              </div>
              <div className="space-y-1">
                <p>🏛️ <strong>GDF</strong> - Governo do Distrito Federal</p>
                <p className="text-xs">Políticas públicas e indicadores sociais</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Metodologia</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="space-y-1">
                <p>🔬 <strong>Análise Correlacional</strong></p>
                <p className="text-xs">Correlação entre variáveis demográficas e ambientais</p>
              </div>
              <div className="space-y-1">
                <p>🗺️ <strong>Mapeamento Georreferenciado</strong></p>
                <p className="text-xs">Visualização espacial das desigualdades ambientais</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-6" />
        
        <div className="text-center text-sm text-muted-foreground">
          <p>© 2024 Sane DF - Justiça Ambiental. Desenvolvido para fins acadêmicos e sociais.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;