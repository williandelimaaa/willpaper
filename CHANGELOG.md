# Changelog

Este projeto segue [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.1]

### Cores

- **Degradê com várias cores** (Linear e Radial) no menu de cores usado em todo o Willpaper: uma barra de degradê (como no Adobe Fireworks) onde se clica para criar uma cor, se arrasta para mudar onde ela fica e se arrasta para baixo para tirar. Cada cor tem posição e opacidade próprias, e as pontas podem começar depois do início e terminar antes do fim (quina dura, esmaecer longo ou curto).
- O botão da cor transparente ficou menor.
- Os menus de cor da barra de tarefas que ainda eram só de cor sólida (Sombra interna, Sombra externa, Luz do ícone e Fluxo líquido) agora são iguais aos outros, com degradê de várias cores. No Fluxo líquido o reflexo leva a cor do trecho da barra por onde passa.
- O **Brilho** ("Brilho passando") agora mostra a cor escolhida também sobre peças claras (antes a luz somava até virar branco e a cor sumia).

### Barra de tarefas

- O **quadrado de seleção** que o Windows mostra atrás do ícone ao passar o mouse virou uma opção nos Efeitos (ligada por padrão); ele se desliga sozinho ao ligar a Ampliação em onda, e vice-versa.
- A janela agora se chama **Editor de barra de tarefas**.
- A prévia da barra de tarefas Original aparece assim que um wallpaper é aberto no editor (antes só depois de mudar o tipo da barra).

### Editores

- **Máscara**: o Pincel pode ficar bem mais fino (até 1 pixel) e os botões Limpar, Cancelar e Aplicar ficam sempre fixos embaixo da janela.
- O quadro de enquadramento do monitor (Editor de Wallpaper, Multitela e Panorama), com a etiqueta do monitor, fica bem transparente e só aparece normal com o mouse em cima ou ao arrastar/redimensionar.
- No zoom, o clique direito (afastar) troca a lupa de + para − só no instante do clique.

### Galeria

- As miniaturas da galeria agora mostram também as **imagens e textos adicionados** ao wallpaper, na mesma posição, tamanho, giro e estilo do Editor de Wallpaper (atrás ou na frente do relógio). A miniatura se atualiza ao sair do editor.
- **Nas miniaturas da galeria, nenhuma imagem cobre a barra de tarefas** (de baixo para cima: wallpaper, imagens atrás e na frente, barra, relógio), igual à foto do .wptheme.
- **Seleção por arrasto**: ao arrastar o retângulo de seleção até a borda de cima ou de baixo (ou para fora da janela), a galeria rola sozinha, mais rápido quanto mais longe da borda, e a seleção continua crescendo; dá para selecionar tudo de uma vez.

### Tour

- **Textos do tour (passos e cartões dos botões) bem mais curtos e simples**: dizem o que cada coisa faz, sem passo a passo de cliques e atalhos, e sempre com a palavra "imagem" (nunca "foto"). Em PT e EN.
- **Cartões do primeiro clique nos botões do editor** (Zoom, Máscara, Texto, Imagem, Relógio, Barra, Cor, Ambiente, Multitela/Panorama e Definir wallpaper): no primeiro clique a ferramenta só mostra o cartão e a ação acontece depois de "Entendi" (antes a janela da ferramenta podia abrir na frente do cartão). Dos cliques seguintes em diante funciona direto. Esc ou clique fora fecham o cartão sem fazer a ação.

### Arquivos .wptheme

