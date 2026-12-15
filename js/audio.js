/* ==========================================================================
   JOESTAR ARCHIVE — Pure Web Audio API Sound Engine (BGM + Stand SFX + Voice)
   Zero external audio files needed. Works 100% offline & on GitHub Pages.
   ========================================================================== */

(function (global) {
  'use strict';

  const AudioCtx = window.AudioContext || window.webkitAudioContext;

  let ctx = null;
  let masterGain = null;
  let sfxGain = null;

  const BGM_SRC = './audio/jojo_bgm.mp3';
  const BGM_CYCLE_MS = 2 * 60 * 1000; // 每 2 分鐘循環一次 (120 秒)

  let bgmAudio = null;
  let activeClipAudio = null;
  let bgmPlaying = false;
  let bgmCycleTimer = null;
  let sfxEnabled = true;
  let volume = 0.55;

  function playAudioClip(src, force = false) {
    if (!src) return false;
    if (!sfxEnabled && !force) return false;
    try {
      if (activeClipAudio) {
        activeClipAudio.pause();
        activeClipAudio.currentTime = 0;
      }
      const clip = new Audio(src);
      clip.volume = Math.min(1, Math.max(0, volume));
      activeClipAudio = clip;
      const p = clip.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  function ensureBgmAudio() {
    if (!bgmAudio) {
      bgmAudio = new Audio(BGM_SRC);
      bgmAudio.preload = 'auto';
      bgmAudio.volume = volume;
    }
    return bgmAudio;
  }

  function ensureContext() {
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(ctx.destination);

      sfxGain = ctx.createGain();
      sfxGain.gain.value = 0.72;
      sfxGain.connect(masterGain);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(opts) {
    const c = ensureContext();
    if (!c) return;
    const {
      freq = 440,
      endFreq = null,
      type = 'triangle',
      duration = 0.25,
      attack = 0.015,
      gain = 0.2,
      delay = 0,
      target = sfxGain,
      filterFreq = 2600,
    } = opts;

    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const filter = c.createBiquadFilter();
    const env = c.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(target);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  function playNoiseBurst(duration, gainValue, filterFreq, delay = 0) {
    const c = ensureContext();
    if (!c) return;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }

    const src = c.createBufferSource();
    src.buffer = buffer;

    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    filter.Q.value = 1.4;

    const env = c.createGain();
    const now = c.currentTime + delay;
    env.gain.setValueAtTime(gainValue, now);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(env);
    env.connect(sfxGain);

    src.start(now);
  }

  // ---------- MP3 Background Music (Loops Every 2 Minutes) ----------
  function playBgmTrackOnce() {
    const audio = ensureBgmAudio();
    audio.volume = volume;
    audio.currentTime = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
  }

  function startBgm() {
    ensureContext();
    if (bgmPlaying) return true;
    bgmPlaying = true;
    playBgmTrackOnce();
    bgmCycleTimer = window.setInterval(() => {
      if (bgmPlaying) {
        playBgmTrackOnce();
      }
    }, BGM_CYCLE_MS);
    return true;
  }

  function stopBgm() {
    bgmPlaying = false;
    if (bgmCycleTimer !== null) {
      window.clearInterval(bgmCycleTimer);
      bgmCycleTimer = null;
    }
    if (bgmAudio) {
      bgmAudio.pause();
      bgmAudio.currentTime = 0;
    }
    return false;
  }

  function toggleBgm() {
    return bgmPlaying ? stopBgm() : startBgm();
  }

  // ---------- Signature Stand SFX per Protagonist (Parts 1 – 9) ----------
  function playStandSfx(jojoId, force = false) {
    if (!sfxEnabled && !force) return;

    const list =
      global.JOJO_ARCHIVE_DATA && global.JOJO_ARCHIVE_DATA.JOJO_PROTAGONISTS;
    if (Array.isArray(list)) {
      const target = list.find((item) => item.id === jojoId);
      if (target && target.standAudioSrc) {
        playAudioClip(target.standAudioSrc, force);
        return;
      }
    }

    if (activeClipAudio) {
      activeClipAudio.pause();
      activeClipAudio.currentTime = 0;
    }

    if (!ensureContext()) return;

    switch (jojoId) {
      case 'jonathan':
        // Hamon golden sunlight ripple chord
        [293.66, 369.99, 440.0, 587.33, 659.25].forEach((f, i) => {
          playTone({
            freq: f,
            type: 'sine',
            duration: 0.65,
            attack: 0.04,
            gain: 0.12,
            delay: i * 0.045,
            filterFreq: 3200,
          });
        });
        break;

      case 'joseph':
        // Vintage Polaroid camera shutter + Hermit Purple vine spark
        playNoiseBurst(0.06, 0.25, 2200, 0);
        playTone({ freq: 220, endFreq: 680, type: 'sawtooth', duration: 0.22, gain: 0.12, delay: 0.05, filterFreq: 1600 });
        playTone({ freq: 440, endFreq: 330, type: 'triangle', duration: 0.28, gain: 0.14, delay: 0.12 });
        break;

      case 'jotaro':
        // Star Platinum: The World — deep sub-bass time-stop drop + tick
        playTone({ freq: 185, endFreq: 38, type: 'sawtooth', duration: 0.68, attack: 0.015, gain: 0.28, filterFreq: 420 });
        playTone({ freq: 92, endFreq: 30, type: 'sine', duration: 0.72, attack: 0.01, gain: 0.34, filterFreq: 260 });
        playNoiseBurst(0.16, 0.18, 900, 0.03);
        playTone({ freq: 1180, type: 'sine', duration: 0.09, attack: 0.005, gain: 0.09, delay: 0.42 });
        break;

      case 'josuke4':
        // Crazy Diamond — ascending crystalline restoration shimmer
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
          playTone({
            freq: f,
            type: 'triangle',
            duration: 0.36,
            attack: 0.01,
            gain: 0.12,
            delay: i * 0.055,
            filterFreq: 4200,
          });
        });
        break;

      case 'giorno':
        // Gold Experience / Requiem — radiant golden harp swell
        [246.94, 369.99, 493.88, 587.33, 739.99, 987.77].forEach((f, i) => {
          playTone({
            freq: f,
            type: 'triangle',
            duration: 0.8,
            attack: 0.03,
            gain: 0.11,
            delay: i * 0.05,
            filterFreq: 2800,
          });
        });
        break;

      case 'jolyne':
        // Stone Free — taut silk string plucks + ocean shimmer
        [392.0, 493.88, 659.25].forEach((f, i) => {
          playTone({
            freq: f,
            endFreq: f * 1.03,
            type: 'sawtooth',
            duration: 0.34,
            attack: 0.008,
            gain: 0.09,
            delay: i * 0.06,
            filterFreq: 1900,
          });
        });
        playNoiseBurst(0.28, 0.09, 1600, 0.08);
        break;

      case 'johnny':
        // Tusk — accelerating golden spiral spin glide
        playTone({ freq: 180, endFreq: 860, type: 'triangle', duration: 0.42, attack: 0.02, gain: 0.18, filterFreq: 2600 });
        playTone({ freq: 270, endFreq: 1290, type: 'sine', duration: 0.42, attack: 0.04, gain: 0.11, delay: 0.05, filterFreq: 3600 });
        break;

      case 'josuke8':
        // Soft & Wet — buoyant translucent soap bubble pops
        [360, 520, 690].forEach((f, i) => {
          playTone({
            freq: f,
            endFreq: f * 1.75,
            type: 'sine',
            duration: 0.14,
            attack: 0.008,
            gain: 0.16,
            delay: i * 0.09,
            filterFreq: 3400,
          });
        });
        break;

      case 'jodio':
      default:
        // November Rain — crisp heavy gravity raindrop cascade
        [0, 0.05, 0.11, 0.16, 0.23].forEach((d, i) => {
          playTone({
            freq: 260 - i * 24,
            endFreq: 95,
            type: 'sine',
            duration: 0.16,
            attack: 0.005,
            gain: 0.19,
            delay: d,
            filterFreq: 900,
          });
          playNoiseBurst(0.05, 0.12, 2400, d);
        });
        break;
    }
  }

  function playUiClick() {
    if (!sfxEnabled) return;
    playTone({
      freq: 520,
      endFreq: 420,
      type: 'sine',
      duration: 0.075,
      attack: 0.005,
      gain: 0.09,
      filterFreq: 1800,
    });
  }

  function playDrawQuote() {
    if (!sfxEnabled) return;
    [440, 554.37, 659.25].forEach((f, i) => {
      playTone({
        freq: f,
        type: 'triangle',
        duration: 0.26,
        attack: 0.01,
        gain: 0.1,
        delay: i * 0.05,
        filterFreq: 2400,
      });
    });
  }

  function playCopySfx() {
    if (!sfxEnabled) return;
    playTone({ freq: 660, type: 'sine', duration: 0.1, attack: 0.006, gain: 0.1 });
    playTone({ freq: 880, type: 'sine', duration: 0.14, attack: 0.006, gain: 0.1, delay: 0.065 });
  }

  // ---------- Optional Web Speech API Reading or Authentic Voice Clip ----------
  function speakQuote(jpText, zhText, audioSrc = null) {
    if (audioSrc) {
      playAudioClip(audioSrc, true);
      return true;
    }
    if (!('speechSynthesis' in window)) {
      playDrawQuote();
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
      const zhVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('zh'));

      const utterance = new SpeechSynthesisUtterance(jpVoice && jpText ? jpText : zhText || jpText);
      if (jpVoice && jpText) {
        utterance.voice = jpVoice;
        utterance.lang = 'ja-JP';
      } else if (zhVoice) {
        utterance.voice = zhVoice;
        utterance.lang = 'zh-TW';
      } else {
        utterance.lang = jpText ? 'ja-JP' : 'zh-TW';
      }
      utterance.rate = 0.96;
      utterance.volume = Math.min(1, Math.max(0.25, volume + 0.25));
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      playDrawQuote();
      return false;
    }
  }

  function setVolume(nextVal) {
    volume = Math.min(1, Math.max(0, Number(nextVal)));
    if (bgmAudio) {
      bgmAudio.volume = volume;
    }
    if (activeClipAudio) {
      activeClipAudio.volume = volume;
    }
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 0.03);
    }
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    if (sfxEnabled) {
      ensureContext();
      playUiClick();
    }
    return sfxEnabled;
  }

  global.JOJO_AUDIO = {
    toggleBgm,
    startBgm,
    stopBgm,
    toggleSfx,
    setVolume,
    playAudioClip,
    playStandSfx,
    playUiClick,
    playDrawQuote,
    playCopySfx,
    speakQuote,
    isBgmPlaying: () => bgmPlaying,
    isSfxEnabled: () => sfxEnabled,
    getVolume: () => volume,
  };
})(window);
