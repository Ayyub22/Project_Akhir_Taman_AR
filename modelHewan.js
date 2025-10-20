// Data untuk model hewan
const hewanData = [
    { src: 'shared-assets/models/Angsa.glb', alt: 'Angsa', position: { top: '20%', left: '50%' }, scale: 0.07 },
    { src: 'shared-assets/models/Burung.glb', alt: 'Burung', position: { top: '30%', left: '70%' }, scale: 0.07 },
    { src: 'shared-assets/models/Rubah.glb', alt: 'Rubah', position: { top: '40%', left: '30%' }, scale: 0.08 },
    { src: 'shared-assets/models/KuraKura.glb', alt: 'Kura-Kura', position: { top: '50%', left: '80%' }, scale: 0.06 },
  ];
  
  // Fungsi untuk membuat elemen <model-viewer> secara dinamis
  function tambahkanHewan(container, info) {
    hewanData.forEach((hewan) => {
      const modelViewer = document.createElement('model-viewer');
      modelViewer.setAttribute('src', hewan.src);
      modelViewer.setAttribute('ar', '');
      modelViewer.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
      modelViewer.setAttribute('camera-controls', '');
      modelViewer.setAttribute('touch-action', 'pan-y');
      modelViewer.setAttribute('alt', hewan.alt);
      modelViewer.setAttribute('shadow-intensity', '1');
      modelViewer.setAttribute('auto-rotate', '');
      modelViewer.setAttribute('loop', '');
      modelViewer.setAttribute(
        'style',
        `position: absolute; top: ${hewan.position.top}; left: ${hewan.position.left}; transform: translate(-50%, -50%) scale(${hewan.scale}); z-index: 10;`
      );
  
      // Event listener untuk klik model
      modelViewer.addEventListener('click', () => {
        info.textContent = `Model yang diklik: ${hewan.alt}`;
        info.style.display = 'block';
      });
  
      container.appendChild(modelViewer);
    });
  }
  
  export { tambahkanHewan };
  