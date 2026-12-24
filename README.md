# jogo-livre • As Seis Marés

![Um farol sobre o vale de Valverde](cover.webp)

Uma onda parou a um palmo da sua janela. Você acordou com uma lâmpada na mão e uma carta escrita com sal. Para descobrir quem a escreveu, atravesse seis reinos e decida quem vai pagar pela próxima maré.

RPG de ação 2D em português para um jogador. O grupo tem um herói e até três aliados controlados pelo jogo. Funciona offline, sem servidor de contas ou instalação de dependências para jogar.

## Como jogar

Baixe o [ZIP do repositório](https://github.com/Vitorcostalv/jogo-livre/archive/refs/heads/main.zip), extraia todos os arquivos juntos e abra `index.html` no navegador. Para gerar um HTML portátil com as imagens incorporadas, use `node build.cjs`. Também é possível servir a pasta com `python -m http.server 8080` e abrir [localhost](http://localhost:8080).

Comece com **Nova jornada**, escolha uma classe e recrute Lia e Bento. Depois da primeira missão, Íris pode ocupar o quarto lugar. Acesse **Jornada**, entre no primeiro posto e destrua os cristais roxos. Quando o círculo vermelho aparecer, saia antes da explosão.

| Tecla | Ação |
| --- | --- |
| WASD ou setas | Mover |
| Espaço segurado | Atacar o alvo mais próximo ao alcance |
| Q / E | Técnica / especial |
| Shift | Esquivar na direção do movimento |
| H | Usar erva |
| Esc | Pausar ou retomar |

No celular, arraste o controle circular com uma mão e pressione as ações com a outra. A tela de opções também explica os comandos.

### Mundo e progressão

- Há 36 capítulos, cada um com seis missões e uma descoberta por missão. Cada missão tem seis postos com mapas gerados por semente. A primeira tem três ondas por posto. Nas demais, após a terceira onda, o grupo se recupera parcialmente e o objetivo pode mudar.
- Os seis tipos de objetivo reaparecem com combinações de terreno, tropas, perigos regionais e comandantes. Destrua cristais, liberte cativos, mantenha círculos livres de adversários, enfrente patrulhas, ative selos na ordem ou derrote a guarda. Os seis decretos dos palácios mudam o epílogo.
- Há nove classes, dois ramos de talentos por classe, nove aliados com histórias próprias e cinco romances. Leve um aliado para ganhar vínculo, converse no acampamento e complete as três cenas. Existem encontros aos 8, 12 e 16 pontos de vínculo, com gastos de ervas. O desfecho pessoal aparece aos 25. Depois de três encontros e com uma casa mobiliada comprada por 680 de ouro, é possível casar.
- A casa é uma cena interativa por menus. Descansar aumenta a vida por três postos ou seis com o cônjuge. O ciclo de luz, a caça de lebres pelos lobos e a regeneração das plantas afetam os campos. Cada reino guarda suas populações durante a partida.
- A partida é salva no armazenamento do navegador ao completar um posto e ao fazer alterações no acampamento. Fechar no meio da batalha reinicia aquele posto. Antes de trocar de navegador, mover o arquivo, limpar os dados ou iniciar outra jornada, use **Opções → Exportar partida**. Importe o JSON na tela inicial.

## Testes

```sh
node test.cjs
node test.cjs --full
CLASS=2 DT=0.016666666666666666 node test.cjs --full
```

O primeiro comando verifica regras e joga doze postos. O modo completo executa a simulação de combate até o último decreto. O agente de teste leva Lia e Bento, recruta Íris assim que possível, compra melhorias, investe pontos e envia comandos ao motor. Uma derrota ou um posto acima de 240 segundos interrompe o teste. Os índices de classe vão de 0 a 8 na ordem abaixo.

| Classe | Tempo simulado em horas | Postos vencidos |
| --- | ---: | ---: |
| Sentinela | 30,72 | 1.296 |
| Patrulheira | 19,65 | 1.296 |
| Arcanista | 19,18 | 1.296 |
| Duelista | 23,55 | 1.296 |
| Oráculo | 26,71 | 1.296 |
| Druida | 23,49 | 1.296 |
| Bárbaro | 29,21 | 1.296 |
| Bruxa | 21,48 | 1.296 |
| Lanceiro | 22,20 | 1.296 |

Os valores representam tempo do motor com passos de 50 ms e a estratégia descrita acima. Excluem menus e leitura. Uma pessoa com outras táticas pode terminar antes ou depois. Não há trava de tempo nem garantia de duração mínima.

Para os testes de interface com Python e Playwright, execute os comandos abaixo. A variável opcional `CHROMIUM` aponta para um executável local. A variável `GAME` permite testar o HTML portátil.

```sh
python -m pip install playwright
python -m playwright install chromium
python smoke.py
```

O teste de interface usa resoluções de computador e celular, verifica navegação, combate, pausa, salvamento, exportação e importação. Para atingir casamento e epílogo rapidamente, prepara dados de vínculo, dinheiro e progresso e finaliza a última onda por script. O percurso integral pelo combate é testado separadamente no Node.

## Estrutura

- `lore.js` contém os personagens, classes, capítulos, descobertas e decisões.
- `engine.js` atualiza o combate, o mundo, a economia e os vínculos.
- `paint.js` desenha mapas, personagens e efeitos no Canvas.
- `game.js` controla menus, comandos, partida salva e o ciclo de animação.
- `style.css` define a apresentação responsiva. As imagens WebP locais contêm a capa, os retratos, a casa e o acampamento.
 
Em uma verificação extra da Arcanista com passo de 1/60 s, a simulação concluiu os 1.296 postos em 18,87 horas de combate.
