'use strict';
// Start-up: load or build the ground, assemble the city, begin drawing
setTimeout(()=>{const fp=layoutFP(),bake=new URLSearchParams(location.search).has('bake');
 if(bake)$('loading').lastElementChild.textContent='BAKING MAP ASSETS…';
 (bake?Promise.resolve():loadBaked(fp)).then(()=>{
  console.info('Blissport layout fingerprint '+fp+(BAKED.land?' — using pre-built assets':' — ground generated live'));
  buildMaps();assemble();buildLegend();buildLabels();infoDefault();drawOverlay();applyQuality(Q.cur);
  radius=homeR();updCam();$('loading').remove();loop();dispatchEvent(new Event('blissport-ready'));
  if(bake)bakeAssets(fp).then(()=>alert('Baked 4 files for layout '+fp+'.\nUpload them into the assets/ folder of your repository (old files there can be deleted).'));});},40);
