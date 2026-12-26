export const go = (hash) => {
  const target = hash ? String(hash).replace(/^#/, '') : 'home';
  if (location.hash.slice(1) === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  location.hash = target;
  window.scrollTo({ top: 0, behavior: 'instant' });
};

export const jump = (id) => {
  const scrollToEl = () => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const current = location.hash.slice(1);
  if (!current || current === 'home') {
    scrollToEl();
  } else {
    location.hash = 'home';
    setTimeout(scrollToEl, 180);
  }
};

export const setPageMeta = (title, description) => {
  document.title = title;
  if (!description) return;
  let tag = document.querySelector('meta[name="description"]');
  if (tag) tag.setAttribute('content', description);
  let ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  let ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', description);
};
