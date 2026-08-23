/* Honey & Allene — 5th Monthsary Website Script (Pink Theme + Taylor Swift Daylight Music Edition) */

// 1. Countdown Target Date (August 24, 2026 00:00:00)
var TARGET_DATE = new Date("2026-08-24T00:00:00");

document.addEventListener("DOMContentLoaded", function () {
  initCountdown();
  initHoneycombs();
  initEnvelope();
  initGallery();
  initSurpriseBox();
  initLoveQuiz();
  initLoveBtn();
  initMusicBox();
  initPetalsAndFireflies();
  initScrollReveals();
});

/* Countdown Timer Implementation */
function initCountdown() {
  var daysEl = document.getElementById("days");
  var hoursEl = document.getElementById("hours");
  var minutesEl = document.getElementById("minutes");
  var secondsEl = document.getElementById("seconds");
  var countdownGrid = document.getElementById("countdown-grid");
  var celebrationBanner = document.getElementById("celebration");

  function padZero(num) {
    return num < 10 ? "0" + num : num;
  }

  function updateCountdown() {
    var now = new Date().getTime();
    var distance = TARGET_DATE.getTime() - now;

    if (distance <= 0) {
      if (countdownGrid) countdownGrid.style.display = "none";
      if (celebrationBanner) celebrationBanner.classList.add("active");
      return;
    }

    var days = Math.floor(distance / (1000 * 60 * 60 * 24));
    var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    var seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = padZero(days);
    if (hoursEl) hoursEl.textContent = padZero(hours);
    if (minutesEl) minutesEl.textContent = padZero(minutes);
    if (secondsEl) secondsEl.textContent = padZero(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* Honeycomb Card Flip Interaction + Sparkle Burst */
function initHoneycombs() {
  var cells = document.querySelectorAll(".cell");

  cells.forEach(function (cell) {
    cell.addEventListener("click", function (e) {
      cell.classList.toggle("is-flipped");
      var rect = cell.getBoundingClientRect();
      spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 5);
    });
  });
}

/* Sealed Envelope & Letter Reveal Interaction */
function initEnvelope() {
  var envelopeWrapper = document.getElementById("envelope-wrapper");
  var envelope = document.getElementById("envelope");
  var seal = document.getElementById("seal");

  function openLetter(e) {
    e.stopPropagation();
    if (envelopeWrapper) {
      var isOpening = !envelopeWrapper.classList.contains("open");
      envelopeWrapper.classList.toggle("open");
      if (isOpening) {
        var rect = envelopeWrapper.getBoundingClientRect();
        spawnHearts(rect.left + rect.width / 2, rect.top + 100, 18);
      }
    }
  }

  if (envelope) envelope.addEventListener("click", openLetter);
  if (seal) seal.addEventListener("click", openLetter);
}

/* Interactive Love Button ("Send a Heart") */
function initLoveBtn() {
  var loveBtn = document.getElementById("love-btn");
  if (!loveBtn) return;

  loveBtn.addEventListener("click", function (e) {
    var rect = loveBtn.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
  });
}

/* Secret Surprise Gift Box Unlocking */
function initSurpriseBox() {
  var giftBox = document.getElementById("gift-box");
  var couponsGrid = document.getElementById("coupons-grid");

  if (!giftBox || !couponsGrid) return;

  giftBox.addEventListener("click", function (e) {
    couponsGrid.classList.toggle("active");
    var rect = giftBox.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
  });
}

/* Love Quiz Interactive Logic */
function initLoveQuiz() {
  var quizOpts = document.querySelectorAll(".quiz-opt");
  var quizResult = document.getElementById("quiz-result");
  var answeredCount = 0;

  quizOpts.forEach(function (opt) {
    opt.addEventListener("click", function () {
      var isCorrect = opt.getAttribute("data-correct") === "true";
      var parentOptions = opt.closest(".quiz-options");
      
      var siblingOpts = parentOptions.querySelectorAll(".quiz-opt");
      siblingOpts.forEach(function (sibling) {
        sibling.disabled = true;
        if (sibling.getAttribute("data-correct") === "true") {
          sibling.classList.add("correct");
        }
      });

      if (!isCorrect) {
        opt.classList.add("incorrect");
      } else {
        var rect = opt.getBoundingClientRect();
        spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
      }

      answeredCount++;
      if (answeredCount >= 3 && quizResult) {
        quizResult.style.display = "block";
        spawnHearts(window.innerWidth / 2, window.innerHeight / 2, 25);
      }
    });
  });
}

/* Taylor Swift - Daylight Audio Player & Synthesized Piano Arrangement */
function initMusicBox() {
  var musicBtn = document.getElementById("music-btn");
  var musicLabel = document.getElementById("music-label");
  var musicIcon = document.getElementById("music-icon");
  var bgAudio = document.getElementById("bg-music");
  if (!musicBtn) return;

  var audioCtx = null;
  var isPlaying = false;
  var timerId = null;

  // Taylor Swift - Daylight Chorus & Intro Piano Note Frequencies (Hz)
  // "I wanna be defined by the things that I love... Step into the daylight"
  var daylightMelody = [
    { note: 659.25, duration: 420 }, // E5
    { note: 783.99, duration: 420 }, // G5
    { note: 880.00, duration: 650 }, // A5
    { note: 783.99, duration: 420 }, // G5
    { note: 659.25, duration: 420 }, // E5
    { note: 587.33, duration: 420 }, // D5
    { note: 523.25, duration: 850 }, // C5

    { note: 659.25, duration: 420 }, // E5
    { note: 783.99, duration: 420 }, // G5
    { note: 880.00, duration: 650 }, // A5
    { note: 1046.50, duration: 420 },// C6
    { note: 987.77, duration: 420 }, // B5
    { note: 880.00, duration: 420 }, // A5
    { note: 783.99, duration: 850 }, // G5

    { note: 659.25, duration: 420 }, // E5
    { note: 783.99, duration: 420 }, // G5
    { note: 880.00, duration: 650 }, // A5
    { note: 783.99, duration: 420 }, // G5
    { note: 659.25, duration: 420 }, // E5
    { note: 587.33, duration: 420 }, // D5
    { note: 523.25, duration: 850 }, // C5

    { note: 523.25, duration: 420 }, // C5
    { note: 1046.50, duration: 420 },// C6
    { note: 987.77, duration: 420 }, // B5
    { note: 880.00, duration: 420 }, // A5
    { note: 783.99, duration: 650 }, // G5
    { note: 659.25, duration: 420 }, // E5
    { note: 698.46, duration: 420 }, // F5
    { note: 783.99, duration: 420 }, // G5
    { note: 523.25, duration: 1100 } // C5
  ];

  function playPianoNote(freq, dur) {
    if (!audioCtx) return;
    try {
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();

      osc.type = "triangle"; // Warm soft piano tone
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.35, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + (dur / 1000) * 1.6);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + (dur / 1000) * 1.6);
    } catch (e) {
      console.warn("Audio Error:", e);
    }
  }

  function startDaylightSynth() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    var step = 0;
    function nextNote() {
      if (!isPlaying) return;
      var item = daylightMelody[step % daylightMelody.length];
      playPianoNote(item.note, item.duration);
      step++;
      timerId = setTimeout(nextNote, item.duration);
    }
    nextNote();
  }

  function stopDaylightSynth() {
    if (timerId) clearTimeout(timerId);
    timerId = null;
  }

  musicBtn.addEventListener("click", function () {
    isPlaying = !isPlaying;
    if (isPlaying) {
      if (bgAudio && bgAudio.src) {
        bgAudio.play().then(function () {
          musicLabel.textContent = "Daylight Playing 💖";
          musicIcon.textContent = "🌸";
          spawnHearts(window.innerWidth - 100, 50, 10);
        }).catch(function () {
          // If mp3 file not found or blocked by browser, play synthesized Daylight melody!
          startDaylightSynth();
          musicLabel.textContent = "Daylight Piano 💖";
          musicIcon.textContent = "🌸";
          spawnHearts(window.innerWidth - 100, 50, 10);
        });
      } else {
        startDaylightSynth();
        musicLabel.textContent = "Daylight Piano 💖";
        musicIcon.textContent = "🌸";
        spawnHearts(window.innerWidth - 100, 50, 10);
      }
    } else {
      if (bgAudio) bgAudio.pause();
      stopDaylightSynth();
      musicLabel.textContent = "Daylight - Taylor Swift";
      musicIcon.textContent = "🎵";
    }
  });
}

