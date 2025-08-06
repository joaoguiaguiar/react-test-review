import { render, screen, fireEvent } from '@testing-library/react';
import { Input } from '../components/Input';

describe('Input component', () => {
  // Teste: renderiza o input e verifica se ele atualiza conforme o usuário digita
  it('renders and updates value as user types', () => {
    // Renderiza o componente
    render(<Input />);

    // Acessa o input pelo seu placeholder
    const input = screen.getByPlaceholderText('Digite algo');

    // Acessa o parágrafo onde o texto digitado é exibido
    const output = screen.getByTestId('output');

    // Verifica se o input está na tela
    expect(input).toBeInTheDocument();

    // Simula o evento de digitação (mudança de valor)
    fireEvent.change(input, { target: { value: 'João' } });

    // Verifica se o valor foi atualizado corretamente
    expect(output).toHaveTextContent('João');
  });
});
