'use strict';

importScripts('./tracker-core.js');
let model;
let lastWrist = null;
let lastTime = -Infinity;
self.onmessage = async (event) => {
  const m = event.data;
  if (m.kind === 'init') {
    try {
      model = await openHandModel(m.assets);
      self.postMessage({ kind: 'ready' });
    } catch {
      self.postMessage({ kind: 'unavailable' });
    }
    return;
  }
  if (m.kind === 'frame') {
    try {
      const result = model.detectForVideo(m.image, m.time);
      // Two hands may be visible; keep feeding one stable hand to the
      // gesture machine so opening either palm still drives the scene.
      if (m.time - lastTime > 600) lastWrist = null;
      lastTime = m.time;
      const hand = chooseTrackedHand(result.landmarks, lastWrist);
      lastWrist = hand ? { x: hand[0].x, y: hand[0].y } : null;
      const index = hand ? result.landmarks.indexOf(hand) : -1;
      self.postMessage({
        kind: 'hand',
        landmarks: hand || null,
        world: index >= 0 ? result.worldLandmarks?.[index] || null : null,
        time: m.time,
      });
    } catch {
      self.postMessage({ kind: 'unavailable' });
    } finally {
      m.image.close();
    }
  }
};
