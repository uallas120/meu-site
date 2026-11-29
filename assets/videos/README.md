# Vídeos do projeto

Guarde aqui vídeos locais usados em demonstrações, sempre que possível em MP4 (H.264) e com tamanho otimizado. Inclua uma imagem de capa em `assets/images/` para evitar uma área vazia antes da reprodução.

Use controles acessíveis e não inicie vídeo com áudio automaticamente:

```html
<div class="media-frame">
  <video controls playsinline preload="metadata" poster="assets/images/demo-capa.webp">
    <source src="assets/videos/demo.mp4" type="video/mp4">
    Seu navegador não consegue reproduzir este vídeo.
  </video>
</div>
```

Para vídeos decorativos sem áudio, use `muted` e `autoplay` somente quando fizer sentido e mantenha `playsinline`; respeite a preferência por movimento reduzido. Para vídeos longos, prefira hospedagem própria para mídia ou um serviço de vídeo, em vez de incluí-los no repositório.
