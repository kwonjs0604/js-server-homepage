/* ==========================================================================
   JSK / JS-SERVER Application Controller
   GitHub: @kwonjs0604
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initHeroOrbit();
  initBackgroundOrbitPhysics();
  initNavigation();
  initModal();
  initCopyActions();
});

/* Scroll Reveal Observer */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-init');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      entry.target.classList.toggle('reveal-active', entry.isIntersecting);
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* Hero orbit follows the cursor */
function initHeroOrbit() {
  const hero = document.querySelector('.hero');
  if (!hero || !matchMedia('(pointer: fine)').matches) return;

  hero.addEventListener('pointermove', (e) => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty('--orbit-x', `${e.clientX - rect.left}px`);
    hero.style.setProperty('--orbit-y', `${e.clientY - rect.top}px`);
  });

  hero.addEventListener('pointerleave', () => {
    hero.style.removeProperty('--orbit-x');
    hero.style.removeProperty('--orbit-y');
  });
}

/* Background rings spring physics */
function initBackgroundOrbitPhysics() {
  const about = document.getElementById('about');
  const rings = [...document.querySelectorAll('.ambient-bg .blob')];
  if (!about || !rings.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const pointer = { x: -1000, y: -1000 };
  const states = rings.map(element => ({ element, x: 0, y: 0, vx: 0, vy: 0 }));
  let active = false;
  const repulsion = edgeDistance => Math.max(0, (180 - edgeDistance) / 180) * 0.8;

  function updateActive() {
    active = scrollY + innerHeight >= about.offsetTop;
  }

  function frame() {
    states.forEach(state => {
      const rect = state.element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = centerX - pointer.x;
      const dy = centerY - pointer.y;
      const distance = Math.hypot(dx, dy) || 1;
      const edgeDistance = Math.abs(distance - Math.min(rect.width, rect.height) / 2);

      if (active && edgeDistance < 180) {
        const force = repulsion(edgeDistance);
        state.vx += dx / distance * force;
        state.vy += dy / distance * force;
      }

      state.vx += -state.x * 0.008;
      state.vy += -state.y * 0.008;
      state.vx *= 0.9;
      state.vy *= 0.9;
      state.x = Math.max(-180, Math.min(180, state.x + state.vx));
      state.y = Math.max(-140, Math.min(140, state.y + state.vy));
      state.element.style.translate = `${state.x}px ${state.y}px`;
    });

    requestAnimationFrame(frame);
  }

  addEventListener('scroll', updateActive, { passive: true });
  addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  document.addEventListener('mouseleave', () => {
    pointer.x = -1000;
    pointer.y = -1000;
  });

  updateActive();
  requestAnimationFrame(frame);
}

/* Navigation Active Link Highlight */
function initNavigation() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });
}

/* Modal Case Study Handler */
function initModal() {
  const modal = document.getElementById('caseStudyModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalCloseBtn');
  let opener;

  if (!modal) return;

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      opener = btn;
      const id = btn.getAttribute('data-open-modal');
      const data = typeof PROJECTS_DATA !== 'undefined' ? PROJECTS_DATA[id] : null;

      if (!data) return;

      modalTitle.textContent = data.name;
      modalSubtitle.textContent = data.subtitle;
      modalBadge.className = `tag-badge ${data.badgeClass || ''}`;
      modalBadge.textContent = data.statusText;

      let archHtml = '';
      if (data.architecture && data.architecture.length) {
        archHtml = `
          <div class="spec-list" style="background:#000;">
            <span class="mono" style="color:var(--accent-cyan); font-size:0.75rem;">SYSTEM ARCHITECTURE FLOW</span>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-top:0.5rem;">
              ${data.architecture.map((n, i) => `
                <span class="mono" style="font-size:0.75rem; background:var(--bg-surface); padding:0.3rem 0.6rem; border:1px solid var(--border-dim); border-radius:4px;">
                  ${n.name} <small style="color:var(--accent-dim);">(${n.desc})</small>
                </span>
                ${i < data.architecture.length - 1 ? '<span style="color:var(--accent-cyan);">→</span>' : ''}
              `).join('')}
            </div>
          </div>
        `;
      }

      modalBody.innerHTML = `
        <div>
          <h4 style="font-size:1.1rem; margin-bottom:0.4rem;">프로젝트 개요</h4>
          <p style="color:var(--accent-gray); font-size:0.925rem; line-height:1.65;">${data.description}</p>
        </div>

        ${archHtml}

        <div class="grid-2">
          <div style="background:var(--bg-card); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--border-dim);">
            <h4 style="font-size:0.85rem; font-family:var(--font-mono); color:var(--accent-indigo); margin-bottom:0.5rem;">담당한 역할 & 범위</h4>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:0.3rem; font-size:0.85rem; color:var(--accent-gray);">
              ${data.responsibilities.map(r => `<li>▸ ${r}</li>`).join('')}
            </ul>
          </div>
          <div style="background:var(--bg-card); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--border-dim);">
            <h4 style="font-size:0.85rem; font-family:var(--font-mono); color:var(--accent-cyan); margin-bottom:0.5rem;">주요 기능 & 기술 과제</h4>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:0.3rem; font-size:0.85rem; color:var(--accent-gray);">
              ${data.features.map(f => `<li>▸ ${f}</li>`).join('')}
            </ul>
          </div>
        </div>

        <div style="background:rgba(134, 239, 172, 0.05); padding:0.85rem; border-radius:var(--radius-sm); border:1px solid var(--border-hud);">
          <span class="mono" style="color:var(--accent-emerald); font-size:0.75rem; font-weight:700;">운영 상태</span>
          <p style="font-size:0.85rem; color:var(--accent-gray); margin-top:0.25rem;">${data.statusDetail}</p>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; border-top:1px solid var(--border-dim); padding-top:1rem;">
          <div class="tech-stack-row">
            ${data.tags.map(t => `<span class="tech-chip">${t}</span>`).join('')}
          </div>
          <div style="display:flex; gap:0.75rem;">
            ${data.liveUrl ? `<a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="font-size:0.8rem;">서비스 바로가기 ↗</a>` : ''}
            ${data.caseStudyUrl ? `<a href="${data.caseStudyUrl}" class="btn btn-secondary" style="font-size:0.8rem;">상세 문서 보기 ↗</a>` : ''}
          </div>
        </div>
      `;

      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (opener) opener.focus();
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* Copy Actions & Toast Notification */
function initCopyActions() {
  const toastBar = document.getElementById('toastBar');

  function showToast(message) {
    if (!toastBar) return;
    toastBar.textContent = message;
    toastBar.classList.add('active');
    setTimeout(() => {
      toastBar.classList.remove('active');
    }, 2500);
  }

  // Copy Email Button
  document.querySelectorAll('[data-copy-email], #copyEmailBtn').forEach(btn => {
    btn.addEventListener('click', () => {
      const email = 'admin@js-server.click';
      navigator.clipboard.writeText(email).then(() => {
        showToast('✓ 이메일 주소(admin@js-server.click)가 복사되었습니다.');
      }).catch(() => {
        showToast('admin@js-server.click');
      });
    });
  });

  // Copy Discord ID Button
  document.querySelectorAll('[data-copy-discord]').forEach(btn => {
    btn.addEventListener('click', () => {
      const discordId = 'jsk0604_79075';
      navigator.clipboard.writeText(discordId).then(() => {
        showToast('✓ Discord ID (jsk0604_79075)가 복사되었습니다.');
      }).catch(() => {
        showToast('Discord ID: jsk0604_79075');
      });
    });
  });
}
