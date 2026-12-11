# ExpeditOS — portfólio de Expedito Farias de Melo

Portfólio em formato de "sistema operacional" retrô com o tema **Noite no sertão**: céu estrelado com estrela cadente, lua crescente, serra, caatinga, mandacarus e vaga-lumes. Cada seção abre numa janela que dá para arrastar, minimizar e fechar. Ele funciona no computador e no celular, em português e inglês.

O site publicado fica em **https://expeditoz.github.io/portfolio/**. A versão anterior do portfólio está guardada no branch `portfolio-antigo`.

O site é só HTML, CSS e JavaScript, sem build e sem dependências. Isso significa que funciona direto no GitHub Pages: é só enviar os arquivos.

## O que tem

| Janela | Conteúdo |
| --- | --- |
| Sobre mim | Resumo, botões, dados de contato, formação, cursos e idiomas |
| Experiência | Meridas AI, Kodland e CIDITS/IFCE, numa linha do tempo |
| Habilidades | Tecnologias por área, mais o que estou estudando |
| Projetos | Projetos com demo online (ex.: Busca Inteligente em PDFs), cada um com ficha detalhada, link da demo e do código |
| Currículo.pdf | Botões para baixar ou abrir o PDF |
| Contato | Copiar e-mail, LinkedIn, GitHub e formulário |

O site também tem estes recursos:

- **Menu Iniciar** com todos os programas, troca de idioma (PT/EN) e a **versão simples**, que mostra todo o conteúdo numa página corrida (bom para leitores de tela e para quem quer ler rápido).
- **Links diretos**: `#sobre`, `#experiencia`, `#habilidades`, `#projetos`, `#projetos/busca-pdf`, `#curriculo` e `#contato`. Por exemplo, `https://expeditoz.github.io/portfolio/#projetos/busca-pdf` abre direto a Busca Inteligente em PDFs.
- **Tela de boot** de 1,5 s na primeira visita da sessão. Ela não aparece em links diretos nem para quem desativou animações.
- **Celular**: no celular, as janelas abrem em tela cheia e os ícones viram uma grade, como uma tela inicial.
- **Acessibilidade**: dá para navegar por Tab e Enter, a tecla Esc fecha a janela ativa, e as animações são respeitadas (`prefers-reduced-motion`).
- **Sons retrô** ao abrir, fechar e minimizar janelas, gerados pelo navegador (sem arquivos de áudio). Começam desligados; o alto-falante na barra de tarefas liga e desliga, e a escolha fica salva.
- **Compartilhamento**: o link mostra uma prévia no LinkedIn e no WhatsApp, usando `assets/og-image.png`.

## Estrutura

```
index.html              página principal
404.html                volta ao desktop se alguém abrir um endereço errado
.nojekyll               avisa o GitHub Pages para servir os arquivos como estão
robots.txt, sitemap.xml para o Google
css/style.css           todo o visual (cores no topo, em :root)
js/config.js            configurações (URL do formulário, tempo de espera)
js/scene.js             estrelas e vaga-lumes do fundo
js/sound.js             sons retrô (Web Audio)
js/data.js              TODO O CONTEÚDO: perfil, experiências, projetos, habilidades
js/i18n.js              textos fixos da interface em PT e EN
js/os.js                janelas, barra de tarefas, menu Iniciar, idioma, links #
js/apps.js              o que cada janela mostra
js/main.js              boot, janela inicial e versão simples
assets/                 ícones pixel art, foto (avatar.jpg), favicon, imagem de compartilhamento
cv/                     currículo em PDF
apps-script/Code.gs     código do formulário de contato (vai no Google, não no site)
```

## Testar no computador

Dá para abrir o `index.html` com dois cliques. Para testar igual ao GitHub Pages, rode um servidor local na pasta do projeto:

```
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

## Publicar no GitHub Pages

Este repositório (`ExpeditoZ/portfolio`) já está configurado: cada envio para o branch `main` atualiza o site em 1 ou 2 minutos, em `https://expeditoz.github.io/portfolio/`.

