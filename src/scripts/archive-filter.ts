const form = document.querySelector<HTMLFormElement>('[data-archive-filter]');
const query = document.querySelector<HTMLInputElement>('#archive-query');
const category = document.querySelector<HTMLSelectElement>('#archive-category');
const order = document.querySelector<HTMLSelectElement>('#archive-order');
const timeline = document.querySelector<HTMLOListElement>('[data-archive-timeline]');
const results = document.querySelector<HTMLElement>('[data-archive-results]');

if (form && query && category && order && timeline && results) {
  const sections = [...document.querySelectorAll<HTMLElement>('[data-archive-section]')].map((section) => ({
    section,
    list: section.querySelector('.entry-list')!,
    entries: [...section.querySelectorAll<HTMLElement>('[data-archive-entry]')].map((element) => ({
      element,
      date: element.querySelector('time')?.dateTime ?? '',
      text: `${section.querySelector('h2')?.textContent} ${element.querySelector('.entry-text')?.textContent} ${element.querySelector('.entry-details')?.textContent}`.toLowerCase(),
    })),
  }));
  const chronological = sections.flatMap(({ entries }) => entries)
    .sort((a, b) => a.date.localeCompare(b.date));
  let appliedOrder = 'subject';

  const update = () => {
    const grouped = order.value === 'subject';
    if (order.value !== appliedOrder) {
      if (grouped) {
        for (const { list, entries } of sections) list.append(...entries.map(({ element }) => element));
      } else {
        const sorted = order.value === 'oldest' ? chronological : [...chronological].reverse();
        timeline.append(...sorted.map(({ element }) => element));
      }
      appliedOrder = order.value;
    }

    const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { section, entries } of sections) {
      let visible = 0;
      const inCategory = !category.value || section.id === category.value;
      for (const { element, text } of entries) {
        const match = inCategory && terms.every((term) => text.includes(term));
        element.hidden = !match;
        visible += Number(match);
      }
      section.hidden = !grouped || !visible;
      count += visible;
    }
    timeline.hidden = grouped || !count;
    results.textContent = count ? `${count} ${count === 1 ? 'article' : 'articles'}` : 'No articles match your search.';
  };

  form.hidden = false;
  results.hidden = false;
  form.addEventListener('submit', (event) => event.preventDefault());
  query.addEventListener('input', update);
  category.addEventListener('change', update);
  order.addEventListener('change', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));

  const openSubject = () => {
    query.value = '';
    category.value = '';
    order.value = 'subject';
    update();
  };

  for (const link of document.querySelectorAll('[data-archive-jump]')) {
    link.addEventListener('click', openSubject);
  }
  window.addEventListener('hashchange', () => {
    if (sections.some(({ section }) => `#${section.id}` === window.location.hash)) openSubject();
  });
  update();
}
