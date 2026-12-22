import { COPY } from './page';
import { PAGE_META, SITE } from './site-data';

// Everything the command menu shows, in one language. The layout hands it to
// the header, so the menu's code, which loads only when it is opened, needs no
// copy file of its own. Most of it is wording the site already uses.
export function menuWords(lang) {
  const t = COPY[lang];
  const site = SITE[lang];
  const { pages, settings, ...words } = t.menu;
  return {
    ...words,
    groups: { pages, examples: t.examples.title, settings },
    language: site.langSwitchLabel,
    contact: site.nav.contact,
    effects: site.effects,
    pages: [
      { page: 'index', label: site.nav.index },
      { page: 'about', label: site.nav.about },
      { page: 'projects', label: site.nav.projects },
      { page: 'projects/qasa', label: PAGE_META[lang]['projects/qasa'].title.split(' | ')[0] },
      { page: 'contact', label: site.nav.contact },
    ],
    // Sections of the home page, each named by its heading, with the group it
    // is listed under.
    sections: [
      { id: 'websites', group: 'examples', label: t.examples.sites.title },
      { id: 'pos', group: 'examples', label: t.examples.till.title },
      { id: 'request', group: 'contact', label: t.showroom.start },
    ],
  };
}
