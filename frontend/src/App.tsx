import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { IncidenciasPanel } from '@/features/incidencias/IncidenciasPanel';
import { SpamPanel } from '@/features/spam/SpamPanel';
import { TriajePanel } from '@/features/triaje/TriajePanel';

export default function App() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <header className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-purple-400 font-extrabold text-primary-foreground">
          J
        </div>
        <div>
          <h1 className="text-xl leading-tight font-bold">Taller Jev</h1>
          <p className="text-sm text-muted-foreground">La IA que no conversa, solo decide · DevFest Tarija</p>
        </div>
      </header>

      <Tabs defaultValue="spam">
        <TabsList>
          <TabsTrigger value="spam">1 · Spam</TabsTrigger>
          <TabsTrigger value="triaje">2 · Triaje</TabsTrigger>
          <TabsTrigger value="incidencias">3 · Incidencias</TabsTrigger>
        </TabsList>
        <TabsContent value="spam">
          <SpamPanel />
        </TabsContent>
        <TabsContent value="triaje">
          <TriajePanel />
        </TabsContent>
        <TabsContent value="incidencias">
          <IncidenciasPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
