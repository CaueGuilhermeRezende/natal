# Natal Guilherme's House

Bingo de Natal com três versões no mesmo site: https://caueguilhermerezende.github.io/natal/

## Cartela de papel
Só a TV. O globo gira e solta a bola. Quem comanda usa:
- **Rodar o globo** (espaço): sorteia a próxima bola. **Automático** (A) sorteia sozinho.
- **Na boa** (N): avisa que falta um número para alguém.
- **BINGO!** (B): animação e conferência dos números. Dali sai "Valeu", "Não valeu" ou "Empate, pedra maior".

As cartelas para imprimir estão em `cartelas-bingo.pdf` e podem ser conferidas pelo número. Cartela comprada em loja também serve (75 números, B-I-N-G-O).

Depois de aberto uma vez, funciona sem internet.

## Roda de verdade
Você roda a sua roda de bingo, digita o número (ou clica nele no quadro) e a TV faz a animação, a frase, o "na boa", o BINGO e a conferência. "Apagar última" corrige um número errado.

## Cartela no celular
A TV mostra o QR code, cada pessoa coloca o nome e joga no próprio celular. O telão anuncia sozinho quem bateu.

## Regras
2 vencedores por rodada, linha ou diagonal, pedra maior no empate.

Tudo está em `index.html`; `sw.js` guarda o site para abrir sem internet. As frases dos números ficam na lista `FALAS`.
Os nomes dos convidados não ficam neste repositório.
