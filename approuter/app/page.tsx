import GerenciadorTarefas from "@/components/GerenciadorTarefas";
import { buscarTarefasSimuladas } from "@/pages/tarefasMock";

export default async function HomePage() {
  const tarefasIniciais = await buscarTarefasSimuladas();

  return(
    <main className="max-auto max-w-2xl px-4 py-10">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Lista de Tarefas</h1>
        <p className="mt-1 text-sm text-gray-600">
          Next.js 15(App Router) com Server Componet, hook personalizado e testes unitários
        </p>
      </header>

      <GerenciadorTarefas tarefasIniciais={tarefasIniciais}/>
    </main>
  );
  
}

