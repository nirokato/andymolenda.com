export const SITE = {
  website: "https://andymolenda.com/",
  author: "Andy Molenda",
  profile: "https://github.com/nirokato",
  desc: "Andy Molenda's personal site — infrastructure, engineering, and the indie web.",
  title: "andymolenda.com",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: true,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true,
  editPost: {
    enabled: true,
    text: "Edit page",
    url: "https://github.com/nirokato/andymolenda.com/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr",
  lang: "en",
  timezone: "America/Boise",
} as const;
