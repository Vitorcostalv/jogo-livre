> Histórico da versão 2D. As medições anteriores não validam a duração ou o desempenho da versão 3D. Veja o [guia atual](../README.md).

# Verificação de Marés Livres

24 de dezembro de 2026

## Duração no motor

As 36 campanhas automatizadas abaixo chegaram ao sexto decreto, com 1.296 postos por campanha, incluindo 323 travessias. Foram 46.656 vitórias em postos. O tempo mediano de combate foi 23h16. Cada célula mostra horas e minutos arredondados.

| Classe | Escolta | Sabotagem | Escolta com aliados treinados | Sabotagem com aliados treinados |
| --- | ---: | ---: | ---: | ---: |
| Sentinela | 27h22 | 29h54 | 30h32 | 27h55 |
| Patrulheira | 19h41 | 21h19 | 20h38 | 19h50 |
| Arcanista | 19h15 | 20h48 | 20h14 | 19h16 |
| Duelista | 22h48 | 24h44 | 24h49 | 23h00 |
| Oráculo | 24h37 | 27h55 | 26h49 | 25h15 |
| Druida | 22h03 | 24h25 | 23h38 | 22h32 |
| Bárbaro | 26h45 | 28h59 | 29h25 | 26h57 |
| Bruxa | 21h02 | 22h54 | 22h10 | 21h11 |
| Lanceiro | 22h04 | 24h10 | 23h32 | 22h16 |

O programa envia comandos ao motor a cada 1/60 de segundo simulado. A equipe inclui Lia e Bento e recruta Íris após a primeira missão. Compra melhorias, progride em talentos e usa a roleta com uma sequência reprodutível. Equipa o sabre e o olho da águia quando disponíveis. A roleta do jogador usa a aleatoriedade do navegador.

Nas duas primeiras colunas o teste buscou Fenda celeste e Mar de vidro, respectivamente. Nas duas últimas, testou Voo do grifo e Noite sem fim com Ímpeto em Lia e Bento e Amparo em Íris a partir da segunda missão. Os resultados vieram de duas etapas de desenvolvimento, a primeira com travessias e a segunda já com as trilhas de aliados. Cada plano usa uma combinação de postura e habilidade, o que também influencia a duração.

As medições cobrem o combate. Não incluem leitura, menus, moradia, caçadas opcionais ou tempo de exploração. Estratégias mais rápidas podem ficar abaixo de 18 horas. Não houve uma sessão humana de 18 horas. As missões usam objetivos e arenas recorrentes.

## Como repetir

Use Node.js e execute em uma pasta sem arquivos anteriores de resultados. Os comandos acrescentam uma linha JSON por campanha.

```sh
PRIZES=1 SIEGES=1 node matrix.cjs planos.jsonl
PRIZES=1 SIEGES=1 PERKS=1 node matrix.cjs vinculos.jsonl
```

## Outros testes

| Caso | Verificação |
| --- | --- |
| Roleta | 100.000 giros iniciais com semente fixa. 15.003 personagens, 15.133 poderes, 25.114 peças, 24.761 prêmios de ouro e 19.989 de ervas |
| Coleções | 500 completas, sem exclusivo duplicado, com garantia de exclusivo e de personagem |
| Rotas e migração | 120 ordens dos cinco primeiros reinos e 1.297 posições de progresso legado |
| Histórias pessoais | 48 percursos pelo minimapa, duas alternativas para cada um dos 24 aliados |
| Caçadas no Chromium | 108 individuais e 54 em dupla com equipamentos e equipe preparados |
| Travessias no Chromium | 18 encontros, com os dois planos e três formatos de tela |
| Câmera móvel | 320, 360, 390, 412 e 540 pixels de largura, toque no alvo e rotação |
| Salvamento | Três espaços, cópia e cancelamento, exportação, leitura e importação |

Os ensaios foram executados em etapas. O Chromium usou telas e toque emulados. Os testes de rotas preparam progresso para verificar transições. O teste de interface prepara os vínculos e o último encontro para verificar o casamento e o epílogo. O percurso completo de combate usa o simulador acima. Os scripts e as instruções ficam no [guia do projeto](README.md).

## Verificação em tempo real

- A primeira missão foi concluída com as nove classes pelos controles da interface. Cada partida começou no menu, recrutou Lia e Bento, fez os quatro giros iniciais e terminou com dez fichas após os seis postos. O teste recarregou a página para conferir o salvamento.
- O modo Marcha registrou 36 postos em seis missões de teste, uma por reino. O teste preparou o grupo e reduziu a vida do herói a cada posto para conferir o limite de três ervas e a opção sem cura automática.
- Uma compilação intermediária ficou em execução por 110 minutos e 9 segundos. Foram 134 vitórias com 134 salvamentos conferidos, 13 intervalos entre quadros acima de 150 ms, zero travamentos detectados e zero erros de JavaScript.
- A edição portátil final foi testada por 25 minutos e 2 segundos em uma sessão contínua separada. Foram 28 vitórias com 28 salvamentos conferidos, quatro intervalos entre quadros acima de 150 ms, zero travamentos detectados e zero erros de JavaScript. O teste alternou regiões, técnicas e formações. As duas sessões ocorreram parcialmente em paralelo.

O arquivo portátil gerado por `node build.cjs` tem 6.551.099 bytes e SHA-256 `41879a686f41d2cab10a5da01fb13ebd98ec6986eea6d4f77781deb87aab49d5`.
