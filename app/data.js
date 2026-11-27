// Deal Verdict — the deals.
// Every deal below was read by the maker on 2026-11-27 (after the competition
// opened at 00:42 UTC) from the source named on it. Prices are the sale price
// and the usual (list) price the source showed; the discount is computed from
// those two numbers, never typed by hand. Links go to the product's search page
// at its store. Prices move during Black Friday — the site says so, and tells
// shoppers to confirm at the store before buying.
//
// Verdict scale (applied the same way to every deal):
//   NEW LOW  — the source calls it an all-time / record low.
//   STRONG   — 30%+ off, or $100+ off a flagship, with no raised-list caveat.
//   ROUTINE  — an ordinary seasonal cut (10-29%), or a big percentage measured
//              against a list price the maker raised earlier in 2026 (Echo,
//              Fire TV and Kindle lists went up this year, so their % overstates
//              the saving — the evidence line says so on each one).

export const CHECKED_AT = "2026-11-27T06:45:00Z";
export const CHECKED_LABEL = "27 Nov 2026, 06:45 UTC";

export const VERDICTS = {
  "NEW LOW": "Lowest price the sources have ever tracked for this product.",
  STRONG: "A genuinely large cut on a flagship or a big-ticket item.",
  ROUTINE: "A real cut, but an ordinary seasonal one — or measured against a list price that was raised first.",
};

export const SOURCES = [
  { id: "9to5toys", name: "9to5Toys — Best Buy main-event Black Friday post", when: "27 Nov 2026, updated 06:14 UTC" },
  { id: "usatoday", name: "USA TODAY Shopping — Amazon Black Friday live blog", when: "26 Nov 2026" },
  { id: "beebulletin", name: "BeeBulletin — Black Friday deals 2026 by store", when: "24–26 Nov 2026" },
  { id: "tro", name: "TechResearchOnline — Black Friday sales 2026", when: "25 Nov 2026" },
  { id: "neeshu", name: "Neeshu — Black Friday deals 2026: US prices", when: "21–26 Nov 2026" },
];

