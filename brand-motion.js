const brandMotion = document.querySelector('.site-header .brand-motion');

brandMotion?.closest('.brand').addEventListener('pointerenter', event => {
  if (event.pointerType !== 'mouse') return;

  for (const animation of brandMotion.getAnimations({ subtree: true })) {
    animation.currentTime = 0;
    animation.play();
  }
});
