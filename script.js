(() => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  $("year").textContent = new Date().getFullYear();

  // Hyderabad time
  const clock = $("clock");
  const tick = () => {
    clock.textContent = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true,
    }).format(new Date()).toUpperCase();
  };
  tick();
  setInterval(tick, 15000);

  // Copy email; open the mail app if the clipboard is unavailable
  const copy = $("copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      $("copied").textContent = "Copied";
      setTimeout(() => ($("copied").textContent = "Copy"), 2000);
    } catch {
      location.href = "mailto:" + copy.dataset.email;
    }
  });

  // Scroll progress bar
  const progress = $("progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Light follows the cursor across cards
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  });

  // Seamless marquee: repeat the words once
  const track = $("track");
  track.innerHTML += track.innerHTML;

  // Reveal on scroll and count up the figures
  const countUp = (el) => {
    const end = Number(el.dataset.count);
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / 1400, 1);
      const value = Math.round(end * (1 - Math.pow(1 - t, 3)));
      el.textContent = value.toLocaleString("en-US") + el.dataset.suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && !calm) {
    document.documentElement.classList.add("js");
    const seen = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        entry.target.querySelectorAll("[data-count]").forEach(countUp);
        seen.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
  }

  // Star field behind the headline
  const canvas = $("stars");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const size = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    stars = Array.from({ length: Math.round((width * height) / 9000) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.1 + 0.2,
      p: Math.random() * Math.PI * 2,
    }));
    draw(0);
  };
  const draw = (time) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    for (const s of stars) {
      ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(s.p + time / 1400));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  addEventListener("resize", size);
  size();
  if (!calm) {
    const loop = (time) => {
      if (scrollY < innerHeight) draw(time);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
})();
