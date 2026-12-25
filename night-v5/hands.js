'use strict';

// Measure finger curl relative to the palm. World landmarks help when a fist is turned side-on.
function describePalm(points, sx, sy, sz) {
  const vector = (a, b) => [(a.x - b.x) * sx, (a.y - b.y) * sy, ((a.z || 0) - (b.z || 0)) * sz];
  const distance = (a, b) => Math.hypot(...vector(a, b));
  const middle = { x: 0, y: 0, z: 0 };
  for (const i of [0, 5, 9, 13, 17]) {
    middle.x += points[i].x / 5;
    middle.y += points[i].y / 5;
    middle.z += (points[i].z || 0) / 5;
  }
  const scale = Math.max(0.0001, distance(points[5], points[17]), distance(points[0], points[9]) * 0.8);
  let extendedMask=0, foldedMask=0;
  let folded = 0,
    extended = 0,
    spread = 0,
    indexFolded = false;
  for (const tip of [8, 12, 16, 20]) {
    const end = points[tip],
      joint = points[tip - 2],
      base = points[tip - 3];
    const u = vector(joint, base),
      v = vector(end, joint);
    const cosine = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (Math.hypot(...u) * Math.hypot(...v) || 1);
    const reach = (distance(end, points[0]) - distance(joint, points[0])) / scale;
    const arm = distance(end, middle) / scale;
    const curls = (cosine < 0.23 || reach < 0.025) && arm < 1.18;
    const bit = 1 << ((tip-8)/4);
    if (curls) { folded++; foldedMask |= bit; }
    if (tip === 8) indexFolded = curls;
    if ((cosine > 0.3 && reach > 0.09) || (reach > 0.21 && arm > 1.05)) { extended++; extendedMask |= bit; }
    spread += arm * 0.25;
  }
  const victory = extendedMask === 3 && (foldedMask & 12) === 12 &&
    distance(points[8],points[12]) / scale > .35;
  // 兰花指：拇指尖与中指尖相触，食指舒展，无名指/小指翘起。
  // 实拍视频里翘起的手指常带弧度，所以无名指/小指"伸直或未收拢"即可；
  // 拇指-食指距离远大于普通捏合，因此不会与「牵起星光」冲突。
  const orchidGap = distance(points[4], points[12]) / scale;
  const pinchGap = distance(points[4], points[8]) / scale;
  const orchid = orchidGap < .46 && pinchGap > orchidGap + .05 &&
    (extendedMask & 1) !== 0 &&
    ((extendedMask & 4) !== 0 || (extendedMask & 8) !== 0 || (foldedMask & 12) === 0);
  return { victory, orchid, pinch: pinchGap, folded, extended, indexFolded, spread, middle };
}

const HAND_BONES = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