export const deals = [
  { id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon", category: "Audio", price: 149, was: 249, url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", source: "usatoday", verdict: "NEW LOW", evidence: "Record-low $149 — USA TODAY's top deal of the day and 9to5Toys' headline Apple cut, $100 off." },
  { id: "airpods-pro-3-bb", title: "Apple AirPods Pro 3", store: "Best Buy", category: "Audio", price: 149.99, was: 249, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3", source: "9to5toys", verdict: "NEW LOW", evidence: "Same record-low deal at Best Buy, $149.99 after savings — 99 cents over Amazon's $149." },
  { id: "airpods-max-2", title: "Apple AirPods Max 2", store: "Amazon", category: "Audio", price: 419, was: 549, url: "https://www.amazon.com/s?k=AirPods+Max+2", source: "9to5toys", verdict: "STRONG", evidence: "$130 off the flagship over-ears, the deepest Max cut in 9to5Toys' roundup." },
  { id: "sony-xm6", title: "Sony WH-1000XM6 headphones", store: "Amazon", category: "Audio", price: 348, was: 459, url: "https://www.amazon.com/s?k=Sony+WH-1000XM6", source: "tro", verdict: "STRONG", evidence: "$111 off Sony's current flagship noise-cancelling headphones (Tom's Guide / Gizmodo prices)." },
  { id: "beats-360", title: "Beats 360 Wireless Over-Ear Headphones", store: "Amazon", category: "Audio", price: 249, was: 349, url: "https://www.amazon.com/s?k=Beats+360+Wireless+Over-Ear", source: "9to5toys", verdict: "NEW LOW", evidence: "All-time low at $100 off, in 9to5Toys' Apple deals list this morning." },
  { id: "marshall-stanmore-3", title: "Marshall Stanmore III Bluetooth Home Speaker", store: "Best Buy", category: "Audio", price: 250, was: 400, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Marshall+Stanmore+III", source: "9to5toys", verdict: "STRONG", evidence: "$150 off — the bigger of the two Marshall speaker cuts in the Best Buy main event." },
  { id: "google-home-speaker", title: "Google Home Speaker (2026)", store: "Best Buy", category: "Smart home", price: 80, was: 100, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Google+Home+Speaker+2026", source: "9to5toys", verdict: "NEW LOW", evidence: "All-time low in every colour; Best Buy is the only store that has ever discounted it." },
  { id: "airtag-2", title: "Apple AirTag 2 (single)", store: "Amazon", category: "Smart home", price: 18, was: 29, url: "https://www.amazon.com/s?k=Apple+AirTag+2", source: "9to5toys", verdict: "NEW LOW", evidence: "All-time low — $11 off the tracker Apple only just refreshed." },
  { id: "macbook-air-m5-13", title: "Apple MacBook Air 13-inch, M5, 16GB/512GB", store: "Amazon", category: "Laptops", price: 999, was: 1299, url: "https://www.amazon.com/s?k=MacBook+Air+13-inch+M5", source: "9to5toys", verdict: "STRONG", evidence: "$300 off the new M5 Air — the steepest MacBook Air cut in today's lists." },
  { id: "macbook-air-m5-13-bb", title: "Apple MacBook Air 13-inch, M5, 16GB/512GB", store: "Best Buy", category: "Laptops", price: 1049, was: 1299, url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13-inch+M5", source: "beebulletin", verdict: "STRONG", evidence: "Same laptop, $50 more than Amazon's $999 — Best Buy's own price is $250 off list." },
  { id: "macbook-neo-256", title: "Apple MacBook Neo 256GB", store: "Amazon", category: "Laptops", price: 599, was: 699, url: "https://www.amazon.com/s?k=MacBook+Neo+256GB", source: "9to5toys", verdict: "ROUTINE", evidence: "Cut again this morning to $599, but only 14% off — the cheapest Mac laptop, not the deepest cut." },
  { id: "hp-omnibook-5", title: "HP OmniBook 5 14-inch 2K OLED Touch laptop", store: "Best Buy", category: "Laptops", price: 449.99, was: 799.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+OLED", source: "beebulletin", verdict: "STRONG", evidence: "$350 off — the cheapest OLED laptop in any major store's Black Friday list." },
  { id: "ipad-11", title: "Apple iPad 11-inch", store: "Amazon", category: "Tablets", price: 379, was: 449, url: "https://www.amazon.com/s?k=Apple+iPad+11-inch", source: "usatoday", verdict: "ROUTINE", evidence: "$70 off its standard price; USA TODAY doubts it dips lower on the day itself." },
  { id: "ipad-mini-a20", title: "Apple iPad mini, OLED, A20 Pro", store: "Amazon", category: "Tablets", price: 599, was: 699, url: "https://www.amazon.com/s?k=iPad+mini+A20+Pro", source: "9to5toys", verdict: "NEW LOW", evidence: "All-time low at $100 off the brand-new OLED mini." },
  { id: "apple-pencil-usbc", title: "Apple Pencil (USB-C)", store: "Amazon", category: "Accessories", price: 49, was: 79, url: "https://www.amazon.com/s?k=Apple+Pencil+USB-C", source: "9to5toys", verdict: "STRONG", evidence: "$30 off — 38% off the cheapest Pencil, a stocking-stuffer price." },
  { id: "apple-watch-s12-42", title: "Apple Watch Series 12, 42mm GPS", store: "Amazon", category: "Wearables", price: 299, was: 399, url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", source: "9to5toys", verdict: "NEW LOW", evidence: "All-time low on the new Series 12 — the first time it has sold under $300." },
  { id: "apple-watch-se3-40", title: "Apple Watch SE 3, 40mm", store: "Amazon", category: "Wearables", price: 179, was: 249, url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm", source: "9to5toys", verdict: "STRONG", evidence: "$70 off the budget Watch; the 44mm is $209 (was $279) at the same store." },
  { id: "apple-watch-ultra-4", title: "Apple Watch Ultra 4", store: "Amazon", category: "Wearables", price: 649, was: 799, url: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4", source: "9to5toys", verdict: "NEW LOW", evidence: "New all-time low, $150 off — the Ultra has never sold this cheap." },
  { id: "pixel-watch-5-41", title: "Google Pixel Watch 5, 41mm", store: "Amazon", category: "Wearables", price: 285, was: 400, url: "https://www.amazon.com/s?k=Pixel+Watch+5+41mm", source: "9to5toys", verdict: "STRONG", evidence: "Cut again this morning — $285, down from $300 earlier in the week and $400 list." },
  { id: "galaxy-s26-ultra", title: "Samsung Galaxy S26 Ultra, 256GB", store: "Amazon", category: "Phones", price: 950, was: 1400, url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB", source: "9to5toys", verdict: "STRONG", evidence: "$450 off Samsung's flagship phone — the biggest dollar cut on any phone today." },
  { id: "pixel-11", title: "Google Pixel 11", store: "Amazon", category: "Phones", price: 692, was: 899, url: "https://www.amazon.com/s?k=Google+Pixel+11", source: "9to5toys", verdict: "STRONG", evidence: "$207 off, cut again this morning from an already-discounted price." },
  { id: "pixel-11-pro", title: "Google Pixel 11 Pro", store: "Amazon", category: "Phones", price: 749, was: 1099, url: "https://www.amazon.com/s?k=Google+Pixel+11+Pro", source: "9to5toys", verdict: "STRONG", evidence: "$350 off the Pro — a third off the flagship Pixel." },
  { id: "iphone-air-256", title: "Apple iPhone Air, 256GB", store: "Best Buy", category: "Phones", price: 800, was: 1099, url: "https://www.bestbuy.com/site/searchpage.jsp?st=iPhone+Air+256GB", source: "9to5toys", verdict: "STRONG", evidence: "$299 off the thinnest iPhone, in Best Buy's Apple deals this morning." },
  { id: "tcl-65-fire-tv", title: "TCL 65-inch 4K UHD HDR Smart TV with Fire TV", store: "Best Buy", category: "TVs", price: 229.99, was: 469.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+Fire+TV", source: "usatoday", verdict: "STRONG", evidence: "$240 off — USA TODAY's headline TV deal, confirmed in three separate roundups." },
  { id: "insignia-55-qled", title: "Insignia 55-inch QF Series QLED TV", store: "Best Buy", category: "TVs", price: 169.99, was: 399.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Insignia+55+QF+QLED+TV", source: "9to5toys", verdict: "STRONG", evidence: "Save $230 doorbuster — the cheapest big-screen QLED in the Best Buy main event." },
  { id: "tcl-55-qm8", title: "TCL 55-inch QM8CG SQD-Mini LED 4K TV", store: "Best Buy", category: "TVs", price: 599.99, was: 1999.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+55+QM8CG+Mini+LED", source: "9to5toys", verdict: "STRONG", evidence: "70% off doorbuster — a Mini LED flagship at a mid-range price." },
  { id: "galaxy-tab-s11", title: "Samsung Galaxy Tab S11, 128GB", store: "Amazon", category: "Tablets", price: 700, was: 1000, url: "https://www.amazon.com/s?k=Samsung+Galaxy+Tab+S11", source: "9to5toys", verdict: "STRONG", evidence: "$300 off the new flagship Android tablet." },
  { id: "yale-assure-2", title: "Yale Assure Lock 2 with Wi-Fi", store: "Best Buy", category: "Smart home", price: 175, was: 300, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Yale+Assure+Lock+2+Wi-Fi", source: "9to5toys", verdict: "STRONG", evidence: "$125 off the keyless lock — the best smart-lock price in the Best Buy event." },
  { id: "echo-spot", title: "Amazon Echo Spot", store: "Amazon", category: "Smart home", price: 44, was: 109, url: "https://www.amazon.com/s?k=Echo+Spot", source: "tro", verdict: "ROUTINE", evidence: "60% off looks huge, but Amazon raised Echo list prices earlier in 2026 — the cut is measured against the raised list." },
  { id: "fire-tv-stick-4k-plus", title: "Amazon Fire TV Stick 4K Plus", store: "Amazon", category: "Streaming", price: 29, was: 69, url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus", source: "tro", verdict: "ROUTINE", evidence: "Same raised-list caveat as the Echo Spot: 58% off a list price Amazon lifted earlier this year." },
  { id: "kindle-paperwhite", title: "Amazon Kindle Paperwhite", store: "Amazon", category: "Reading", price: 129, was: 199, url: "https://www.amazon.com/s?k=Kindle+Paperwhite", source: "tro", verdict: "ROUTINE", evidence: "$70 off, but Kindle list prices were also raised earlier in 2026 — read the % with that in mind." },
  { id: "ninja-blendsense", title: "Ninja Kitchen System with BlendSense", store: "Amazon", category: "Kitchen", price: 179, was: 249, url: "https://www.amazon.com/s?k=Ninja+Kitchen+System+BlendSense", source: "neeshu", verdict: "STRONG", evidence: "$70 off the blender system — the best kitchen-appliance cut Amazon is running." },
  { id: "keurig-k-express", title: "Keurig K-Express coffee maker", store: "Amazon", category: "Kitchen", price: 59, was: 89, url: "https://www.amazon.com/s?k=Keurig+K-Express", source: "neeshu", verdict: "STRONG", evidence: "A third off the single-serve brewer — under $60 for the first time this season." },
  { id: "switch-2-bundle", title: "Nintendo Switch 2 + Mario Kart World bundle", store: "Best Buy", category: "Gaming", price: 499.99, was: 549.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Nintendo+Switch+2+Mario+Kart+World+bundle", source: "beebulletin", verdict: "ROUTINE", evidence: "Only $50 off — Nintendo hardware barely discounts, so this small cut is still the bundle's best price." },
  { id: "stanley-quencher", title: "Stanley Quencher H2.0 Tumbler, 30 oz", store: "Amazon", category: "Home", price: 20, was: 40, url: "https://www.amazon.com/s?k=Stanley+Quencher+30+oz", source: "usatoday", verdict: "NEW LOW", evidence: "Half price on the 30 oz tumbler with 208,000+ reviews — USA TODAY's pick of the day." },
  { id: "shark-poweredetect", title: "Shark PowerDetect Speed Cordless Stick Vacuum", store: "Best Buy", category: "Home", price: 199.99, was: 499.99, url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+Cordless", source: "usatoday", verdict: "STRONG", evidence: "$300 off — the deepest vacuum cut in USA TODAY's and Neeshu's lists." },
  { id: "carhartt-hoodie", title: "Carhartt hooded sweatshirt", store: "Amazon", category: "Fashion", price: 45, was: 60, url: "https://www.amazon.com/s?k=Carhartt+hoodie", source: "usatoday", verdict: "ROUTINE", evidence: "25% off a workwear staple — a fair seasonal cut, not a blowout." },
  { id: "hanes-hoodie", title: "Hanes hooded sweatshirt", store: "Amazon", category: "Fashion", price: 12, was: 26, url: "https://www.amazon.com/s?k=Hanes+hoodie", source: "usatoday", verdict: "STRONG", evidence: "54% off — $12 for a hoodie is the cheapest clothing deal in the live blog." },
  { id: "lucky-jeans", title: "Lucky Brand jeans", store: "Amazon", category: "Fashion", price: 36, was: 90, url: "https://www.amazon.com/s?k=Lucky+Brand+jeans", source: "usatoday", verdict: "STRONG", evidence: "60% off — $36 jeans from a $90 list, in USA TODAY's fashion roundup." },
  { id: "rothys-clogs", title: "Rothy's clogs", store: "Amazon", category: "Fashion", price: 99, was: 160, url: "https://www.amazon.com/s?k=Rothy%27s+clogs", source: "usatoday", verdict: "STRONG", evidence: "38% off the washable clogs — the best shoe price in the live blog." },
];

export function discount(d) {
  return Math.round((1 - d.price / d.was) * 100);
}
export function saved(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}
export function sourceName(id) {
  const s = SOURCES.find((x) => x.id === id);
  return s ? s.name + " (" + s.when + ")" : id;
}
