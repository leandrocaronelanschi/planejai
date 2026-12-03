# Planej.ai — Educador Financeiro Inteligente

Aplicação de educação financeira criada para o bootcamp Santander 2026 – AI React Front-end da DIO. O formulário em etapas registra renda, custos fixos, parcelas, valor da meta e prazo. A tela de resultado mostra o resumo da simulação e pode gerar explicações com o Google Gemini. O projeto usa React, TypeScript, Vite, React Router, Tailwind CSS e localStorage, com temas claro e escuro.

## Melhoria desta versão

A tela de resultado distingue o saldo mensal estimado (renda menos custos fixos e parcelas) do valor que seria preciso guardar para cumprir a meta. A seção “A meta cabe no seu orçamento?” informa quanto sobra ou falta por mês. O cálculo funciona sem depender da resposta do Gemini e arredonda a reserva mensal para cima quando a divisão gera frações de centavo.

## Como rodar

Com uma versão do Node.js compatível com o Vite 8 e o pnpm instalados, execute na raiz do projeto:

```sh
pnpm install
pnpm dev
```

Abra o endereço impresso pelo Vite no terminal. Para testar a análise de IA localmente, configure `VITE_GEMINI_API_KEY` em um arquivo `.env.local` e reinicie o servidor. Use uma chave de teste no ambiente local e mantenha o arquivo fora do Git. Como a integração original roda no navegador, uma publicação para uso real deve guardar a chave em um servidor. Use dados fictícios ao experimentar a integração.

## Como conferir o cálculo

1. Preencha renda de R$ 3.000, custos fixos de R$ 2.000 e parcelas de R$ 300. O saldo mensal estimado deve ser de R$ 700.
2. Use uma meta de R$ 4.800 em 12 meses. A reserva mensal deve ser de R$ 400 e a margem de R$ 300.
3. Em uma nova simulação, use R$ 6.000 em 6 meses. A reserva sobe para R$ 1.000 e devem faltar R$ 300 por mês.
4. Teste R$ 4.200 em 6 meses para conferir a mensagem de que a meta usa todo o saldo mensal estimado.

A implementação exercita o reaproveitamento de utilitários, a formatação monetária e a renderização condicional em React. As aulas e o código de partida estão no [repositório original da DIO](https://github.com/digitalinnovationone/planejai).

## Desafio criativo

### Prompt final

> Atue como especialista em educação financeira digital. Proponha um Educador Financeiro Inteligente para pessoas no primeiro emprego que têm dificuldade em saber quanto conseguem guardar por mês. O objetivo é ajudá-las a organizar o orçamento e planejar uma meta com prazo e valor claros.
>
> O produto deve ter um formulário em etapas, uma tela que compare a sobra mensal com o valor necessário para a meta e uma simulação que permita ajustar o prazo e observar como a diferença muda. Adapte os exemplos à renda mensal, aos custos fixos, às parcelas e à meta informados. Trate esses valores como dados da simulação. Se faltarem informações, diga quais e faça uma pergunta objetiva. Evite jargões, julgamentos, promessas de retorno, recomendações de produtos financeiros e pedidos de dados bancários ou documentos.
>
> Escreva em português do Brasil, em tom acolhedor e direto. Apresente um diagnóstico de até três frases, três ações em ordem de prioridade e um exemplo fictício que mostre como mudar o prazo afeta a reserva mensal. Termine com duas ideias de interação para um frontend responsivo e acessível, como um controle de prazo e um resumo que informe por texto quanto sobra ou falta.
