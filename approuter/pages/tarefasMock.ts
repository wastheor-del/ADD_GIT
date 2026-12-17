export interface Tarefa{
    id: number;
    titulo: string;
    concluida: boolean;
}

export const tarefasIniciais: Tarefa[] = [
    {
        id: 1,
        titulo: 'Configurar Next.js 15 com App Router e TS',
        concluida: true,
    },
    {
        id: 2,
        titulo: 'Criar hook useContadorDeTarefas e componente NovaTarefa',
        concluida: false,
    },
    {
        id: 3,
        titulo: 'Escrever testes unitários com Jest e Testing Library',
        concluida: false,
    },
];

export function buscarTarefasSimuladas(): Promise<Tarefa[]>{
    return Promise.resolve(tarefasIniciais);
}