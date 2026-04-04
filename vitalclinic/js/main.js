// ============================================================
//  VITALCLINIC — main.js
//  All interactivity: navbar, mobile menu, FAQ, booking modal
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. INJECT CONFIG VALUES into the DOM ─────────────────
  document.querySelectorAll('[data-clinic-name]').forEach(el => el.textContent = CLINIC.name);

  document.querySelectorAll('[data-phone]').forEach(el => {
    el.href = `tel:${CLINIC.phone}`;
    if (el.hasAttribute('data-phone-text')) el.textContent = CLINIC.phone;
  });

  document.querySelectorAll('[data-email]').forEach(el => {
    el.href = `mailto:${CLINIC.email}`;
    el.textContent = CLINIC.email;
  });

  document.querySelectorAll('[data-address]').forEach(el => {
    el.innerHTML = CLINIC.address.replace(/\n/g, '<br>');
  });

  const doc = CLINIC.doctor;
  document.querySelectorAll('[data-doctor-name]').forEach(el => el.textContent = doc.name);
  document.querySelectorAll('[data-doctor-qual]').forEach(el => el.textContent = doc.qual);
  document.querySelectorAll('[data-doctor-exp]').forEach(el => el.textContent = doc.exp);
  document.querySelectorAll('[data-doctor-bio]').forEach(el => el.textContent = doc.bio);
  document.querySelectorAll('[data-doctor-badge]').forEach(el => el.textContent = doc.badge);
  document.querySelectorAll('[data-doctor-photo]').forEach(el => {
    if (doc.photo) { el.src = doc.photo; el.style.display = 'block'; }
  });

  document.querySelectorAll('[data-stat]').forEach((el, i) => {
    if (CLINIC.stats[i]) el.querySelector('.stat-num').textContent = CLINIC.stats[i].num;
  });

  if (CLINIC.mapEmbed) {
    document.querySelectorAll('[data-map]').forEach(el => {
      el.innerHTML = `<iframe src="${CLINIC.mapEmbed}" width="100%" height="100%" style="border:0;border-radius:16px" allowfullscreen loading="lazy"></iframe>`;
    });
  }

  // ── 2. BOOKING MODAL ─────────────────────────────────────
  const modalHTML = `
  <div id="bookingOverlay" style="
    display:none; position:fixed; inset:0; z-index:2000;
    background:rgba(15,34,64,.55); backdrop-filter:blur(6px);
    -webkit-backdrop-filter:blur(6px);
    align-items:center; justify-content:center; padding:1.25rem;
  ">
    <div id="bookingModal" style="
      background:#fff; border-radius:24px; width:100%; max-width:460px;
      box-shadow:0 32px 80px rgba(15,34,64,.22);
      transform:translateY(24px) scale(.97); opacity:0;
      transition:transform .35s cubic-bezier(.22,1,.36,1), opacity .3s ease;
      overflow:hidden; max-height:92vh; overflow-y:auto;
    ">
      <!-- Header -->
      <div style="padding:1.6rem 1.75rem 1.2rem; border-bottom:1px solid #f3f4f6; display:flex; align-items:center; justify-content:space-between; position:sticky; top:0; background:#fff; z-index:1;">
        <div style="display:flex; align-items:center; gap:.75rem;">
          <div style="width:38px; height:38px; border-radius:10px; background:#e6f7f5; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0e9e8e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          </div>
          <div>
            <h3 style="font-family:var(--font-display); font-size:1.1rem; font-weight:700; color:#0f2240; margin:0; line-height:1.2;">Book Appointment</h3>
            <p style="font-size:.72rem; color:#9ca3af; margin:0;">நேரம் பதிவு செய்யுங்கள்</p>
          </div>
        </div>
        <button id="closeBookingModal" style="
          width:32px; height:32px; border-radius:8px; border:none;
          background:#f9fafb; cursor:pointer; display:flex; align-items:center;
          justify-content:center; color:#6b7280; flex-shrink:0;
          transition:background .2s;
        " onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='#f9fafb'">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      <!-- Body -->
      <div style="padding:1.5rem 1.75rem 1.75rem;">
        <p style="font-size:.82rem; color:#9ca3af; margin-bottom:1.4rem; line-height:1.65;">
          Fill in your details — your request will be sent to the clinic via WhatsApp instantly.
        </p>

        <form id="bookingForm" novalidate>

          <!-- Name -->
          <div class="mf">
            <label class="ml">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Full Name <span style="color:#ef4444">*</span>
            </label>
            <input id="b-name" type="text" placeholder="உங்கள் பெயர் / Your full name" class="mi" required>
            <span class="me" id="err-name">Please enter your full name</span>
          </div>

          <!-- Age + Gender -->
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:.85rem;">
            <div class="mf">
              <label class="ml">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                Age <span style="color:#ef4444">*</span>
              </label>
              <input id="b-age" type="number" min="1" max="120" placeholder="e.g. 35" class="mi" required>
              <span class="me" id="err-age">Enter valid age</span>
            </div>
            <div class="mf">
              <label class="ml">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M12 12v8M8 20h8"/></svg>
                Gender <span style="color:#ef4444">*</span>
              </label>
              <select id="b-gender" class="mi" required>
                <option value="">Select</option>
                <option value="Male">ஆண் / Male</option>
                <option value="Female">பெண் / Female</option>
                <option value="Other">Other</option>
              </select>
              <span class="me" id="err-gender">Select gender</span>
            </div>
          </div>

          <!-- Mobile -->
          <div class="mf">
            <label class="ml">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
              Mobile Number <span style="color:#ef4444">*</span>
            </label>
            <input id="b-mobile" type="tel" placeholder="+91 XXXXXXXXXX" class="mi" required>
            <span class="me" id="err-mobile">Enter a valid 10-digit mobile number</span>
          </div>

          <!-- Preferred Date -->
          <div class="mf">
            <label class="ml">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Preferred Date / Day <span style="color:#ef4444">*</span>
            </label>
            <input id="b-date" type="text" placeholder="e.g. Tomorrow / Monday / 15 April" class="mi" required>
            <span class="me" id="err-date">Please mention a preferred date or day</span>
          </div>

          <!-- Submit Button -->
          <button type="submit" style="
            width:100%; margin-top:.4rem;
            background:#0e9e8e; color:#fff;
            border:none; border-radius:14px;
            padding:.9rem 1rem; font-size:.95rem; font-weight:600;
            font-family:var(--font-body); cursor:pointer;
            display:flex; align-items:center; justify-content:center; gap:.6rem;
            transition:background .22s, transform .22s, box-shadow .22s;
          " onmouseover="this.style.background='#0c8a7c';this.style.transform='translateY(-1px)';this.style.boxShadow='0 8px 24px rgba(14,158,142,.35)'"
             onmouseout="this.style.background='#0e9e8e';this.style.transform='none';this.style.boxShadow='none'">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Send via WhatsApp
          </button>
          <p style="text-align:center; font-size:.7rem; color:#d1d5db; margin-top:.5rem;">
            Opens WhatsApp with your details pre-filled
          </p>

        </form>

        <!-- Success -->
        <div id="bookingSuccess" style="display:none; flex-direction:column; align-items:center; text-align:center; padding:1rem 0 .5rem;">
          <div style="width:62px; height:62px; border-radius:50%; background:#e6f7f5; display:flex; align-items:center; justify-content:center; margin:0 auto 1.25rem;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0e9e8e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3 style="font-family:var(--font-display); font-size:1.15rem; font-weight:700; color:#0f2240; margin-bottom:.4rem;">Request Sent!</h3>
          <p style="font-size:.875rem; color:#6b7280; line-height:1.75; margin-bottom:1.5rem; max-width:280px;">
            Your appointment details have been sent to <strong>VitalClinic</strong> on WhatsApp. We'll confirm your slot shortly. 🙏
          </p>
          <button id="bookAnotherBtn" style="
            background:#f3f4f6; color:#374151; border:none; border-radius:10px;
            padding:.6rem 1.5rem; font-size:.85rem; font-family:var(--font-body);
            cursor:pointer; transition:background .2s;
          " onmouseover="this.style.background='#e5e7eb'" onmouseout="this.style.background='#f3f4f6'">
            Book Another Appointment
          </button>
        </div>
      </div>
    </div>
  </div>

  <style>
    /* Modal field styles */
    .mf { margin-bottom:1rem; }
    .ml {
      display:flex; align-items:center; gap:.4rem;
      font-size:.78rem; font-weight:600; color:#0f2240;
      margin-bottom:.42rem; font-family:var(--font-body);
    }
    .mi {
      width:100%; padding:.68rem .9rem;
      border-radius:10px; border:1.5px solid #e5e7eb;
      font-family:var(--font-body); font-size:.9rem;
      color:#0f2240; background:#fff; outline:none;
      transition:border-color .2s, box-shadow .2s;
      -webkit-appearance:none; appearance:none;
      box-sizing:border-box;
    }
    .mi:focus { border-color:#0e9e8e; box-shadow:0 0 0 3px rgba(14,158,142,.13); }
    .mi.err   { border-color:#ef4444; }
    .mi.err:focus { box-shadow:0 0 0 3px rgba(239,68,68,.12); }
    .me { display:none; font-size:.7rem; color:#ef4444; margin-top:.28rem; font-family:var(--font-body); }
    .me.show { display:block; }
    /* Overlay active */
    #bookingOverlay.active { display:flex !important; }
    #bookingModal.active   { transform:translateY(0) scale(1) !important; opacity:1 !important; }
    /* Mobile — slide up from bottom */
    @media(max-width:500px){
      #bookingOverlay { align-items:flex-end !important; padding:0 !important; }
      #bookingModal   { border-radius:20px 20px 0 0 !important; max-height:95vh !important; }
    }
  </style>`;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  // ── Wire up all [data-book] buttons → open modal ──────────
  document.querySelectorAll('[data-book]').forEach(el => {
    el.removeAttribute('href');
    el.style.cursor = 'pointer';
    el.addEventListener('click', e => { e.preventDefault(); openModal(); });
  });

  function openModal() {
    const overlay = document.getElementById('bookingOverlay');
    const modal   = document.getElementById('bookingModal');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('active')));
    resetModal();
  }

  function closeModal() {
    const overlay = document.getElementById('bookingOverlay');
    const modal   = document.getElementById('bookingModal');
    modal.classList.remove('active');
    setTimeout(() => { overlay.classList.remove('active'); document.body.style.overflow = ''; }, 300);
  }

  function resetModal() {
    const form = document.getElementById('bookingForm');
    form.reset();
    form.style.display = 'block';
    document.getElementById('bookingSuccess').style.display = 'none';
    document.querySelectorAll('.mi').forEach(i => i.classList.remove('err'));
    document.querySelectorAll('.me').forEach(e => e.classList.remove('show'));
  }

  document.getElementById('bookingOverlay').addEventListener('click', e => {
    if (e.target.id === 'bookingOverlay') closeModal();
  });
  document.getElementById('closeBookingModal').addEventListener('click', closeModal);
  document.getElementById('bookAnotherBtn').addEventListener('click', resetModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ── Booking form submit ───────────────────────────────────
  document.getElementById('bookingForm').addEventListener('submit', e => {
    e.preventDefault();
    if (!validateModal()) return;

    const name   = document.getElementById('b-name').value.trim();
    const age    = document.getElementById('b-age').value.trim();
    const gender = document.getElementById('b-gender').value;
    const mobile = document.getElementById('b-mobile').value.trim();
    const date   = document.getElementById('b-date').value.trim();

    const msg =
`Hello VitalClinic 👋

🗓️ New Appointment Request

👤 Name    : ${name}
🎂 Age     : ${age} years
⚕️ Gender  : ${gender}
📱 Mobile  : ${mobile}
📅 Date    : ${date}

Please confirm my appointment. Thank you!`;

    window.open(`https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');

    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('bookingSuccess').style.display = 'flex';
  });

  // ── Validation ────────────────────────────────────────────
  function validateModal() {
    let ok = true;
    const name   = document.getElementById('b-name').value.trim();
    const age    = parseInt(document.getElementById('b-age').value.trim());
    const gender = document.getElementById('b-gender').value;
    const mobile = document.getElementById('b-mobile').value.trim().replace(/[\s\-\(\)]/g, '');
    const date   = document.getElementById('b-date').value.trim();

    const checks = [
      ['b-name',   'err-name',   !name],
      ['b-age',    'err-age',    isNaN(age) || age < 1 || age > 120],
      ['b-gender', 'err-gender', !gender],
      ['b-mobile', 'err-mobile', !/^(\+91)?[6-9]\d{9}$/.test(mobile)],
      ['b-date',   'err-date',   !date],
    ];

    checks.forEach(([inputId, errId, hasErr]) => {
      document.getElementById(inputId).classList.toggle('err', hasErr);
      document.getElementById(errId).classList.toggle('show', hasErr);
      if (hasErr) ok = false;
    });

    return ok;
  }

  // Clear error on user input
  ['b-name','b-age','b-gender','b-mobile','b-date'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => {
      document.getElementById(id).classList.remove('err');
      document.getElementById('err-' + id.replace('b-','')).classList.remove('show');
    });
  });

  // ── 3. NAVBAR ─────────────────────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ── 4. MOBILE MENU ────────────────────────────────────────
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOverlay= document.getElementById('menuOverlay');

  const closeMenu = () => {
    mobileMenu.classList.remove('translate-x-0');
    mobileMenu.classList.add('translate-x-full');
    menuOverlay.classList.add('opacity-0','pointer-events-none');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded','false');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('translate-x-full');
    if (isOpen) { closeMenu(); return; }
    mobileMenu.classList.remove('translate-x-full');
    mobileMenu.classList.add('translate-x-0');
    menuOverlay.classList.remove('opacity-0','pointer-events-none');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded','true');
  });
  menuOverlay.addEventListener('click', closeMenu);
  document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMenu));

  // ── 5. SMOOTH SCROLL ─────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    });
  });

  // ── 6. SCROLL REVEAL ─────────────────────────────────────
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

  // ── 7. FAQ ACCORDION ──────────────────────────────────────
  document.querySelectorAll('.faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // ── 8. CONTACT FORM → WhatsApp ───────────────────────────
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name    = document.getElementById('f-name')?.value.trim() || '';
      const phone   = document.getElementById('f-phone')?.value.trim() || '';
      const service = document.getElementById('f-service')?.value || '';
      const message = document.getElementById('f-message')?.value.trim() || '';
      const text =
`Hello VitalClinic 👋

🗓️ Appointment Request (Contact Form)

👤 Name    : ${name}
📱 Phone   : ${phone}
⚕️ Service : ${service || 'Not specified'}${message ? '\n💬 Message : ' + message : ''}

Please confirm my slot. Thank you!`;
      window.open(`https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
      contactForm.style.display = 'none';
      document.getElementById('formSuccess').style.display = 'flex';
    });
  }

  // ── 9. STATS ANIMATION ───────────────────────────────────
  const so = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.stat-num').forEach(el => el.classList.add('stat-animate'));
        so.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.stats-row').forEach(el => so.observe(el));

});
