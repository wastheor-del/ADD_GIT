import { render, screen, fireEvent } from "@testing-library/react";
import HomePage from "@/app/page";
import { tarefasIniciais } from "@/pages/tarefasMock";


describe('HomePage (app/pageXOffset.tsx)', () => {
    test('renderiza o título, o contador e todas as tarefas simuladas sem mock externo', async () =>{
        const paginaResolvida = await HomePage();
        render(paginaResolvida);   
        
        expect(
            screen.getByRole('heading', { name: /lista de tarefas/i})
        ).toBeInTheDocument();

        expect(screen.getByTestId('contador-total')).toHaveTextContent(
            String(tarefasIniciais.length)
        );

        for(const tarefa of tarefasIniciais){
            expect(screen.getByText(tarefa.titulo)).toBeInTheDocument();    
        }
    });

    test('permite adicionar uma nova tarefa na página e atualiza o contador', async () => {
        const paginaResolvida = await HomePage();
        render(paginaResolvida);

        const input = screen.getByPlaceholderText('Digite uma nova tarefa...');
        const botao = screen.getByRole('button', {name: /adicionar/i});

        fireEvent.change(input,{
            target: { value: 'Subir repositório no GitHub'},
        });
        fireEvent.click(botao);

        expect(
            screen.getByText('Subir repositório no GitHub')
        ).toBeInTheDocument();
        expect(screen.getByTestId('contador-total')).toHaveTextContent(
            String(tarefasIniciais.length + 1)
        );
    });
});

