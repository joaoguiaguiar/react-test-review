import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Form } from '../components/Form';

describe('Form component', () => {
  // Teste assíncrono (por isso usamos async) que verifica se o nome é digitado e enviado corretamente
  it('submete o nome digitado', async () => {
    // Inicializa o "usuário virtual" para simular interações reais
    const user = userEvent.setup();

    // Renderiza o componente na tela virtual de teste
    render(<Form />);

    // Acessa o input pelo placeholder
    const input = screen.getByPlaceholderText('Digite seu nome');
    // Acessa o botão pelo nome exibido
    const button = screen.getByRole('button', { name: 'Enviar' });

    // Simula digitação real no campo de input
    await user.type(input, 'João');

    // Simula clique no botão de envio
    await user.click(button);

    // Verifica se a mensagem com o nome enviado aparece na tela
    expect(screen.getByTestId('msg')).toHaveTextContent('Enviado: João');
  });
});