class HandGestures {
  constructor(callbacks) {
    this.cb = callbacks;
    this.reset();
  }
  reset() {
    this.lastSeen = -Infinity;
    this.seen = false;
    this.pinched = false;
    this.caught = false;
    this.downSince = null;
    this.upSince = null;
    this.gripPoint = null;
    this.trackedPoint = null;
    this.trackedPalm = null;
    this.previousPalm = null;
    this.vSince = null;
    this.vLast = -Infinity;
    this.vSpent = false;
    this.lastBurst = -Infinity;
    this.orchidFrames = 0;
    this.orchidActive = false;
    this.orchidReleaseAt = null;
  }
  // Only the two-finger pose can start a firework. Briefly passing through it
  // while opening a fist is ignored. Relaxing the fingers rearms it.
  updateVictory(recognized, palm, now) {
    if (!this.cb.fireEnabled() || !recognized) {
      if (this.vSince !== null) this.cb.charge(null);
      this.vSince = null;
      if (now - this.vLast > 150 || !this.cb.fireEnabled()) this.vSpent = false;
      return false;
    }
    const gap = now - this.vLast;
    this.vLast = now;
    if (gap > 165) this.vSince = null;
    if (this.vSpent) return true;
    this.vSince ??= now;
    const u = Night.clamp((now - this.vSince) / 270);
    if (!this.cb.charge({...palm, progress:u})) {
      this.vSince = null;
      this.cb.charge(null);
      return true;
    }
    if (u >= 1 && now - this.lastBurst > 340) {
      this.vSpent = true;
      this.lastBurst = now;
      this.cb.charge(null);
      this.cb.burst(palm);
    }
    return true;
  }
  accept(hand, now, width, height, world, second, secondWorld) {
    // Do not count lost frames towards a sustained gesture.
    if (!hand) {
      if (now-this.lastSeen > 140) {
        if (this.vSince !== null) this.cb.charge(null);
        this.vSince=null;
      }
      if (this.seen && now - this.lastSeen > 530) {
        this.cb.lost(true);
        this.reset();
      }
      return;
    }
    if (this.seen && now - this.lastSeen > 570) {
      this.cb.lost(true);
      this.reset();
    }
    if (!this.seen) {
      this.cb.found();
      this.seen = true;
    }
    const dt = now - this.lastSeen;
    this.lastSeen = now;
    // 双手同框时优先跟踪正在做兰花指或捏合的那只手：
    // 捏照片不会被手部跟踪的切换吞掉。
    let primary = hand,
      primaryWorld = world,
      other = second || null,
      otherWorld = secondWorld || null;
    if (other) {
      const swapPose = describePalm(other, width, height, 0);
      const keepPose = describePalm(primary, width, height, 0);
      const swapScore = swapPose.orchid ? 2 : swapPose.pinch < 0.44 ? 1 : 0;
      const keepScore = keepPose.orchid ? 2 : keepPose.pinch < 0.44 ? 1 : 0;
      if (swapScore > keepScore) {
        const swapHand = other,
          swapWorld = otherWorld;
        other = primary;
        otherWorld = primaryWorld;
        primary = swapHand;
        primaryWorld = swapWorld;
      }
    }
    const pose = describePalm(primary, width, height, 0);
    const spatial = primaryWorld?.length === 21 ? describePalm(primaryWorld, 1, 1, 1) : null;
    const rawOrchid = !!pose.orchid;
    // 兰花指需要连续 2 帧才进入，离开后保留约 90ms，
    // 这样单帧抖动不会把“拇指-食指轻捏”和“拇指-中指相扣”来回切换。
    if (rawOrchid) {
      this.orchidFrames = Math.min(3, (this.orchidFrames || 0) + 1);
      this.orchidReleaseAt = null;
      if (!this.orchidActive && this.orchidFrames >= 2) this.orchidActive = true;
    } else if (this.orchidActive) {
      this.orchidReleaseAt ??= now;
      if (now - this.orchidReleaseAt > 90) {
        this.orchidActive = false;
        this.orchidFrames = 0;
      }
    } else {
      this.orchidFrames = 0;
    }
    const orchid = !!this.orchidActive;
    const ratio = spatial
      ? Night.mix(pose.pinch, Night.clamp(spatial.pinch, pose.pinch - 0.2, pose.pinch + 0.2), 0.36)
      : pose.pinch;
    const map = (p) => ({
      x: Night.clamp((0.9 - p.x) / 0.8, 0.012, 0.988),
      y: Night.clamp((p.y - 0.075) / 0.81, 0.018, 0.975),
    });
    const thumb = primary[4],
      contact = orchid ? primary[12] : primary[8],
      weight = orchid ? 0.5 : (1 - Night.smooth(0.34, 0.77, ratio)) * 0.5;
    let point = map(
      orchid
        ? { x: (thumb.x + contact.x) / 2, y: (thumb.y + contact.y) / 2 }
        : { x: Night.mix(contact.x, thumb.x, weight), y: Night.mix(contact.y, thumb.y, weight) }
    );
    // 兰花指拾星屑时，捏点用拇指-中指的接触点（跟着指尖走），
    // 普通捏合则仍用拇指-食指的位置去捏照片。
    let palm = map(pose.orchid
      ? { x: (primary[4].x + primary[12].x) / 2, y: (primary[4].y + primary[12].y) / 2 }
      : pose.middle);
    const smoothInput = (target, previous) => {
      if (!previous) return { ...target };
      const travel = Math.hypot(target.x - previous.x, target.y - previous.y);
      const alpha = travel > .045 ? .72 : travel > .02 ? .48 : .24;
      return {
        x: Night.mix(previous.x, target.x, alpha),
        y: Night.mix(previous.y, target.y, alpha),
      };
    };
    point = smoothInput(point, this.trackedPoint);
    palm = smoothInput(palm, this.trackedPalm);
    this.trackedPoint = { ...point };
    this.trackedPalm = { ...palm };
    // 状态切换手势（张掌/握拳）要求手掌完整在画面内：手滑出镜头的
    // 过渡帧会被压成"半握"形状，不能当作散开或收拢的依据。
    const palmCenter = pose.middle;
    const palmInView = palmCenter.x > .08 && palmCenter.x < .92 &&
      palmCenter.y > .07 && palmCenter.y < .93;
    // Follow a relaxed pinch as it travels. Only hold the last stable position
    // during the brief opening of the fingers, so the drop stays on target.
    const crown = !!this.cb.placingCrown?.();
    const followingRatio = crown ? 0.65 : 0.55;
    if (ratio <= followingRatio) this.gripPoint = point;
    const focus = this.pinched && ratio > followingRatio && this.gripPoint ? this.gripPoint : point;
    this.cb.point(focus, now);
    const victory = ratio > .52 && (pose.victory || (spatial?.victory && pose.extended===2))
      && !(spatial && spatial.extended>=3);
    const opened = palmInView && !victory && !orchid && ratio > .58 &&
      Math.max(pose.extended, spatial?.extended || 0) >= 3;
    // A relaxed pinch often curls the other three fingers. Keep the galaxy
    // open until the index finger also folds into the palm.
    // 兰花指与普通捏合互斥：兰花指绝不落入拇指-食指捏合状态。
    const pinching = !orchid && ratio < .52 && (!pose.indexFolded || spatial?.indexFolded === false);
    // 握拳判定收紧为"四指全部收拢、无一伸展"：手指微微半合的
    // 过渡姿势不再被当成握拳，星河也就不会一碰就收回。
    const closed = !pinching && !orchid && palmInView &&
      pose.folded >= 4 && pose.extended === 0 &&
      (!spatial || (spatial.folded >= 3 && spatial.extended <= 1));
    const intentPoint = (orchid || pinching) ? focus : palm;
    const galaxyIntent = !!this.cb.galaxyPose?.(
      opened && now - this.lastBurst > 900,
      closed,
      intentPoint,
      now,
      pinching,
      orchid
    );
    const fireIntent = this.updateVictory(!galaxyIntent && victory, palm, now);
    const poseIntent = galaxyIntent || fireIntent;
    if ((orchid || ratio <= (crown ? 0.54 : 0.46)) && !poseIntent) {
      this.upSince = null;
      this.downSince ??= now;
      if (!this.pinched && (ratio <= 0.31 || now - this.downSince >= 28)) {
        this.pinched = true;
        this.caught = false;
      }
    } else if (!orchid && ratio >= (crown ? 0.71 : 0.59)) {
      this.downSince = null;
      this.upSince ??= now;
      if (this.pinched && (now - this.upSince >= 40 || ratio > 0.85)) {
        this.pinched = false;
        if (this.caught) this.cb.release();
        this.caught = false;
        this.gripPoint = null;
      }
    } else {
      this.downSince = null;
      this.upSince = null;
    }
    // Acquisition is level-triggered until something is held. A pinch a little
    // ahead of a moving light can catch it on any subsequent tracking frame.
    if (this.pinched && !this.caught && !poseIntent && (orchid || ratio < (crown ? 0.61 : 0.52))) {
      this.caught = !!this.cb.grab(focus);
    }
    const open = opened;
    if (this.previousPalm && open && !this.pinched && !poseIntent && dt < 180 && now - this.lastBurst > 280) {
      const dx = palm.x - this.previousPalm.x,
        dy = palm.y - this.previousPalm.y;
      if (Math.abs(dx) > 0.0023 && Math.abs(dx) > Math.abs(dy) * 0.85 && Math.abs(dx) < 0.13)
        this.cb.swipe(dx);
    }
    this.previousPalm = open ? palm : null;
  }
}

