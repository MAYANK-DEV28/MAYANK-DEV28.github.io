/* =========================================================
   Mayank Patel Portfolio - interactions
   Each block is independent; delete one to remove that effect.
   ========================================================= */
(function () {
  'use strict';

  document.documentElement.classList.remove('no-js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Footer year */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* Hero: blue glow follows the pointer */
  var hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  }

  /* Photo: wobble + speech bubble on tap */
  var me = document.getElementById('meBtn');
  if (me) {
    var popTimer;
    me.addEventListener('click', function () {
      me.classList.remove('pop');
      void me.offsetWidth; // restart animation
      me.classList.add('pop');
      clearTimeout(popTimer);
      popTimer = setTimeout(function () { me.classList.remove('pop'); }, 2200);
    });
  }

  /* Hero phones: 3D tilt + tap to toggle sound (one at a time) */
  var phones = document.querySelectorAll('.phones .phone');
  function setIcon(phone, on) {
    var use = phone.querySelector('.snd use');
    if (use) use.setAttribute('href', on ? '#i-sound-on' : '#i-sound-off');
  }
  phones.forEach(function (phone) {
    var video = phone.querySelector('video');
    if (!reduceMotion) {
      phone.addEventListener('pointermove', function (e) {
        var r = phone.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        phone.style.transform = 'rotateY(' + (x * 16) + 'deg) rotateX(' + (-y * 16) + 'deg) scale(1.05)';
      });
      phone.addEventListener('pointerleave', function () { phone.style.transform = ''; });
    }
    phone.addEventListener('click', function () {
      var turnOn = video.muted;
      phones.forEach(function (p) { p.querySelector('video').muted = true; setIcon(p, false); });
      if (turnOn) {
        video.muted = false;
        video.play().catch(function () {});
        setIcon(phone, true);
      }
    });
  });

  /* Cards: tilt toward the pointer */
  if (!reduceMotion) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(800px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  /* Buttons: ripple on click */
  document.querySelectorAll('.btn, .nav button').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var r = btn.getBoundingClientRect();
      var d = Math.max(r.width, r.height);
      var s = document.createElement('span');
      s.className = 'ripple';
      s.style.width = s.style.height = d + 'px';
      s.style.left = (e.clientX - r.left - d / 2) + 'px';
      s.style.top = (e.clientY - r.top - d / 2) + 'px';
      btn.appendChild(s);
      setTimeout(function () { s.remove(); }, 650);
    });
  });

  /* Carousel: buttons + arrow keys */
  var track = document.getElementById('track');
  if (track) {
    var step = function (dir) {
      var slide = track.querySelector('img');
      var w = slide ? slide.getBoundingClientRect().width + 14 : 300;
      track.scrollBy({ left: dir * w, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    document.getElementById('prev').addEventListener('click', function () { step(-1); });
    document.getElementById('next').addEventListener('click', function () { step(1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  }

  /* Sections slide in on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }
})();
