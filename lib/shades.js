// Colour groups for the gallery filter. Each list holds Instagram post codes (the part after /p/ in the link).
// A post can be in more than one group. A new post shows under "הכל" until its code is added here.
export const shades = [
  {
    key: 'nude',
    label: 'ניוד',
    cover: 'CvVabxLIMYn',
    posts: ['Dg2C8TGlxzU', 'C2AGeF7II60', 'C1cISodIT6a', 'C04RwM8IJaP', 'C0bCw_ZIjfj', 'Cz_ZQVzoQpl', 'CzwI6C1o6hI', 'CzPImbFIALh', 'Cx3stbLIjC4', 'Cxajy4ioDqo', 'CxMChRyoOTN', 'CvVabxLIMYn', 'Cu9jUECIySC', 'CtQ0sSpIPb4'],
  },
  {
    key: 'white',
    label: 'לבן וחלבי',
    cover: 'Cw_DqQVoYDb',
    posts: ['DDY4HUXI2R0', 'C5YR_kPofTH', 'C142-joIUq8', 'CxVVwOIok_l', 'Cw_DqQVoYDb', 'CuGnmTcotPf'],
  },
  {
    key: 'red',
    label: 'אדום',
    cover: 'CxxmwmJIqVQ',
    posts: ['C55jKRVoZkW', 'C4aPJhHo3TH', 'C3agGMkIsL4', 'C1zb7vUo7yn', 'Cz5fyAvIVFd', 'Cx_KoffIQTZ', 'CxxmwmJIqVQ', 'CwyEtXbIZ5k', 'CwcxTGuI7jw', 'CtqiUH8Imdz'],
  },
  {
    key: 'pink',
    label: 'ורוד',
    cover: 'CvZknSho_Ur',
    posts: ['C_BBSPook1e', 'C6oufnUohVX', 'C40i_wUo8_w', 'C2vSz9ooI-Z', 'C0USKtwIP9a', 'CzHYgd6oqti', 'CvZknSho_Ur', 'CvKQxc6IWdW', 'Cu2FIH9Iofu'],
  },
  {
    key: 'dark',
    label: 'שחור וכהה',
    cover: 'C2H5p2do-Ia',
    posts: ['DE9-mKEo_2L', 'C2H5p2do-Ia', 'C1KUfwKo5Dn', 'C0fHvBMIV5z', 'CzoyLseoj44'],
  },
  {
    key: 'color',
    label: 'כחול וצבעוני',
    cover: 'C0mLA81IWFO',
    posts: ['C-U9hJqInMR', 'C6CRVbtImZO', 'C4BB_HOopdY', 'C1VJE_SI_dG', 'C0mLA81IWFO', 'Cxf5r3JobBA', 'CuXIqT9oQDr'],
  },
  {
    key: 'french',
    label: 'פרנץ׳',
    cover: 'CuIMoq4oSjm',
    posts: ['DDY4HUXI2R0', 'C_BBSPook1e', 'C6CRVbtImZO', 'C4vFhbzogB4', 'CzoyLseoj44', 'CzHYgd6oqti', 'CwP7FK0oGV9', 'CvmyVDxobSG', 'Cu2FIH9Iofu', 'CuIMoq4oSjm', 'CuGnmTcotPf', 'Cs5oajmIu7Z'],
  },
  {
    key: 'art',
    label: 'ציורים',
    cover: 'C1VJE_SI_dG',
    posts: ['C6CRVbtImZO', 'C4tapbBofAu', 'C4BB_HOopdY', 'C1VJE_SI_dG', 'C1KUfwKo5Dn', 'CxVVwOIok_l', 'CtqiUH8Imdz'],
  },
];

export const postCode = (post) => (post.permalink || '').split('/').filter(Boolean).pop();
