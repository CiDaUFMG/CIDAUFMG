# Manual de manutenção — CiDa UFMG

## 1. O que editar

| Área | Pasta |
| --- | --- |
| Início | `index.md` |
| Apresentação institucional | `sobre/index.md` |
| Disciplinas | `disciplinas/` |
| Cursos | `cursos/` |
| Encontros | `grupo-de-estudo/` |
| Pesquisa | `pesquisa/` |
| Publicações | `publicacoes/` |
| Biblioteca | `biblioteca/` |
| Contato | `contato/index.md` |

Na página inicial, `hero_title`, `hero_subtitle` e `hero_eyebrow` no cabeçalho do arquivo `index.md` controlam o texto de destaque.

O `index.md` diretamente dentro de cada seção apresenta a seção. Cada item tem uma pasta própria e um `index.md`. Por exemplo, `disciplinas/estatistica-aplicada/index.md`. O cartão aparece automaticamente na página Disciplinas. Para encontros use `AAAA-MM-DD` como nome da pasta; os cartões são ordenados do mais recente ao mais antigo pelo nome. As demais seções são ordenadas por título.

## 2. Criar um conteúdo pelo GitHub

1. Abra a pasta da seção no GitHub.
2. Clique em **Add file → Create new file**. No nome, digite por exemplo `estatistica-aplicada/index.md` (a barra cria a subpasta).
3. Copie o texto de `modelos/index.md`. Edite o título, resumo e corpo. Mantenha as duas linhas de três hífens no cabeçalho. Não é necessário preencher o resumo.
4. Clique em **Commit changes**. Use uma descrição curta. Se estiver trabalhando em uma branch de desenvolvimento, confirme nela; alterações em `main` publicam o site.

Exemplo completo:

```markdown
---
title: "Estatística aplicada"
summary: "Material didático de pós-graduação."
---

## Ementa

Estatística descritiva e inferencial.

## Aulas

### Aula 1 — Introdução

Texto explicativo da aula.
```

## 3. Anexar materiais sem editar código

Dentro da pasta do conteúdo crie `arquivos/`. Pelo GitHub, use **Add file → Upload files**. Para criar uma pasta vazia, crie antes um pequeno `arquivos/LEIA-ME.md` ou envie a pasta com o GitHub Desktop; se usar `LEIA-ME.md`, apague-o após anexar o material. Nomes sem acentos e espaços são recomendados.

Os arquivos diretamente dentro de `arquivos/` aparecem automaticamente na seção Arquivos e materiais, ordenados pelo nome. Ex.: `01-introducao.pdf`, `02-regressao.ipynb`, `03-dados.csv`. PDF e HTML abrem no navegador; os demais têm link de download. Notebooks também têm um link para a visualização do GitHub na branch `main`. GitHub Pages não executa notebooks. Arquivos em subpastas de `arquivos/` não são listados automaticamente: use links explícitos quando necessário.

Tipos listados automaticamente: PDF, IPYNB, ZIP, HTML, PY, R, CSV, XLSX, XLS, DOCX, PPTX, TXT, JSON, TSV, PNG, JPG, JPEG, SVG, WEBP, MP4, BIB, RIS e MD sem cabeçalho YAML.

Para mostrar um nome mais descritivo no meio do texto, faça um link Markdown:

```markdown
[Aula 1 — slides](arquivos/01-introducao.pdf)
```

## 4. R Markdown e Quarto

Use `.Rmd` ou `.qmd` no RStudio/Quarto para produzir documentos com resultados. Renderize localmente para HTML autocontido ou PDF e envie o resultado para `arquivos/`. Exemplo: `rmarkdown::render("aula.Rmd", output_format = "html_document")`.

Os arquivos fonte `.Rmd`, `.rmd` e `.qmd` em `arquivos/` ficam excluídos da publicação pelo Jekyll para evitar que seu cabeçalho YAML seja interpretado. Se quiser disponibilizar o fonte automaticamente, compacte-o em ZIP e envie o ZIP junto ao HTML/PDF; ou mantenha o fonte no GitHub e acrescente um link explícito para ele, por exemplo:

```markdown
[Ver código R Markdown](https://github.com/CiDaUFMG/CIDAUFMG/blob/main/disciplinas/estatistica-aplicada/arquivos/aula.Rmd)
```

Use HTML autocontido sempre que possível; para HTML com dependências auxiliares, mantenha a estrutura de arquivos gerada e faça o teste no site. Não adicione cabeçalho YAML ao HTML já renderizado. O site não executa R, Python, Shiny ou servidores de notebooks.

## 5. Markdown básico

```markdown
## Título de seção
### Subtítulo
**Texto em negrito**
- Item de lista
[Link externo](https://example.org)
![Descrição da figura](arquivos/figura.png)
```

## 6. Alterar menu, aparência e configuração

- `_data/menu.yml`: lista única de links do menu e cartões da página inicial.
- `_layouts/`: modelos de página.
- `_includes/`: cabeçalho e rodapé.
- `assets/style.css`: estilos, cores, tipografia e responsividade.
- `assets/site.js`: busca na seção e alternância de tema.
- `assets/imagens/`: logotipos.
- `_config.yml`: configuração do Jekyll. Não altere `baseurl` enquanto o site estiver em `/CIDAUFMG/`.
- `site/`: redirecionamentos dos quatro endereços antigos de páginas. Não adicionar conteúdo novo aqui.

## 7. Publicar a migração com segurança

Faça uma cópia da pasta atual (o ZIP original já é uma cópia dos arquivos da branch), e crie uma branch `reforma-site` a partir de `main`. A forma mais simples de substituir todos os arquivos é com GitHub Desktop: clone o repositório, crie a branch, abra a pasta local, apague os arquivos antigos **sem apagar a pasta oculta `.git`**, copie os arquivos e pastas deste pacote para a raiz da cópia local, e faça commit/push. Não copie a pasta externa do ZIP como uma subpasta. Confira os arquivos removidos e adicionados antes do commit. Não faça upload do ZIP como um único arquivo.

No GitHub, crie um pull request para revisar as mudanças. Para verificar a compilação sem publicar em produção, use um ambiente Jekyll local ou um repositório de teste separado com `baseurl` correspondente. A branch `reforma-site` não ganha automaticamente uma URL de prévia com o Pages atual. Depois de aprovar, faça merge em `main`. Mantenha Settings → Pages → Deploy from a branch → main → /(root). Verifique a execução em Actions e teste links no site. Se ocorrer falha, consulte os logs; para desfazer a migração, reverta o commit/merge pelo GitHub.

## 8. Decisões desta primeira versão

Os textos fictícios e arquivos `teste` foram retirados. O guia PDF e o notebook da Semana do Veterinário foram copiados sem alterar os seus bytes. O artigo de Misera et al. foi mantido por DOI, sem replicar o PDF original cuja autorização de redistribuição não foi confirmada. O PDF continua no ZIP original e no histórico do repositório; remover o arquivo da versão atual não apaga versões anteriores. Verifique direitos de publicação e dados confidenciais antes de enviar novos materiais. A descrição institucional e os logotipos utilizados foram reaproveitados; as seções sem material real permanecem vazias, sem inventar dados. O antigo requirements.txt não continha dependências instaláveis e foi retirado. Quatro URLs antigas de páginas redirecionam, mas os caminhos antigos dos anexos mudaram.
