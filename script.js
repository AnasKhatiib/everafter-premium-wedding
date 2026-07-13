const intro = document.getElementById('intro');
const envelope = document.getElementById('openInvitation');
const main = document.getElementById('mainContent');
const bottomBar = document.getElementById('bottomBar');

envelope.addEventListener('click', () => {
  if (envelope.classList.contains('is-open')) return;
  envelope.classList.add('is-open');
  setTimeout(() => {
    intro.classList.add('opened');
    main.classList.add('visible');
    main.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('locked');
    document.getElementById('home').scrollIntoView();
  }, 1450);
});

document.querySelectorAll('[data-scroll]').forEach(control => {
  control.addEventListener('click', () => {
    const target = document.querySelector(control.dataset.scroll);
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const image = item.querySelector('img');
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });
});
document.getElementById('closeLightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

document.getElementById('calendarButton').addEventListener('click', () => {
  const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//EverAfter//Wedding Invitation//EN\nBEGIN:VEVENT\nUID:adam-lina-20260918@everafter\nDTSTAMP:20260713T120000Z\nDTSTART:20260918T140000Z\nDTEND:20260918T200000Z\nSUMMARY:Adam & Lina's Wedding\nLOCATION:Amman, Jordan\nDESCRIPTION:Join us to celebrate Adam and Lina.\nEND:VEVENT\nEND:VCALENDAR`;
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'adam-and-lina-wedding.ics';
  anchor.click();
  URL.revokeObjectURL(url);
});

document.getElementById('rsvpForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const status = document.getElementById('formStatus');
  const message = [
    `Wedding RSVP`,
    `Name: ${data.get('name')}`,
    `Guests: ${data.get('guests')}`,
    `Response: ${data.get('attendance')}`,
    `Message: ${data.get('message') || '-'}`
  ].join('\n');
  status.textContent = 'Opening WhatsApp to send your RSVP…';
  window.open(`https://wa.me/962797633968?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  setTimeout(() => { status.textContent = 'Thank you — your RSVP is ready to send.'; }, 600);
});
