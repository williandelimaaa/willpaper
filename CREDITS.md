# Créditos e licenças de terceiros / Credits and third-party licenses

O **Willpaper** é feito por **Willian de Lima** (© 2026) e distribuído gratuitamente sob a licença de uso que está em [LICENSE](LICENSE).
Ele só existe graças a projetos livres de outras pessoas. Este arquivo lista todos eles e diz sob qual licença cada um é usado.
Todos permitem uso comercial e redistribuição, sem royalties, desde que os avisos de licença sejam mantidos.

*Willpaper is made by Willian de Lima (© 2026) and distributed free of charge under the license in [LICENSE](LICENSE). It is built on free
software by many other people; each project is listed below with its license. All of them allow commercial use and
redistribution, as long as the license notices are kept.*

---

## 1. Estrutura do aplicativo / Application framework

| Componente | Para que serve | Licença | Autor / origem |
|---|---|---|---|
| **Tauri** 2 (`tauri`, `tauri-build`, `tauri-utils`, `tauri-runtime`…) | Estrutura do aplicativo de janela (Rust + web) | Apache-2.0 **ou** MIT | Tauri Programme / The Commons Conservancy — https://tauri.app |
| **tauri-plugin-dialog** | Janelas "abrir arquivo" | Apache-2.0 **ou** MIT | Tauri Programme |
| **tauri-plugin-autostart** | "Iniciar com o Windows" | Apache-2.0 **ou** MIT | Tauri Programme |
| **tauri-plugin-single-instance** | Só uma cópia do Willpaper aberta | Apache-2.0 **ou** MIT | Tauri Programme |
| **tao**, **wry**, **muda**, **tray-icon** | Janelas, navegador embutido, menus e ícone da bandeja | Apache-2.0 **ou** MIT | Tauri Programme |
| **webview2-com** | Ligação com o WebView2 | MIT | Wravery / Tauri |
| **Microsoft Edge WebView2 Runtime** | Motor que desenha a interface | Licença da Microsoft (não vai dentro do Willpaper: já vem no Windows 11 ou é baixado pelo instalador, conforme os termos da Microsoft) | Microsoft |

## 2. Interface (JavaScript) / User interface

| Componente | Licença | Autor |
|---|---|---|
| **React** 18 e **React DOM** | MIT | Meta Platforms, Inc. e colaboradores |
| **scheduler** | MIT | Meta Platforms, Inc. |
| **loose-envify**, **js-tokens** | MIT | Andres Suarez; Simon Lydell |
| **@tauri-apps/api** | Apache-2.0 **ou** MIT | Tauri Programme |
| **@tauri-apps/plugin-dialog**, **@tauri-apps/plugin-autostart** | MIT **ou** Apache-2.0 | Tauri Programme |

Só para construir o programa (não vão dentro do instalador): Vite (MIT), TypeScript (Apache-2.0), @vitejs/plugin-react (MIT),
esbuild (MIT), Rollup (MIT), Babel (MIT) e outras ferramentas de desenvolvimento.

## 3. Motor (Rust) / Engine

| Componente | Para que serve | Licença | Autor / origem |
|---|---|---|---|
| **serde**, **serde_json** | Ler e gravar configurações | MIT **ou** Apache-2.0 | David Tolnay e Erick Tryzelaar |
| **image** (com os decodificadores PNG, JPEG, WebP, GIF e BMP) | Abrir imagens e gerar miniaturas | MIT **ou** Apache-2.0 | image-rs |
| **sha2** | Confere a integridade dos pacotes do atualizador manual | MIT **ou** Apache-2.0 | RustCrypto — https://github.com/RustCrypto/hashes |

O Rust traz, por baixo, algumas centenas de pequenas bibliotecas de apoio (a lista exata está em `src-tauri/Cargo.lock`).
Todas as que entram na versão para Windows usam licenças livres e permissivas: **MIT, Apache-2.0, BSD, Zlib, ISC, Unicode** e
**MPL-2.0**. A MPL-2.0 (usada por algumas bibliotecas de leitura de CSS) exige que o código *dessas bibliotecas* continue
disponível; ele é público no https://crates.io e nos repositórios dos autores, e o Willpaper não o modifica.

## 4. Barra de tarefas (C++) / Taskbar (native code)

