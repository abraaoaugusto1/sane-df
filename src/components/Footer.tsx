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
            <h4 className="text-md font-medium text-foreground mb-4">Arquivos de Pesquisa</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="space-y-1">
                <p>📈 Relatórios de análise</p>
                <input type="file" className="text-xs w-full" accept=".pdf,.doc,.docx" />
              </div>
              <div className="space-y-1">
                <p>📊 Planilhas de dados</p>
                <input type="file" className="text-xs w-full" accept=".xlsx,.csv" />
              </div>
              <div className="space-y-1">
                <p>🗺️ Mapas georeferenciados</p>
                <input type="file" className="text-xs w-full" accept=".shp,.kml,.geojson" />
              </div>
              <div className="space-y-1">
                <p>📚 Bibliografia especializada</p>
                <input type="file" className="text-xs w-full" accept=".pdf,.bib" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-md font-medium text-foreground mb-4">Links e Fontes</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="space-y-1">
                <p>📊 Dados demográficos: IBGE</p>
                <textarea className="w-full text-xs p-1 bg-background border rounded" placeholder="Cole links aqui..." rows={2} />
              </div>
              <div className="space-y-1">
                <p>🚰 Saneamento: CAESB</p>
                <textarea className="w-full text-xs p-1 bg-background border rounded" placeholder="Cole links aqui..." rows={2} />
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