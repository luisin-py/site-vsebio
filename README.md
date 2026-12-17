# V SEBio — Site Oficial (React + TypeScript + Vite)

Site moderno em **TypeScript + React + Vite** para o **V Simpósio de Engenharia Bioquímica e Bioprocessos (V SEBio — FURG)**, reproduzindo e modernizando todas as funcionalidades do portal [sebio.furg.br](https://sebio.furg.br/) com a nova identidade visual da pasta `logos/`.

## Funcionalidades Implementadas
- **Home:** Hero com a nova logo oficial do V SEBio, faixa de avisos, acesso rápido, histórico do curso de Engenharia Bioquímica (FURG, 2010), linha do tempo das 5 edições (I–V SEBio), Organização (GTTEB e DAEB) e Apoio (FURG).
- **Programação Preliminar (`#cronograma`):** Grade interativa por dia e por tipo de atividade (*Palestras, Minicursos, Mesa-Redonda, Pôsteres, Abertura*) + botão de impressão.
- **Inscrições (`#inscricoes`):** Categorias (*Ouvintes* e *Apresentadores de Trabalhos*), valores por lote, tabela comparativa, pagamento via GRU e integração direta com o **SINSC FURG**.
- **Jornada Científica (`#jornada`):** Modalidades (*Resumo Expandido* e *Trabalho Completo*), regras oficiais e central de downloads de templates e normas.
- **Anais da Jornada Científica (`#anais`):** Repositório filtrável com ISBN, links de download de PDF e botão de cópia de citação.
- **Comissão Organizadora (`#comissao`):** Filtro por grupo (*Professores, Comitê Científico, Doutorandos/Pós-Doutorandos, Estudantes*) e busca por nome.
- **Galeria de Fotos (`#galeria`):** Galeria com filtro por edição e visualizador **Lightbox** em tela cheia (com navegação por teclado e botão de download).
- **Contato (`#contato`):** Formulário validado em TypeScript (*Nome, E-mail, Assunto, Mensagem*) + dados institucionais FURG.
- **Área Administrativa (`#admin`):** Painel protegido por login para editar textos, datas, valores, programação, comissão, anais, galeria e links oficiais diretamente pelo navegador, com exportação/publicação em `public/content.json`.
- **Pesquisa Global (`Ctrl+K`):** Busca instantânea em todo o conteúdo do site.

## Como Editar os Dados do V SEBio
- **Pelo navegador:** acesse `#admin` (link *Área Administrativa* no rodapé), faça login, edite textos/links e clique em **Salvar Alterações** (ou **Publicar Online** na aba de publicação).
- **Via código:** o conteúdo padrão fica em `src/data/sebioData.ts` e o conteúdo publicado em `public/content.json`.

## Como Rodar Localmente
```powershell
npm install
npm run dev
```

## Deploy na Netlify
O repositório já inclui [`netlify.toml`](./netlify.toml) configurado (`command = "npm run build"`, `publish = "dist"`, `NODE_VERSION = "20"`).

- **Via GitHub + Netlify (deploy contínuo):** acesse [app.netlify.com](https://app.netlify.com/) → **Add new site** → **Import an existing project** → **GitHub** → selecione `luisin-py/site-vsebio` → **Deploy site**.
- **Deploy em 1 clique:** [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/luisin-py/site-vsebio)

## Build de Produção Local
```powershell
npm run build
```
O build gera a pasta `dist/` pronta para deploy (você também pode arrastar a pasta `dist/` diretamente no **Netlify Drop**).

> **Dica (Windows + Google Drive):** o sistema de arquivos virtual do Google Drive (`G:\Meu Drive\...`) pode causar erros de bloqueio (`EBADF`/`EPERM`) ao executar `npm install` diretamente na pasta sincronizada. Para desenvolvimento local, recomenda-se copiar/clonar o projeto para um disco local (`C:\...`) ou usar o deploy automático via GitHub + Netlify.
