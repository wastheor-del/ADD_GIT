'use client'

import { useState } from 'react';
import NovaTarefa from './NovaTarefa';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import type { Tarefa } from '@/pages/tarefasMock';


export interface GerenciadorTarefasProps{
    tarefasIniciais: Tarefa[];
}

export default function GerenciadorTarefas({
    tarefasIniciais,
}: GerenciadorTarefasProps){
    const [tarefas, setTarefas] = useState<Tarefa[]>(tarefasIniciais);
    const { total, concluidas, pendentes } = useContadorDeTarefas(tarefas);

    function handleAdicionarTarefa(titulo: string){
        const proximoId =
            tarefas.length > 0 ? Math.max(...tarefas.map((item) => item.id)) + 1:1;

        const nova: Tarefa = {
            id: proximoId,
            titulo,
            concluida: false,
        };

        setTarefas((estadoAtual) => [...estadoAtual, nova]);
    }

    function handleAlternarConclusao(id: number){
        setTarefas((estadoAtual) =>
            estadoAtual.map((tarefa) =>
                tarefa.id === id ? {...tarefa, concluida: !tarefa.concluida } :tarefa
            )
        );
    }

    return(
        <section aria-label='Gerenciador de tarefas' className='space-y-6'>
            <div className='rounded-lg border border-gray-200 bg-gray-50 p-4'>
                <p className='text-sm font-medium text-gray-800'>
                    Total de tarefas: <span data-testid='contador-total'>{total}</span>
                </p>
            </div>

            <NovaTarefa onAdicionarTarefa={handleAdicionarTarefa}/>

            <ul aria-label='Lista de tarefas' className='space-y-2'>
                {tarefas.map((tarefa) => (
                    <li
                        key={tarefa.id}
                        className='flex items-center justify-between rounded border border-gray-200 px-3 py-2 text-sm'
                    >
                        <label className='flex cursor-pointer items-center gap-2'>
                            <input 
                                type="checkbox"
                                checked={tarefa.concluida}
                                onChange={() => handleAlternarConclusao(tarefa.id)}
                                className='h-4 w-4 rounded border-gray-300' 
                            />
                            <span
                                className={
                                    tarefa.concluida
                                        ? 'text-gray-400 line-through'
                                        : 'text-gray-900'
                                }
                            >
                                {tarefa.titulo}
                            </span>
                        </label>
                    </li>
                ))}
            </ul>
        </section>
    );
}
