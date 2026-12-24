# jogo-livre • As Seis Marés

![Um farol sobre o vale de Valverde](assets/images/cover.webp)

Uma onda parou a um palmo da sua janela. Você acordou com uma lâmpada na mão e uma carta escrita com sal. Para descobrir quem a escreveu, atravesse seis reinos e decida quem vai pagar pela próxima maré.

RPG de ação 3D com câmera inclinada em português para um jogador. O grupo tem um herói e até três aliados controlados pelo jogo. Funciona offline, sem servidor de contas ou instalação de dependências para jogar.

## Cidades a pé

No prólogo ou no acampamento, escolha **Entrar na cidade**. Quem já salvou pode usar **Ir à cidade** na abertura. Use WASD, setas ou toque no chão. Toque em um morador para caminhar até ele e conversar. Com o teclado, chegue perto e pressione F para conversar ou escolher a primeira resposta. Esc fecha a conversa.

- **!** marca pedidos disponíveis. Cada cidade tem uma entrega, uma busca e três lampiões para acender em uma missão. A recompensa por pedido é de 45 moedas e duas fichas. O progresso fica no save.
- Toque no botão dourado para andar até o próximo destino. A trilha aponta a direção. O botão **Câmera** alterna a distância.
- **Aliados** leva a Lia e Bento se ainda não foram recrutados. A banca junto ao palácio vende ervas. **Doca** leva à barqueira, **Campo** à exploração e **Campanha** ao guarda do próximo posto. Aurora depende de cinco decretos.
- O combate começa com a câmera próxima por padrão. **Ver tudo** mostra a arena completa. Nos dispositivos sem WebGL a praça usa uma representação simplificada.

Execute `python tests/browser/city_test.py` para verificar a retomada da entrega, a viagem e os 18 pedidos. O teste simula a caminhada na primeira história e aciona as interações diretamente nas demais.

## Como continuar
Abra **Jornada**. O painel acima das abas indica o posto atual e o que fazer. **Terminar missão com Auto** joga até o fim da missão atual, sem usar ervas automaticamente. Use **Ordens** para autorizar até três curas. Se já venceu quatro postos em Valverde, vá direto à Muralha.

| Posto inicial | Objetivo além das ondas |
| --- | --- |
| 1 | Aproxime-se e segure Atacar para destruir cada cristal roxo. |
| 2 | Entre nos três círculos SOS. |
| 3 | Derrote as patrulhas. |
| 4 | Mantenha cada círculo livre de inimigos por cinco segundos. |
| 5 | Ative os selos em ordem, do 1 ao 3. |
| 6 | Enfrente o comandante na última onda. |

O caminho dourado leva ao próximo objetivo. Para trocar de aparelho ou de arquivo, exporte o save em **Opções** antes de fechar a versão antiga. Importe a partida na versão nova. Acesso ao armazenamento local pode variar entre navegadores e arquivos.

## Como jogar

