import { Comparativa } from '@/components/Comparativa';
import { MotorProvider } from '@/lib/motor';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { IncidenciasPanel } from '@/features/incidencias/IncidenciasPanel';
import { SpamPanel } from '@/features/spam/SpamPanel';
import { TriajePanel } from '@/features/triaje/TriajePanel';

// En pantallas grandes la app ocupa exactamente la ventana (sin scroll de página):
// cabecera arriba, los dos paneles (entrada | resultado) en el centro y la comparativa abajo.
export default function App() {
  return (
    <MotorProvider>
      <Tabs defaultValue="spam" className="min-h-dvh gap-0 lg:h-dvh lg:overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-border px-5 py-3 sm:px-8">
          <div className="flex items-baseline gap-4">
            <span className="display text-3xl">
              Jev<span className="text-primary">.</span>
            </span>
            <span className="display hidden text-xl text-muted-foreground md:inline">
              La IA que no conversa, <span className="text-primary">solo decide.</span>
            </span>
          </div>
          <TabsList>
            <TabsTrigger value="spam">
              <span className="font-mono text-xs opacity-60">01</span> Spam
            </TabsTrigger>
            <TabsTrigger value="triaje">
              <span className="font-mono text-xs opacity-60">02</span> Triaje
            </TabsTrigger>
            <TabsTrigger value="incidencias">
              <span className="font-mono text-xs opacity-60">03</span> Incidencias
            </TabsTrigger>
          </TabsList>
          <span className="eyebrow hidden text-muted-foreground xl:inline">DevFest Tarija</span>
        </header>

        <main className="min-h-0 flex-1 p-4 sm:p-6">
          <TabsContent value="spam" className="h-full">
            <SpamPanel />
          </TabsContent>
          <TabsContent value="triaje" className="h-full">
            <TriajePanel />
          </TabsContent>
          <TabsContent value="incidencias" className="h-full">
            <IncidenciasPanel />
          </TabsContent>
        </main>

        <Comparativa />
      </Tabs>
    </MotorProvider>
  );
}
