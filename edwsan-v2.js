/* EDWSAN 2.0 — cargar DESPUÉS de script.js */
(() => {
  // Sustituir el texto WA por el icono SVG oficial de estilo WhatsApp.
  const wa = document.querySelector('.floating-wa');
  if (wa) {
    wa.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .8A15.1 15.1 0 0 0 3.1 23.7L1 31l7.5-2A15.2 15.2 0 1 0 16 .8Zm0 27.5a12.1 12.1 0 0 1-6.2-1.7l-.5-.3-4.4 1.2 1.2-4.3-.3-.5A12.3 12.3 0 1 1 16 28.3Zm6.8-9.1c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2-.3.4-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-2a11.7 11.7 0 0 1-2.1-2.6c-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5s-1.3 1.3-1.3 3.1 1.4 3.7c.2.3 2.5 4 6.1 5.5.9.4 1.6.6 2.1.8.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5Z"/></svg>';
    wa.setAttribute('title', 'Escríbenos por WhatsApp');
  }
  // Si el archivo del logo no existe, mostrar la marca legible.
  document.querySelectorAll('.brand-logo img').forEach(img => {
    const fallback = () => {
      const parent = img.closest('.brand-logo');
      if (!parent || parent.classList.contains('has-fallback')) return;
      parent.classList.add('has-fallback');
      const label = document.createElement('span');
      label.className = 'brand-fallback';
      label.textContent = 'EDWSAN';
      parent.append(label);
    };
    img.addEventListener('error', fallback);
    if (img.complete && img.naturalWidth === 0) fallback();
  });
  // La pista se debe proporcionar con licencia o autorización.
  const audio = document.getElementById('backgroundMusic');
  if (audio) audio.volume = 0.18;
})();
