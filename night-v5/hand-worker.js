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
      // Two hands may be visible; keep feeding one stable hand as the primary
      // stream so opening either palm still drives the scene, and hand the
      // other one over too: the gesture layer follows whichever hand pinches
      // while the other stays open (双手张开 · 捏合抓照片).
      if (m.time - lastTime > 600) lastWrist = null;
      lastTime = m.time;
      const hand = chooseTrackedHand(result.landmarks, lastWrist);
      lastWrist = hand ? { x: hand[0].x, y: hand[0].y } : null;
      const index = hand ? result.landmarks.indexOf(hand) : -1;
      const second =
        hand && result.landmarks.length > 1
          ? result.landmarks.find((candidate) => candidate !== hand) || null
          : null;
      const secondIndex = second ? result.landmarks.indexOf(second) : -1;
      self.postMessage({
        kind: 'hand',
        landmarks: hand || null,
        world: index >= 0 ? result.worldLandmarks?.[index] || null : null,
        second: second || null,
        secondWorld: secondIndex >= 0 ? result.worldLandmarks?.[secondIndex] || null : null,
        time: m.time,
      });
    } catch {
      self.postMessage({ kind: 'unavailable' });
    } finally {
      m.image.close();
    }
  }
};
