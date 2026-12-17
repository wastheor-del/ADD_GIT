import { render, screen, fireEvent } from "@testing-library/react";
import NovaTarefa from "@/components/NovaTarefa";

describe('NovaTarefa', () => {
    test('renderiza o input e o botão de adicionar inicialmente', () =>{
        render(<NovaTarefa onAdicionarTarefa={jest.fn()}/>);

        const input = screen.getByPlaceholderText('Digite uma nova tarefa...');
        const botao = screen.getByRole('button', { name: /adicionar/i });

        expect(input).toBeInTheDocument();
        expect(input).toHaveValue('');
        expect(botao).toBeInTheDocument();
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    test('exibe mensagem de validação e não chama onAdicionarTarefa ao submeter vazio ou so com espaços', () =>{
        const onAdicionarTarefa = jest.fn();
        render(<NovaTarefa onAdicionarTarefa={onAdicionarTarefa}/>);

        const input = screen.getByPlaceholderText('Digite uma nova tarefa...');
        const botao = screen.getByRole('button', { name: /adicionar/i });

        fireEvent.click(botao);

        expect(screen.getByRole('alert')).toHaveTextContent(
            'Digite o título da tarefa antes de adicionar'
        );
        
        //expect(input).toHaveAttribute('aria-invalid', 'true');
        expect(onAdicionarTarefa).not.toHaveBeenCalled();

        fireEvent.change(input, { target: {value: ' '}});
        fireEvent.click(botao);

        expect(screen.getByRole('alert')).toBeInTheDocument();
        expect(onAdicionarTarefa).not.toHaveBeenCalled();
    });

    test('submete o título sem espaços extras, limpa o input e remove alerta anterior', () => {
        const onAdicionarTarefa = jest.fn();
        render(<NovaTarefa onAdicionarTarefa={onAdicionarTarefa}/>);

        const input = screen.getByPlaceholderText('Digite uma nova tarefa...');
        const botao = screen.getByRole('button', { name: /adicionar/i });

        fireEvent.click(botao);
        expect(screen.getByRole('alert')).toBeInTheDocument();

        fireEvent.change(input, {
            target: { value: 'Revisar testes no GitHub'},
        });
        expect(input).toHaveValue( 'Revisar testes no GitHub' );

        fireEvent.click(botao);

        expect(onAdicionarTarefa).toHaveBeenCalledTimes(1);
        expect(onAdicionarTarefa).toHaveBeenCalledWith('Revisar testes no GitHub');
        expect(input).toHaveValue('');
        expect(screen.queryByRole('alert')).not.toBeInTheDocument();
        
    });
});
