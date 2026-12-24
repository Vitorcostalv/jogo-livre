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
| R | Técnica selecionada em Talentos |
| G | Aparar no instante do impacto |
| Clique ou toque em um inimigo | Marcar alvo ou cancelar a marca |
| F | Interagir durante a exploração ou em casa |
| T | Ativar ou desligar assistência no posto atual |
| Shift | Esquivar na direção do movimento |
| H | Usar erva |
| Esc | Pausar ou retomar |

No celular, arraste o controle circular com uma mão e pressione as ações com a outra. A tela de opções também explica os comandos.

### Mundo e progressão

- Há 36 capítulos, cada um com seis missões e uma descoberta por missão. Cada missão tem seis postos com mapas gerados por semente. A primeira tem três ondas por posto. Nas demais, após a terceira onda, o grupo se recupera parcialmente e o objetivo pode mudar.
- Os seis tipos de objetivo reaparecem com combinações de terreno, tropas, perigos regionais e comandantes. Destrua cristais, liberte cativos, mantenha círculos livres de adversários, enfrente patrulhas, ative selos na ordem ou derrote a guarda. Os seis decretos dos palácios mudam o epílogo.
- Há nove classes, dois ramos de talentos por classe, 18 aliados com histórias próprias e 11 romances. Leve um aliado para ganhar vínculo, converse no acampamento e complete as três cenas. Existem encontros aos 8, 12 e 16 pontos de vínculo, com gastos de ervas. O desfecho pessoal aparece aos 25. Depois de três encontros e com uma casa mobiliada comprada por 680 de ouro, é possível casar.
- Entre na casa e caminhe até a cama, a estante, a mesa, a lareira ou o baú. O cônjuge circula pelo cômodo e há um gato. O baú troca a decoração. Descansar aumenta a vida por três postos ou seis com o cônjuge. O ciclo de luz, a caça de lebres pelos lobos e a regeneração das plantas afetam os campos. Cada reino guarda suas populações durante a partida.
- A partida é salva no armazenamento do navegador ao completar um posto e ao fazer alterações no acampamento. Fechar no meio da batalha reinicia aquele posto. Antes de trocar de navegador, mover o arquivo, limpar os dados ou iniciar outra jornada, use **Opções → Exportar partida**. Importe o JSON na tela inicial.

## Edição Marés Livres

Abra o **Mapa** para viajar livremente entre os cinco primeiros reinos. Cada um guarda sua posição na campanha. Aurora fica disponível depois de resolver os cinco decretos. É possível explorar novamente territórios já concluídos. Saves da primeira versão são migrados na leitura.

- **Explorar** permite caminhar pelo campo com as teclas ou tocar no destino. Procure os viajantes verdes no minimapa. Use F ou Interagir junto deles para recrutar os nove novos personagens. A pousada, a fonte, os mensageiros e as relíquias ficam nos campos.
- **Ordens** define a formação dos aliados e permite enviar reservas para buscar ervas, fazer escolta ou treinar. Quem está em tarefa retorna após três postos.
- **Notícias** acompanha a caravana, as propostas dos moradores e as entregas. Cada posto avança os pedidos de ajuda. Se o grupo não responder, os moradores agem. As escolhas mudam a vegetação, os recursos e o prestígio. A caravana e o prestígio local reduzem os preços.
- **Auto** comanda o herói até o fim do posto. A movimentação manual tem prioridade. O piloto preserva as ervas e as decisões de história. Não há avanço automático entre postos.
- Um porta-escudo reduz o dano recebido pelos inimigos no círculo azul. Imobilize o guarda ou apare seu golpe. A tecelã de ecos chama uma cópia se não for interrompida, e a artilheira dispara em linha.
- **Talentos** permite escolher entre duas técnicas adicionais por classe. Para aparar, use G nos 420 ms anteriores ao impacto. Um aparo correto reduz a recarga da habilidade de R. O quarto golpe de uma sequência recebe bônus.
- A abertura pode ser pulada ou revista pelo menu. A reprodução de áudio começa após uma interação. Há trilhas instrumentais para a jornada, as explorações e o lar. Ajuste o volume em Opções.

## Testes

```sh
node test.cjs
node test.cjs --full
CLASS=2 DT=0.016666666666666666 node test.cjs --full
```

O primeiro comando verifica regras e joga doze postos. O modo completo executa a simulação de combate até o último decreto. O agente de teste leva Lia e Bento, recruta Íris assim que possível, compra melhorias, investe pontos e envia comandos ao motor. Uma derrota ou um posto acima de 240 segundos interrompe o teste. Os índices de classe vão de 0 a 8 na ordem abaixo.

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


### Validação adicional

Execute `node routes.cjs` para validar 120 ordens de decretos, migração dos pontos de progresso, habilidades, vínculos e ordens. O teste de rotas avança os postos diretamente para conferir as transições. Execute `python world_test.py` para testar as viagens em três resoluções no navegador. Use `python endurance.py 120` para percorrer o jogo em tempo real durante 120 segundos.

O comando `node matrix.cjs` executa campanhas completas com 54 combinações de classe, técnica e formação. Gera registros JSONL. O tempo é do motor, com um agente seguindo uma estratégia fixa. A duração varia conforme as escolhas e a habilidade do jogador.

O comando `python pilot_test.py 54` executa 54 encontros em tempo real, alternando personagens, cenários e resoluções. O teste prepara equipamentos e habilidades para isolar o comportamento da assistência. Uma derrota é um resultado de jogo e fica separada de erros técnicos.

Os arquivos world.js, house.js e media.js cuidam dos campos, do mapa, da casa, da abertura e do áudio. A arte e as faixas foram criadas para o projeto com ferramentas generativas. Os arquivos privados de continuação do áudio ficam fora do repositório.
