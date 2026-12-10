// Alves Reis (Portugal, 1924-25) — new cast, locked Ricks look (rick.js). Characters are cards; these props are hand-held card props only.
OUTFIT.threepiece = (g, b, o) => { OUTFIT.suit(g, b, o); const w = o.waist ?? "#e0a526";
  P(g, [[b.cx - 34, b.y0 + 60], [b.cx, b.y0 + 96], [b.cx + 34, b.y0 + 60], [b.cx + 40, b.y0 + 150], [b.cx - 40, b.y0 + 150]]); fillLine(g, w, 3);
  for (const k of [104, 124, 144]) ell(g, b.cx, b.y0 + k, 4, 4, mulc(w, 0.6), 2); line(g, qc([b.cx - 30, b.y0 + 118], [b.cx - 12, b.y0 + 132], [b.cx + 4, b.y0 + 120]), 2.5, "#e5c158");
  P(g, [[b.cx + 40, b.y0 + 34], [b.cx + 58, b.y0 + 30], [b.cx + 56, b.y0 + 44], [b.cx + 42, b.y0 + 46]]); fillLine(g, o.hanky ?? "#f6f3ee", 2.5); };
OUTFIT.stripes = (g, b, o) => { g.fillStyle = "#f4f1ea"; g.fillRect(b.x0 - 20, b.y0 - 20, b.w + 40, b.h + 40); g.fillStyle = o.top ?? "#2b2b33";
  for (let y = b.y0 - 20; y < b.y1 + 20; y += 32) g.fillRect(b.x0 - 20, y, b.w + 40, 16); g.fillStyle = o.pants ?? "#2b2b33"; g.fillRect(b.x0 - 20, b.y1 - 40, b.w + 40, 70); line(g, [[b.x0 - 20, b.y1 - 40], [b.x1 + 20, b.y1 - 40]], 3); };
OUTFIT.shawl = (g, b, o) => { OUTFIT.dress(g, b, o); const s = o.sash ?? "#d8564a"; P(g, [[b.x0 - 20, b.y0 - 10], [b.x1 + 20, b.y0 - 10], [b.cx + 20, b.y0 + 90], [b.cx, b.y0 + 110], [b.cx - 20, b.y0 + 90]]); fillLine(g, s, 3);
  for (let i = -3; i <= 3; i++) line(g, [[b.cx + i * 14, b.y0 + 40 - Math.abs(i) * 8], [b.cx + i * 12, b.y0 + 56 - Math.abs(i) * 8]], 2.2, mulc(s, 0.7)); };
HATS.visor = (g, cx, cy, o) => { HATS.hair(g, cx, cy, o); P(g, [...qc([cx - 92, cy - 62], [cx, cy - 92], [cx + 92, cy - 62]), ...qc([cx + 92, cy - 62], [cx + 10, cy - 30], [cx - 92, cy - 62])]); fillLine(g, "rgba(90,190,140,0.8)", 4.5, FC); line(g, qc([cx - 96, cy - 64], [cx, cy - 96], [cx + 96, cy - 64]), 6, FC); };
// 500-escudo note (Vasco da Gama portrait), fake contract, rubber stamp, handcuffs, loot sack, ledger
PROPS.escudo = (g, x, y) => { P(g, [[x - 40, y - 20], [x + 40, y - 24], [x + 42, y + 18], [x - 38, y + 22]]); fillLine(g, "#d9b48a", 4, FC); P(g, sup(x - 16, y, 10, 13, 2, 2)); fillLine(g, "#8a5a3a", 2.5, FC); g.fillStyle = "#6b3d26"; g.font = "bold 15px sans-serif"; g.fillText("500", x + 2, y + 6); };
PROPS.contract = (g, x, y) => { P(g, [[x - 30, y - 42], [x + 30, y - 42], [x + 32, y + 40], [x - 30, y + 38]]); fillLine(g, "#fbf6e8", 4, FC); for (let i = 0; i < 5; i++) line(g, [[x - 20, y - 28 + i * 10], [x + 18, y - 28 + i * 10]], 2.5, "#8a8a9a");
  line(g, qc([x - 18, y + 24], [x - 4, y + 12], [x + 18, y + 26]), 3, "#2b4fa8"); ell(g, x + 16, y + 28, 10, 10, "#b52a32", 2.5); };
