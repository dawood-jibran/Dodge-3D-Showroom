// ---------- Toast ----------
    let toastTimer = null;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('opacity-0', '-translate-y-2');
      t.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        t.classList.remove('opacity-100', 'translate-y-0');
        t.classList.add('opacity-0', '-translate-y-2');
      }, 2800);
    }

    // ---------- Theme ----------
    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const isDark = theme === 'dark';
      document.getElementById('sunIcon').classList.toggle('hidden', !isDark);
      document.getElementById('moonIcon').classList.toggle('hidden', isDark);
      updateStudioTheme(isDark);
      try { localStorage.setItem('dodge-v3-theme', theme); } catch (e) {}
    }

    document.getElementById('themeToggle').addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(curr === 'light' ? 'dark' : 'light');
    });

    // ---------- Floating Dock Navigation ----------
    function goToPage(route) {
      document.querySelectorAll('.page-view').forEach((v) => v.classList.remove('active'));
      const target = document.getElementById(`page-${route}`);
      if (target) target.classList.add('active');
      document.querySelectorAll('.floating-dock [data-route]').forEach((b) => {
        b.classList.toggle('active', b.dataset.route === route);
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(observeReveals, 80);
      if (route === 'home') setTimeout(handleResize, 60);
    }

    document.querySelectorAll('[data-route]').forEach((el) => {
      el.addEventListener('click', () => goToPage(el.dataset.route));
    });

    // ---------- Rendering ----------
    let activePaint = PAINTS[0];
    let activeFilter = 'all';
    let activeEra = 'all';

    function renderSwatches() {
      const wrap = document.getElementById('paintSwatches');
      wrap.innerHTML = '';
      PAINTS.forEach((p) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = `swatch ${p.id === activePaint.id ? 'active' : ''}`;
        b.style.background = p.hex;
        b.title = p.name;
        b.setAttribute('aria-label', p.name);
        b.addEventListener('click', () => setPaint(p.id));
        wrap.appendChild(b);
      });
      const badge = document.getElementById('paintNameBadge');
      if (badge) badge.textContent = activePaint.name;
    }

    function cardHTML(m, idx = 0) {
      const delay = idx % 3 === 1 ? 'reveal-delay-1' : idx % 3 === 2 ? 'reveal-delay-2' : '';
      return `
        <article class="minimal-card reveal ${delay} border border-theme rounded-[24px] overflow-hidden surface flex flex-col justify-between">
          <div>
            <button type="button" data-details="${m.id}" class="block w-full aspect-[4/3] overflow-hidden bg-zinc-200/40 text-left">
              <img src="${m.img}" alt="${m.name}" class="w-full h-full object-cover block hover:scale-[1.04] transition-transform duration-700" />
            </button>
            <div class="p-6">
              <div class="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-muted mb-2">
                <span>${m.year}</span>
                <span>${m.category}</span>
              </div>
              <h3 class="text-base font-semibold tracking-tight">${m.name}</h3>
              <p class="text-xs text-muted mt-1">${m.engine}</p>
              <div class="grid grid-cols-3 gap-2 pt-4 mt-4 border-t border-theme">
                <div><div class="text-sm font-semibold">${m.hp}</div><div class="text-[10px] text-muted uppercase">HP</div></div>
                <div><div class="text-sm font-semibold">${m.torque}</div><div class="text-[10px] text-muted uppercase">Torque</div></div>
                <div><div class="text-sm font-semibold">${m.zeroToSixty}</div><div class="text-[10px] text-muted uppercase">0–60</div></div>
              </div>
            </div>
          </div>
          <div class="px-6 pb-6 flex items-center gap-2">
            <button type="button" data-details="${m.id}" class="btn-primary flex-1 rounded-full py-2 text-[11px] font-medium">Details</button>
            <button type="button" data-preview="${m.swatchId}" class="pill-btn flex-1 rounded-full py-2 text-[11px] font-medium">3D Paint</button>
          </div>
        </article>
      `;
    }

    let activeModalModel = null;
    function openModelModal(id) {
      const m = MODELS.find((x) => x.id === id);
      if (!m) return;
      activeModalModel = m;
      document.getElementById('modalImg').src = m.img;
      document.getElementById('modalImg').alt = m.name;
      document.getElementById('modalMeta').textContent = `${m.category} · ${m.drivetrain}`;
      document.getElementById('modalYear').textContent = m.year;
      document.getElementById('modalTitle').textContent = m.name;
      document.getElementById('modalEngine').textContent = m.engine;
      document.getElementById('modalDesc').textContent = m.desc;
      document.getElementById('modalSpecs').innerHTML = [
        ['Horsepower', m.hp],
        ['Torque', m.torque],
        ['0–60 mph', m.zeroToSixty],
        [m.extraLabel, m.extraVal],
      ].map(([k, v]) => `<div><div class="text-[10px] uppercase tracking-wider text-muted">${k}</div><div class="text-base font-semibold mt-0.5">${v}</div></div>`).join('');
      document.getElementById('modelModal').classList.add('open');
    }

    function closeModelModal() {
      document.getElementById('modelModal').classList.remove('open');
    }

    document.getElementById('closeModalBtn').addEventListener('click', closeModelModal);
    document.getElementById('modalCloseFooter').addEventListener('click', closeModelModal);
    document.getElementById('modelModal').addEventListener('click', (e) => {
      if (e.target.id === 'modelModal') closeModelModal();
    });
    document.getElementById('modalPreviewBtn').addEventListener('click', () => {
      if (!activeModalModel) return;
      setPaint(activeModalModel.swatchId);
      closeModelModal();
      goToPage('home');
      showToast(`Previewing ${activeModalModel.name} finish in 3D`);
    });

    function bindPreview(container) {
      container.querySelectorAll('[data-preview]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setPaint(btn.dataset.preview);
          goToPage('home');
          showToast('Synced paint finish to 3D studio');
        });
      });
      container.querySelectorAll('[data-details]').forEach((btn) => {
        btn.addEventListener('click', () => openModelModal(btn.dataset.details));
      });
    }

    function renderHomeFeatured() {
      const el = document.getElementById('homeFeaturedGrid');
      el.innerHTML = MODELS.filter((m) => m.featured).map((m, i) => cardHTML(m, i)).join('');
      bindPreview(el);
    }

    function renderModelsPage() {
      const grid = document.getElementById('modelsGrid');
      const items = activeFilter === 'all' ? MODELS : MODELS.filter((m) => m.category === activeFilter);
      grid.innerHTML = items.map((m, i) => cardHTML(m, i)).join('');
      bindPreview(grid);

      document.getElementById('compareBody').innerHTML = MODELS.map((m) => `
        <tr>
          <td class="px-6 py-3.5 font-medium">${m.name}</td>
          <td class="px-6 py-3.5 text-muted">${m.year}</td>
          <td class="px-6 py-3.5 text-muted">${m.engine}</td>
          <td class="px-6 py-3.5">${m.hp}</td>
          <td class="px-6 py-3.5 text-muted">${m.torque}</td>
          <td class="px-6 py-3.5">${m.zeroToSixty}</td>
        </tr>
      `).join('');
    }

    function renderHeritageTimeline() {
      const items = activeEra === 'all' ? HERITAGE_FULL : HERITAGE_FULL.filter((h) => h.era === activeEra);
      document.getElementById('heritageTimeline').innerHTML = items.map((h) => `
        <div class="relative pb-12">
          <span class="absolute -left-[29px] sm:-left-[45px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent"></span>
          <div class="text-xs font-semibold accent tracking-[0.14em] uppercase">${h.year}</div>
          <h3 class="text-xl font-semibold mt-1 tracking-tight">${h.title}</h3>
          <p class="text-sm text-muted mt-2 leading-relaxed max-w-2xl">${h.text}</p>
        </div>
      `).join('');
    }

    function renderFAQs() {
      const list = document.getElementById('faqList');
      list.innerHTML = FAQS.map((f, i) => `
        <div class="border border-theme rounded-2xl surface overflow-hidden">
          <button type="button" data-faq="${i}" class="w-full text-left px-4 py-3.5 text-xs font-medium flex items-center justify-between gap-2">
            <span>${f.q}</span>
            <span class="text-muted">+</span>
          </button>
          <div id="faq-body-${i}" class="hidden px-4 pb-3.5 text-xs text-muted leading-relaxed">${f.a}</div>
        </div>
      `).join('');
      list.querySelectorAll('[data-faq]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.getElementById(`faq-body-${btn.dataset.faq}`).classList.toggle('hidden');
        });
      });
    }

    document.querySelectorAll('#modelFilters .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        document.querySelectorAll('#modelFilters .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderModelsPage();
      });
    });

    document.querySelectorAll('#eraFilters .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeEra = btn.dataset.era;
        document.querySelectorAll('#eraFilters .pill-btn').forEach((b) => b.classList.toggle('active', b === btn));
        renderHeritageTimeline();
      });
    });

    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      if (!name) return;
      showToast(`Thanks, ${name} — message received.`);
      e.target.reset();
    });

