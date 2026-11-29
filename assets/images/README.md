# Imagens do projeto

Guarde aqui imagens locais usadas pelo site, organizadas por projeto quando necessário.

- Prefira WebP ou AVIF para fotografias; use SVG para ícones e marcas vetoriais.
- Redimensione e comprima imagens antes de adicioná-las ao repositório.
- Use nomes descritivos em minúsculas, como `painel-estoque.webp`.
- Imagens de conteúdo precisam de texto alternativo útil; imagens decorativas usam `alt=""`.

Exemplo responsivo usando o enquadramento disponível em `css/tech-enhancements.css`:

```html
<figure class="media-frame">
  <img src="assets/images/painel-estoque.webp"
       alt="Painel de controle de estoque com gráficos e indicadores"
       loading="lazy" decoding="async" width="1200" height="800">
</figure>
```

Use `media-frame--square` para quadrados e `media-frame--portrait` para retratos.
