// Links point at the live cyborg7.com routes that this redesign does not rebuild yet.
export const site = {
  name: "Cyborg",
  url: "https://cyborg7.com",
  earlyAccess: "https://cyborg7.com/early-access/",
  contact: "https://cyborg7.com/contact/",
  docs: "https://cyborg7.com/docs/",
  blog: "https://cyborg7.com/blog/",
  changelog: "https://github.com/Cyborg7-com/cyborg7-releases/releases/latest",
  privacy: "https://cyborg7.com/privacy/",
  terms: "https://cyborg7.com/terms/",
  x: "https://x.com/cyborg7hq",
  github: "https://github.com/Cyborg7-com",
};

export const nav = [
  { label: "Product", href: "/product", external: false },
  { label: "Pricing", href: "/pricing", external: false },
  { label: "Docs", href: site.docs, external: true },
  { label: "Blog", href: site.blog, external: true },
  { label: "Changelog", href: site.changelog, external: true },
] as const;
