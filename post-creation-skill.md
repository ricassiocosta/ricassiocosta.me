---
description: "Skill for creating new blog posts for ricassiocosta.me following the exact WordPress-migrated aesthetic."
globs: ["posts/**/*"]
---

# Criador de Posts para ricassiocosta.me

Esta skill ensina o agente a criar novos posts para o blog estático `ricassiocosta.me`, mantendo estritamente a mesma estética, estrutura de classes e layout que eram gerados pelo WordPress.

## Regras de Estrutura de Diretórios e Arquivos

1. **Localização**: Todo novo post deve ser criado dentro da pasta `posts/{YYYY}/{MM}/{slug-do-post}/index.html`.
2. **Assets**: As imagens do post devem ser salvas em `assets/images/{YYYY}/{MM}/`.

## Regras do HTML e Estética

Todo novo post DEVE seguir o mesmo esqueleto HTML. Não invente novas classes; use as classes legadas do WordPress para garantir compatibilidade total com o arquivo `style.css`.

### 1. Esqueleto Básico (Head e Layout Principal)

```html
<!DOCTYPE html>
<html lang="en-US">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{Título do Post} – Ricassio Costa</title>
    
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600&display=swap" rel="stylesheet">
    
    <!-- Ajuste o path dos favicons e do css dependendo da profundidade do diretório -->
    <link rel="icon" type="image/png" href="../../../../favicon.png">
    <link rel="shortcut icon" href="../../../../favicon.ico">
    <link rel="stylesheet" href="../../../../css/style.css">
    
    <!-- ESTILOS ESPECÍFICOS OBRIGATÓRIOS DO POST -->
    <style>
        .post-container { max-width: 960px; margin: 0 auto; }
        .post-header { margin-bottom: 2rem; text-align: center; }
        .post-meta { color: var(--color-text-light); margin-top: 1rem; display: flex; justify-content: center; align-items: center; text-align: center; }
        .post-content img { max-width: 100%; height: auto; border-radius: 8px; margin: 2rem auto; display: block; }
        .post-content figure { text-align: center; margin: 2rem auto; }
        .post-content h2, .post-content h3 { margin-top: 2rem; }
        .post-content p { margin-bottom: 1.5rem; }
        .post-content pre { background: var(--color-bg-light); padding: 1rem; overflow-x: auto; border-radius: 8px; margin-bottom: 1.5rem; }
        .post-content ul, .post-content ol { margin-left: 2rem; margin-bottom: 1.5rem; }
    </style>
</head>
<body>
    <header class="site-header">
        <div class="container header-inner">
            <h4 class="site-logo">
                <a href="../../../../index.html">ricassiocosta.me</a>
            </h4>
            <!-- Menu mobile toggle omisso aqui por brevidade, copie de um index.html existente -->
            <nav class="main-navigation">
                <ul>
                    <li><a href="../../../../index.html">About</a></li>
                    <li class="current-menu-item"><a href="../../../../posts/">Blog</a></li>
                    <li><a href="../../../../contacts/index.html">Contacts</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main class="site-main">
        <div class="container post-container">
            <!-- HEADER DO POST -->
            <header class="post-header">
                <h1>{Título do Post}</h1>
                <div class="post-meta">Published on {Month DD, YYYY}</div>
            </header>
            
            <!-- CONTEÚDO DO POST -->
            <div class="post-content">
                <!-- O conteúdo vai aqui seguindo as classes do WordPress -->
            </div>
        </div>
    </main>

    <footer class="site-footer">
        <div class="container">
            <p>Copyright © {YYYY} Ricassio Costa</p>
        </div>
    </footer>
    <script src="../../../../js/script.js"></script>
</body>
</html>
```

### 2. Formatação do Conteúdo (`.post-content`)

Para manter a formatação legada do WordPress, todas as tags dentro do `.post-content` devem seguir essa estrutura estrita de classes:

- **Imagens e Headers (Featured Images)**:
  Sempre que houver uma imagem de destaque, envolva num figure:
  ```html
  <figure class="wp-block-image size-large">
      <img src="../../../../assets/images/YYYY/MM/nome-da-imagem.jpg" alt="Alt text">
  </figure>
  ```

- **Títulos Secundários**:
  Use as classes `wp-block-heading`:
  ```html
  <h2 class="wp-block-heading">Seu subtítulo</h2>
  <h3 class="wp-block-heading">Seu subtítulo menor</h3>
  ```

- **Parágrafos**:
  Use a classe `wp-block-paragraph`:
  ```html
  <p class="wp-block-paragraph">Conteúdo do seu texto aqui.</p>
  ```

- **Listas**:
  Use a classe `wp-block-list`:
  ```html
  <ul class="wp-block-list">
      <li>Item 1</li>
      <li>Item 2</li>
  </ul>
  ```

- **Blocos de Código**:
  Mantenha simples com `pre` e `code`:
  ```html
  <pre><code>
  // Seu código aqui
  </code></pre>
  ```

## Atualização do Blog (Página de Posts)
Ao criar um novo post, certifique-se de instruir (ou você mesmo alterar se tiver permissão) o arquivo `migrate-all.js` ou as páginas de paginação (`posts/index.html`, `posts/page/2/index.html`, etc.) para adicionar o card do novo post, se isso não for feito automaticamente por um script de build. O card do post segue esta estrutura:

```html
<article class="post-card">
    <a href="URL_DO_POST">
        <img src="URL_DA_FEATURED_IMAGE" alt="Alt text" class="post-image">
    </a>
    <div class="post-content">
        <h2 class="post-title"><a href="URL_DO_POST">TÍTULO</a></h2>
        <div class="post-meta">
            <!-- Ícone de calendário SVG + Data -->
        </div>
        <div class="post-excerpt">
            <p>EXCERTO AQUI...</p>
        </div>
        <div class="post-actions">
            <a href="URL_DO_POST" class="btn">Read More</a>
        </div>
    </div>
</article>
```
