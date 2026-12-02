EventMini — Cadastro e Cálculo de Inscrições

Aplicação web simples para cadastrar participantes de um evento e calcular o valor das inscrições com desconto para estudantes.

Como executar na sua máquina
Clone ou baixe o repositório.
Abra o arquivo index.html diretamente no navegador (ou use a extensão Live Server no VS Code).
Regras esperadas do sistema
Valor base da inscrição: R$ 100,00.
Idade mínima: 16 anos.
Desconto de estudante: 20% sobre o valor base (ex.: R$ 100,00 com 20% de desconto = R$ 80,00).
Total arrecadado: deve somar o valor final de todos os inscritos confirmados e atualizar sempre que alguém for adicionado.

## Histórico das correções

As Issues estão fechadas. Abra os links abaixo para ver o relato, os comentários e a linha do tempo de cada defeito; os Pull Requests mostram a alteração correspondente.

| Defeito | Issue | Pull Request |
| --- | --- | --- |
| Validação da idade mínima | [#1](https://github.com/GuilhermeMartinsRO/Workshop-2/issues/1) | [#2](https://github.com/GuilhermeMartinsRO/Workshop-2/pull/2) |
| Desconto de 20% para estudantes | [#3](https://github.com/GuilhermeMartinsRO/Workshop-2/issues/3) | [#4](https://github.com/GuilhermeMartinsRO/Workshop-2/pull/4) |
| Atualização do total arrecadado | [#5](https://github.com/GuilhermeMartinsRO/Workshop-2/issues/5) | [#6](https://github.com/GuilhermeMartinsRO/Workshop-2/pull/6) |

[Quadro do Workshop 2](https://github.com/users/GuilhermeMartinsRO/projects/1) com as três Issues em **Done**.

Para conferir as regras corrigidas, execute `node --test tests/app.test.js` (Node.js necessário).
