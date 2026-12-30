const find = selector => document.querySelector(selector);
const menu = find('#menu');
function closeMenu() { menu.setAttribute('aria-expanded','false'); }
menu.onclick = () => menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) closeMenu(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener('focusin', e => { if (!e.target.closest('header')) closeMenu(); });
const navLinks = [...document.querySelectorAll('nav a')];
const sections = [...document.querySelectorAll('main section')];
function markSection() {
  const active = sections.filter(s => s.getBoundingClientRect().top <= 130).pop() || sections[0];
  navLinks.forEach(link => {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, {passive:true});
markSection();

const gallery = find('.gallery');
const views = [
  ['Connected view', 'Graphite PandoraDock concept with a dial and a short cable connected to a smartphone'],
  ['Dial detail', 'Close-up of the ridged dial and blue light on the top panel'],
  ['Textured grip', 'Close-up of the textured front face and rounded edge']
];
function step(by) {
  const n = (Number(gallery.dataset.view) + by + views.length) % views.length;
  gallery.dataset.view = n;
  find('.meter span').textContent = '0' + (n+1);
  find('.meter').style.setProperty('--shift', n * 100 + '%');
  find('#caption').textContent = views[n][0];
  find('.frame img').alt = views[n][1];
}
find('.prev').onclick = () => step(-1);
find('.next').onclick = () => step(1);
for (const el of [gallery,find('.buttons')]) {
  el.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
}
let origin;
gallery.onpointerdown = e => {
  if (!e.isPrimary) return;
  gallery.setPointerCapture(e.pointerId);
  origin = [e.clientX,e.clientY];
};
gallery.onpointercancel = () => { origin = null; };
gallery.onpointerup = e => {
  if (!origin || !e.isPrimary) return;
  const dx = e.clientX-origin[0], dy=e.clientY-origin[1];
  if (Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)*1.4) step(dx<0?1:-1);
  origin = null;
};

function setupChoices(selector, change) {
  const buttons = [...document.querySelectorAll(selector)];
  buttons.forEach((b,i) => b.onclick = () => {
    buttons.forEach(btn => btn.setAttribute('aria-pressed', String(b===btn)));
    change(i);
  });
  return buttons;
}
const parts = setupChoices('.layers button', i => find('.assembly').dataset.part=i);
parts.forEach((button,i) => {
  button.nextElementSibling.id = 'part-'+i;
  button.setAttribute('aria-describedby','part-'+i);
});
document.querySelectorAll('.pins i').forEach((item,index) => item.onclick = () => parts[index].click());
const mail = find('.address span').textContent;
function updateMail(i) {
  const subject = i ? 'PandoraDock distribution enquiry' : 'PandoraDock purchase enquiry';
  const body = i ? 'Hello Michelle,\n\nI’m interested in distributing PandoraDock.\n\nCompany: \nRegion: \nWebsite: \n\nBest regards,\n' :
    'Hello Michelle,\n\nCould you share pricing and availability for PandoraDock?\n\nCountry: \nQuantity: \n\nBest regards,\n';
  find('#hint').textContent = i ? 'Interested in carrying PandoraDock? Tell us about your company, sales region and website.' : 'Ask about availability or volume pricing. Include your country and the number of units you need.';
  find('#email').href='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
const topics = setupChoices('.topics button', updateMail);
find('details a').onclick = () => topics[0].click();
updateMail(0);
let clearStatus;
find('.copy').onclick = async () => {
  const message = find('#message');
  clearTimeout(clearStatus);
  try {
    await navigator.clipboard.writeText(mail);
    message.textContent='Email address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(find('.address span'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent='Address selected. Use Copy on your device.';
  }
  clearStatus = setTimeout(() => message.textContent='', 4000);
};
