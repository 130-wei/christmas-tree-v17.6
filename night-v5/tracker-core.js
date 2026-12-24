'use strict';

async function openHandModel(assetBases) {
  const bases = Array.isArray(assetBases) ? assetBases : [assetBases];
  let lastError;
  for (const assetBase of bases) {
    try {
      const base = new URL(assetBase);
      const { FilesetResolver, HandLandmarker } = await import(new URL('vision_bundle.mjs', base).href);
      const files = await FilesetResolver.forVisionTasks(new URL('wasm', base).href);
      return await HandLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: new URL('../hand_model.task', base).href, delegate: 'CPU' },
        runningMode: 'VIDEO',
        numHands: 2,
        minHandDetectionConfidence: 0.48,
        minHandPresenceConfidence: 0.48,
        minTrackingConfidence: 0.48,
      });
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('No hand model asset source is available');
}

// With two-hand tracking, pick the hand that keeps the gesture stream stable:
// follow the previously tracked wrist when possible, otherwise the larger hand.
function chooseTrackedHand(landmarks, previousWrist) {
  if (!landmarks?.length) return null;
  if (landmarks.length === 1) return landmarks[0];
  if (!previousWrist) {
    let best = landmarks[0],
      bestSpan = -1;
    for (const hand of landmarks) {
      const span = Math.hypot(hand[9].x - hand[0].x, hand[9].y - hand[0].y);
      if (span > bestSpan) {
        bestSpan = span;
        best = hand;
      }
    }
    return best;
  }
  let best = landmarks[0],
    bestDist = Infinity;
  for (const hand of landmarks) {
    const dist = Math.hypot(hand[0].x - previousWrist.x, hand[0].y - previousWrist.y);
    if (dist < bestDist) {
      bestDist = dist;
      best = hand;
    }
  }
  return best;
}