Se um dia mudar para o repositório `ExpeditoZ.github.io` (endereço sem `/portfolio/`), troque `https://expeditoz.github.io/portfolio/` por `https://expeditoz.github.io/` em `index.html` (linhas `canonical`, `og:url` e `og:image`), `robots.txt` e `sitemap.xml`, e troque `/portfolio/` por `/` no `404.html`.

## Ativar o formulário de contato

Sem configuração, o formulário abre o aplicativo de e-mail do visitante com a mensagem pronta. Para receber as mensagens numa planilha e no seu e-mail:

1. Crie uma Planilha Google. Na linha 1, escreva: `Data | Nome | E-mail | Assunto | Mensagem | Idioma`.
2. Na planilha, vá em **Extensões > Apps Script**, apague o que estiver lá e cole o conteúdo de `apps-script/Code.gs`.
3. Clique em **Implantar > Nova implantação** e escolha o tipo **App da Web**. Em "Executar como", escolha **Eu**; em "Quem pode acessar", escolha **Qualquer pessoa**.
4. Autorize o acesso. O Google mostra um aviso de "app não verificado"; clique em Avançado > Acessar, porque o app é seu.
5. Copie a URL que termina em `/exec` e cole em `js/config.js`:
   ```js
   CONTACT_ENDPOINT: "https://script.google.com/macros/s/SEU_ID/exec",
   ```
6. Publique de novo e envie uma mensagem de teste. Ela deve aparecer na planilha e no seu e-mail.

O formulário já vem com algumas proteções:

- um campo invisível que pega robôs;
- uma espera de 1 minuto entre envios no navegador;
- um limite de 20 mensagens por hora no script;
- validação dos campos dos dois lados;
- o aviso de privacidade (LGPD).

A URL do script fica visível no código do site. Isso é normal, porque ela só aceita gravar mensagens.

## Editar o conteúdo

Tudo fica em `js/data.js`. Cada texto tem `pt` e `en`.

- **Novo projeto**: copie um bloco de `projects`, mude o `id` (ele vira o link `#projetos/id`), escolha a `folder` (`produtos` ou `projetos`) e preencha os textos. Para mostrar o selo amarelo, use `badgeKind: "wip"`; para o verde, use `badgeKind: "ok"`.
- **Links do projeto**: use `links: [{ label: { pt: "...", en: "..." }, url: "https://..." }]`.
- **Currículo novo**: edite `cv/curriculo.html` e gere o PDF de novo (veja a seção **Currículo** abaixo).
- **Foto**: substitua `assets/avatar.jpg` por outra imagem quadrada (320×320 já basta), com o mesmo nome.
- **Nome do sistema**: troque "ExpeditOS" em `js/i18n.js` e em `index.html`.
- **Cores**: estão no topo de `css/style.css`, em `:root` (céu, lua, serra, barro, janelas).

## Antes de publicar

- [ ] Conferir o currículo em PDF. Ele contém seu telefone, e o site não mostra o telefone em nenhum outro lugar.
- [ ] Revisar os textos dos projetos em `js/data.js`.
- [ ] Testar no celular: abrir, fechar janelas, trocar idioma, baixar o PDF.
- [ ] Depois de ativar o formulário, enviar uma mensagem de teste.
- [ ] Ver a prévia do link no [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

## Cache ao atualizar

Os links para `css/` e `js/` no `index.html` têm `?v=AAAAMMDD` no final. Ao mudar qualquer arquivo dessas pastas, troque esse valor (em todos os links) para os visitantes receberem a versão nova na hora, sem esperar o cache do navegador.

## Currículo

O PDF em `cv/curriculo-expedito-farias.pdf` é gerado a partir de `cv/curriculo.html` (layout de uma coluna, só texto, bom para sistemas de triagem). Para atualizar, edite o HTML e gere o PDF com o Edge, que já vem no Windows (no PowerShell, dentro da pasta do portfólio):

```powershell
& "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe" --headless --no-pdf-header-footer --print-to-pdf="$PWD\cv\curriculo-expedito-farias.pdf" "$PWD\cv\curriculo.html"
```

O Edge pode mostrar linhas `ERROR ... task_manager` no terminal: são inofensivas, o PDF é gravado normalmente. Depois troque o `?v=` do campo `resume.file` em `js/data.js` (e o tamanho, se mudar) para o navegador não mostrar a versão antiga.