class HandCamera {
  constructor(video, callbacks) {
    this.video = video;
    this.cb = callbacks;
    this.gestures = new HandGestures(callbacks);
    this.skeletonCanvas = document.getElementById('hand-skeleton');
    this.skeletonCtx = this.skeletonCanvas?.getContext('2d') || null;
    this.displayPrimary = null;
    this.displaySecond = null;
    this.state = 'off';
    this.run = 0;
    this.frameRequest = 0;
    this.worker = null;
    this.workerReady = false;
    this.warmWorker = null;
    this.warmPromise = null;
    this.warmReady = false;
    this.model = null;
    this.stream = null;
    this.assets = [
      'https://cdn.jsdelivr.net/gh/130-wei/christmas-tree-v17.6@main/vendor/tasks-vision/',
      new URL('./vendor/tasks-vision/', document.baseURI).href,
    ];
  }
  renderSkeleton(primary, second) {
    const canvas = this.skeletonCanvas;
    const ctx = this.skeletonCtx;
    if (!canvas || !ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const cw = canvas.clientWidth || this.video.clientWidth || 192;
    const ch = canvas.clientHeight || this.video.clientHeight || 125;
    const pw = Math.max(1, Math.round(cw * dpr));
    const ph = Math.max(1, Math.round(ch * dpr));
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    if (!primary) {
      this.displayPrimary = null;
      this.displaySecond = null;
      return;
    }
    const smoothHand = (hand, previous) => {
      if (!hand) return null;
      if (!previous || previous.length !== hand.length) {
        return hand.map((p) => ({ x: p.x, y: p.y, z: p.z || 0 }));
      }
      const travel = Math.hypot(hand[0].x - previous[0].x, hand[0].y - previous[0].y);
      const alpha = travel > .04 ? .68 : travel > .018 ? .45 : .22;
      return hand.map((p, i) => ({
        x: Night.mix(previous[i].x, p.x, alpha),
        y: Night.mix(previous[i].y, p.y, alpha),
        z: Night.mix(previous[i].z || 0, p.z || 0, alpha),
      }));
    };
    this.displayPrimary = smoothHand(primary, this.displayPrimary);
    this.displaySecond = smoothHand(second, this.displaySecond);

    const vw = this.video.videoWidth || 640;
    const vh = this.video.videoHeight || 480;
    const scale = Math.max(cw / vw, ch / vh);
    const drawW = vw * scale;
    const drawH = vh * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;
    const map = (p) => ({
      x: cw - (dx + p.x * drawW),
      y: dy + p.y * drawH,
    });

    const drawHand = (hand, main) => {
      if (!hand) return;
      const pts = hand.map(map);
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // 粉色细骨链：保留 21 点结构，但线宽和节点都收窄，
      // 比原绿红工程线更柔和，也更接近参考视频的纤细手感。
      ctx.strokeStyle = main ? 'rgba(255, 184, 219, .96)' : 'rgba(255, 212, 236, .74)';
      ctx.lineWidth = main ? 1.3 : 1.05;
      ctx.shadowColor = main ? 'rgba(255, 132, 190, .45)' : 'rgba(255, 172, 212, .28)';
      ctx.shadowBlur = main ? 4.5 : 3;
      ctx.beginPath();
      for (const [a, b] of HAND_BONES) {
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      for (let i = 0; i < pts.length; i++) {
        ctx.beginPath();
        ctx.fillStyle = main ? 'rgba(255, 241, 247, .98)' : 'rgba(255, 232, 242, .88)';
        ctx.arc(pts[i].x, pts[i].y, i === 0 ? 2.35 : 1.55, 0, Math.PI * 2);
        ctx.fill();
      }
      if (main) {
        const pose = describePalm(hand, vw, vh, 0);
        if (pose.orchid) {
          const a = pts[4];
          const b = pts[12];
          const x = (a.x + b.x) / 2;
          const y = (a.y + b.y) / 2;
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(255, 158, 205, .92)';
          ctx.lineWidth = 1.15;
          ctx.shadowColor = 'rgba(255, 132, 190, .55)';
          ctx.shadowBlur = 5;
          ctx.arc(x, y, 7.2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.fillStyle = 'rgba(255, 233, 244, .98)';
          ctx.arc(x, y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    };
    drawHand(this.displayPrimary, true);
    drawHand(this.displaySecond, false);
  }
  report(state, text) {
    this.state = state;
    this.cb.status(state, text);
  }
  finding() {
    if (this.state !== 'off') this.report('search', '伸出一只手，让指尖的光出现');
  }
  found() {
    if (this.state !== 'off') this.report('tracked', '已识别到手');
  }
  warmup() {
    if (this.warmWorker || this.warmPromise) return;
    if (!window.Worker || !window.createImageBitmap || !window.OffscreenCanvas) return;
    this.warmPromise = new Promise((resolve) => {
      let settled = false,
        worker;
      const finish = (ok) => {
        if (settled) return;
        settled = true;
        this.warmReady = ok;
        if (!ok) {
          worker?.terminate();
          if (this.warmWorker === worker) this.warmWorker = null;
        }
        resolve(ok);
      };
      try {
        worker = new Worker(new URL('./night-v5/hand-worker.js', document.baseURI));
        this.warmWorker = worker;
        worker.onmessage = (e) => {
          if (e.data?.kind === 'ready') finish(true);
          else if (e.data?.kind === 'unavailable') finish(false);
        };
        worker.onerror = () => finish(false);
        worker.postMessage({ kind: 'init', assets: this.assets });
      } catch {
        finish(false);
      }
    });
  }
  async start() {
    if (this.state !== 'off') return;
    if (!window.isSecureContext || location.protocol === 'file:') {
      this.report('off', '请从本机网页入口或 HTTPS 地址打开。');
      return;
    }
    const policy = document.permissionsPolicy || document.featurePolicy;
    if (!navigator.mediaDevices?.getUserMedia || policy?.allowsFeature?.('camera') === false) {
      this.report('off', '此窗口没有摄像头权限，请用 Safari 或 Chrome 打开本页。');
      return;
    }
    const run = ++this.run;
    this.report('permission', '等待浏览器允许使用摄像头');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 },
          frameRate: { ideal: 30, max: 30 },
        },
      });
      if (run !== this.run) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const videoTrack = stream.getVideoTracks()[0];
      if (!videoTrack) {
        stream.getTracks().forEach((track) => track.stop());
        throw new DOMException('No video track', 'NotFoundError');
      }
      this.stream = stream;
      this.video.srcObject = stream;
      this.video.muted = true;
      videoTrack.addEventListener(
        'ended',
        () => {
          if (run === this.run) this.stop('摄像头已断开，可重新开启');
        },
        { once: true }
      );
      this.report('connecting', '摄像头已接通，正在等待第一帧画面。');
      await this.video.play();
      if (run !== this.run) return;
      await this.startRecognition(run);
    } catch (error) {
      if (run !== this.run) return;
      const messages = {
        NotAllowedError: navigator.platform.startsWith('Mac') && navigator.maxTouchPoints < 2
          ? '请在网站设置及 Mac「隐私与安全性 → 摄像头」允许镜头。'
          : '请在浏览器的网站设置中允许摄像头，再重试。',
        NotFoundError: '未发现摄像头。连接设备后可在这里重试。',
        NotReadableError: '摄像头暂时无法读取。请检查其他应用是否在使用。',
        AbortError: '连接已中断，请检查摄像头后重试。',
        SecurityError: '此窗口限制了摄像头，请用 Safari 或 Chrome 打开本页。',
      };
      const message = this.stream ? '摄像头画面未能播放，请重试或用系统浏览器打开。' : messages[error.name];
      this.stop(message || '摄像头未能连接，请重新开启。');
    }
  }
  retryRecognition() {
    if (this.state === 'preview' && this.stream) return this.startRecognition(this.run);
  }
  async startRecognition(run) {
    this.report(
      'loading',
      this.warmReady ? '手势模型已预热，正在接通识别' : '正在载入本机手势识别'
    );
    try {
      let workerReady = false;
      if (window.Worker && window.createImageBitmap && window.OffscreenCanvas)
        workerReady = await this.workerSetup(run);
      if (run !== this.run) return;
      if (!workerReady) await this.mainSetup(run);
      if (run !== this.run) return;
      this.lastFrame = -1;
      this.lastTime = -Infinity;
      this.pending = false;
      this.finding();
      this.tick(run);
    } catch {
      if (run === this.run) this.previewOnly();
    }
  }
  previewOnly() {
    cancelAnimationFrame(this.frameRequest);
    this.releaseWorker();
    this.model?.close();
    this.model = null;
    this.pending = false;
    this.gestures.reset();
    this.cb.lost();
    this.renderSkeleton(null, null);
    this.report('preview', '镜头已接通，手势识别暂未就绪。');
  }
  async mainSetup(run) {
    const model = await openHandModel(this.assets);
    if (run !== this.run) {
      model.close();
      return;
    }
    this.model = model;
  }
  workerSetup(run) {
    return (async () => {
      if (!this.warmWorker) this.warmup();
      if (!this.warmWorker || !this.warmPromise) return false;
      const worker = this.warmWorker;
      const ready = await this.warmPromise;
      if (run !== this.run) return false;
      if (!ready) {
        if (this.warmWorker === worker) this.warmWorker = null;
        return false;
      }
      this.worker = worker;
      this.warmWorker = null;
      this.workerReady = true;
      this.attachWorker(worker, run);
      return true;
    })();
  }
  attachWorker(worker, run) {
    worker.onmessage = (e) => {
      if (run !== this.run || this.worker !== worker) return;
      const msg = e.data;
      if (msg.kind === 'unavailable') {
        this.useMainAfterWorker(run);
        return;
      }
      if (msg.kind !== 'hand') return;
      this.pending = false;
      this.gestures.accept(
        msg.landmarks,
        msg.time,
        this.video.videoWidth,
        this.video.videoHeight,
        msg.world,
        msg.second || null,
        msg.secondWorld || null
      );
      this.renderSkeleton(msg.landmarks, msg.second || null);
    };
    worker.onerror = () => {
      if (run !== this.run || this.worker !== worker) return;
      this.useMainAfterWorker(run);
    };
  }
  releaseWorker() {
    const worker = this.worker;
    if (!worker) return;
    worker.onmessage = null;
    worker.onerror = null;
    if (this.workerReady) {
      this.warmWorker = worker;
      this.warmPromise = Promise.resolve(true);
      this.warmReady = true;
    } else {
      worker.terminate();
      if (this.warmWorker === worker) this.warmWorker = null;
    }
    this.worker = null;
    this.workerReady = false;
  }
  async useMainAfterWorker(run) {
    if (!this.worker || run !== this.run) return;
    this.releaseWorker();
    this.pending = true;
    try {
      await this.mainSetup(run);
      if (run === this.run) this.pending = false;
    } catch {
      if (run === this.run) this.previewOnly();
    }
  }
  tick(run) {
    if (run !== this.run) return;
    this.frameRequest = requestAnimationFrame(() => this.tick(run));
    const now = performance.now(),
      v = this.video;
    if (
      this.pending ||
      document.hidden ||
      v.readyState < 2 ||
      v.currentTime === this.lastFrame ||
      now - this.lastTime < (this.worker ? 33 : 52)
    )
      return;
    this.lastFrame = v.currentTime;
    this.lastTime = now;
    if (this.worker) {
      this.pending = true;
      createImageBitmap(v)
        .then((image) => {
          if (run !== this.run || !this.worker) {
            image.close();
            return;
          }
          this.worker.postMessage({ kind: 'frame', image, time: now }, [image]);
        })
        .catch(() => {
          if (run === this.run) this.useMainAfterWorker(run);
        });
    } else if (this.model) {
      try {
        const result = this.model.detectForVideo(v, now);
        const hand = chooseTrackedHand(result.landmarks, this.lastWrist);
        this.lastWrist = hand ? { x: hand[0].x, y: hand[0].y } : null;
        const index = hand ? result.landmarks.indexOf(hand) : -1;
        const second =
          hand && result.landmarks.length > 1
            ? result.landmarks.find((candidate) => candidate !== hand) || null
            : null;
        const secondIndex = second ? result.landmarks.indexOf(second) : -1;
        this.gestures.accept(
          hand,
          now,
          v.videoWidth,
          v.videoHeight,
          index >= 0 ? result.worldLandmarks?.[index] : null,
          second,
          secondIndex >= 0 ? result.worldLandmarks?.[secondIndex] : null
        );
        this.renderSkeleton(hand, second);
      } catch {
        this.previewOnly();
      }
    }
  }
  stop(message = '') {
    ++this.run;
    cancelAnimationFrame(this.frameRequest);
    this.cancelInit?.();
    this.cancelInit = null;
    this.releaseWorker();
    this.model?.close();
    this.model = null;
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    this.video.pause();
    this.video.srcObject = null;
    this.pending = false;
    this.gestures.reset();
    this.cb.lost();
    this.renderSkeleton(null, null);
    this.report('off', message);
  }
}