Baixe o [ZIP do repositório](https://github.com/Vitorcostalv/jogo-livre/archive/refs/heads/main.zip), extraia todos os arquivos juntos e abra `index.html` no navegador. Para gerar um HTML portátil com as imagens incorporadas, use `npm run build`. Também é possível servir a pasta com `python -m http.server 8080` e abrir [localhost](http://localhost:8080).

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

No celular, arraste o controle circular com uma mão e pressione as ações com a outra. Em telas verticais de até 640 pixels de largura e pelo menos 650 de altura, a câmera acompanha o personagem. Use **Ver tudo** para reenquadrar a arena e **Aproximar** para voltar. No radar, o branco indica sua posição, o amarelo marca objetivos e o vermelho indica adversários. A tela de opções também explica os comandos.

### Mundo e progressão

- Há 36 capítulos, cada um com seis missões e uma descoberta por missão. Cada missão tem seis postos com mapas gerados por semente. A primeira tem três ondas por posto. Nas demais, há seis ondas nos postos comuns e nove nos postos com travessia. A cada três ondas, quando chegam reforços, o grupo se recupera parcialmente e o objetivo pode mudar.
- Os seis tipos de objetivo reaparecem com combinações de terreno, tropas, perigos regionais e comandantes. Destrua cristais, liberte cativos, mantenha círculos livres de adversários, enfrente patrulhas, ative selos na ordem ou derrote a guarda. Os seis decretos dos palácios mudam o epílogo.
- Há nove classes, dois ramos de talentos por classe, 24 aliados com histórias próprias e 15 romances. Leve um aliado para ganhar vínculo, converse no acampamento e complete as três cenas. Existem encontros aos 8, 12 e 16 pontos de vínculo, com gastos de ervas. O desfecho pessoal aparece aos 25. Depois de três encontros e com uma casa mobiliada comprada por 680 de ouro, é possível casar.
- Entre na casa e caminhe até a cama, a estante, a mesa, a lareira ou o baú. O cônjuge circula pelo cômodo e há um gato. O baú troca a decoração. Descansar aumenta a vida por três postos ou seis com o cônjuge. O ciclo de luz, a caça de lebres pelos lobos e a regeneração das plantas afetam os campos. Cada reino guarda suas populações durante a partida.
- Em **Partidas** escolha um dos três espaços. O primeiro mantém a chave de salvamento da versão original. Você pode copiar uma partida para testar decisões diferentes. A exportação e a importação usam o espaço selecionado.
- A partida é salva no armazenamento do navegador ao completar um posto e ao fazer alterações no acampamento. Fechar no meio da batalha reinicia aquele posto. Antes de trocar de navegador, mover o arquivo, limpar os dados ou iniciar outra jornada, use **Opções → Exportar partida**. Importe o JSON na tela inicial.

## Edição Marés Livres

Abra o **Mapa** para viajar livremente entre os cinco primeiros reinos. Cada um guarda sua posição na campanha. Aurora fica disponível depois de resolver os cinco decretos. É possível explorar novamente territórios já concluídos. Saves da primeira versão são migrados na leitura.

- **Explorar** permite caminhar pelo campo com as teclas ou tocar no destino. Procure os viajantes verdes no minimapa. Use F ou Interagir junto deles para recrutar os nove novos personagens. A pousada, a fonte, os mensageiros e as relíquias ficam nos campos.
- **Ordens** define a formação dos aliados e permite enviar reservas para buscar ervas, fazer escolta ou treinar. Quem está em tarefa retorna após três postos.
- **Notícias** acompanha a caravana, as propostas dos moradores e as entregas. Cada posto avança os pedidos de ajuda. Se o grupo não responder, os moradores agem. As escolhas mudam a vegetação, os recursos e o prestígio. A caravana e o prestígio local reduzem os preços.
- **Auto** comanda o herói até o fim do posto. A movimentação manual tem prioridade. O piloto preserva as ervas e as decisões de história. Para avançar automaticamente entre postos, abra **Ordens** e selecione **Marchar**. Escolha cura manual ou até três usos automáticos de ervas abaixo de 35% de vida. A marcha termina na conclusão da missão, na derrota ou ao desligar Auto. A pausa de apresentação do soberano precisa ser confirmada.
- Um porta-escudo reduz o dano recebido pelos inimigos no círculo azul. Imobilize o guarda ou apare seu golpe. A tecelã de ecos chama uma cópia se não for interrompida, e a artilheira dispara em linha.
- **Talentos** permite escolher entre duas técnicas adicionais por classe. Para aparar, use G nos 420 ms anteriores ao impacto. Um aparo correto reduz a recarga da habilidade de R. O quarto golpe de uma sequência recebe bônus.
- A abertura pode ser pulada ou revista pelo menu. A reprodução de áudio começa após uma interação. Há trilhas instrumentais para a jornada, as explorações e o lar. Ajuste o volume em Opções.

### Planos de travessia e pistas de aliados

Em **Jornada** escolha o plano da companhia para a travessia das ondas 4 a 6. Há 323 travessias na campanha completa, no posto 6 a partir da segunda missão e no posto 3 das missões pares de cada capítulo. O plano pode mudar entre postos. Há um pedido por capítulo e um retorno por região no epílogo, conforme a escolha mais usada. Em caso de empate prevalece a escolta.

- **Conduzir a caravana** pede que você leve o carro a três abrigos em ordem. Siga a linha dourada e espere a carroça nos círculos. As paradas recuperam vida e a vitória dá duas ervas e um ponto de prestígio.
- **Sabotar os faróis** pede a destruição dos três cristais. Cada explosão paralisa e fere adversários próximos. A vitória acrescenta 32 de ouro.

Em **Grupo**, leve um aliado na equipe e escolha **Seguir pista**. Cada um dos 24 aliados tem duas pistas no mapa, assinaladas em rosa. O segundo encontro oferece duas escolhas permanentes. Amparo cura o herói em 18% da vida máxima quando sua vida fica abaixo de 40%. Ímpeto acelera os ataques durante quatro segundos quando há um chefe. Cada aliado que estiver de pé pode ajudar uma vez por luta. Ganhe ainda cinco fichas e três pontos de vínculo por trilha.

### Roleta das Marés

Abra **Roleta** no acampamento. Você recebe 20 fichas iniciais, inclusive ao importar um save anterior ao astrolábio. Cada giro custa 5 fichas. Ganhe uma por posto, mais quatro na conclusão de cada missão e três por baú de campo. Também há fichas nas lojas, nos contratos e nas caçadas. Tudo funciona offline, sem compra com dinheiro real.

| Categoria | Chance inicial por giro | Prêmios |
| --- | ---: | --- |
| Personagem | 15% | Zaira, Bram, Ayla, Kiran, Mina e Dante |
| Habilidade | 15% | Seis poderes para o atalho R |
| Item único | 25% | Doze peças, até duas equipadas |
| Ouro | 25% | 120 moedas |
| Ervas | 20% | 7 unidades |

A tela exibe a chance atual antes de girar. Cada exclusivo sai uma única vez. Quando uma categoria esgota, seu peso passa às outras categorias exclusivas proporcionalmente. Dentro de cada categoria os prêmios restantes são equiprováveis. Após três giros comuns seguidos, o próximo sempre traz um exclusivo. Após nove giros sem personagem, o próximo traz um personagem se ainda restar algum. A roleta fecha ao obter os 24 exclusivos. O jogo registra o prêmio antes de animar a roda.

Os viajantes ficam em **Grupo**, inclusive quando a equipe está cheia. Em **Coleção**, equipe as peças e escolha um poder. Escolher uma técnica de classe em **Talentos** volta a usá-la em R.

### Exploração, comércio e caçadas

Toque nos pontos do minimapa para caminhar até eles. Marcadores roxos levam a seis salas de espelhos com um talismã por reino. Nos azuis há duas lojas por região. Compre ervas e misturas na botica ou aprimore equipamento e compre fichas na segunda loja. A última oferta de cada banca volta após três postos. A mistura preparada é consumida ao iniciar a luta, inclusive em caso de retirada.

O marcador vermelho leva à fera local. O mapa também permite iniciar uma caçada. São três ondas, com seis espécies de adversários e um chefe que muda de comportamento ao perder metade da vida. A primeira vitória rende 15 fichas, 200 de ouro e cinco de prestígio. Repetir rende três fichas e 45 de ouro, sem alterar o posto da história.

**Bestiário** registra 33 tipos de inimigo e paga um contrato por entrada. Abates de versões anteriores não entram na contagem. Vencer duas feras vizinhas libera a luta contra a dupla, com 25 fichas e 350 de ouro pela primeira vitória. Há seis pares, incluindo Hélion e Galhardo. Acesse o quadro para receber os prêmios.

## Testes

Consulte [TESTES.md](docs/TESTES.md) para os tempos das 36 campanhas simuladas, o método e os limites dos resultados. Para testar a introdução, o recrutamento, os quatro giros iniciais e os seis postos com as nove classes sem preparar o save, execute `python tests/browser/first_mission.py 9`.

```sh
node tests/engine/test.cjs
node tests/engine/test.cjs --full
CLASS=2 DT=0.016666666666666666 node tests/engine/test.cjs --full
```

O primeiro comando verifica regras e joga doze postos. O modo completo executa a simulação de combate até o último decreto. O agente de teste leva Lia e Bento, recruta Íris assim que possível, compra melhorias, investe pontos e envia comandos ao motor. Uma derrota ou um posto acima de 330 segundos interrompe o teste. Os índices de classe vão de 0 a 8 na ordem abaixo.

Para os testes de interface com Python e Playwright, execute os comandos abaixo. A variável opcional `CHROMIUM` aponta para um executável local. A variável `GAME` permite testar o HTML portátil.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser/smoke.py
```

O teste de interface usa resoluções de computador e celular, verifica navegação, combate, pausa, salvamento, exportação e importação. Para atingir casamento e epílogo rapidamente, prepara dados de vínculo, dinheiro e progresso e finaliza a última onda por script. O percurso integral pelo combate é testado separadamente no Node.

## Estrutura

- `src/render` desenha o combate, os campos e a casa em Three.js. O movimento é no chão. Sem WebGL, o navegador usa a versão em Canvas 2D.
- `src/game` reúne regras, progressão, mundo, caçadas e sistemas de jogo.
- `src/ui` contém interface, controles, áudio e vídeo. O mapa geral, os menus e a abertura usam ilustrações 2D.
- `src/content` contém a história e os dados dos personagens.
- `assets/images` e `assets/audio` guardam os recursos locais.
- `vendor/three` contém Three.js r160 e sua licença MIT. Não depende de CDN.
- `scripts/build.cjs` gera `dist/As-Seis-Mares-3D.html`.
- `npm test` roda os testes principais do motor. Em `tests/browser`, os testes usam Python e Playwright com Chromium. Execute a partir da raiz. A variável GAME aceita o caminho para a versão portátil.

### Validação adicional

Execute `node tests/engine/routes.cjs` para validar 120 ordens de decretos, migração dos pontos de progresso, habilidades, vínculos e ordens. O teste de rotas avança os postos diretamente para conferir as transições. Execute `python tests/browser/world_test.py` para testar as viagens em três resoluções no navegador. Use `python tests/browser/endurance.py 120` para percorrer o jogo em tempo real durante 120 segundos.

O comando `node tests/engine/matrix.cjs` executa campanhas completas com 54 combinações de classe, técnica e formação. Gera registros JSONL. O tempo é do motor, com um agente seguindo uma estratégia fixa. A duração varia conforme as escolhas e a habilidade do jogador.

O comando `python tests/browser/pilot_test.py 54` executa 54 encontros em tempo real, alternando personagens, cenários e resoluções. O teste prepara equipamentos e habilidades para isolar o comportamento da assistência. Uma derrota é um resultado de jogo e fica separada de erros técnicos.

Os arquivos world.js, house.js e media.js cuidam dos campos, do mapa, da casa, da abertura e do áudio. A arte e as faixas foram criadas para o projeto com ferramentas generativas. Os arquivos privados de continuação do áudio ficam fora do repositório.

### Roleta, lojas e feras

- `node tests/engine/fortune_test.cjs` mede 100 mil giros iniciais com semente fixa e verifica 500 coleções completas, os limites de gastos e as garantias.
- `node tests/engine/hunts_test.cjs` testa estoque, misturas, recompensas e as nove classes nas seis caçadas e nas seis duplas com um grupo evoluído.
- `python tests/browser/market_test.py` testa compras, animação, persistência, cliques repetidos, limite de equipamentos e conclusão da coleção em três tamanhos de tela.
- `python tests/browser/hunt_test.py 54` usa o botão Auto no navegador. Defina `DUO=1` para os combates em dupla.
- `PRIZES=1 node tests/engine/matrix.cjs premios.jsonl` testa 54 campanhas com giros, equipando o sabre e o olho da águia assim que saírem e uma das seis habilidades sorteadas. Use um arquivo de saída novo, pois o script acrescenta linhas. A opção `SHARD=1` ou `SHARD=2` executa uma metade por vez.

### Testes de campanha e salvamento

- `PRIZES=1 SIEGES=1 node tests/engine/matrix.cjs travessias.jsonl` testa as nove classes em cada plano. Com `PERKS=1`, equipa também as recompensas pessoais de Lia, Bento e Íris e troca os poderes procurados na roleta.
- `python tests/browser/siege_test.py 18` alterna escolta e sabotagem nos seis reinos. `python tests/browser/march_test.py 6` testa a marcha em uma missão por reino, reduzindo a vida no início de cada posto para testar o limite de cura.
- `python tests/browser/trails_test.py 48` percorre as duas escolhas de cada aliado pelo minimapa com equipe preparada. `python tests/browser/camera_test.py` testa toque, foco e rotação de tela. `python tests/browser/slots_test.py` testa separação de saves e cancelamento de cópia.

## Livros e conquistas

Na aba **Livros**, vá direto à banca que vende o manual. Há um por loja, totalizando 12 volumes entre 45 e 550 de ouro. A compra ensina a habilidade permanentemente. Equipe um volume por vez e use **F** em combate ou o botão violeta no celular. A recarga é independente de R. No campo e em casa, F continua sendo o comando de interação.

As 24 conquistas liberam títulos. Escolha um em **Conquistas** para receber o bônus indicado. Seis delas também ensinam livros lendários automaticamente.

| Livro | Como aprender |
| --- | --- |
| Tempo roubado | Aparar cinco golpes |
| Poço de estrelas | Resolver três ruínas |
| Rugido ancestral | Vencer uma caçada individual |
| Pacto dos dois | Vencer uma caçada em dupla |
| Fio da vida | Concluir três trilhas pessoais |
| Maré absoluta | Resolver os seis decretos |

Partidas antigas recebem conquistas pelos dados já presentes no save. Aparos, maior sequência e usos de livros começam a contar nesta edição. Use **Opções → Exportar partida** na versão anterior e **Importar partida** na nova.

Os testes adicionais são `node tests/engine/books_test.cjs` e `python tests/browser/books_ui.py`. O relatório de duração em TESTES.md é da edição anterior à inclusão de livros e títulos.
