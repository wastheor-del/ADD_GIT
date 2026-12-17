import { useMemo } from 'react';
import type { Tarefa } from '@/pages/tarefasMock';

export interface ResultadoContadorDeTarefas{
    total: number;
    concluidas: number;
    pendentes: number;
}

export function useContadorDeTarefas(tarefas: Tarefa[]): ResultadoContadorDeTarefas{
    return useMemo(() =>{
        const total = tarefas.length;
        const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;
        const pendentes = total - concluidas;

        return{
            total,
            concluidas,
            pendentes,
        };
    }, [tarefas]);
}