`TaskbarTap.dll` e `Taskbar3Ctl.exe` são código próprio do Willpaper, escrito em C++/WinRT.

- **C++/WinRT** (cabeçalhos gerados a partir dos metadados do Windows) — MIT — Microsoft.
- **XAML Diagnostics** (`InitializeXamlDiagnosticsEx`) — interface pública e documentada do Windows; `xamlom.h` traz só as
  declarações mínimas dela, escritas a partir da documentação pública.
- Não usa código do TranslucentTB nem de nenhum outro projeto de personalização da barra de tarefas.

## 5. Fontes / Fonts

| Fonte | Onde aparece | Licença |
|---|---|---|
| **Outfit** — © 2021 The Outfit Project Authors | Somente no logotipo "Willpaper" (já desenhado nas imagens do logo e da abertura) | SIL Open Font License 1.1 — texto completo em [Licenses/Outfit-OFL.txt](Licenses/Outfit-OFL.txt) |
| **Segoe UI / Segoe UI Variable** | Texto da interface e relógio padrão | Fonte do Windows. Não vem dentro do Willpaper; é usada a que já está no PC |

Os **20 temas de exemplo** que vêm no instalador (arquivos `.wptheme`) levam junto 19 fontes livres: Amatic SC, Bebas Neue, Caveat,
Comfortaa, Cormorant Garamond, Exo 2, Monoton, Noto Serif JP, Orbitron, Pacifico, Playfair Display SC, Poppins, Quicksand, Raleway,
Righteous, Shippori Mincho, Space Grotesk, Syncopate e Work Sans. Cada uma tem a sua licença (SIL Open Font License 1.1 ou
Apache 2.0); o autor e a licença de cada fonte, com o texto completo das licenças, estão em [LICENSES.txt](LICENSES.txt) (também
instalado na pasta do programa). Fora esses temas, o Willpaper não inclui nenhuma outra fonte. As fontes que a pessoa escolhe
para o relógio e os textos são as que ela mesma instalou no PC; o direito de usá-las é dela (veja o aviso sobre temas na seção 7).

## 6. Imagens, ícones e animações / Images, icons and animations

O ícone, o logotipo, a tela de abertura, as imagens do instalador, as animações do tutorial e todos os efeitos visuais são criação
do próprio Willpaper. Os efeitos (chuva, neve, brilho, vidro, paralaxe etc.) são programas próprios, desenhados pelo Willpaper;
não foram copiados de outros projetos. As imagens de wallpaper que a pessoa adiciona continuam sendo de quem as criou, e o
Willpaper nunca as apaga nem as envia para a internet. As imagens dos 20 temas de exemplo que vêm no instalador foram geradas
com o Claude (Anthropic) e editadas por Willian de Lima; elas fazem parte do Willpaper e podem ser usadas dentro dele (detalhes
em [LICENSES.txt](LICENSES.txt)).

## 7. Aviso para quem compartilha temas (.wptheme)

Um arquivo `.wptheme` leva junto a imagem do wallpaper e as **fontes que a pessoa instalou por conta própria**. Antes de
compartilhar um tema publicamente, confira se você tem o direito de redistribuir **as imagens** e **as fontes** que ele contém
(muitas fontes de sites gratuitos são "só para uso pessoal"). O Willpaper não verifica isso.

## 8. Instalador / Installer

O instalador é gerado com o **NSIS** (licença zlib/libpng, Julian Smart e colaboradores) por meio do Tauri.

---

## Texto das licenças / License texts

- Apache License 2.0: [Licenses/Apache-2.0.txt](Licenses/Apache-2.0.txt)
- SIL Open Font License 1.1 (Outfit): [Licenses/Outfit-OFL.txt](Licenses/Outfit-OFL.txt)
- MIT: modelo em [Licenses/MIT.txt](Licenses/MIT.txt) (vale para os projetos MIT acima, cada um com o direito autoral dos
  seus próprios autores, que consta no pacote original de cada um).

*This list was put together by reading the project's dependency files (`package-lock.json`, `Cargo.toml`, `Cargo.lock`) and
sources. For the full per-crate notices of the Rust libraries, a tool such as `cargo-about` can generate them from
`src-tauri/Cargo.lock`.*
