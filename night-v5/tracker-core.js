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
        numHands: 1,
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
