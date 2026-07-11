export const PALETTES = [
  ["#2DD4C8", "#0A0F1C"],
  ["#8B7CF6", "#12122A"],
  ["#F5A524", "#241206"],
  ["#F0654D", "#1F0B10"],
  ["#2DD4C8", "#141c33"],
  ["#8B7CF6", "#0c1a2e"],
  ["#F5A524", "#1a1206"],
  ["#2DD4C8", "#1c2333"],
  ["#F0654D", "#150c1c"],
  ["#8B7CF6", "#161022"],
];

export const ICONS = {
  temple: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M120 330 L200 300 L280 330" /><path d="M100 340 L200 305 L300 340" /><rect x="150" y="330" width="100" height="70" /><path d="M140 300 L200 230 L260 300" /><path d="M160 230 L200 190 L240 230" /><line x1="200" y1="190" x2="200" y2="160" /><circle cx="200" cy="152" r="6" /><line x1="160" y1="400" x2="240" y2="400" /></g>`,
  cliff: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M60 360 Q130 330 200 355 Q270 380 340 350" /><rect x="150" y="270" width="100" height="70" rx="4" /><circle cx="200" cy="245" r="26" /><line x1="200" y1="205" x2="200" y2="219" /><line x1="120" y1="340" x2="120" y2="300" /><line x1="280" y1="340" x2="280" y2="300" /><path d="M40 400 Q120 380 200 402 Q280 424 360 400" /></g>`,
  arch: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M130 400 V300 Q130 210 200 205 Q270 210 270 300 V400" /><path d="M155 400 V310 Q155 240 200 236 Q245 240 245 310 V400" /><line x1="95" y1="400" x2="305" y2="400" /><line x1="110" y1="180" x2="290" y2="180" /><line x1="130" y1="180" x2="130" y2="160" /><line x1="270" y1="180" x2="270" y2="160" /><line x1="200" y1="180" x2="200" y2="150" /></g>`,
  peaks: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M40 380 L120 250 L165 300 L230 200 L280 290 L360 380" /><path d="M110 262 L120 250 L132 264" /><path d="M218 214 L230 200 L242 216" /><line x1="30" y1="400" x2="370" y2="400" /><line x1="60" y1="420" x2="100" y2="420" opacity="0.5"/><line x1="300" y1="420" x2="340" y2="420" opacity="0.5"/></g>`,
  lagoon: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M200 260 C160 230 150 180 168 140" /><path d="M200 260 C240 230 250 180 232 140" /><path d="M200 260 C185 215 190 165 200 130" /><line x1="200" y1="260" x2="200" y2="400" /><line x1="140" y1="400" x2="140" y2="310" /><line x1="120" y1="320" x2="160" y2="320" /><path d="M50 400 Q120 380 200 398 Q280 416 350 396" /><path d="M50 420 Q120 405 200 418 Q280 431 350 415" opacity="0.5"/></g>`,
  aurora: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M60 380 L140 260 L180 310 L230 220 L300 380" /><path d="M60 150 Q160 120 260 150 Q320 168 360 150" opacity="0.7"/><path d="M50 190 Q150 165 250 190 Q310 206 350 190" opacity="0.5"/><path d="M70 225 Q160 205 250 225" opacity="0.35"/><line x1="40" y1="400" x2="370" y2="400" /></g>`,
  terrace: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M70 400 H150 V360 H190 V320 H230 V280 H270 V240 H330" /><path d="M70 400 H330" opacity="0.4"/><path d="M150 360 H330" opacity="0.4"/><path d="M190 320 H330" opacity="0.4"/><path d="M230 280 H330" opacity="0.4"/><path d="M200 200 Q185 170 200 145 Q215 170 200 200 Z" /></g>`,
  "table-mountain": `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M60 340 L110 240 L290 240 L340 340" /><line x1="110" y1="240" x2="290" y2="240" /><path d="M40 400 Q120 380 200 400 Q280 420 360 398" /><path d="M40 420 Q120 406 200 418 Q280 430 360 414" opacity="0.5" /></g>`,
  ruins: `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M40 400 L90 330 L140 380 L190 280 L240 370 L290 300 L360 400" /><path d="M110 400 H110 M150 400 V370 H210 V400 M250 400 V360 H300 V400" /><line x1="30" y1="400" x2="370" y2="400" /></g>`,
  "mirror-lake": `<g stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><path d="M70 300 L160 190 L200 240 L250 170 L330 300" /><line x1="40" y1="300" x2="360" y2="300" /><path d="M70 300 L160 340 L200 315 L250 355 L330 300" opacity="0.4" /><line x1="40" y1="340" x2="360" y2="340" opacity="0.4" /></g>`,
};

export const DESTINATIONS = [
  { id: 1, slug: "kyoto-japan", name: "Kyoto", country: "Japan", region: "Asia", duration: "8 days / 7 nights", price: "$3,240", icon: "temple", palette: 0 },
  { id: 2, slug: "santorini-greece", name: "Santorini", country: "Greece", region: "Europe", duration: "6 days / 5 nights", price: "$2,890", icon: "cliff", palette: 1 },
  { id: 3, slug: "marrakech-morocco", name: "Marrakech", country: "Morocco", region: "Africa", duration: "7 days / 6 nights", price: "$2,150", icon: "arch", palette: 2 },
  { id: 4, slug: "patagonia-argentina", name: "Patagonia", country: "Argentina", region: "Americas", duration: "10 days / 9 nights", price: "$4,120", icon: "peaks", palette: 3 },
  { id: 5, slug: "bora-bora-polynesia", name: "Bora Bora", country: "French Polynesia", region: "Oceania", duration: "6 days / 5 nights", price: "$5,480", icon: "lagoon", palette: 4 },
  { id: 6, slug: "reykjavik-iceland", name: "Reykjavík", country: "Iceland", region: "Europe", duration: "7 days / 6 nights", price: "$3,610", icon: "aurora", palette: 5 },
  { id: 7, slug: "bali-indonesia", name: "Bali", country: "Indonesia", region: "Asia", duration: "9 days / 8 nights", price: "$2,470", icon: "terrace", palette: 6 },
  { id: 8, slug: "cape-town-south-africa", name: "Cape Town", country: "South Africa", region: "Africa", duration: "8 days / 7 nights", price: "$3,020", icon: "table-mountain", palette: 7 },
  { id: 9, slug: "machu-picchu-peru", name: "Machu Picchu", country: "Peru", region: "Americas", duration: "9 days / 8 nights", price: "$3,340", icon: "ruins", palette: 8 },
  { id: 10, slug: "queenstown-new-zealand", name: "Queenstown", country: "New Zealand", region: "Oceania", duration: "8 days / 7 nights", price: "$3,780", icon: "mirror-lake", palette: 9 },
];