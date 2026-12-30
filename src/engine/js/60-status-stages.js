/* Modified by ModelPass 0.2.0 from suzhe-graphite f1620437f3. Apache-2.0, Copyright 2026 Suzhe AI. See NOTICE and CHANGES.md. */
(function initStatusStages() {
  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const FRAME_MS = 33.333333333333336;
  const DEPART_MS = 380;
  const HANDOVER_MS = 500;
  const MIN_TAIL_ELAPSED_MS = 2000;
  const TAIL_REMAIN_THRESHOLD_MS = 1500;
  const TAIL_FRAMES = 20;
  const MARK_INNER =
    '<span class="cd-wm-layer" data-cd-wm-slot="a" data-cd-wm-active="1"><span class="cd-wm-box"><span class="cd-wm-strip"></span></span></span>' +
    '<span class="cd-wm-layer" data-cd-wm-slot="b"><span class="cd-wm-box"><span class="cd-wm-strip"></span></span></span>';

  const SHEETS = {"grow":{"frames":10},"default.in":{"frames":16},"default.loop":{"frames":40,"rest":38},"default.out":{"frames":14},"think.in":{"frames":16},"think.loop":{"frames":110,"seams":[54],"rest":95},"think.out":{"frames":15},"search.in":{"frames":16},"search.loop":{"frames":20,"rest":4},"search.out":{"frames":14},"read.in":{"frames":21},"read.loop":{"frames":60,"rest":44},"read.out":{"frames":19},"code.in":{"frames":16},"code.loop":{"frames":75,"seams":[18,37,56],"rest":74},"code.out":{"frames":9},"write.in":{"frames":31},"write.loop":{"frames":60,"rest":36},"write.out":{"frames":14},"compose.in":{"frames":16},"compose.loop":{"frames":62,"rest":49},"compose.out":{"frames":12},"blocked.in":{"frames":16},"blocked.loop":{"frames":30,"rest":0,"held":true},"blocked.out":{"frames":16}};
  const SHEET_URLS = modelPassFrames(SHEETS);

  const predecoded = [];
  const decodedKeys = new Set();
  let decodeScheduled = false;
  const decodeOneSheet = (key) => {
    if (decodedKeys.has(key) || !SHEET_URLS[key] || typeof Image === "undefined") return;
    decodedKeys.add(key);
    const img = new Image();
    img.decoding = "async";
    img.src = SHEET_URLS[key];
    if (typeof img.decode === "function") img.decode().catch(() => {});
    predecoded.push(img);
  };
  const warmSheets = () => {
    if (decodeScheduled || typeof Image === "undefined") return;
    decodeScheduled = true;
    const priority = [
      "grow",
      "think.in",
      "think.loop",
      "think.out",
      "read.in",
      "read.loop",
      "read.out",
      "write.in",
      "write.loop",
      "write.out",
      "code.in",
      "code.loop",
      "code.out",
      "search.in",
      "search.loop",
      "search.out",
      "default.in",
      "default.loop",
      "default.out"
    ];
    for (let i = 0; i < priority.length; i++) decodeOneSheet(priority[i]);
    const rest = Object.keys(SHEET_URLS);
    window.setTimeout(() => {
      for (let i = 0; i < rest.length; i++) decodeOneSheet(rest[i]);
    }, 16);
  };

  const DEFAULT_ONLY_RE = /^(?:working|processing|loading|connecting|reconnecting|please wait|处理中|加载中|连接中)[\s.…]*$/i;
  const COMPOSE_RE = /\.(?:md|mdx|txt|rst|docx?|pdf)\b|\b(?:draft(?:ing)?|compos(?:e|ing)|author(?:ing)?|changelog|readme|skill\.md|gemini\.md|claude\.md|artifact)\b|撰写|起草|写文章|发文|编写(?:文档|说明|手册|日志|规则|提示词)|更新(?:文档|记忆|规则|日志)/i;
  const CODE_RE = /\b(?:run|running|ran|execut(?:e|ing)|bash|shell|terminal|command|cmd|powershell|build(?:ing)?|compil(?:e|ing)|test(?:ing)?|lint(?:ing)?|install(?:ing)?|deploy(?:ing)?|verif(?:y|ying)|benchmark|render(?:ing)?|script|node|npm|pnpm|python|pytest|cargo|git)\b|运行|执行|构建|编译|测试|单测|压测|实测|静态门禁|门禁|热安装|热更新|安装|部署|校验|跑通|渲染|抓帧|截图/i;
  const SEARCH_RE = /\b(?:search(?:ing)?|grep(?:ping)?|glob(?:bing)?|find(?:ing)?|fetch(?:ing)?|lookup|query(?:ing)?|web\s*search|brows(?:e|ing))\b|搜索|检索|查找|全网|抓取|查询|浏览/i;
  const READ_RE = /\b(?:read(?:ing)?|view(?:ing)?|explor(?:e|ing)|inspect(?:ing)?|examin(?:e|ing)|scan(?:ning)?|audit(?:ing)?|check(?:ing)?|unpack(?:ing)?|extract(?:ing)?|reconcil(?:e|ing)|compar(?:e|ing)|diff(?:ing)?|sampl(?:e|ing))\b|读取|查看|探索|对账|比对|对照|拆解|梳理|调研|核查|核对|检查|解包|调取|提取|采集|采样|扫描|审计/i;
  const WRITE_RE = /\b(?:writ(?:e|ing)|edit(?:ing)?|updat(?:e|ing)|creat(?:e|ing)|patch(?:ing)?|refactor(?:ing)?|fix(?:ing)?|styl(?:e|ing)|implement(?:ing)?|modify(?:ing)?|align(?:ing)?|port(?:ing)?|restor(?:e|ing)|rewrit(?:e|ing))\b|写入|编辑|修改|重构|重塑|修复|补齐|恢复|重写|适配|对齐|移植|锁死|优化|调整|精简/i;
  const THINK_RE = /\b(?:think(?:ing)?|thought|reason(?:ing)?|plan(?:ning)?|analyz(?:e|ing)|diagnos(?:e|ing)|investigat(?:e|ing)|design(?:ing)?|evaluat(?:e|ing))\b|思考|推理|规划|分析|排查|定位|设计|评估|诊断/i;

  const LEAD_COMPOSE_RE = /^(?:(?:正在|已)?(?:撰写|起草|写文章|发文|编写(?:文档|说明|手册|日志|规则|提示词))|draft(?:ing)?|compos(?:e|ing)|author(?:ing)?)/i;
  const LEAD_CODE_RE = /^(?:(?:正在|已)?(?:运行|执行|构建|编译|测试|单测|压测|实测|热安装|热更新|安装|部署|校验|重跑|渲染|抓帧|截图)|run(?:ning)?|ran|execut(?:e|ing)|build(?:ing)?|compil(?:e|ing)|test(?:ing)?|lint(?:ing)?|install(?:ing)?|deploy(?:ing)?|verif(?:y|ying)|render(?:ing)?)/i;
  const LEAD_SEARCH_RE = /^(?:(?:正在|已)?(?:搜索|检索|查找|抓取|查询|浏览)|search(?:ing)?|grep(?:ping)?|glob(?:bing)?|find(?:ing)?|fetch(?:ing)?|lookup|query(?:ing)?|brows(?:e|ing))/i;
  const LEAD_READ_RE = /^(?:(?:正在|已)?(?:读取|查看|探索|对账|比对|对照|拆解|梳理|调研|核查|核对|检查|解包|调取|提取|采集|采样|扫描|列出|审计)|read(?:ing)?|view(?:ing)?|explor(?:e|ing)|inspect(?:ing)?|examin(?:e|ing)|scan(?:ning)?|audit(?:ing)?|check(?:ing)?|unpack(?:ing)?|extract(?:ing)?|reconcil(?:e|ing)|compar(?:e|ing))/i;
  const LEAD_THINK_RE = /^(?:(?:正在|已)?(?:思考|推理|规划|分析|排查|定位|设计|评估|诊断)|think(?:ing)?|thought|reason(?:ing)?|plan(?:ning)?|analyz(?:e|ing)|diagnos(?:e|ing)|investigat(?:e|ing)|design(?:ing)?)/i;
  const LEAD_WRITE_RE = /^(?:(?:正在|已)?(?:写入|编辑|修改|重构|重塑|修复|补齐|恢复|重写|适配|对齐|移植|锁死|优化|调整|精简)|writ(?:e|ing)|edit(?:ing)?|updat(?:e|ing)|creat(?:e|ing)|patch(?:ing)?|refactor(?:ing)?|fix(?:ing)?|styl(?:e|ing)|implement(?:ing)?|modify(?:ing)?|align(?:ing)?|port(?:ing)?|restor(?:e|ing)|rewrit(?:e|ing))/i;

  const classifyActivity = (rawText, hostEl) => {
    if (hostEl && hostEl.closest && hostEl.closest('[data-testid="thought-collapsible"], [data-testid="thinking-collapsible-trigger"]')) return "think";
    const t = (rawText || "").trim();
    if (!t || DEFAULT_ONLY_RE.test(t)) return "default";
    if (LEAD_COMPOSE_RE.test(t)) return "compose";
    if (LEAD_CODE_RE.test(t)) return "code";
    if (LEAD_SEARCH_RE.test(t)) return "search";
    if (LEAD_READ_RE.test(t)) return "read";
    if (LEAD_THINK_RE.test(t)) return "think";
    if (LEAD_WRITE_RE.test(t)) return "write";
    if (COMPOSE_RE.test(t)) return "compose";
    if (CODE_RE.test(t)) return "code";
    if (SEARCH_RE.test(t)) return "search";
    if (READ_RE.test(t)) return "read";
    if (WRITE_RE.test(t)) return "write";
    if (THINK_RE.test(t)) return "think";
    return "think";
  };

  const VALID_BODIES = new Set(["default", "think", "search", "read", "code", "write", "compose", "blocked"]);
  const normalizeBody = (b) => (VALID_BODIES.has(b) ? b : "default");

  const tracked = new Set();
  const markMeta = new WeakMap();
  const lastLeftByCid = new Map();
  const timers = new Set();

  const armTimer = (fn, ms) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  };

  const cancelTimer = (id) => {
    if (id) {
      window.clearTimeout(id);
      timers.delete(id);
    }
  };

  const getCidOf = (el) => {
    const v = el && el.closest && el.closest('[data-testid="conversation-view"]');
    return v ? (v.getAttribute("data-cascade-id") || "").trim().toLowerCase() : "";
  };

  const sheetKeyOf = (kind, body) => (kind === "grow" ? "grow" : body + "." + (kind === "tail" ? "loop" : kind));

  const nextStageAfter = (kind, body, wanted) => {
    if (kind === "grow") return { kind: "in", body: wanted };
    if (kind === "in") return { kind: "loop", body };
    if (kind === "tail") return body === wanted ? { kind: "loop", body } : { kind: "out", body };
    if (kind === "out") return { kind: "in", body: wanted };
    return body === wanted ? { kind: "loop", body } : { kind: "out", body };
  };

  const getStripAnim = (strip) => {
    if (!strip || typeof strip.getAnimations !== "function") return null;
    const list = strip.getAnimations();
    for (let i = 0; i < list.length; i++) {
      const nm = list[i].animationName || "";
      if (nm === "cd-wm-play-a" || nm === "cd-wm-play-b") return list[i];
    }
    return list[0] || null;
  };

  const readCurrentStageMs = (meta) => {
    if (!meta) return 0;
    const activeLayer = meta.layers && meta.layers[meta.activeSlot];
    const strip = activeLayer && activeLayer.querySelector(".cd-wm-strip");
    const anim = getStripAnim(strip);
    if (anim && typeof anim.currentTime === "number" && Number.isFinite(anim.currentTime)) {
      return Math.max(0, anim.currentTime);
    }
    return Math.max(0, performance.now() - (meta.stageStartedAt || performance.now()));
  };

  const snapAnimToFrameGrid = (strip, seekMs) => {
    const anim = getStripAnim(strip);
    if (!anim) return;
    if (seekMs > 0) {
      try {
        anim.currentTime = seekMs;
      } catch {}
    }
    if (anim.ready && typeof anim.ready.then === "function") {
      anim.ready
        .then(() => {
          if (!strip.isConnected) return;
          if (typeof anim.startTime === "number" && typeof anim.currentTime === "number") {
            const originMod = (typeof performance !== "undefined" && performance.timeOrigin ? performance.timeOrigin : 0) % 100;
            const n = originMod + anim.startTime + 0.5;
            const residual = n - Math.floor(n / FRAME_MS) * FRAME_MS - 0.5;
            if (residual > 0.5) {
              anim.currentTime = Number(anim.currentTime) + residual;
            }
          }
        })
        .catch(() => {});
    }
  };

  const ensureDualLayers = (el) => {
    let layerA = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="a"]');
    let layerB = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="b"]');
    if (!layerA || !layerB) {
      el.innerHTML = MARK_INNER;
      layerA = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="a"]');
      layerB = el.querySelector(':scope > .cd-wm-layer[data-cd-wm-slot="b"]');
    }
    return { a: layerA, b: layerB };
  };

  const stageLayerPaint = (layer, key, totalFrames, playFrames, startFrame) => {
    if (!layer) return null;
    decodeOneSheet(key);
    const url = SHEET_URLS[key] || SHEET_URLS["default.loop"];
    const strip = layer.querySelector(".cd-wm-strip");
    const box = layer.querySelector(".cd-wm-box");
    if (!strip || !box) return null;
    if (layer._cdSheetKey !== key) {
      strip.style.backgroundImage = 'url("' + url + '")';
      layer._cdSheetKey = key;
    }
    const fullH = totalFrames * 20;
    const startPx = -(startFrame * 20);
    const endPx = -((startFrame + Math.max(1, playFrames) - 1) * 20);
    layer.style.setProperty("--cd-wm-h", fullH + "px");
    layer.style.setProperty("--cd-wm-start", startPx + "px");
    layer.style.setProperty("--cd-wm-end", endPx + "px");
    layer.setAttribute("data-cd-wm-frames", String(playFrames));
    return strip;
  };

  const prewarmStandbySlot = (meta, kind, body) => {
    if (!meta || !meta.layers) return;
    const next = nextStageAfter(kind, body, meta.wanted);
    const nextKey = sheetKeyOf(next.kind, next.body);
    const nextInfo = SHEETS[nextKey] || SHEETS["default.loop"];
    const standbyKey = meta.activeSlot === "a" ? "b" : "a";
    const standbyLayer = meta.layers[standbyKey];
    if (!standbyLayer) return;
    standbyLayer.removeAttribute("data-cd-wm-active");
    standbyLayer.removeAttribute("data-cd-wm-fade");
    standbyLayer.removeAttribute("data-cd-wm-play");
    stageLayerPaint(standbyLayer, nextKey, nextInfo.frames, nextInfo.frames, 0);
  };

  const bindStripEvents = (el, meta) => {
    if (meta.eventsBound || !meta.layers) return;
    meta.eventsBound = true;
    const onEnd = (ev) => {
      const layer = ev.currentTarget.closest(".cd-wm-layer");
      if (!layer || layer.getAttribute("data-cd-wm-active") !== "1") return;
      if (ev.animationName !== "cd-wm-play-a" && ev.animationName !== "cd-wm-play-b") return;
      if (!el.isConnected || meta.stage === "loop" || meta.stage === "depart") return;
      advanceFromCompletedStage(el, meta);
    };
    const onIter = (ev) => {
      const layer = ev.currentTarget.closest(".cd-wm-layer");
      if (!layer || layer.getAttribute("data-cd-wm-active") !== "1") return;
      if (ev.animationName !== "cd-wm-play-a" && ev.animationName !== "cd-wm-play-b") return;
      if (!el.isConnected || meta.stage !== "loop") return;
      if (meta.wanted !== meta.body && meta.exitOnIteration) {
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
      }
    };
    for (const k of ["a", "b"]) {
      const strip = meta.layers[k] && meta.layers[k].querySelector(".cd-wm-strip");
      if (strip) {
        strip.addEventListener("animationend", onEnd);
        strip.addEventListener("animationiteration", onIter);
      }
    }
  };

  function advanceFromCompletedStage(el, meta) {
    cancelTimer(meta.timer);
    meta.timer = 0;
    const next = nextStageAfter(meta.stage, meta.body, meta.wanted);
    enterStage(el, meta, next.kind, next.body, 0, false);
  }

  const scheduleSeamExit = (el, meta) => {
    if (meta.stage !== "loop" || meta.body === meta.wanted) return;
    cancelTimer(meta.seamTimer);
    meta.seamTimer = 0;
    const key = sheetKeyOf("loop", meta.body);
    const info = SHEETS[key] || SHEETS["default.loop"];
    if (meta.body === "blocked" || meta.wanted === "blocked" || info.held) {
      meta.exitOnIteration = false;
      enterStage(el, meta, "out", meta.body, 0, false);
      return;
    }
    prewarmStandbySlot(meta, "loop", meta.body);
    const loopDur = info.frames * FRAME_MS;
    const curMs = readCurrentStageMs(meta) % loopDur;
    if (info.seams && info.seams.length) {
      let nextSeamMs = -1;
      for (let i = 0; i < info.seams.length; i++) {
        const sMs = info.seams[i] * FRAME_MS;
        if (sMs > curMs + 45) {
          nextSeamMs = sMs;
          break;
        }
      }
      if (nextSeamMs > 0) {
        meta.exitOnIteration = false;
        meta.seamTimer = armTimer(() => {
          meta.seamTimer = 0;
          if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
          enterStage(el, meta, "out", meta.body, 0, false);
        }, Math.max(16, Math.round(nextSeamMs - curMs)));
        return;
      }
      meta.exitOnIteration = true;
      meta.seamTimer = armTimer(() => {
        meta.seamTimer = 0;
        if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
      }, Math.max(32, Math.round(loopDur - curMs + 90)));
      return;
    }
    const remainMs = loopDur - curMs;
    if (remainMs <= TAIL_REMAIN_THRESHOLD_MS || info.frames <= TAIL_FRAMES + 4) {
      meta.exitOnIteration = true;
      meta.seamTimer = armTimer(() => {
        meta.seamTimer = 0;
        if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
        meta.exitOnIteration = false;
        enterStage(el, meta, "out", meta.body, 0, false);
      }, Math.max(32, Math.round(remainMs + 90)));
      return;
    }
    const bodyElapsed = performance.now() - (meta.bodyStartedAt || meta.stageStartedAt);
    if (bodyElapsed < MIN_TAIL_ELAPSED_MS) {
      const holdMs = Math.min(remainMs - TAIL_REMAIN_THRESHOLD_MS, MIN_TAIL_ELAPSED_MS - bodyElapsed);
      meta.seamTimer = armTimer(() => {
        meta.seamTimer = 0;
        if (!el.isConnected || meta.stage !== "loop" || meta.body === meta.wanted) return;
        scheduleSeamExit(el, meta);
      }, Math.max(24, Math.round(holdMs)));
      return;
    }
    meta.exitOnIteration = false;
    enterStage(el, meta, "tail", meta.body, 0, true);
  };

  function enterStage(el, meta, kind, body, seekMs, crossfadeTail) {
    cancelTimer(meta.timer);
    cancelTimer(meta.seamTimer);
    meta.timer = 0;
    meta.seamTimer = 0;
    meta.exitOnIteration = false;
    meta.layers = ensureDualLayers(el);
    bindStripEvents(el, meta);

    const key = sheetKeyOf(kind, body);
    const info = SHEETS[key] || SHEETS["default.loop"];
    const totalFrames = info.frames;
    const isTail = kind === "tail";
    const startFrame = isTail ? Math.max(0, totalFrames - TAIL_FRAMES) : 0;
    const playFrames = isTail ? totalFrames - startFrame : totalFrames;

    const prevSlot = meta.activeSlot;
    const prevLayer = prevSlot ? meta.layers[prevSlot] : null;
    const useSameSlot = !prevLayer || (!crossfadeTail && prevLayer._cdSheetKey === key && meta.stage !== kind);
    const nextSlot = useSameSlot ? (prevSlot || "a") : prevSlot === "a" ? "b" : "a";
    const nextLayer = meta.layers[nextSlot];
    const otherLayer = meta.layers[nextSlot === "a" ? "b" : "a"];

    if (crossfadeTail && prevLayer && prevLayer !== nextLayer) {
      const curMs = readCurrentStageMs(meta) % (totalFrames * FRAME_MS);
      const frozenFrame = Math.min(totalFrames - 1, Math.floor(curMs / FRAME_MS));
      prevLayer.removeAttribute("data-cd-wm-play");
      prevLayer.removeAttribute("data-cd-wm-fade");
      prevLayer.setAttribute("data-cd-wm-active", "1");
      prevLayer.style.setProperty("--cd-wm-start", -(frozenFrame * 20) + "px");
      prevLayer.style.setProperty("--cd-wm-end", -(frozenFrame * 20) + "px");
      if (meta.fadeCleanupTimer) cancelTimer(meta.fadeCleanupTimer);
      meta.fadeCleanupTimer = armTimer(() => {
        meta.fadeCleanupTimer = 0;
        if (prevLayer && prevLayer !== meta.layers[meta.activeSlot]) {
          prevLayer.removeAttribute("data-cd-wm-active");
        }
      }, 340);
    } else if (otherLayer) {
      otherLayer.removeAttribute("data-cd-wm-active");
      otherLayer.removeAttribute("data-cd-wm-fade");
      otherLayer.removeAttribute("data-cd-wm-play");
    }

    const strip = stageLayerPaint(nextLayer, key, totalFrames, playFrames, startFrame);
    const nextParity = meta.parity === "a" ? "b" : "a";
    meta.parity = nextParity;
    meta.activeSlot = nextSlot;
    if (meta.body !== body || kind === "in" || kind === "grow") {
      meta.bodyStartedAt = performance.now() - (seekMs || 0);
    }
    meta.stage = kind;
    meta.body = body;
    meta.sheetKey = key;
    meta.stageStartedAt = performance.now() - (seekMs || 0);

    nextLayer.setAttribute("data-cd-wm-active", "1");
    nextLayer.setAttribute("data-cd-wm-stage", kind);
    if (crossfadeTail) nextLayer.setAttribute("data-cd-wm-fade", "1");
    else nextLayer.removeAttribute("data-cd-wm-fade");

    if (info.held && kind === "loop") {
      nextLayer.removeAttribute("data-cd-wm-play");
      el.setAttribute("data-cd-wm-held", "1");
    } else {
      if (el.hasAttribute("data-cd-wm-held")) el.removeAttribute("data-cd-wm-held");
      nextLayer.setAttribute("data-cd-wm-play", nextParity);
    }

    el.setAttribute("data-cd-dot-mode", "wm-v18");
    el.setAttribute("data-cd-dot-state", body);
    el.setAttribute("data-cd-dot-stage", kind);
    el.setAttribute("data-cd-wm-sheet", key);
    el.setAttribute("data-cd-wm-frames", String(playFrames));
    el.setAttribute("data-cd-wm-parity", nextParity);

    if (strip && !(info.held && kind === "loop")) {
      const durMs = playFrames * FRAME_MS;
      const clampedSeek = kind === "loop" ? (seekMs || 0) % durMs : Math.min(Math.max(0, seekMs || 0), Math.max(0, durMs - FRAME_MS));
      snapAnimToFrameGrid(strip, clampedSeek);
    }

    if (!crossfadeTail) {
      prewarmStandbySlot(meta, kind, body);
    }

    if (kind === "grow" || kind === "in" || kind === "out" || kind === "tail") {
      const remainDur = Math.max(32, Math.round(playFrames * FRAME_MS - (seekMs || 0)));
      meta.timer = armTimer(() => {
        meta.timer = 0;
        if (!el.isConnected || meta.stage !== kind) return;
        advanceFromCompletedStage(el, meta);
      }, remainDur + 110);
    } else if (kind === "loop" && meta.wanted !== meta.body) {
      scheduleSeamExit(el, meta);
    }
  }

  const snapshotMetaForHandover = (meta, now) => {
    if (!meta || meta.stage === "depart") return null;
    return {
      leftAt: now,
      kind: meta.stage === "tail" ? "out" : meta.stage,
      body: meta.body || meta.wanted || "think",
      ms: meta.stage === "tail" ? 0 : readCurrentStageMs(meta)
    };
  };

  const trackDot = (el, targetActivity, isBlocked) => {
    if (!el) return;
    warmSheets();
    const wanted = isBlocked === true ? "blocked" : normalizeBody(targetActivity);
    let meta = markMeta.get(el);
    const now = performance.now();
    if (!meta) {
      const cid = getCidOf(el);
      const prev = cid ? lastLeftByCid.get(cid) : null;
      if (prev && cid) lastLeftByCid.delete(cid);
      const canHandover = !!(prev && now - prev.leftAt <= HANDOVER_MS && prev.body);
      const inSwitch = !!(el.closest && el.closest('[data-testid="conversation-view"][data-cd-switching="1"]'));
      meta = {
        stage: "grow",
        body: wanted,
        wanted,
        sheetKey: "",
        parity: "b",
        activeSlot: "a",
        layers: null,
        eventsBound: false,
        exitOnIteration: false,
        stageStartedAt: now,
        bodyStartedAt: now,
        timer: 0,
        seamTimer: 0,
        fadeCleanupTimer: 0,
        cid
      };
      markMeta.set(el, meta);
      if (inSwitch) {
        enterStage(el, meta, "loop", wanted, 0, false);
      } else if (canHandover) {
        const elapsedSinceLeave = Math.max(0, now - prev.leftAt);
        const resumeKind = prev.kind || "loop";
        const resumeBody = normalizeBody(prev.body);
        const resumeMs = (prev.ms || 0) + elapsedSinceLeave;
        if (resumeKind === "grow") {
          enterStage(el, meta, "grow", wanted, resumeMs, false);
        } else {
          enterStage(el, meta, resumeKind, resumeBody, resumeMs, false);
        }
      } else if (wanted === "blocked") {
        enterStage(el, meta, "in", "blocked", 0, false);
      } else {
        enterStage(el, meta, "grow", wanted, 0, false);
      }
    } else {
      meta.wanted = wanted;
      if (meta.stage === "depart") {
        enterStage(el, meta, "in", wanted, 0, false);
      } else if (meta.stage === "loop" && meta.body !== wanted) {
        scheduleSeamExit(el, meta);
      } else if (meta.stage === "loop" && meta.body === wanted) {
        meta.exitOnIteration = false;
        if (meta.seamTimer) {
          cancelTimer(meta.seamTimer);
          meta.seamTimer = 0;
        }
      } else if (meta.stage === "grow" || meta.stage === "out") {
        prewarmStandbySlot(meta, meta.stage, meta.body);
      }
    }
    tracked.add(el);
  };

  const cleanupDotHost = (dot) => {
    const p = dot.parentElement;
    if (dot.isConnected) dot.remove();
    if (p && p.classList && p.classList.contains("cd-dot-host") && !p.querySelector(":scope > .cd-dot-ind")) {
      p.classList.remove("cd-dot-host");
    }
  };

  const departDot = (dot, immediateHandover) => {
    const meta = markMeta.get(dot);
    const now = performance.now();
    const cid = (meta && meta.cid) || getCidOf(dot);
    if (cid && meta && meta.stage !== "depart") {
      const snap = snapshotMetaForHandover(meta, now);
      if (snap) lastLeftByCid.set(cid, snap);
    }
    tracked.delete(dot);
    if (meta) {
      cancelTimer(meta.timer);
      cancelTimer(meta.seamTimer);
      cancelTimer(meta.fadeCleanupTimer);
      meta.timer = 0;
      meta.seamTimer = 0;
      meta.fadeCleanupTimer = 0;
      meta.exitOnIteration = false;
    }
    if (!dot.isConnected) return;
    if (immediateHandover) {
      cleanupDotHost(dot);
      return;
    }
    if (dot.getAttribute("data-cd-dot-stage") === "depart") return;
    dot.setAttribute("data-cd-dot-stage", "depart");
    if (meta) meta.stage = "depart";
    const tid = armTimer(() => cleanupDotHost(dot), DEPART_MS + 20);
    if (meta) meta.timer = tid;
  };

  const pruneTracked = () => {
    const now = performance.now();
    for (const el of tracked) {
      if (!el.isConnected) {
        const meta = markMeta.get(el);
        if (meta) {
          cancelTimer(meta.timer);
          cancelTimer(meta.seamTimer);
          cancelTimer(meta.fadeCleanupTimer);
          if (meta.cid) {
            const snap = snapshotMetaForHandover(meta, now);
            if (snap) lastLeftByCid.set(meta.cid, snap);
          }
        }
        tracked.delete(el);
      }
    }
  };

  window.__cdDots = {
    mode: "modelpass-wave-25",
    sheetCount: Object.keys(SHEET_URLS).length,
    count: () => {
      pruneTracked();
      return tracked.size;
    },
    running: () => {
      pruneTracked();
      return tracked.size > 0 && !document.hidden && !document.documentElement.hasAttribute("data-cd-win-unfocused");
    },
    states: () => {
      pruneTracked();
      return [...tracked].map((el) => el.getAttribute("data-cd-dot-state") || "default");
    },
    stages: () => {
      pruneTracked();
      return [...tracked].map((el) => el.getAttribute("data-cd-dot-stage") || "loop");
    },
    sheets: () => {
      pruneTracked();
      return [...tracked].map((el) => el.getAttribute("data-cd-wm-sheet") || "");
    },
    classify: classifyActivity,
    track: trackDot
  };

  const makeDotEl = () => {
    const sp = document.createElement("span");
    sp.className = "cd-dot-ind";
    sp.setAttribute("data-cd-dot-mode", "wm-v18");
    sp.setAttribute("data-ag-plugin-ui", "1");
    sp.setAttribute("data-ag-no-i18n", "1");
    sp.setAttribute("aria-hidden", "true");
    sp.innerHTML = MARK_INNER;
    return sp;
  };

  const ensureDot = (host) => {
    if (!host) return null;
    if (!host.classList.contains("flex") && !host.classList.contains("inline-flex") && !host.classList.contains("cd-dot-host")) {
      const disp = getComputedStyle(host).display;
      if (!disp.includes("flex")) host.classList.add("cd-dot-host");
    }
    let dot = host.querySelector(':scope > .cd-dot-ind:not([data-cd-dot-stage="depart"])') || host.querySelector(":scope > .cd-dot-ind");
    if (!dot) {
      dot = makeDotEl();
      host.appendChild(dot);
    } else if (dot.getAttribute("data-cd-dot-mode") !== "wm-v18" || !dot.querySelector(":scope > .cd-wm-layer")) {
      dot.setAttribute("data-cd-dot-mode", "wm-v18");
      dot.innerHTML = MARK_INNER;
    }
    return dot;
  };

  const WORKING_LABELS = { en: "Thinking", "zh-CN": "思考中", "zh-TW": "思考中", ja: "思考中", ko: "생각 중" };
  const readWorkingLabel = () => WORKING_LABELS[_bus.getLocale ? _bus.getLocale() : "en"] || "Thinking";

  const streamTrack = new Map();
  const makeInstantEl = () => {
    const wrap = document.createElement("div");
    wrap.className = "cd-instant-wrap";
    wrap.setAttribute("data-cd-instant-loading", "1");
    wrap.setAttribute("data-ag-plugin-ui", "1");
    wrap.setAttribute("data-ag-no-i18n", "1");
    wrap.innerHTML =
      '<div class="cd-instant-row">' +
      '<span class="cd-dot-ind" data-cd-dot-mode="wm-v18" data-ag-plugin-ui="1" data-ag-no-i18n="1" aria-hidden="true">' +
      MARK_INNER +
      "</span>" +
      '<span class="animate-shimmer-text"><span class="shimmer-text-mask"><span class="shimmer-text-track"><span class="shimmer-text-content cd-instant-text">' +
      readWorkingLabel() +
      "</span></span></span></span>" +
      "</div>";
    return wrap;
  };

  const isStreamingProse = (view, cid, now) => {
    const responses = view.querySelectorAll('[data-testid="agent-response"]');
    const count = responses.length;
    if (!count) {
      streamTrack.delete(cid);
      return false;
    }
    const lastResp = responses[count - 1];
    const mds = lastResp.querySelectorAll("[data-markdown-root]");
    const len = mds.length ? (mds[mds.length - 1].textContent || "").length : 0;
    const prev = streamTrack.get(cid);
    if (!prev || prev.count !== count) {
      const freshChunk = !!(prev && count > prev.count && len > 0);
      streamTrack.set(cid, { count, len, until: freshChunk ? now + 1500 : 0 });
      return freshChunk;
    }
    if (len > prev.len) {
      prev.len = len;
      prev.until = now + 1500;
      return true;
    }
    prev.len = len;
    return now < prev.until;
  };

  const findWaitingInputRow = (view) => {
    const scope = view.querySelector('[data-turn-content="latest"]') || view;
    const rows = scope.querySelectorAll("div.text-muted-foreground.flex.items-center");
    for (let i = rows.length - 1; i >= 0; i--) {
      const txt = (rows[i].textContent || "").trim();
      if (/^(?:Waiting for user input|等待用户输入)/i.test(txt)) return rows[i];
    }
    return null;
  };

  let instantWatchTimer = 0;
  const armInstantWatch = () => {
    if (instantWatchTimer) return;
    instantWatchTimer = window.setTimeout(() => {
      timers.delete(instantWatchTimer);
      instantWatchTimer = 0;
      if (!document.hidden && document.querySelector("[data-cd-instant-loading]")) {
        sync();
      }
    }, 600);
    timers.add(instantWatchTimer);
  };

  const isLatestTurnCompleted = (view) => {
    const turns = view.querySelectorAll("[data-turn-content]");
    if (!turns.length) {
      const toolbars = view.querySelectorAll('[data-testid="cascade-system-message-toolbar"], fieldset[aria-label="Response actions"]');
      if (!toolbars.length) return false;
      const lastTb = toolbars[toolbars.length - 1];
      const userSteps = view.querySelectorAll('[data-testid="user-input-step"], [data-testid="user-message"]');
      if (!userSteps.length) return true;
      const lastUser = userSteps[userSteps.length - 1];
      return !(lastTb.compareDocumentPosition(lastUser) & 4);
    }
    const latestTurn = turns[turns.length - 1];
    return !!latestTurn.querySelector('[data-testid="cascade-system-message-toolbar"], fieldset[aria-label="Response actions"]');
  };

  const sync = () => {
    if (document.hidden) return;
    const now = performance.now();
    let anyInstantLive = false;
    try {
      const views = document.querySelectorAll('[data-testid="conversation-view"]');
      const activeCids = new Set();
      views.forEach((view) => {
        const activeCols = new Set();
        const activeDots = new Set();
        const hasComposerBusy = !!view.querySelector(
          '[data-testid="input-cancel-button"], [data-testid="send-button-loading"], [data-testid="send-button-pending"], button[data-tooltip-id="input-send-button-cancel-tooltip"]'
        );
        const turnDone = !hasComposerBusy && isLatestTurnCompleted(view);
        const hasApprovalInView =
          !turnDone &&
          !!view.querySelector(
            '[data-testid="interaction-takeover-card"], [data-testid="ask-question-option"], [data-testid="permission-target-editor"]'
          );
        const shimmers = turnDone
          ? []
          : view.querySelectorAll('[data-turn-content="latest"] .animate-shimmer-text, :not([data-turn-content]) .animate-shimmer-text');
        const liveShimmers = [];
        const seenHosts = new Set();
        shimmers.forEach((el) => {
          if (el.closest("[data-cd-instant-loading], .agc-comp-pill")) return;
          if (el.closest('[data-turn-content]:not([data-turn-content="latest"])')) return;
          const host = el.parentElement;
          if (!host || seenHosts.has(host)) return;
          seenHosts.add(host);
          liveShimmers.push(el);
        });
        const retiringDots = [];
        view.querySelectorAll(".cd-dot-ind").forEach((dot) => {
          if (dot.closest("[data-cd-instant-loading]")) return;
          const host = dot.parentElement;
          const stillActive =
            (hasApprovalInView && host && host.getAttribute("data-cd-wait-row") === "1") ||
            liveShimmers.some((s) => s.parentElement === host);
          if (!stillActive) retiringDots.push(dot);
        });
        const willHaveLiveDot = liveShimmers.length > 0 || (hasApprovalInView && !!findWaitingInputRow(view));
        for (let i = 0; i < retiringDots.length; i++) {
          departDot(retiringDots[i], willHaveLiveDot);
        }
        liveShimmers.forEach((el) => {
          const rawTxt = el.textContent || el.getAttribute("title") || "";
          const isExplicitWaitRow =
            hasApprovalInView && /^(?:Waiting for user|Needs your input|Awaiting approval|等待用户|等待确认)/i.test(rawTxt.trim());
          const activity = classifyActivity(rawTxt, el);
          const stageTag = isExplicitWaitRow ? "blocked" : activity;
          if (el.getAttribute("data-cd-stage") !== stageTag) el.setAttribute("data-cd-stage", stageTag);
          const dot = ensureDot(el.parentElement);
          if (dot) {
            activeDots.add(dot);
            trackDot(dot, activity, isExplicitWaitRow);
          }
          const col = el.closest('[data-testid$="-collapsible"], [data-testid="thinking-collapsible-trigger"]');
          if (col) {
            activeCols.add(col);
            if (col.getAttribute("data-cd-active-step") !== "1") col.setAttribute("data-cd-active-step", "1");
          }
        });
        if (hasApprovalInView) {
          const waitRow = findWaitingInputRow(view);
          if (waitRow) {
            if (waitRow.getAttribute("data-cd-wait-row") !== "1") waitRow.setAttribute("data-cd-wait-row", "1");
            const wDot = ensureDot(waitRow);
            if (wDot) {
              activeDots.add(wDot);
              trackDot(wDot, "blocked", true);
            }
          }
        }
        view.querySelectorAll("[data-cd-stage]:not(.animate-shimmer-text)").forEach((el) => {
          el.removeAttribute("data-cd-stage");
        });
        view.querySelectorAll('[data-cd-active-step="1"]').forEach((col) => {
          if (!activeCols.has(col)) col.removeAttribute("data-cd-active-step");
        });

        const vp = view.querySelector('[data-testid="autoscroll-viewport"]');
        if (!vp) return;
        const instantHost = vp.querySelector(":scope > .mx-auto > div") || vp;
        const staleDirect = instantHost !== vp ? vp.querySelector(":scope > [data-cd-instant-loading]") : null;
        if (staleDirect) staleDirect.remove();
        const existing = instantHost.querySelector(":scope > [data-cd-instant-loading]");
        const cid = (view.getAttribute("data-cascade-id") || "").trim().toLowerCase();
        if (!UUID_RE.test(cid)) {
          if (existing) existing.remove();
          return;
        }
        activeCids.add(cid);
        const sideRow = document.querySelector('[data-testid="conversation-row-sidebar"][data-cascade-id="' + cid + '"]');
        const isSwitchingView = view.hasAttribute("data-cd-switching") || view.hasAttribute("data-cd-hydrating");
        const hasSettledIdleComposer =
          !hasComposerBusy &&
          !isSwitchingView &&
          !!view.querySelector('.surface-composer [data-testid="send-button"], .surface-composer [data-testid="voice-start-button"]');
        const allowSideSpinFallback = !turnDone && !hasSettledIdleComposer;
        const isRunning =
          hasComposerBusy ||
          (allowSideSpinFallback && !!(sideRow && sideRow.querySelector('[data-testid="status-loading-spinner"]')));
        const hasNative = !!(
          liveShimmers.length > 0 ||
          view.querySelector(
            '[data-testid="agent-loading"], [data-testid="ephemeral-tool-status"], [data-turn-content="latest"] [data-testid="tool-group-elapsed"], [data-testid="interaction-takeover-card"], [data-testid="ask-question-option"], [data-testid="permission-target-editor"]'
          )
        );
        const streaming = isRunning && !hasNative ? isStreamingProse(view, cid, now) : false;
        const switchHold = view.hasAttribute("data-cd-switching") && !existing;
        const need = isRunning && !turnDone && !hasNative && !streaming && !switchHold;
        if (need) {
          anyInstantLive = true;
          if (!existing) instantHost.appendChild(makeInstantEl());
          else if (existing.nextElementSibling) instantHost.appendChild(existing);
        } else if (existing) {
          const prevDot = existing.querySelector(".cd-dot-ind");
          const prevMeta = prevDot ? markMeta.get(prevDot) : null;
          const snap = snapshotMetaForHandover(prevMeta, now);
          if (snap) lastLeftByCid.set(cid, snap);
          existing.remove();
        }
        const instDot = need ? instantHost.querySelector(":scope > [data-cd-instant-loading] .cd-dot-ind") : null;
        if (instDot) trackDot(instDot, "think", hasApprovalInView);
      });
      if (anyInstantLive) {
        armInstantWatch();
      } else if (instantWatchTimer) {
        window.clearTimeout(instantWatchTimer);
        timers.delete(instantWatchTimer);
        instantWatchTimer = 0;
      }
      for (const k of streamTrack.keys()) if (!activeCids.has(k)) streamTrack.delete(k);
      for (const k of lastLeftByCid.keys()) if (!activeCids.has(k)) lastLeftByCid.delete(k);
      pruneTracked();
    } catch {}
  };

  let queued = false;
  const schedule = () => {
    if (queued || document.hidden) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      sync();
    });
  };

  _bus.statusKick = schedule;
  _bus.cascadeHandlers.push(schedule);
  _bus.splitHandlers.push(schedule);
  _bus.classHandlers.push((el) => {
    if (el.classList.contains("animate-shimmer-text") || el.hasAttribute("data-cd-stage")) schedule();
  });
  _bus.langHandlers.push(() => {
    const lbl = readWorkingLabel();
    document.querySelectorAll(".cd-instant-row .cd-instant-text").forEach((n) => {
      if (n.textContent !== lbl) n.textContent = lbl;
    });
  });
  _bus.visHandlers.push(sync);
  warmSheets();
  sync();

  onClean(() => {
    for (const id of timers) window.clearTimeout(id);
    timers.clear();
    document.querySelectorAll("[data-cd-instant-loading]").forEach((el) => el.remove());
    document.querySelectorAll(".cd-dot-ind").forEach((el) => el.remove());
    document.querySelectorAll(".cd-dot-host").forEach((el) => el.classList.remove("cd-dot-host"));
    document.querySelectorAll("[data-cd-stage]").forEach((el) => {
      el.removeAttribute("data-cd-stage");
      el.classList.remove("cd-status-label-enter");
    });
    document.querySelectorAll('[data-cd-active-step="1"]').forEach((el) => el.removeAttribute("data-cd-active-step"));
    document.querySelectorAll('[data-cd-wait-row="1"]').forEach((el) => el.removeAttribute("data-cd-wait-row"));
    tracked.clear();
    streamTrack.clear();
    lastLeftByCid.clear();
    decodedKeys.clear();
    predecoded.length = 0;
    delete window.__cdDots;
  });
})();