PROPS.stamp = (g, x, y) => { P(g, [[x - 18, y + 10], [x + 18, y + 10], [x + 18, y + 22], [x - 18, y + 22]]); fillLine(g, "#b52a32", 3.5, FC); line(g, [[x, y + 10], [x, y - 14]], 9, FC); line(g, [[x, y + 10], [x, y - 14]], 5, "#8a5a3a"); ell(g, x, y - 22, 13, 10, "#6b3d26", 3.5); };
PROPS.cuffs = (g, x, y) => { ell(g, x - 16, y, 13, 13, null, 6); ell(g, x - 16, y, 13, 13, null, 3, 0); line(g, [[x - 3, y], [x + 3, y]], 4, "#b6bec7"); ell(g, x + 16, y, 13, 13, null, 6); };
PROPS.sack = (g, x, y) => { P(g, sup(x, y + 40, 46, 46, 2, 2.6)); fillLine(g, "#c9a46a", 4, FC); line(g, qc([x - 14, y], [x, y + 8], [x + 14, y]), 5, FC); g.fillStyle = "#3d6b2e"; g.font = "bold 34px sans-serif"; g.fillText("$", x - 10, y + 56); };
PROPS.ledger = (g, x, y) => { P(g, [[x - 34, y - 26], [x + 34, y - 26], [x + 34, y + 26], [x - 34, y + 26]]); fillLine(g, "#2f5a46", 4, FC); P(g, [[x - 30, y - 20], [x + 30, y - 20], [x + 30, y + 20], [x - 30, y + 20]]); fillLine(g, "#f6f1e6", 2, FC); for (let i = 0; i < 3; i++) line(g, [[x - 22, y - 10 + i * 10], [x + 22, y - 10 + i * 10]], 2, "#8a8a9a"); };

export const CAST = {
  reis:      { name: "Alves Reis (hero)", o: { outfit: "threepiece", top: "#2f4f6e", waist: "#e0a526", tie: "#b52a32", hair: "#2a1e18", hairStyle: "hair", moustache: "#2a1e18", glasses: "round", shoes: "#5a3524" }, opts: { expr: "sly", R: "hold", propR: "contract", L: "hip" } },
  buddy:     { name: "The buddy (laughs)", o: { outfit: "tee", top: "#d9733a", pants: "#4a3a2e", hat: "flatcap", hatCol: "#8a6d4a" }, opts: { expr: "laugh", L: "mouth", R: "point" } },
  marang:    { name: "Partner (to London)", o: { outfit: "trench", top: "#7c8f4f", hat: "bowler", hatCol: "#3a2e26", moustache: "#d8b25a", hairStyle: "curly", hair: "#d8b25a", shoes: "#3a2e26" }, opts: { expr: "grin", R: "hold", propR: "briefcase", L: "thumb" } },
  printer:   { name: "London printer boss", o: { outfit: "threepiece", top: "#6e6a78", waist: "#4f8a7a", tie: "#2b2f3d", hat: "tophat", moustache: "#f2f0ea", hairStyle: "bald", hair: "#f2f0ea" }, opts: { expr: "think", R: "chin", L: "hold", propL: "escudo" } },
  teller:    { name: "Porto teller", o: { outfit: "dress", top: "#3b8f8a", hat: "visor", hair: "#8a3b22", glasses: "round" }, opts: { expr: "think", R: "holdUp", propR: "escudo", L: "hip" } },
  inspector: { name: "Inspector", o: { outfit: "suit", top: "#8a2f45", tie: "#f2c14e", hat: "fedora", hatCol: "#5a4a3a", band: "#2b2f3d", beard: "#4a3426" }, opts: { expr: "stern", R: "hold", propR: "magnifier", L: "hold", propL: "ledger" } },
  cop:       { name: "Lisbon cop", o: { outfit: "uniform", hat: "gendarme", moustache: "#3a2a22" }, opts: { expr: "smirk", R: "holdUp", propR: "cuffs", L: "hip" } },
  burglar:   { name: "Analogy: burglar", o: { outfit: "stripes", top: "#2b2b33", hat: "beanie", hatCol: "#2b2b33" }, opts: { expr: "smirk", R: "hold", propR: "sack", L: "thumb" } },
  extra1:    { name: "Crowd: fishwife", o: { outfit: "shawl", top: "#5a4e8f", sash: "#e0563a", hairStyle: "bun", hair: "#2b211c" }, opts: { expr: "shock", R: "up", propR: "escudo", L: "wave" } },
  extra2:    { name: "Crowd: shopkeeper", o: { outfit: "apron", top: "#4f7fb8", pants: "#3b3f52", hairStyle: "bald", hair: "#2a1e18", moustache: "#2a1e18" }, opts: { expr: "nervous", R: "up", propR: "cash", L: "up" } },
  extra3:    { name: "Crowd: newsboy", o: { kid: true, outfit: "overalls", top: "#f2b733", pants: "#7a4a8f", hat: "cap", hatCol: "#3f8f6f" }, opts: { expr: "shock", R: "wave", L: "hold", propL: "escudo" } },
};