// ---------- Scroll Reveal & Progress Bar ----------
    let revealObserver = null;
    function observeReveals() {
      if (revealObserver) revealObserver.disconnect();
      const els = document.querySelectorAll('.page-view.active .reveal');
      if (!('IntersectionObserver' in window)) {
        els.forEach((el) => el.classList.add('in-view'));
        return;
      }
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
      els.forEach((el) => {
        if (!el.classList.contains('in-view')) revealObserver.observe(el);
      });
    }

    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      document.getElementById('scrollProgress').style.width = `${pct}%`;
    }, { passive: true });

    // ---------- Init ----------
    try {
      const saved = localStorage.getItem('dodge-v3-theme');
      if (saved === 'dark' || saved === 'light') applyTheme(saved);
    } catch (e) {}

    renderSwatches();
    renderHomeFeatured();
    renderModelsPage();
    renderHeritageTimeline();
    renderFAQs();

    // ---------- Head-to-Head Compare ----------
    function initCompare() {
      const selA = document.getElementById('cmpA');
      const selB = document.getElementById('cmpB');
      if (!selA || !selB) return;
      const opts = MODELS.map((m) => `<option value="${m.id}">${m.name}</option>`).join('');
      selA.innerHTML = opts;
      selB.innerHTML = opts;
      selA.value = MODELS[0].id;
      selB.value = MODELS[1].id;
      const draw = () => {
        const a = MODELS.find((x) => x.id === selA.value) || MODELS[0];
        const b = MODELS.find((x) => x.id === selB.value) || MODELS[1];
        document.getElementById('cmpResult').innerHTML = [a, b].map((m) => `
          <div class="border border-theme rounded-2xl p-5 surface-soft">
            <div class="text-[10px] font-semibold uppercase tracking-[0.2em] accent">${m.year} · ${m.category}</div>
            <div class="text-lg font-semibold mt-1">${m.name}</div>
            <div class="text-xs text-muted mt-0.5">${m.engine}</div>
            <div class="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-theme text-sm">
              <div><div class="text-[10px] uppercase text-muted">Power</div><div class="font-semibold">${m.hp}</div></div>
              <div><div class="text-[10px] uppercase text-muted">Torque</div><div class="font-semibold">${m.torque}</div></div>
              <div><div class="text-[10px] uppercase text-muted">0–60 mph</div><div class="font-semibold">${m.zeroToSixty}</div></div>
              <div><div class="text-[10px] uppercase text-muted">${m.extraLabel}</div><div class="font-semibold">${m.extraVal}</div></div>
            </div>
          </div>
        `).join('');
      };
      selA.addEventListener('change', draw);
      selB.addEventListener('change', draw);
      draw();
    }
    initCompare();

    observeReveals();
    window.addEventListener('load', init3D);
