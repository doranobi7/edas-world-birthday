/**
 * EDA'S WORLD ♡ — MAIN JAVASCRIPT CONTROLLER
 * Fully interactive 3D Flipbook Magazine, Memory Wheel, Polaroid Scrapbook,
 * Her Art Exhibition, Smartphone Chat, 100 Reasons, and Birthday Surprise!
 */

(function () {
  'use strict';

  // Fallback configuration if config.js failed to load
  const CONFIG = window.EDA_CONFIG || {
    name: 'Eda',
    nickname: 'Bugu',
    reasons: []
  };

  /* ==========================================================================
     1. WEB AUDIO API SYNTHESIZER (NO EXTERNAL AUDIO FILES NEEDED FOR SFX!)
     ========================================================================== */
  let audioCtx = null;
  let isSoundMuted = false;
  let isMelodyPlaying = false;
  let melodyInterval = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Play gentle melodic chime
  function playChime(freqs = [523.25, 659.25, 783.99, 1046.5], duration = 1.2) {
    if (isSoundMuted || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.15, now + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + duration);
      });
    } catch (e) {
      console.warn('Audio error', e);
    }
  }

  // Play paper page flip rustle
  function playPageFlip() {
    if (isSoundMuted || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.25);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  }

  // Play candle breath puff
  function playBlowSound() {
    if (isSoundMuted || !audioCtx) return;
    try {
      const now = audioCtx.currentTime;
      const bufferSize = audioCtx.sampleRate * 0.5;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(400, now);
      filter.frequency.exponentialRampToValueAtTime(80, now + 0.5);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      noise.start(now);
      noise.stop(now + 0.5);
    } catch (e) {}
  }

  // Soft ambient synthesized melody loop
  function toggleMelody() {
    initAudio();
    const btn = document.getElementById('musicToggleBtn');
    const audioEl = document.getElementById('bgMusicPlayer');

    // If an external mp3 is provided in audio/birthday-song.mp3 and playable
    if (audioEl && audioEl.canPlayType && audioEl.currentSrc) {
      if (audioEl.paused) {
        audioEl.play().then(() => {
          btn.classList.add('playing');
        }).catch(() => {
          startSynthesizedMelody();
        });
        return;
      } else {
        audioEl.pause();
        btn.classList.remove('playing');
        return;
      }
    }

    // Otherwise use lovely synthesized lullaby melody
    if (isMelodyPlaying) {
      stopSynthesizedMelody();
      btn.classList.remove('playing');
    } else {
      startSynthesizedMelody();
      btn.classList.add('playing');
    }
  }

  function startSynthesizedMelody() {
    isMelodyPlaying = true;
    const notes = [
      [261.63, 329.63, 392.00], // C major
      [220.00, 261.63, 329.63], // A minor
      [174.61, 220.00, 261.63], // F major
      [196.00, 246.94, 293.66]  // G major
    ];
    let step = 0;

    function playChord() {
      if (!isMelodyPlaying || !audioCtx) return;
      const chord = notes[step % notes.length];
      chord.forEach(f => {
        try {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f * 1.5, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.2);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start();
          osc.stop(audioCtx.currentTime + 2.2);
        } catch (e) {}
      });
      step++;
    }

    playChord();
    melodyInterval = setInterval(playChord, 2400);
  }

  function stopSynthesizedMelody() {
    isMelodyPlaying = false;
    if (melodyInterval) clearInterval(melodyInterval);
  }

  /* ==========================================================================
     2. AMBIENT PARTICLES (HEARTS, STARS, LILY PETALS)
     ========================================================================== */
  const canvas = document.getElementById('ambientCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let particles = [];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * (canvas ? canvas.width : 800);
      this.y = (canvas ? canvas.height : 600) + Math.random() * 50;
      this.vx = (Math.random() - 0.5) * 0.8;
      this.vy = -(Math.random() * 1.2 + 0.6);
      this.size = Math.random() * 14 + 10;
      this.alpha = Math.random() * 0.5 + 0.3;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.03;
      this.type = Math.random() < 0.5 ? 'heart' : (Math.random() < 0.8 ? 'star' : 'petal');
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotSpeed;
      if (this.y < -30) {
        this.reset();
      }
    }
    draw() {
      if (!ctx) return;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.alpha;

      if (this.type === 'heart') {
        ctx.fillStyle = '#ff4d79';
        ctx.font = `${this.size}px serif`;
        ctx.fillText('♡', -this.size / 2, this.size / 2);
      } else if (this.type === 'star') {
        ctx.fillStyle = '#ffd700';
        ctx.font = `${this.size * 0.8}px serif`;
        ctx.fillText('✦', -this.size / 2, this.size / 2);
      } else {
        // Lily flower petal
        ctx.fillStyle = '#fbdde4';
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size * 0.6, this.size * 0.25, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  for (let i = 0; i < 28; i++) {
    particles.push(new Particle());
  }

  function animateAmbient() {
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
    }
    requestAnimationFrame(animateAmbient);
  }
  animateAmbient();

  // Burst of Confetti & Sparkles
  function triggerConfetti(startX = window.innerWidth / 2, startY = window.innerHeight * 0.45) {
    initAudio();
    playChime();
    const colors = ['#ff3377', '#f3c77a', '#ffffff', '#c2305f', '#ffb3c9'];
    for (let i = 0; i < 60; i++) {
      const p = new Particle();
      p.x = startX;
      p.y = startY;
      p.vx = (Math.random() - 0.5) * 16;
      p.vy = -Math.random() * 14 - 3;
      particles.push(p);
    }
  }

  /* ==========================================================================
     0. SURPRISE INTRODUCTION & PASSWORD CONTROLLER
     ========================================================================== */
  const introOverlay = document.getElementById('introOverlay');
  const introScreens = {
    1: document.getElementById('introScreen1'),
    2: document.getElementById('introScreen2'),
    3: document.getElementById('introScreen3'),
    4: document.getElementById('introScreen4'),
    5: document.getElementById('introScreen5')
  };

  const introYesBtn = document.getElementById('introYesBtn');
  const introNoBtn = document.getElementById('introNoBtn');
  const introGoBackBtn = document.getElementById('introGoBackBtn');
  const introRetryBtn = document.getElementById('introRetryBtn');

  const passwordDotsDisplay = document.getElementById('passwordDotsDisplay');
  const keypadBtns = document.querySelectorAll('.keypad-btn');
  const keypadBackspace = document.getElementById('keypadBackspace');
  const keypadClear = document.getElementById('keypadClear');
  const keypadSubmit = document.getElementById('keypadSubmit');

  const introPhoto1 = document.getElementById('introPhoto1');
  const introPhoto3 = document.getElementById('introPhoto3');

  let enteredCode = '';
  const targetPasscode = String(CONFIG.passcode || '0000');
  const codeLength = Math.max(4, targetPasscode.length);

  // Set custom intro photo from config if defined
  if (CONFIG.introPhoto) {
    if (introPhoto1) introPhoto1.src = CONFIG.introPhoto;
    if (introPhoto3) introPhoto3.src = CONFIG.introPhoto;
  }

  function showIntroScreen(num) {
    Object.keys(introScreens).forEach(k => {
      if (introScreens[k]) {
        introScreens[k].classList.remove('active');
      }
    });
    if (introScreens[num]) {
      introScreens[num].classList.add('active');
    }
  }

  function updateDots() {
    if (!passwordDotsDisplay) return;
    let html = '';
    for (let i = 0; i < codeLength; i++) {
      const isFilled = i < enteredCode.length;
      html += `<div class="pwd-dot ${isFilled ? 'filled' : ''}"></div>`;
    }
    passwordDotsDisplay.innerHTML = html;
  }

  function checkPassword() {
    if (enteredCode === targetPasscode) {
      // Correct!
      initAudio();
      playChime([523.25, 659.25, 783.99, 1046.5, 1318.51]);
      triggerConfetti();
      showIntroScreen(5);

      setTimeout(() => {
        if (introOverlay) {
          introOverlay.classList.add('fade-out');
          setTimeout(() => {
            introOverlay.classList.add('hidden');
          }, 1200);
        }
      }, 2500);
    } else {
      // Incorrect!
      initAudio();
      playPageFlip();
      showIntroScreen(4);
    }
  }

  // Check dev bypass
  const urlParams = new URLSearchParams(window.location.search);
  const isDevBypass = CONFIG.devBypass === true || urlParams.has('dev') || urlParams.has('bypass');

  if (isDevBypass && introOverlay) {
    introOverlay.classList.add('hidden');
  } else {
    updateDots();

    if (introYesBtn) {
      introYesBtn.addEventListener('click', () => {
        initAudio();
        playChime([659.25, 880.0]);
        showIntroScreen(3);
      });
    }

    if (introNoBtn) {
      introNoBtn.addEventListener('click', () => {
        initAudio();
        showIntroScreen(2);
      });
    }

    if (introGoBackBtn) {
      introGoBackBtn.addEventListener('click', () => {
        initAudio();
        showIntroScreen(1);
      });
    }

    if (introRetryBtn) {
      introRetryBtn.addEventListener('click', () => {
        initAudio();
        enteredCode = '';
        updateDots();
        showIntroScreen(3);
      });
    }

    keypadBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        initAudio();
        playPageFlip();
        btn.classList.add('pressed');
        setTimeout(() => btn.classList.remove('pressed'), 150);

        const key = btn.getAttribute('data-key');
        if (enteredCode.length < codeLength) {
          enteredCode += key;
          updateDots();
          if (enteredCode.length === targetPasscode.length) {
            setTimeout(checkPassword, 250);
          }
        }
      });
    });

    if (keypadBackspace) {
      keypadBackspace.addEventListener('click', () => {
        initAudio();
        playPageFlip();
        if (enteredCode.length > 0) {
          enteredCode = enteredCode.slice(0, -1);
          updateDots();
        }
      });
    }

    if (keypadClear) {
      keypadClear.addEventListener('click', () => {
        initAudio();
        playPageFlip();
        enteredCode = '';
        updateDots();
      });
    }

    if (keypadSubmit) {
      keypadSubmit.addEventListener('click', () => {
        if (enteredCode.length > 0) {
          checkPassword();
        }
      });
    }

    // Keyboard support for keypad
    document.addEventListener('keydown', (e) => {
      // Only capture if screen 3 is active
      if (!introScreens[3] || !introScreens[3].classList.contains('active')) return;

      if ((e.key >= '0' && e.key <= '9') || e.key === '*' || e.key === '#') {
        if (enteredCode.length < codeLength) {
          initAudio();
          playPageFlip();
          enteredCode += e.key;
          updateDots();
          if (enteredCode.length === targetPasscode.length) {
            setTimeout(checkPassword, 250);
          }
        }
      } else if (e.key === 'Backspace') {
        if (enteredCode.length > 0) {
          initAudio();
          playPageFlip();
          enteredCode = enteredCode.slice(0, -1);
          updateDots();
        }
      } else if (e.key === 'Enter') {
        if (enteredCode.length > 0) {
          checkPassword();
        }
      }
    });
  }

  /* ==========================================================================
     3. GRAND ENTRANCE CURTAIN & 0-30 AGE UNLOCK GATE (RIGHT AGE: 19)
     ========================================================================== */
  const enterWorldBtn = document.getElementById('enterWorldBtn');
  const curtainStage = document.getElementById('curtainStage');
  const ageGateOverlay = document.getElementById('ageGateOverlay');
  const ageGateCard = document.getElementById('ageGateCard');
  const ageCounterRing = document.getElementById('ageCounterRing');
  const ageCounterValue = document.getElementById('ageCounterValue');
  const ageCounterUnit = document.getElementById('ageCounterUnit');
  const ageGateFeedback = document.getElementById('ageGateFeedback');
  const ageNumberGrid = document.getElementById('ageNumberGrid');
  const ageContinueBtn = document.getElementById('ageContinueBtn');

  const targetAge = Number(CONFIG.birthdayAge ?? 19);
  const ageMin = Number(CONFIG.ageRange?.min ?? 0);
  const ageMax = Number(CONFIG.ageRange?.max ?? 30);

  let currentDisplayAge = ageMin;
  let ageAnimTimer = null;
  let ageUnlockTimer = null;
  let isAgeUnlocked = false;
  let hasUserPickedAge = false;
  let isCurtainsOpened = false;

  function formatAgeNum(n) {
    return n < 10 ? `0${n}` : `${n}`;
  }

  function animateCounterTo(target, durationMs, onComplete) {
    if (ageAnimTimer) {
      clearInterval(ageAnimTimer);
      ageAnimTimer = null;
    }
    const start = currentDisplayAge;
    const diff = target - start;
    if (diff === 0) {
      if (ageCounterValue) ageCounterValue.textContent = formatAgeNum(target);
      if (onComplete) onComplete();
      return;
    }

    const totalSteps = Math.abs(diff);
    const stepDelay = Math.max(14, Math.min(34, Math.floor(durationMs / totalSteps)));
    const direction = diff > 0 ? 1 : -1;

    if (ageCounterRing) ageCounterRing.classList.add('ticking');

    ageAnimTimer = setInterval(() => {
      currentDisplayAge += direction;
      if (ageCounterValue) ageCounterValue.textContent = formatAgeNum(currentDisplayAge);
      if (currentDisplayAge === target) {
        clearInterval(ageAnimTimer);
        ageAnimTimer = null;
        if (ageCounterRing) ageCounterRing.classList.remove('ticking');
        if (onComplete) onComplete();
      }
    }, stepDelay);
  }

  function completeAgeUnlock() {
    if (ageUnlockTimer) {
      clearTimeout(ageUnlockTimer);
      ageUnlockTimer = null;
    }
    if (ageGateOverlay) {
      ageGateOverlay.classList.add('unlocked');
      ageGateOverlay.classList.remove('active');
    }
    setTimeout(() => {
      if (!isMelodyPlaying) {
        toggleMelody();
      }
    }, 500);
  }

  function handleAgePick(age, btnEl) {
    if (isAgeUnlocked) return;
    hasUserPickedAge = true;
    initAudio();
    playPageFlip();

    if (ageNumberGrid) {
      ageNumberGrid.querySelectorAll('.age-num-btn').forEach(b => b.classList.remove('active'));
    }
    if (btnEl) btnEl.classList.add('active');

    animateCounterTo(age, 420, () => {
      if (age === targetAge) {
        isAgeUnlocked = true;
        playChime([523.25, 659.25, 783.99, 1046.5, 1318.51]);
        triggerConfetti();
        if (btnEl) btnEl.classList.add('correct');
        if (ageCounterRing) ageCounterRing.classList.add('unlocked');
        if (ageCounterUnit) ageCounterUnit.textContent = 'HAPPY 19TH ♡';
        if (ageGateCard) ageGateCard.classList.add('celebrating');
        if (ageGateFeedback) {
          ageGateFeedback.className = 'age-gate-feedback success';
          ageGateFeedback.textContent = `👑 Age ${targetAge} Unlocked! Happy ${targetAge}th Birthday, My Princess Bugu! 💖`;
        }
        if (ageContinueBtn) ageContinueBtn.classList.add('visible');

        ageUnlockTimer = setTimeout(completeAgeUnlock, 2400);
      } else {
        if (btnEl) btnEl.classList.add('wrong');
        if (ageGateCard) {
          ageGateCard.classList.remove('shake');
          void ageGateCard.offsetWidth;
          ageGateCard.classList.add('shake');
        }
        if (ageGateFeedback) {
          ageGateFeedback.className = 'age-gate-feedback error';
          ageGateFeedback.textContent = age < targetAge
            ? `Hehe not ${age}! Try a little higher, Bugu ✨`
            : `Whoa not ${age}! 😂 Pick a younger age!`;
        }
      }
    });
  }

  function initAgeGate() {
    if (!ageNumberGrid || ageNumberGrid.children.length > 0) return;
    for (let n = ageMin; n <= ageMax; n++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'age-num-btn';
      btn.setAttribute('data-age', String(n));
      btn.textContent = String(n);
      btn.addEventListener('click', () => handleAgePick(n, btn));
      ageNumberGrid.appendChild(btn);
    }
    if (ageContinueBtn) {
      ageContinueBtn.addEventListener('click', completeAgeUnlock);
    }
  }

  initAgeGate();

  function openCurtains() {
    if (isCurtainsOpened) return;
    isCurtainsOpened = true;
    initAudio();
    playChime([523.25, 659.25, 783.99, 1046.5]);
    triggerConfetti();

    if (ageGateOverlay) {
      ageGateOverlay.classList.add('active');
      ageGateOverlay.setAttribute('aria-hidden', 'false');
    }
    if (curtainStage) {
      curtainStage.classList.add('opened');
    }

    // Play sweeping 0 -> 30 -> 0 intro number animation as the curtains part
    setTimeout(() => {
      if (isAgeUnlocked || hasUserPickedAge) return;
      currentDisplayAge = ageMin;
      if (ageCounterValue) ageCounterValue.textContent = formatAgeNum(ageMin);
      animateCounterTo(ageMax, 750, () => {
        if (isAgeUnlocked || hasUserPickedAge) return;
        setTimeout(() => {
          if (isAgeUnlocked || hasUserPickedAge) return;
          animateCounterTo(ageMin, 420, () => {
            if (!isAgeUnlocked && !hasUserPickedAge && ageCounterValue) {
              ageCounterValue.textContent = '?';
            }
          });
        }, 160);
      });
    }, 350);
  }

  if (enterWorldBtn) {
    enterWorldBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCurtains();
    });
  }

  if (curtainStage) {
    curtainStage.addEventListener('click', openCurtains);
  }

  /* ==========================================================================
     4. HERO CHECKLIST & POPULATION
     ========================================================================== */
  const heroChecklistEl = document.getElementById('heroChecklist');
  if (heroChecklistEl && CONFIG.heroChecklist) {
    heroChecklistEl.innerHTML = CONFIG.heroChecklist.map(item => `
      <li class="checklist-item">
        <span class="checklist-box">✓</span>
        <span>${item.text}</span>
      </li>
    `).join('');
  }

  /* ==========================================================================
     5. 15-PAGE 3D INTERACTIVE DIGITAL MAGAZINE ("THE EDA EDIT")
     ========================================================================== */
  const magazinePages = [
    // Page 1: Front Cover
    {
      type: 'cover',
      html: `
        <div class="cover-page">
          <div class="cover-header">
            <h1 class="cover-masthead">THE EDA EDIT</h1>
            <div class="cover-sub-bar">
              <span>Birthday Edition · Issue No. 01</span>
              <span>Exclusive Feature</span>
            </div>
          </div>
          <div class="cover-photo-frame" onclick="window.openLightbox('images/eda/eda-cover.jpg', 'The Eda Edit Cover Portrait')">
            <img src="images/eda/eda-cover.jpg" alt="Cover Star Eda">
          </div>
          <div class="cover-banner-bottom">Smart · Kind · Beautiful · You ♡</div>
          <div class="cover-footer">
            <span>Special Collector's Item</span>
            <span>Made with all my heart ♡</span>
          </div>
          <div class="page-number">01</div>
        </div>
      `
    },
    // Page 2: Table of Contents & Welcome Note
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Editor's Letter</span>
          <h2 style="font-family:var(--font-serif); font-size:26px; color:var(--bg-rose-dark); margin:10px 0;">This Edition Is All About You</h2>
          <p class="editorial-lead">
            Welcome to your very own luxury digital magazine, Eda. Inside these pages, you'll find a celebration 
            of your warmth, your contagious laughter, your incredible artistic talent, and the everyday magic you bring into my life.
          </p>
          <div class="editorial-quote-box">
            "Because you're not just a friend; you're family." ♡
          </div>
          <h4 style="font-family:var(--font-serif); font-size:16px; margin-top:20px; color:var(--rose-accent);">What's Inside This Issue:</h4>
          <ul style="list-style:none; margin-top:8px; display:flex; flex-direction:column; gap:6px; font-size:14px;">
            <li>✦ <strong>03:</strong> The Main Character (Spotlight)</li>
            <li>✦ <strong>04:</strong> Photo Diary & Moments</li>
            <li>✦ <strong>06:</strong> Scrapbook Memories</li>
            <li>✦ <strong>08:</strong> A Personal Letter From Me</li>
            <li>✦ <strong>10:</strong> The Fun Edition (Bugu Mood Scale 👼)</li>
            <li>✦ <strong>11:</strong> "You Handled Me" (Banter & Heart 🐱♡)</li>
            <li>✦ <strong>13:</strong> Special Feature: Her Art & Lily Flowers 🌷</li>
            <li>✦ <strong>15:</strong> One Final Birthday Surprise 🎁</li>
          </ul>
          <div class="page-number">02</div>
        </div>
      `
    },
    // Page 3: The Main Character
    {
      type: 'editorial',
      html: `
        <div class="main-char-spread">
          <span class="section-tag" style="font-size:11px;">Cover Story</span>
          <h2 style="font-family:var(--font-serif); font-size:26px; color:var(--bg-rose-dark); margin:8px 0 14px;">The Main Character</h2>
          <div class="main-char-img-wrap" onclick="window.openLightbox('images/eda/eda-sweater.jpg', 'The Main Character Glow')">
            <img src="images/eda/eda-sweater.jpg" alt="Eda in Sweater">
          </div>
          <div class="char-badges">
            <span class="char-badge">Chief Joy Officer ✨</span>
            <span class="char-badge">Heart of Gold 💖</span>
            <span class="char-badge">Natural Radiance 🌿</span>
          </div>
          <p style="font-size:14px; color:var(--ink-light); margin-top:12px; line-height:1.5;">
            "Some people illuminate the room without even trying. Eda brings that rare, comforting warmth 
            that makes everybody feel safe and valued."
          </p>
          <div class="page-number">03</div>
        </div>
      `
    },
    // Page 4: Photo Diary
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Moments</span>
          <h2 style="font-family:var(--font-serif); font-size:25px; color:var(--bg-rose-dark); margin:8px 0;">Photo Diary</h2>
          <p style="font-size:13px; color:var(--ink-light);">A collection of little snapshots that never fail to bring a smile.</p>
          <div class="diary-grid">
            <div class="diary-item" onclick="window.openLightbox('images/eda/eda-blue-hoodie.jpg', 'Cozy Hoodies')">
              <img src="images/eda/eda-blue-hoodie.jpg" alt="Diary 1">
              <div class="diary-caption">Cozy Hoodie Days ♡</div>
            </div>
            <div class="diary-item" onclick="window.openLightbox('images/eda/eda-lace.jpg', 'Graceful Daylight')">
              <img src="images/eda/eda-lace.jpg" alt="Diary 2">
              <div class="diary-caption">Daylight Elegance ✨</div>
            </div>
            <div class="diary-item" onclick="window.openLightbox('images/eda/eda-cheek-puff.jpg', 'The Cheek Puff')">
              <img src="images/eda/eda-cheek-puff.jpg" alt="Diary 3">
              <div class="diary-caption">The Signature Cheek Puff 🫧</div>
            </div>
            <div class="diary-item" onclick="window.openLightbox('images/eda/eda-dark-hood.jpg', 'Quiet Moments')">
              <img src="images/eda/eda-dark-hood.jpg" alt="Diary 4">
              <div class="diary-caption">Quiet Peaceful Warmth ☕</div>
            </div>
          </div>
          <div class="page-number">04</div>
        </div>
      `
    },
    // Page 5: Little Things About You
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Features</span>
          <h2 style="font-family:var(--font-serif); font-size:25px; color:var(--bg-rose-dark); margin:8px 0;">Little Things About You</h2>
          <div style="background:#fff8f0; border:2px dashed #e8b0c2; border-radius:10px; padding:18px; margin-top:14px;">
            <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; font-family:var(--font-hand); font-size:20px; font-weight:700; color:var(--ink);">
              <li>🌸 <strong>That contagious laugh</strong> that lights up the world</li>
              <li>🎨 <strong>Drawing whimsical sketches</strong> with so much heart</li>
              <li>🐱 <strong>Adorable pouty cat energy</strong> when being stubborn</li>
              <li>🤍 <strong>Wearing oversized fits</strong> with effortless charm</li>
              <li>✨ <strong>Remembering tiny details</strong> others forget</li>
              <li>💖 <strong>Being 100% unapologetically yourself</strong></li>
            </ul>
          </div>
          <p style="font-family:var(--font-editorial); font-style:italic; font-size:17px; color:var(--bg-rose); margin-top:16px; text-align:center;">
            "It's the smallest things about you that make you so deeply unforgettable."
          </p>
          <div class="page-number">05</div>
        </div>
      `
    },
    // Page 6: Our Little Memories
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Scrapbook</span>
          <h2 style="font-family:var(--font-serif); font-size:25px; color:var(--bg-rose-dark); margin:8px 0;">Our Little Memories</h2>
          <div style="display:flex; gap:12px; margin-top:15px;">
            <div style="flex:1; background:#fff; padding:10px 10px 18px; border-radius:6px; box-shadow:0 6px 15px rgba(0,0,0,0.15); transform:rotate(-3deg);" onclick="window.openLightbox('images/eda/eda-soft-smile.jpg', 'Gentle Smile')">
              <img src="images/eda/eda-soft-smile.jpg" style="width:100%; height:180px; object-fit:cover; border-radius:4px;" alt="Soft Smile">
              <div style="font-family:var(--font-hand); font-size:16px; font-weight:700; text-align:center; margin-top:6px;">Warm Reassurances 🤍</div>
            </div>
            <div style="flex:1; background:#fff; padding:10px 10px 18px; border-radius:6px; box-shadow:0 6px 15px rgba(0,0,0,0.15); transform:rotate(2deg);" onclick="window.openLightbox('images/eda/eda-warm-closeup.jpg', 'Golden Sunlight')">
              <img src="images/eda/eda-warm-closeup.jpg" style="width:100%; height:180px; object-fit:cover; border-radius:4px;" alt="Warm Close-up">
              <div style="font-family:var(--font-hand); font-size:16px; font-weight:700; text-align:center; margin-top:6px;">Pure Poetry ✨</div>
            </div>
          </div>
          <div style="margin-top:20px; text-align:center;">
            <p style="font-family:var(--font-hand); font-size:22px; font-weight:700; color:var(--rose-accent);">
              "Thank you for being my constant, Bugu."
            </p>
          </div>
          <div class="page-number">06</div>
        </div>
      `
    },
    // Page 7: 100 Reasons Prelude
    {
      type: 'editorial',
      html: `
        <div style="background:radial-gradient(circle, #520d26, #2a0715); color:#fff; height:100%; padding:25px; border-radius:10px; display:flex; flex-direction:column; justify-content:center; text-align:center;">
          <div style="font-size:36px; color:var(--gold); margin-bottom:10px;">💖</div>
          <h2 style="font-family:var(--font-serif); font-size:30px; color:var(--gold); margin-bottom:12px;">100 Little Reasons</h2>
          <p style="font-family:var(--font-editorial); font-style:italic; font-size:20px; color:var(--pink-soft); line-height:1.6; margin-bottom:20px;">
            "If I had a flower for every time you made me smile, I could walk through an endless garden forever."
          </p>
          <p style="font-size:14px; opacity:0.85;">
            Further down this website, you'll discover 100 golden cards written just for you. Every single one is a testament to why you are so special.
          </p>
          <div class="page-number" style="color:var(--gold);">07</div>
        </div>
      `
    },
    // Page 8: A Letter From Me
    {
      type: 'editorial',
      html: `
        <div>
          <div class="mag-letter-paper">
            <h3>Dear Bugu ♡</h3>
            <p>
              Happy Birthday! On this day, someone rare, gentle, funny, and utterly irreplaceable came into this world.
            </p>
            <p>
              You've brought so much brightness into my life. Thank you for listening, for laughing at silly jokes, 
              for sharing your art, and for being the truest friend anyone could ever ask for.
            </p>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:15px;">
              <span class="mag-wax-seal">E</span>
              <span style="font-family:var(--font-script); font-size:22px; color:var(--rose-accent);">Always yours ♡</span>
            </div>
          </div>
          <div class="page-number">08</div>
        </div>
      `
    },
    // Page 9: Fashion & Editorial Lookbook
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Lookbook</span>
          <h2 style="font-family:var(--font-serif); font-size:25px; color:var(--bg-rose-dark); margin:8px 0;">Iconic Looks</h2>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:12px;">
            <div style="border-radius:8px; overflow:hidden; height:180px;" onclick="window.openLightbox('images/eda/eda-spiderman.jpg', 'Spider-Girl Fit')">
              <img src="images/eda/eda-spiderman.jpg" style="width:100%; height:100%; object-fit:cover;" alt="Spiderman">
            </div>
            <div style="border-radius:8px; overflow:hidden; height:180px;" onclick="window.openLightbox('images/eda/eda-mirror-skirt-white.jpg', 'White Ruffled Skirt')">
              <img src="images/eda/eda-mirror-skirt-white.jpg" style="width:100%; height:100%; object-fit:cover;" alt="White Skirt">
            </div>
          </div>
          <p style="font-family:var(--font-editorial); font-style:italic; font-size:16px; color:var(--ink); text-align:center; margin-top:14px;">
            From Spider-Girl superhero to fairy princess in tiered ruffles — you own every look effortlessly!
          </p>
          <div class="page-number">09</div>
        </div>
      `
    },
    // Page 10: The Fun Edition
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Comedy & Banter</span>
          <h2 style="font-family:var(--font-serif); font-size:25px; color:var(--bg-rose-dark); margin:8px 0;">The Fun Edition</h2>
          <div style="background:#fff2f5; border-radius:10px; padding:16px; margin-top:12px;">
            <div style="display:flex; align-items:center; gap:12px;">
              <img src="images/art/eda-drawing-pouty-cat.jpg" style="width:75px; height:75px; object-fit:cover; border-radius:50%; border:2px solid var(--rose-accent);" alt="Pouty Cat">
              <div>
                <h4 style="font-family:var(--font-serif); font-size:16px; color:var(--bg-rose);">The Official Bugu Mood Scale:</h4>
                <p style="font-size:13px; color:var(--ink-light);">1. Sleepy 😴 · 2. Hungry 🍟 · 3. Angy Cat 😾 · 4. Precious Angel 👼</p>
              </div>
            </div>
          </div>
          <div style="margin-top:18px; text-align:center;">
            <img src="images/eda/eda-pixel-stickers.jpg" style="width:85%; height:160px; object-fit:cover; border-radius:8px; box-shadow:0 6px 16px rgba(0,0,0,0.15); cursor:pointer;" alt="Pixel Stickers" onclick="window.openLightbox('images/eda/eda-pixel-stickers.jpg', 'Sanrio Pixel Cutie')">
          </div>
          <div class="page-number">10</div>
        </div>
      `
    },
    // Page 11: "You Handled Me" ♡
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Banter & Gratitude ♡</span>
          <h2 style="font-family:var(--font-serif); font-size:24px; color:var(--bg-rose-dark); margin:6px 0;">"You Handled Me" ♡</h2>
          
          <!-- 3 Cute Cat Stickers Row -->
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin:14px 0;">
            <div style="background:#fff; border-radius:10px; padding:6px; box-shadow:0 4px 12px rgba(0,0,0,0.08); text-align:center; cursor:pointer;" onclick="window.openLightbox('images/cats/cat-shy.png', 'Me being stupid 🥺')">
              <img src="images/cats/cat-shy.png" style="width:100%; height:85px; object-fit:contain; border-radius:6px;" alt="Me">
              <span style="font-family:var(--font-hand); font-size:13px; font-weight:700; color:var(--rose-accent); display:block; margin-top:4px;">Me stupid 🥺</span>
            </div>
            <div style="background:#fff; border-radius:10px; padding:6px; box-shadow:0 4px 12px rgba(0,0,0,0.08); text-align:center; cursor:pointer;" onclick="window.openLightbox('images/cats/cat-angy-bow.jpg', 'You getting mad at me 😾')">
              <img src="images/cats/cat-angy-bow.jpg" style="width:100%; height:85px; object-fit:contain; border-radius:6px;" alt="You angry">
              <span style="font-family:var(--font-hand); font-size:13px; font-weight:700; color:var(--rose-accent); display:block; margin-top:4px;">Angy Bugu 😾</span>
            </div>
            <div style="background:#fff; border-radius:10px; padding:6px; box-shadow:0 4px 12px rgba(0,0,0,0.08); text-align:center; cursor:pointer;" onclick="window.openLightbox('images/cats/cat-cool-sunglasses.jpg', 'Still cool as always 😎')">
              <img src="images/cats/cat-cool-sunglasses.jpg" style="width:100%; height:85px; object-fit:contain; border-radius:6px;" alt="Cool Bugu">
              <span style="font-family:var(--font-hand); font-size:13px; font-weight:700; color:var(--rose-accent); display:block; margin-top:4px;">Still cool 😎</span>
            </div>
          </div>

          <!-- Heartfelt Note Card -->
          <div style="background:#fff8f0; border:2px dashed #f3c77a; border-radius:12px; padding:16px 18px; margin-top:10px; box-shadow:0 6px 18px rgba(0,0,0,0.05); position:relative;">
            <div style="position:absolute; top:-10px; right:15px; font-size:20px;">🎀</div>
            <p style="font-family:var(--font-hand); font-size:21px; font-weight:700; color:var(--ink); line-height:1.5; margin-bottom:8px;">
              "Yeah, maybe I'm stupid sometimes... but thank you for staying with me when no one else stayed."
            </p>
            <p style="font-family:var(--font-hand); font-size:19px; font-weight:600; color:var(--rose-accent); line-height:1.4;">
              "You handled all my drama, my chaotic moods, and everything in between. Thank you for never giving up on me, Bugu. You're the absolute best! ♡"
            </p>
          </div>

          <div class="page-number">11</div>
        </div>
      `
    },
    // Page 12: Little Things I Wish For You
    {
      type: 'editorial',
      html: `
        <div>
          <span class="section-tag" style="font-size:11px;">Wishes</span>
          <h2 style="font-family:var(--font-serif); font-size:25px; color:var(--bg-rose-dark); margin:8px 0;">Wishes For You</h2>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-top:14px;">
            ${(CONFIG.wishes || []).slice(0, 4).map(w => `
              <div style="background:#fff; border:1px solid #f3c77a; border-radius:8px; padding:10px; text-align:center;">
                <h5 style="font-family:var(--font-serif); color:var(--rose-accent); font-size:14px;">${w.title}</h5>
                <p style="font-size:12px; color:var(--ink-light); margin-top:4px;">${w.text}</p>
              </div>
            `).join('')}
          </div>
          <div class="page-number">12</div>
        </div>
      `
    },
    // Page 13: Special Art Spread (Left Page: Featured Drawing)
    {
      type: 'art-left',
      html: `
        <div style="text-align:center;">
          <span class="section-tag" style="font-size:11px;">Special Exhibition</span>
          <h2 style="font-family:var(--font-serif); font-size:24px; color:var(--bg-rose-dark); margin:6px 0;">The Artist Behind the Magic</h2>
          <p style="font-family:var(--font-hand); font-size:17px; color:var(--rose-accent); margin-bottom:10px;">"The Moonlit Mushroom Haven" · Original Drawing by Eda</p>
          <div style="background:#fff; border:3px solid var(--gold); border-radius:10px; padding:10px; box-shadow:0 8px 20px rgba(0,0,0,0.15); cursor:pointer;" onclick="window.openLightbox('images/art/eda-drawing-moon-house.jpg', 'The Moonlit Mushroom Haven')">
            <img src="images/art/eda-drawing-moon-house.jpg" style="width:100%; max-height:300px; object-fit:contain;" alt="Moon House Drawing">
          </div>
          <p style="font-family:var(--font-editorial); font-style:italic; font-size:14px; color:var(--ink-light); margin-top:10px;">
            Fairy-tale moon home, mushroom towers, and a sleepy black cat. Pure creativity!
          </p>
          <div class="page-number">13</div>
        </div>
      `
    },
    // Page 14: Special Art Spread (Right Page: Lily Appreciation)
    {
      type: 'art-right',
      html: `
        <div style="text-align:center;">
          <div style="width:100px; height:100px; border-radius:50%; overflow:hidden; margin:0 auto 12px; border:3px solid var(--gold); box-shadow:0 6px 15px rgba(0,0,0,0.2);">
            <img src="images/decorations/lily-close.jpg" style="width:100%; height:100%; object-fit:cover;" alt="Lily Flower">
          </div>
          <h3 style="font-family:var(--font-serif); font-size:22px; color:var(--bg-rose-dark);">In Endless Appreciation 🌷</h3>
          <p style="font-family:var(--font-hand); font-size:20px; font-weight:700; color:var(--ink); line-height:1.5; margin:14px 0; background:#fff8f0; border:2px dashed #f3c77a; padding:16px; border-radius:8px;">
            "One of my favourite things is seeing the world through your art. Every drawing has a little piece 
            of your creativity in it, and I genuinely love the things you create. Never stop drawing, Eda. 
            Your artwork deserves to be appreciated. ♡"
          </p>
          <div style="font-family:var(--font-script); font-size:24px; color:var(--rose-accent);">Keep creating magic ✨</div>
          <div class="page-number">14</div>
        </div>
      `
    },
    // Page 15: Special Surprise (Interactive Box)
    {
      type: 'surprise',
      html: `
        <div style="background:radial-gradient(circle, #7d1238, #3d0719); color:#fff; height:100%; padding:25px; border-radius:10px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center;">
          <div style="font-size:55px; animation:floatBounce 2.5s infinite; cursor:pointer;" onclick="location.hash='#surprise';">🎁</div>
          <h2 style="font-family:var(--font-serif); font-size:28px; color:var(--gold); margin:12px 0;">A Special Surprise</h2>
          <p style="font-family:var(--font-editorial); font-size:18px; color:var(--pink-soft); margin-bottom:20px;">
            The final chapter awaits below! A birthday cake with glowing candles and a grand card just for you.
          </p>
          <a href="#surprise" class="mag-btn" style="text-decoration:none;">Unwrap Surprise ➔</a>
          <div class="page-number">15</div>
        </div>
      `
    },
    // Page 16: Back Cover
    {
      type: 'back-cover',
      html: `
        <div style="background:radial-gradient(circle, #fff7f2, #f9cfdb); border:8px solid var(--bg-rose-dark); height:100%; padding:30px 20px; border-radius:8px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; text-align:center;">
          <div>
            <div style="font-size:38px; color:var(--gold);">👑</div>
            <h2 style="font-family:var(--font-serif); font-size:32px; color:var(--bg-rose-dark); margin:8px 0;">THE EDA EDIT</h2>
            <div style="font-family:var(--font-script); font-size:22px; color:var(--rose-accent);">A Little World Made Just For You</div>
          </div>
          <div>
            <p style="font-family:var(--font-editorial); font-style:italic; font-size:19px; color:var(--ink); line-height:1.6; max-width:320px;">
              "May this year give you as much joy, peace, and laughter as you give to the world every single day."
            </p>
          </div>
          <div style="width:100%; border-top:1px solid rgba(0,0,0,0.1); padding-top:10px; font-size:12px; color:var(--ink-light);">
            <span>Vol. 01 · Handcrafted with Love</span><br>
            <strong>Happy Birthday, Bugu ♡</strong>
          </div>
          <div class="page-number">16</div>
        </div>
      `
    }
  ];

  let currentMagPage = 0;
  const magPageLeftEl = document.getElementById('magPageLeft');
  const magPageRightEl = document.getElementById('magPageRight');
  const magPageIndicator = document.getElementById('magPageIndicator');
  const magPrevBtn = document.getElementById('magPrevBtn');
  const magNextBtn = document.getElementById('magNextBtn');
  const magTocSelect = document.getElementById('magTocSelect');
  const magFullscreenBtn = document.getElementById('magFullscreenBtn');

  function renderMagazine() {
    const isMobile = window.innerWidth <= 768;

    if (isMobile) {
      // Single page view on mobile
      if (magPageLeftEl) magPageLeftEl.style.display = 'none';
      if (magPageRightEl) {
        magPageRightEl.style.display = 'block';
        magPageRightEl.innerHTML = magazinePages[currentMagPage].html;
      }
      if (magPageIndicator) {
        magPageIndicator.textContent = `Page ${currentMagPage + 1} / ${magazinePages.length}`;
      }
      if (magPrevBtn) magPrevBtn.disabled = currentMagPage === 0;
      if (magNextBtn) magNextBtn.disabled = currentMagPage >= magazinePages.length - 1;
    } else {
      // 2-Page Spread on Desktop
      if (currentMagPage === 0) {
        // Front Cover alone on right
        if (magPageLeftEl) {
          magPageLeftEl.style.display = 'flex';
          magPageLeftEl.innerHTML = `
            <div style="height:100%; display:flex; align-items:center; justify-content:center; text-align:center; color:var(--ink-light);">
              <div>
                <div style="font-size:36px; margin-bottom:8px;">✨</div>
                <h3 style="font-family:var(--font-serif); font-size:20px;">Special Birthday Edition</h3>
                <p style="font-family:var(--font-hand); font-size:18px; margin-top:6px;">Tap Next Page to start reading!</p>
              </div>
            </div>
          `;
        }
        if (magPageRightEl) {
          magPageRightEl.style.display = 'block';
          magPageRightEl.innerHTML = magazinePages[0].html;
        }
        if (magPageIndicator) magPageIndicator.textContent = `Page 1 / ${magazinePages.length}`;
        if (magPrevBtn) magPrevBtn.disabled = true;
        if (magNextBtn) magNextBtn.disabled = false;
      } else {
        // Spread of two pages
        const leftIdx = currentMagPage;
        const rightIdx = currentMagPage + 1 < magazinePages.length ? currentMagPage + 1 : null;

        if (magPageLeftEl) {
          magPageLeftEl.style.display = 'block';
          magPageLeftEl.innerHTML = magazinePages[leftIdx].html;
        }
        if (magPageRightEl) {
          magPageRightEl.style.display = 'block';
          magPageRightEl.innerHTML = rightIdx !== null ? magazinePages[rightIdx].html : `
            <div style="height:100%; display:flex; align-items:center; justify-content:center;">
              <span style="font-family:var(--font-hand); font-size:22px; color:var(--ink-light);">End of Issue ♡</span>
            </div>
          `;
        }
        if (magPageIndicator) {
          const endPage = rightIdx !== null ? rightIdx + 1 : leftIdx + 1;
          magPageIndicator.textContent = `Pages ${leftIdx + 1}-${endPage} / ${magazinePages.length}`;
        }
        if (magPrevBtn) magPrevBtn.disabled = currentMagPage === 0;
        if (magNextBtn) magNextBtn.disabled = currentMagPage + 1 >= magazinePages.length - 1;
      }
    }

    if (magTocSelect) {
      magTocSelect.value = String(currentMagPage);
    }
  }

  function goNextPage() {
    initAudio();
    playPageFlip();
    const isMobile = window.innerWidth <= 768;
    const step = isMobile || currentMagPage === 0 ? 1 : 2;
    if (currentMagPage + step < magazinePages.length) {
      currentMagPage += step;
      renderMagazine();
    }
  }

  function goPrevPage() {
    initAudio();
    playPageFlip();
    const isMobile = window.innerWidth <= 768;
    const step = isMobile || currentMagPage <= 2 ? 1 : 2;
    if (currentMagPage - step >= 0) {
      currentMagPage -= step;
      renderMagazine();
    }
  }

  if (magNextBtn) magNextBtn.addEventListener('click', goNextPage);
  if (magPrevBtn) magPrevBtn.addEventListener('click', goPrevPage);

  if (magTocSelect) {
    magTocSelect.addEventListener('change', (e) => {
      initAudio();
      playPageFlip();
      currentMagPage = parseInt(e.target.value, 10) || 0;
      renderMagazine();
    });
  }

  // Keyboard navigation for magazine
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goNextPage();
    if (e.key === 'ArrowLeft') goPrevPage();
  });

  // Touch Swipe for mobile
  let touchStartX = 0;
  const magViewport = document.getElementById('magazineViewport');
  if (magViewport) {
    magViewport.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    magViewport.addEventListener('touchend', (e) => {
      const diffX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diffX) > 60) {
        if (diffX < 0) goNextPage();
        else goPrevPage();
      }
    }, { passive: true });
  }

  // Fullscreen toggle
  if (magFullscreenBtn && magViewport) {
    magFullscreenBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        magViewport.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
  }

  renderMagazine();
  window.addEventListener('resize', renderMagazine);

  /* ==========================================================================
     6. 3D CIRCULAR MEMORY WHEEL
     ========================================================================== */
  const wheelOrbit = document.getElementById('wheelOrbit');
  const wheelPrevBtn = document.getElementById('wheelPrevBtn');
  const wheelNextBtn = document.getElementById('wheelNextBtn');
  const wheelAutoBtn = document.getElementById('wheelAutoBtn');
  const wheelHeartBtn = document.getElementById('wheelHeartBtn');

  let wheelAngle = 0;
  let isWheelAutoRotating = true;
  let wheelRadius = 320;

  function updateWheelRadius() {
    wheelRadius = window.innerWidth <= 600 ? 160 : (window.innerWidth <= 900 ? 240 : 340);
  }
  updateWheelRadius();
  window.addEventListener('resize', updateWheelRadius);

  const wheelItems = CONFIG.memoryWheel || [];

  if (wheelOrbit && wheelItems.length) {
    const total = wheelItems.length;
    wheelOrbit.innerHTML = wheelItems.map((item, idx) => {
      const itemAngle = (idx / total) * 360;
      return `
        <div class="wheel-item" data-idx="${idx}" data-angle="${itemAngle}" onclick="window.openLightbox('${item.src}', '${item.label}')">
          <img src="${item.src}" alt="${item.label}">
          <div class="item-title">${item.label}</div>
        </div>
      `;
    }).join('');

    function layoutWheel() {
      const items = wheelOrbit.querySelectorAll('.wheel-item');
      items.forEach(el => {
        const baseAngle = parseFloat(el.getAttribute('data-angle')) || 0;
        const currentTotalAngle = baseAngle + wheelAngle;
        const rad = (currentTotalAngle * Math.PI) / 180;
        const x = Math.sin(rad) * wheelRadius;
        const z = Math.cos(rad) * wheelRadius;
        const scale = (z + wheelRadius) / (wheelRadius * 2) * 0.45 + 0.65;
        const opacity = (z + wheelRadius) / (wheelRadius * 2) * 0.5 + 0.5;

        el.style.transform = `translate3d(${x}px, 0, ${z}px) scale(${scale})`;
        el.style.zIndex = Math.round(z + wheelRadius);
        el.style.opacity = opacity;
      });
    }

    function rotateWheelStep() {
      if (isWheelAutoRotating) {
        wheelAngle += 0.35;
        layoutWheel();
      }
      requestAnimationFrame(rotateWheelStep);
    }
    requestAnimationFrame(rotateWheelStep);

    if (wheelPrevBtn) {
      wheelPrevBtn.addEventListener('click', () => {
        initAudio();
        wheelAngle -= 45;
        layoutWheel();
      });
    }
    if (wheelNextBtn) {
      wheelNextBtn.addEventListener('click', () => {
        initAudio();
        wheelAngle += 45;
        layoutWheel();
      });
    }
    if (wheelAutoBtn) {
      wheelAutoBtn.addEventListener('click', () => {
        isWheelAutoRotating = !isWheelAutoRotating;
        wheelAutoBtn.textContent = isWheelAutoRotating ? '⏸ Pause Orbit' : '▶ Resume Orbit';
      });
    }
    if (wheelHeartBtn) {
      wheelHeartBtn.addEventListener('click', () => {
        initAudio();
        playChime();
        triggerConfetti();
        wheelAngle += 90;
        layoutWheel();
      });
    }
  }

  /* ==========================================================================
     7. POLAROID MEMORY WALL
     ========================================================================== */
  const polaroidWallGrid = document.getElementById('polaroidWallGrid');
  if (polaroidWallGrid && CONFIG.photos && CONFIG.photos.all) {
    const rotations = [-4, 3, -2, 5, -3, 2, -5, 4, -2, 3, -4, 2, -3, 4, -2, 3];
    polaroidWallGrid.innerHTML = CONFIG.photos.all.map((p, idx) => {
      const rot = rotations[idx % rotations.length];
      const isPushpin = idx % 2 === 0;
      return `
        <div class="polaroid-card" style="transform: rotate(${rot}deg);" onclick="window.openLightbox('${p.src}', '${p.title}')">
          ${isPushpin ? '<div class="polaroid-pushpin"></div>' : '<div class="polaroid-tape"></div>'}
          <img src="${p.src}" alt="${p.title}" loading="lazy">
          <div class="polaroid-meta">
            <div class="polaroid-title">${p.title}</div>
            <div class="polaroid-desc">${p.caption}</div>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ==========================================================================
     8. HER ART ♡ SECTION ("THE ARTIST BEHIND THE MAGIC")
     ========================================================================== */
  const artScrapbookGrid = document.getElementById('artScrapbookGrid');
  if (artScrapbookGrid && CONFIG.art) {
    const artRotations = [-2, 3, -3];
    artScrapbookGrid.innerHTML = CONFIG.art.map((item, idx) => {
      const rot = artRotations[idx % artRotations.length];
      return `
        <div class="art-card" style="transform: rotate(${rot}deg);" onclick="window.openLightbox('${item.src}', '${item.title}')">
          <div class="polaroid-tape"></div>
          <div class="art-card-img-wrap">
            <img src="${item.src}" alt="${item.title}" loading="lazy">
          </div>
          <div class="art-card-meta">
            <span class="art-badge" style="font-size:11px; padding:4px 12px; margin-bottom:8px;">${item.badge}</span>
            <div class="art-card-title">${item.title}</div>
            <div class="art-card-desc">${item.caption}</div>
            <div style="font-family:var(--font-hand); font-size:18px; color:var(--rose-accent); margin-top:10px;">
              "${item.quote}"
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  const featuredArtFrame = document.getElementById('featuredArtFrame');
  if (featuredArtFrame) {
    featuredArtFrame.addEventListener('click', () => {
      window.openLightbox('images/art/eda-drawing-moon-house.jpg', 'The Moonlit Mushroom Haven Drawing');
    });
  }

  /* ==========================================================================
     9. PHOTO GALLERY (MASONRY & TABS)
     ========================================================================== */
  const masonryGallery = document.getElementById('masonryGallery');
  const filterBtns = document.querySelectorAll('.gallery-filter-tabs .filter-btn');

  function renderGallery(filter = 'all') {
    if (!masonryGallery || !CONFIG.photos || !CONFIG.photos.all) return;

    let items = CONFIG.photos.all;
    if (filter === 'portraits') {
      items = items.filter(p => [1, 3, 4, 7, 8, 11, 12, 17].includes(p.id));
    } else if (filter === 'fits') {
      items = items.filter(p => [2, 6, 13, 14, 15].includes(p.id));
    } else if (filter === 'candid') {
      items = items.filter(p => [5, 9, 10, 16].includes(p.id));
    }

    masonryGallery.innerHTML = items.map(p => `
      <div class="gallery-card" onclick="window.openLightbox('${p.src}', '${p.title}')">
        <img src="${p.src}" alt="${p.title}" loading="lazy">
        <div class="gallery-info">
          <h4 class="gallery-title">${p.title}</h4>
          <p class="gallery-caption">${p.caption}</p>
        </div>
      </div>
    `).join('');
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.getAttribute('data-filter'));
    });
  });
  renderGallery();

  /* ==========================================================================
     10. PERSONAL LETTER EXPERIENCE (BLUSH ENVELOPE & COMPLETE LETTER REVEAL)
     ========================================================================== */
  const envelopeCard = document.getElementById('envelopeCard');
  const waxSealBtn = document.getElementById('waxSealBtn');
  const unfoldedLetter = document.getElementById('unfoldedLetter');
  const letterCrest = document.getElementById('letterCrest');
  const letterTitle = document.getElementById('letterTitle');
  const letterBody = document.getElementById('letterBody');
  const letterSalutation = document.getElementById('letterSalutation');
  const letterClosing = document.getElementById('letterClosing');
  const letterSignature = document.getElementById('letterSignature');
  const letterSubSignature = document.getElementById('letterSubSignature');
  const letterPrompt = document.getElementById('letterPrompt');
  const virtualHugBtn = document.getElementById('virtualHugBtn');
  const refoldLetterBtn = document.getElementById('refoldLetterBtn');
  const letterPetalsContainer = document.getElementById('letterPetals');

  if (letterPetalsContainer && !letterPetalsContainer.children.length) {
    for (let i = 0; i < 14; i++) {
      const petal = document.createElement('span');
      petal.className = 'letter-petal';
      petal.style.left = `${(i * 7.2 + (i % 3) * 2.1).toFixed(1)}%`;
      petal.style.animationDuration = `${11 + (i % 5) * 2.4}s`;
      petal.style.animationDelay = `${-(i * 1.3)}s`;
      petal.style.setProperty('--petal-drift', `${(i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 14)}px`);
      letterPetalsContainer.appendChild(petal);
    }
  }

  function escapeLetterHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  if (CONFIG.letter) {
    if (letterCrest && CONFIG.letter.crest) letterCrest.textContent = CONFIG.letter.crest;
    if (letterTitle && CONFIG.letter.title) letterTitle.textContent = CONFIG.letter.title;
    if (letterSalutation) letterSalutation.textContent = CONFIG.letter.salutation;
    if (letterBody) {
      const quoteText = CONFIG.letter.highlightQuote || '';
      letterBody.innerHTML = (CONFIG.letter.paragraphs || [])
        .map(p => {
          const isQuote = quoteText && p.trim() === quoteText.trim();
          return `<p${isQuote ? ' class="letter-quote-card"' : ''}>${escapeLetterHtml(p)}</p>`;
        })
        .join('');
    }
    if (letterClosing) letterClosing.textContent = CONFIG.letter.closing;
    if (letterSignature) letterSignature.textContent = CONFIG.letter.signature;
    if (letterSubSignature && CONFIG.letter.subSignature) {
      letterSubSignature.textContent = CONFIG.letter.subSignature;
    }
  }

  let isLetterOpened = false;

  function openEnvelope(e) {
    if (e) e.stopPropagation();
    if (isLetterOpened) return;
    isLetterOpened = true;
    initAudio();
    playChime();
    triggerConfetti();
    if (envelopeCard) envelopeCard.classList.add('open');
    if (letterPrompt) letterPrompt.textContent = 'Opening your letter... 💌';
    setTimeout(() => {
      if (unfoldedLetter) {
        unfoldedLetter.classList.add('show');
        if (letterPrompt) letterPrompt.textContent = 'Happy Birthday, Edaa ♡ Read every word from my heart';
        unfoldedLetter.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 620);
  }

  function closeEnvelope() {
    isLetterOpened = false;
    if (unfoldedLetter) unfoldedLetter.classList.remove('show');
    if (envelopeCard) envelopeCard.classList.remove('open');
    if (letterPrompt) letterPrompt.textContent = '"Tap the glowing wax seal 💖 to open your birthday letter"';
    if (envelopeCard) envelopeCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  if (envelopeCard) {
    envelopeCard.addEventListener('click', openEnvelope);
    envelopeCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope(e);
      }
    });
  }
  if (waxSealBtn) waxSealBtn.addEventListener('click', openEnvelope);
  if (refoldLetterBtn) refoldLetterBtn.addEventListener('click', closeEnvelope);
  if (virtualHugBtn) {
    virtualHugBtn.addEventListener('click', () => {
      initAudio();
      playChime();
      triggerConfetti();
      virtualHugBtn.classList.add('hug-sent');
      virtualHugBtn.innerHTML = '<span>💖 Giant Hug Delivered to Dodo! 🥰</span>';
    });
  }

  /* ==========================================================================
     11. SMARTPHONE CHAT EXPERIENCE (LATE NIGHT TEXTS)
     ========================================================================== */
  const phoneMessagesArea = document.getElementById('phoneMessagesArea');
  const chatHeartSendBtn = document.getElementById('chatHeartSendBtn');

  if (phoneMessagesArea && CONFIG.phoneChat && CONFIG.phoneChat.messages) {
    let msgIdx = 0;
    const msgs = CONFIG.phoneChat.messages;

    function addNextMessage() {
      if (msgIdx >= msgs.length) return;
      const m = msgs[msgIdx];

      // Temporary typing indicator
      const typing = document.createElement('div');
      typing.className = 'typing-indicator';
      typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
      phoneMessagesArea.appendChild(typing);
      phoneMessagesArea.scrollTop = phoneMessagesArea.scrollHeight;

      setTimeout(() => {
        typing.remove();
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble from-${m.from}`;

        if (m.type === 'photo') {
          bubble.innerHTML = `
            <img src="${m.src}" alt="Chat Photo" onclick="window.openLightbox('${m.src}', 'Chat Memory')">
            <div>${m.text}</div>
            <div class="chat-time">${m.time}</div>
          `;
        } else if (m.type === 'voice') {
          bubble.innerHTML = `
            <div style="display:flex; align-items:center; gap:8px;">
              <span>▶ Voice Note (${m.duration})</span>
            </div>
            <div class="chat-time">${m.time}</div>
          `;
        } else {
          bubble.innerHTML = `
            <div>${m.text}</div>
            <div class="chat-time">${m.time}</div>
          `;
        }

        phoneMessagesArea.appendChild(bubble);
        phoneMessagesArea.scrollTop = phoneMessagesArea.scrollHeight;
        msgIdx++;

        if (msgIdx < msgs.length) {
          setTimeout(addNextMessage, 1800);
        }
      }, 900);
    }

    // Start loading messages when visible
    const chatObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && msgIdx === 0) {
        addNextMessage();
      }
    }, { threshold: 0.3 });
    chatObserver.observe(phoneMessagesArea);

    if (chatHeartSendBtn) {
      chatHeartSendBtn.addEventListener('click', () => {
        initAudio();
        playChime();
        triggerConfetti();
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-bubble from-me';
        userMsg.innerHTML = `
          <div>Sent Bugu a huge birthday hug! 💖✨</div>
          <div class="chat-time">Just now</div>
        `;
        phoneMessagesArea.appendChild(userMsg);
        phoneMessagesArea.scrollTop = phoneMessagesArea.scrollHeight;

        setTimeout(() => {
          const reply = document.createElement('div');
          reply.className = 'chat-bubble from-eda';
          reply.innerHTML = `
            <div>Aww thank you so much bestie!! 🥹💖 You're the best!</div>
            <div class="chat-time">Just now</div>
          `;
          phoneMessagesArea.appendChild(reply);
          phoneMessagesArea.scrollTop = phoneMessagesArea.scrollHeight;
        }, 1200);
      });
    }
  }

  /* ==========================================================================
     12. 100 LITTLE REASONS WHY YOU ARE SPECIAL
     ========================================================================== */
  const reasonsGrid = document.getElementById('reasonsGrid');
  const reasonsProgressCount = document.getElementById('reasonsProgressCount');
  const reasonsProgressFill = document.getElementById('reasonsProgressFill');
  const revealRandomBtn = document.getElementById('revealRandomBtn');
  const revealAllBtn = document.getElementById('revealAllBtn');
  const hideAllBtn = document.getElementById('hideAllBtn');
  const reasonsSearchInput = document.getElementById('reasonsSearchInput');

  const allReasons = CONFIG.reasons || [];
  let revealedSet = new Set();

  function updateReasonsProgress() {
    const count = revealedSet.size;
    if (reasonsProgressCount) reasonsProgressCount.textContent = `${count} / 100 Unlocked`;
    if (reasonsProgressFill) reasonsProgressFill.style.width = `${(count / 100) * 100}%`;
  }

  if (reasonsGrid && allReasons.length) {
    // Generate exactly 100 cards
    reasonsGrid.innerHTML = allReasons.slice(0, 100).map((reason, idx) => {
      const numStr = String(idx + 1).padStart(2, '0');
      const isHundred = idx === 99;
      return `
        <div class="reason-card" id="reasonCard-${idx}" data-idx="${idx}" data-text="${reason.toLowerCase()}">
          <div class="reason-card-inner">
            <div class="reason-front" style="${isHundred ? 'border-color:var(--pink-neon);' : ''}">
              <div class="num-badge">#${numStr}</div>
              <div class="heart-icon">${isHundred ? '👑' : '💖'}</div>
              <div class="tap-hint">${isHundred ? 'Grand Secret Reason' : 'Tap to reveal my secret'}</div>
            </div>
            <div class="reason-back" style="${isHundred ? 'border-color:var(--gold);' : ''}">
              <div class="reason-num">#${numStr} ${isHundred ? '· Special' : ''}</div>
              <div class="reason-text">${reason}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Flip toggle
    reasonsGrid.querySelectorAll('.reason-card').forEach(card => {
      card.addEventListener('click', () => {
        initAudio();
        playPageFlip();
        const idx = parseInt(card.getAttribute('data-idx'), 10);
        if (card.classList.contains('flipped')) {
          card.classList.remove('flipped');
          revealedSet.delete(idx);
        } else {
          card.classList.add('flipped');
          revealedSet.add(idx);
          if (idx === 99) {
            triggerConfetti();
          }
        }
        updateReasonsProgress();
      });
    });

    // Reveal A Random Secret
    if (revealRandomBtn) {
      revealRandomBtn.addEventListener('click', () => {
        const unrevealed = [];
        for (let i = 0; i < 100; i++) {
          if (!revealedSet.has(i)) unrevealed.push(i);
        }
        if (unrevealed.length === 0) {
          alert('You have already unlocked all 100 reasons! 💖');
          return;
        }
        const pick = unrevealed[Math.floor(Math.random() * unrevealed.length)];
        const card = document.getElementById(`reasonCard-${pick}`);
        if (card) {
          initAudio();
          playChime();
          card.classList.add('flipped');
          revealedSet.add(pick);
          updateReasonsProgress();
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }

    // Reveal All
    if (revealAllBtn) {
      revealAllBtn.addEventListener('click', () => {
        if (confirm('Are you ready to reveal all 100 secret reasons at once? 💖')) {
          initAudio();
          triggerConfetti();
          reasonsGrid.querySelectorAll('.reason-card').forEach(c => {
            c.classList.add('flipped');
            const idx = parseInt(c.getAttribute('data-idx'), 10);
            revealedSet.add(idx);
          });
          updateReasonsProgress();
        }
      });
    }

    // Hide All
    if (hideAllBtn) {
      hideAllBtn.addEventListener('click', () => {
        reasonsGrid.querySelectorAll('.reason-card').forEach(c => {
          c.classList.remove('flipped');
        });
        revealedSet.clear();
        updateReasonsProgress();
      });
    }

    // Live Search Filter
    if (reasonsSearchInput) {
      reasonsSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        reasonsGrid.querySelectorAll('.reason-card').forEach(c => {
          const text = c.getAttribute('data-text') || '';
          if (!query || text.includes(query)) {
            c.style.display = 'block';
          } else {
            c.style.display = 'none';
          }
        });
      });
    }
  }

  /* ==========================================================================
     13. FINAL BIRTHDAY SURPRISE (CAKE & CANDLES)
     ========================================================================== */
  const blowCandlesBtn = document.getElementById('blowCandlesBtn');
  const giftBoxWrapper = document.getElementById('giftBoxWrapper');
  const finalSurpriseCard = document.getElementById('finalSurpriseCard');
  const surpriseSubheading = document.getElementById('surpriseSubheading');

  if (blowCandlesBtn) {
    blowCandlesBtn.addEventListener('click', () => {
      initAudio();
      playBlowSound();

      // Extinguish flames
      document.querySelectorAll('.candle-flame').forEach(f => f.classList.add('blown-out'));

      setTimeout(() => {
        playChime([523.25, 659.25, 783.99, 1046.5, 1318.51]);
        triggerConfetti();

        blowCandlesBtn.disabled = true;
        blowCandlesBtn.innerHTML = '✨ Your Wish Has Been Made!';
        if (surpriseSubheading) {
          surpriseSubheading.textContent = 'Your wish has flown up to the stars! ✨ Tap the gift box below:';
        }
        if (giftBoxWrapper) {
          giftBoxWrapper.style.display = 'block';
          giftBoxWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 500);
    });
  }

  if (giftBoxWrapper && finalSurpriseCard) {
    giftBoxWrapper.addEventListener('click', () => {
      initAudio();
      playChime();
      triggerConfetti();
      giftBoxWrapper.style.display = 'none';
      finalSurpriseCard.classList.add('show');
      finalSurpriseCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* ==========================================================================
     14. UNIVERSAL LIGHTBOX CONTROLLER
     ========================================================================== */
  const lightbox = document.getElementById('universalLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxPrevBtn = document.getElementById('lightboxPrevBtn');
  const lightboxNextBtn = document.getElementById('lightboxNextBtn');

  let currentLightboxList = [];
  let currentLightboxIdx = 0;

  window.openLightbox = function (src, caption = '') {
    initAudio();
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxCaption) lightboxCaption.textContent = caption;
    lightbox.classList.add('active');

    // Build context list
    currentLightboxList = (CONFIG.photos && CONFIG.photos.all) ? CONFIG.photos.all.map(p => ({ src: p.src, title: p.title })) : [];
    currentLightboxIdx = currentLightboxList.findIndex(item => item.src === src);
    if (currentLightboxIdx === -1) {
      currentLightboxList = [{ src, title: caption }];
      currentLightboxIdx = 0;
    }
  };

  function closeLightbox() {
    if (lightbox) lightbox.classList.remove('active');
  }

  function nextLightbox() {
    if (!currentLightboxList.length) return;
    currentLightboxIdx = (currentLightboxIdx + 1) % currentLightboxList.length;
    const item = currentLightboxList[currentLightboxIdx];
    if (lightboxImg) lightboxImg.src = item.src;
    if (lightboxCaption) lightboxCaption.textContent = item.title;
  }

  function prevLightbox() {
    if (!currentLightboxList.length) return;
    currentLightboxIdx = (currentLightboxIdx - 1 + currentLightboxList.length) % currentLightboxList.length;
    const item = currentLightboxList[currentLightboxIdx];
    if (lightboxImg) lightboxImg.src = item.src;
    if (lightboxCaption) lightboxCaption.textContent = item.title;
  }

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightboxNextBtn) lightboxNextBtn.addEventListener('click', nextLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener('click', prevLightbox);

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (lightbox && lightbox.classList.contains('active')) {
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    }
  });

  /* ==========================================================================
     15. NAVIGATION MENU & SCROLL SPY
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }

  const musicToggleBtn = document.getElementById('musicToggleBtn');
  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', toggleMelody);
  }

  // Active section spy
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(l => {
          l.classList.remove('active');
          if (l.getAttribute('href') === `#${id}`) {
            l.classList.add('active');
          }
        });
      }
    });
  });

  // Hero Polaroid click to enlarge
  const heroPolaroid = document.getElementById('heroPolaroid');
  if (heroPolaroid) {
    heroPolaroid.addEventListener('click', () => {
      window.openLightbox('images/eda/eda-cover.jpg', 'To my bestie... Eda ♡');
    });
  }

  console.log('Eda\'s World ♡ website initialized successfully!');
})();