- **Miniatura no Windows**: o arquivo de tema agora leva dentro a miniatura completa do Willpaper (wallpaper, relógio, imagens adicionadas e barra de tarefas) dentro de um contorno grosso com o degradê do Willpaper (sem nenhuma linha entre o contorno e a foto) e o ícone no canto de baixo à direita, encostado no canto (pode ficar por cima da barra de tarefas); os cantos de fora são transparentes. O Explorer a exibe no lugar do ícone branco (a pequena `WpThumb.dll`, instalada junto, só lê o final do arquivo). A imagem é feita na hora de exportar, tema a tema, com a barra de andamento mostrando o nome de cada um (a janela continua respondendo mesmo ao exportar dezenas de temas de uma vez); **todo tema sai com a miniatura estilizada**: se a captura completa demorar (mais de 12 segundos) ou falhar, o Willpaper tenta de novo com mais calma e, por último, usa a foto do wallpaper no mesmo contorno com o ícone (o aviso conta quantos saíram só com a foto); sem nenhuma das duas o tema não é exportado. O Rust também recusa gravar um tema sem a miniatura estilizada. O que acontece em cada tema fica no registro (`clock.log`, linhas "interface:"). Temas exportados antes desta versão não têm miniatura: é só exportar de novo. Se a DLL não puder ser compilada, o Willpaper funciona igual, só sem a miniatura.
- **Miniatura do .wptheme com as imagens adicionadas**: as imagens/PNG/JPG colocadas no wallpaper (atrás ou na frente) voltam a aparecer na miniatura do tema, nos seus lugares. Antes, as imagens grandes eram reduzidas num canvas "contaminado" (a imagem vem de outro endereço do app) e a conversão falhava em silêncio, deixando o espaço vazio. Agora o arquivo é lido e reduzido sem esse problema (e, se algo falhar, a imagem vai inteira em vez de faltar).
- **Ordem das camadas na miniatura do .wptheme** (de baixo para cima): wallpaper, imagens adicionadas (atrás e na frente), barra de tarefas, relógio e o ícone do Willpaper por último. Nenhuma imagem cobre mais a barra de tarefas na miniatura do tema.
- **Relógio sempre por cima nas miniaturas**: na galeria e na miniatura do .wptheme o relógio fica acima de tudo (imagens da frente, barra de tarefas). No editor nada muda.
- **O relógio nunca mais falta na miniatura do .wptheme**: a foto do relógio é desenhada pelo programa e às vezes chegava depois do momento em que o Willpaper fotografava a miniatura (temas com fontes pesadas saíam sem relógio). Agora o Willpaper espera o relógio (e o vidro da barra de tarefas, no estilo Vidro, que também vem depois) ficar pronto antes de fotografar; se ele não chegar, tenta de novo com mais calma (o que acontece fica no `clock.log`). Temas exportados antes desta correção precisam ser exportados de novo.
- **Exportar e importar vários temas ficou bem mais rápido** (sem perder nada do que o tema leva): a miniatura copia só o estilo que difere do padrão (o resultado é pixel a pixel o mesmo, com ~10x menos texto), a espera pela miniatura não é mais prolongada pelas animações da barra e do relógio, o Rust grava um tema enquanto a interface já fotografa o próximo, a lista de fontes do registro é lida uma vez e guardada por 30 s, e a importação confere só o cabeçalho das imagens (formato e tamanho) em vez de abrir cada camada inteira.
- **Ícone e duplo clique**: os arquivos `.wptheme` ganham o ícone do Willpaper e abrem com duplo clique; o tema entra na galeria como se tivesse sido solto lá (com o programa aberto ou fechado). O registro é só do usuário (sem administrador) e o desinstalador apaga.

### Temas de exemplo (instalador)

- Na janelinha de **importar**, o nome do tema aparece **uma vez só** (antes aparecia o nome do arquivo com `.wptheme` e logo depois o nome do tema, repetido).
- O instalador traz os **temas de exemplo** (a pasta `Willpaper Arquivos\Temas Demo`, todos os `.wptheme` que estiverem lá na hora de gerar o instalador) na pasta `demo` do programa. Na **primeira abertura** (galeria vazia) eles entram sozinhos na galeria, com uma janelinha de andamento no estilo do Willpaper, e **os arquivos são apagados** da pasta do programa logo depois: os temas não ocupam espaço duas vezes. Quem já tem wallpapers (atualização) vê uma pergunta única, "Instalar os temas de exemplo?" com Sim ou Não (se disser Não, os arquivos também são apagados e a pergunta não volta).
- **Sem aviso de reinício**: as fontes dos temas de exemplo são instaladas (só as que o PC ainda não tem) **antes** da janela principal existir, então o navegador embutido já as enxerga. Só os trechos das fontes são lidos de cada arquivo (nunca o arquivo inteiro). Se mesmo assim alguma fonte precisar, o aviso de reiniciar de sempre aparece.
- Se algo falhar, o programa abre do mesmo jeito: os temas que não entraram ficam para a próxima abertura (até 3 tentativas) e o que falhou é anotado no registro (`clock.log`).
- O instalador passa a usar compressão `zlib` (as imagens dos temas já são comprimidas; LZMA só deixaria o instalador mais lento sem ganhar tamanho).
- Os créditos e as licenças ficam **só no arquivo `LICENSES.txt`**, instalado na pasta do programa (créditos das imagens, as 19 fontes dos temas de exemplo com autor e licença, e o texto completo da SIL Open Font License 1.1 e da Apache 2.0). Não há janela dentro do Willpaper para isso. O arquivo também está na raiz do projeto.

### Área de trabalho