/* Heart & Sparkle Particle Burst Creator */
function spawnHearts(x, y, count) {
  var emojis = ["💖", "🌸", "✨", "💕", "🌺", "💗"];
  var numParticles = count || 10;

  for (var i = 0; i < numParticles; i++) {
    var p = document.createElement("div");
    p.className = "floating-heart-particle";
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    var offsetX = (Math.random() - 0.5) * 160;
    var offsetY = (Math.random() - 0.5) * 80;

    p.style.left = x + offsetX + "px";
    p.style.top = y + offsetY + "px";
    p.style.animationDuration = Math.random() * 0.8 + 1.2 + "s";

    document.body.appendChild(p);

    setTimeout(
      (function (particle) {
        return function () {
          if (particle && particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        };
      })(p),
      2000
    );
  }
}

/* Gallery Upload Preview, Synchronized Labels & Permanent LocalStorage Persistence */
function initGallery() {
  var inputs = document.querySelectorAll(".frame-input");
  var frames = document.querySelectorAll(".frame");
  var captions = document.querySelectorAll(".frame-caption");
  var editBtns = document.querySelectorAll(".caption-edit-btn");
  var lightbox = document.getElementById("lightbox-modal");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");

  frames.forEach(function (frame, index) {
    var savedPhoto = localStorage.getItem("monthsary_photo_" + (index + 1));
    var savedCaption = localStorage.getItem("monthsary_caption_" + (index + 1));
    var captionEl = frame.querySelector(".frame-caption");

    if (savedPhoto) {
      frame.style.backgroundImage = "url('" + savedPhoto + "')";
      frame.classList.add("has-photo");
    }

    if (savedCaption && captionEl) {
      captionEl.textContent = savedCaption;
    }
  });

  inputs.forEach(function (input, index) {
    input.addEventListener("change", function (e) {
      var file = e.target.files[0];
      if (file) {
        var reader = new FileReader();
        reader.onload = function (event) {
          var base64Url = event.target.result;
          var frame = input.closest(".frame");
          var captionEl = frame ? frame.querySelector(".frame-caption") : null;

          if (frame) {
            frame.style.backgroundImage = "url('" + base64Url + "')";
            frame.classList.add("has-photo");

            var currentText = captionEl ? captionEl.textContent : "our special memory";
            var customLabel = prompt("Enter a label for this uploaded photo:", currentText);
            if (customLabel && customLabel.trim() !== "") {
              if (captionEl) captionEl.textContent = customLabel.trim();
              localStorage.setItem("monthsary_caption_" + (index + 1), customLabel.trim());
            }

            try {
              localStorage.setItem("monthsary_photo_" + (index + 1), base64Url);
            } catch (err) {
              console.warn("Storage limit reached:", err);
            }

            var rect = frame.getBoundingClientRect();
            spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  });

  captions.forEach(function (cap) {
    cap.addEventListener("blur", function () {
      var idx = cap.getAttribute("data-index");
      if (idx) {
        localStorage.setItem("monthsary_caption_" + idx, cap.textContent.trim());
      }
    });

    cap.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        cap.blur();
      }
    });
  });

  editBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var idx = btn.getAttribute("data-index");
      var frame = btn.closest(".frame");
      var cap = frame ? frame.querySelector(".frame-caption") : null;
      if (cap) {
        var newText = prompt("Edit photo label:", cap.textContent);
        if (newText && newText.trim() !== "") {
          cap.textContent = newText.trim();
          localStorage.setItem("monthsary_caption_" + idx, newText.trim());
        }
      }
    });
  });

  frames.forEach(function (frame) {
    frame.addEventListener("click", function (e) {
      if (e.target.classList.contains("frame-input") && !frame.classList.contains("has-photo")) {
        return;
      }
      if (e.target.classList.contains("caption-edit-btn") || e.target.classList.contains("frame-caption")) {
        return;
      }

      var bgStyle = frame.style.backgroundImage;
      if (bgStyle && bgStyle !== "none") {
        var urlMatch = bgStyle.match(/url\(['"]?(.*?)['"]?\)/);
        if (urlMatch && urlMatch[1]) {
          var imgUrl = urlMatch[1];
          var captionEl = frame.querySelector(".frame-caption");
          var captionText = captionEl ? captionEl.textContent : "";

          if (lightboxImg) lightboxImg.src = imgUrl;
          if (lightboxCaption) lightboxCaption.textContent = captionText;
          if (lightbox) lightbox.classList.add("active");
        }
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", function () {
      if (lightbox) lightbox.classList.remove("active");
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        lightbox.classList.remove("active");
      }
    });
  }
}

/* Dual Particle System: Floating Fireflies + Falling Petals */
function initPetalsAndFireflies() {
  var canvas = document.getElementById("fireflies-canvas");
  if (!canvas) return;

  var ctx = canvas.getContext("2d");
  var width = (canvas.width = window.innerWidth);
  var height = (canvas.height = window.innerHeight);

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  var particles = [];
  var totalCount = Math.min(Math.floor(window.innerWidth / 20), 55);

  function Particle(type) {
    this.type = type;
    this.reset();
  }

  Particle.prototype.reset = function () {
    this.x = Math.random() * width;
    this.y = this.type === "petal" ? -20 : Math.random() * height;
    this.size = Math.random() * 3 + (this.type === "petal" ? 4 : 1.5);
    this.alpha = Math.random() * 0.7 + 0.3;
    this.speedX = (Math.random() - 0.5) * (this.type === "petal" ? 1.2 : 0.6);
    this.speedY = this.type === "petal" ? Math.random() * 0.8 + 0.4 : -(Math.random() * 0.4 + 0.2);
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.03;
    this.pulse = Math.random() * 0.03 + 0.01;
    this.pulseFactor = 1;
  };

  Particle.prototype.update = function () {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.type === "petal") {
      this.rotation += this.rotSpeed;
      if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
        this.reset();
      }
    } else {
      this.alpha += this.pulse * this.pulseFactor;
      if (this.alpha >= 1 || this.alpha <= 0.2) {
        this.pulseFactor *= -1;
      }
      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.reset();
        this.y = height + 10;
      }
    }
  };

  Particle.prototype.draw = function () {
    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.type === "petal") {
      ctx.rotate(this.rotation);
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size, this.size * 1.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 158, 187, " + (this.alpha * 0.7) + ")";
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 179, 206, " + this.alpha + ")";
      ctx.shadowBlur = 12;
      ctx.shadowColor = "#ff6596";
      ctx.fill();
    }

    ctx.restore();
  };

  for (var i = 0; i < totalCount; i++) {
    var type = i % 2 === 0 ? "firefly" : "petal";
    particles.push(new Particle(type));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener("resize", function () {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

/* Scroll Reveal Observer */
function initScrollReveals() {
  var reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach(function (reveal) {
      observer.observe(reveal);
    });
  } else {
    reveals.forEach(function (reveal) {
      reveal.classList.add("visible");
    });
  }
}
