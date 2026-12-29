// Project category filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const selected = btn.dataset.filter;

    projectCards.forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      if (selected === 'all' || categories.includes(selected)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Copy email button
const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email || 'niranjansarraf79@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      const original = copyEmailBtn.textContent;
      copyEmailBtn.textContent = '✓ Copied: ' + email;
      setTimeout(() => {
        copyEmailBtn.textContent = original;
      }, 2200);
    } catch {
      window.location.href = 'mailto:' + email;
    }
  });
}

// Inquiry form -> pre-filled mailto
const inquiryForm = document.getElementById('inquiryForm');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const type = document.getElementById('projectType').value;
    const details = document.getElementById('projectDetails').value.trim();
    const subject = encodeURIComponent(`Project Inquiry (${type}) — from ${name}`);
    const body = encodeURIComponent(
      `Hi Niranjan,\n\nName: ${name}\nProject Type: ${type}\n\nProject Brief:\n${details}\n\nLooking forward to discussing timeline & quote.`
    );
    window.location.href = `mailto:niranjansarraf79@gmail.com?subject=${subject}&body=${body}`;
  });
}

// Lightbox modal for UI screenshots
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, caption) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'Project preview';
  lightboxCaption.textContent = caption || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.clickable-preview').forEach((el) => {
  el.addEventListener('click', () => {
    openLightbox(el.dataset.full || el.src, el.dataset.caption || el.alt);
  });
});

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});
