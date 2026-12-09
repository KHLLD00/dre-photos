export const site = {
  name: "DRe Nathaniel",
  wordmark: "DRe NATHANIEL",
  role: "Photographer",
  city: "Bauchi",
  instagram: "drephotos",
  phones: ["08105993659", "08050670678"],
  whatsapp: "2348105993659",
  disciplines: ["Weddings", "Events", "Portraits", "Lifestyle", "Reels"],
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
];

export function formatPhone(phone: string) {
  return phone.replace(/(\d{4})(\d{3})(\d{4})/, "$1 $2 $3");
}

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const instagramUrl = `https://instagram.com/${site.instagram}`;
