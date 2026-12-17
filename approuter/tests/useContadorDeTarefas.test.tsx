import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import { tarefasIniciais, type Tarefa } from '@/pages/tarefasMock';

describe('useContadorDeTarefas', () => {
    test('retorna zero em todas as contagens quando a lista está vazia', ()=>{
        const tarefasVazias: Tarefa[]=[];

        const { result } = renderHook(() => useContadorDeTarefas(tarefasVazias));

        expect(result.current.total).toBe(0);
        expect(result.current.concluidas).toBe(0);
        expect(result.current.pendentes).toBe(0);
    });

    test('retorna o total, concluídas e pendentes com base nas tarefas simuladas iniciais', () =>{
        const { result } = renderHook(() => useContadorDeTarefas(tarefasIniciais));

        expect(result.current.total).toBe(3);
        expect(result.current.concluidas).toBe(1);
        expect(result.current.pendentes).toBe(2);
    });

    test('atualiza os valores retornados via rerender quando a lista de tarefas muda', ()=>{
        const listaInicial: Tarefa[] =[
            { id: 1, titulo: 'Estudar Jest', concluida: false},
        ];
        
        const { result, rerender } = renderHook(
            ({lista}) => useContadorDeTarefas(lista),
            { initialProps: { lista: listaInicial}}
        );

        expect(result.current.total).toBe(1);
        expect(result.current.concluidas).toBe(0);
        expect(result.current.pendentes).toBe(1);

        const listaAtualizada: Tarefa[] = [
            {id: 1, titulo: 'Estudar Jest', concluida: false},
            {id: 2, titulo: 'Testar hook com renderHook', concluida: true}
        ];

        rerender({lista: listaAtualizada})

        expect(result.current.total).toBe(2);
        expect(result.current.concluidas).toBe(1);
        expect(result.current.pendentes).toBe(1);

    });
});
