import { render, screen, fireEvent } from '@testing-library/react';

// Importa o componente que será testado
import { Counter } from '../components/Counter';

// Bloco de descrição para os testes relacionados ao componente Counter
describe('Counter component', () => {
  
  // Teste específico: verifica se o contador inicia em 0 e incrementa corretamente
  it('starts at 0 and increments on click', () => {

    // Renderiza o componente Counter na "tela virtual" do teste
    render(<Counter />);

    // Pega o elemento que mostra o valor atual do contador
    // Usamos getByTestId porque o texto inclui número dinâmico
    const value = screen.getByTestId('counter-value');

    // Pega o botão que vai ser clicado
    const button = screen.getByText('Incrementar');

    // Verifica se o texto do contador começa em "Contador: 0"
    expect(value).toHaveTextContent('Contador: 0');

    // Simula um clique no botão
    fireEvent.click(button);

    // Após o clique, verifica se o valor mudou para "Contador: 1"
    expect(value).toHaveTextContent('Contador: 1');
  });
});
