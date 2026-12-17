'use client';

import { useState, type FormEvent } from 'react';

export interface NovaTarefaProps{
    onAdicionarTarefa: (titulo: string) => void;
}

export default function NovaTarefa({ onAdicionarTarefa }: NovaTarefaProps){
    const [ titulo, setTitulo] = useState('');
    const [ erro, setErro] = useState<string | null>(null);

    function handleSubmit(event: FormEvent<HTMLFormElement>){
        event.preventDefault();

        const tituloLimpo = titulo.trim();

        if (!tituloLimpo){
            setErro('Digite o título da tarefa antes de adicionar');
            return;
        }

        onAdicionarTarefa(tituloLimpo);
        setTitulo('');
        setErro(null);
    }

    return(
        <form onSubmit={handleSubmit} noValidate aria-label='Formulário de nova tarefa'>
            <div className='flex flex-col gap-2 sm:flex-row'>
                <label htmlFor="titulo-nova-tarefa" className='sr-only'>
                    Nova tarefa
                </label>
                <input 
                    id='titulo-nova-tarefa'
                    type='text'
                    value={titulo}
                    onChange={(event) => {
                        setTitulo(event.target.value);
                        if(erro){
                            setErro(null);
                        }
                    }}
                    placeholder='Digite uma nova tarefa...'
                    aria-invalid={Boolean(erro)}
                    aria-describedby={erro ? 'erro-nova-tarefa' : undefined}
                    className='flex-1 rounded border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-blue-600 focus:outline-none'
                />
                <button
                    type='submit'
                    className='rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700'
                >
                    Adicionar
                </button>

            </div>

            {erro && (
                <p id='erro-nova-tarefa' role='alert' className='mt-2 text-sm text-red-600'>
                    {erro}
                </p>
            )}

        </form>
    );
}
