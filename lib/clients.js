// The clients whose logos are on the site, in the order they are shown. Their
// names and what was made for each are in the copy (`clients.items`). Each
// logo is the client's own file, trimmed and made smaller. War Pharmacy's is
// the vector drawn from their small copy, the same one their till uses.
// `size` is the file's width and height; `ar` is the client's own Arabic
// version, where there is one.
export const CLIENTS = [
  { id: 'ellin', file: 'ellin.webp', size: [308, 390] },
  { id: 'brightVolition', file: 'bright-volition.svg', size: [76, 25], ar: { file: 'bright-volition-ar.svg', size: [69, 25] } },
  { id: 'chrispy', file: 'chrispy.webp', size: [460, 373] },
  { id: 'krofi', file: 'krofi.webp', size: [460, 183] },
  { id: 'warPharmacy', file: 'war-pharmacy.svg', size: [1000, 725] },
];

const version = (client, lang) => client[lang] ?? client;

export const logo = (client, lang) => `/assets/clients/${version(client, lang).file}`;
export const logoSize = (client, lang) => version(client, lang).size;
