import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../components/Button';
import test from 'node:test';

// Bloco de descrição do grupo de testes para o componente Button
describe('Button component', () => {
  
  // Teste específico: verifica se o botão é renderizado corretamente e se o clique funciona
  test('renderiza com rótulo correto e dispara clique', () => {

    // Cria uma função simulada (mock) para verificar se o clique é disparado
    const mockClick = jest.fn();

    // Renderiza o componente Button com props:
    // - onClick: função simulada
    // - label: texto que deve aparecer no botão
    render(<Button onClick={mockClick} label="Clique aqui" />);

    // Usa o screen para encontrar o botão pelo seu texto
    const button = screen.getByText('Clique aqui');

    // Valida que o botão está presente na tela
    expect(button).toBeInTheDocument();

    // Simula um clique no botão
    fireEvent.click(button);

    // Verifica se a função mock foi chamada exatamente 1 vez
    expect(mockClick).toHaveBeenCalledTimes(1);
  });
});