- **Ícones** (Configurações, abaixo de Miniatura): **Padrão** (como sempre foi), **Por cima** (o Willpaper copia o desenho real de cada ícone e do nome (com a sombra do texto, a setinha do atalho e o realce de seleção) e o coloca, pixel a pixel, por cima de tudo o que desenha sobre o wallpaper: imagens, textos, relógio, máscaras, efeitos do Ambiente e imagens animadas; nada cobre os ícones) e **Ocultar** (esconde os ícones como o Windows, em Exibir > Mostrar ícones da área de trabalho). Com os ícones ocultos nada é desenhado. A leitura é leve (uma pergunta barata a cada 150 ms; a lista só é lida de novo quando o mouse muda de ícone, num clique ou a cada 1,2 s ou mais devagar; parada no Modo Jogo/Economia).

### Editores (imagens)

- A seleção de uma imagem contorna só a parte visível (não o transparente) e o clique passa pela parte transparente para o que está embaixo.
- Imagens podem ir até 1000% de tamanho (60.000 px de largura sem efeito/animação) e o tamanho é ajustado a partir do centro da parte visível.
- Corrigido: ao aumentar muito uma imagem no editor, ela subia em relação ao contorno da seleção (uma regra de altura máxima das miniaturas valia também para as imagens das camadas).

### Correções

- Fechar pela bandeja e reiniciar agora terminam o programa de forma direta depois de reiniciar o Explorer, evitando o travamento/erro ao fechar. O registro da execução anterior fica guardado em `startup.anterior.log`.

## [1.0.0]

Primeira versão de lançamento do Willpaper.

### Galeria e wallpapers

- Galeria com miniaturas otimizadas (imagens 4K sem travar), seleção individual, múltipla e por retângulo, e reorganização por arrastar.
- Adicionar imagens e GIFs animados pelo seletor de arquivos, por arrastar e soltar ou colando do navegador; o Willpaper guarda uma cópia interna e nunca apaga os originais.
- Slideshow com intervalo configurável, ordem sequencial ou aleatória e troca de wallpaper com fade; bandeja do sistema (Abrir, Pausar/retomar, Próxima, Sair) e início opcional com o Windows.
- Vários monitores: Multitela (um wallpaper por tela, com enquadramento) e Panorama (uma imagem esticada por todas as telas).
- Copiar, colar, exportar e importar wallpapers completos (arquivo `.wptheme`, com imagem, relógio, textos, camadas, barra de tarefas e fontes).

### Editor de Wallpaper

- Editores de **Relógio** (hora e data), **Texto**, **Imagem**, **Máscara** e **Barra de Tarefas**, cada um em sua própria janela, com abas Estilo, Efeito e Animação, copiar e colar, desfazer e refazer, botão direito e zoom.
- **Máscara** com Varinha Mágica e vários tipos, para colocar relógio, texto e imagens atrás de partes da foto.
- Efeitos com tipos, cores, escala de 1 a 100 e animações, com o mesmo padrão em todos os editores.
- **Paralaxe**: a foto de fundo, o relógio e as camadas se movem com profundidade.
- Painel de **Desempenho** com limite de quadros por segundo e gráficos.

### Ambiente

- Editor de Ambiente com dezenas de efeitos de clima, flutuantes, céu, luz, tecnologia e distorção (chuva, neve, vagalumes, pássaros, borboletas, névoa e muitos outros), cada um com tipos, direção (seletor circular), reação ao mouse, ao PC, à Internet e ao som, horário programado e combinações prontas.
- Imagem própria (PNG) nos efeitos, com tamanho e cores ajustáveis.

### Barra de tarefas

- Aparência nativa da barra do Windows 11: Original, Transparente (Clear) e Desfoque (Blur), com prévia nas miniaturas e efeitos próprios.

### Jogos e economia

- **Game Mode**: pausa o Willpaper automaticamente quando há um jogo em tela cheia, respeitando o desempenho do jogo.
- **Modo Economia** e uso reduzido do processador, com pausas configuráveis.

### Interface

- Tema claro e escuro; interface em Português (Brasil) e English, com troca imediata.
- Janela principal e editores com cantos arredondados, animações suaves da interface (podem ser desligadas em Configurações) e identidade visual própria.
- Tour de boas-vindas animado e cartões de dica no primeiro uso dos botões dos editores ("Rever" nas Configurações).
- Atualização manual por arquivo `.wpupdate`, com conferência de integridade.

### Segurança e privacidade

- O Willpaper funciona no seu computador e não envia dados pessoais, imagens ou informações de uso para a internet.
- O acesso do aplicativo a arquivos é restrito à própria pasta de dados do Willpaper.
