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
                  <a href="https://app.powerbi.com/view?r=eyJrIjoiYmRlY2YwMjgtZDc5Ny00MTc1LWJhZWYtNWI3OWM4NjEzZmFmIiwidCI6IjczZGJmMTMyLWE0YTQtNDkwMy1hYzI2LWJiMjhmY2Y3NDdhNCJ9"><li> CAESB:<strong>Clique aqui</strong>: Acesso em: set. 2025</li></a>
                  <a href="https://www.codeplan.df.gov.br/wp-content/uploads/2018/02/Estudo-Indice-Urbano-de-Desempenho-Ambiental-do-Distrito-Federal-IUDA-DF.pdf"><li> CODEPLAN: 2021<strong> Clique aqui</strong>, Acesso em: set. 2025</li></a>
                  <a href="https://pdad.ipe.df.gov.br/"><li> PDAD 2024<strong>Clique aqui</strong>, Acesso em: Jul. 2025</li></a>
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
          <p>© 2025 Sane DF - Justiça Ambiental. Desenvolvido para fins acadêmicos e sociais.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;