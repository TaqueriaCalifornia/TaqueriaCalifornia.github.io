import { useEffect, useRef, useState } from "preact/hooks";

type Language = "en" | "es";
type Translated = { en: string; es: string };
type MenuCategory = "single" | "combos" | "sides";

type MenuItem = {
  id: string;
  category: MenuCategory;
  name: Translated;
  price: string;
  image: keyof typeof imageDimensions;
  description: Translated;
  ingredients: string[];
};

const phoneHref = "tel:9188730623";
const phoneDisplay = "918-873-0623";
const supportEmail = "taqueriacaliforniatulsa@gmail.com";
const supportEmailHref = `mailto:${supportEmail}`;
const instagramUrl = "https://www.instagram.com/taqueriacaliforniatulsa/";
const facebookUrl = "https://www.facebook.com/profile.php?id=61597266737828";
const googleMapsUrl =
  "https://www.google.com/maps/place/Taqueria+California/@36.1612821,-95.968302,15z/data=!3m1!4b1!4m6!3m5!1s0x87b6edd81b4b27a5:0x9f60e79051aabf41!8m2!3d36.1612825!4d-95.9580237!16s%2Fg%2F11mvwkzcx1";

const imageDimensions = {
  truck: { width: 1200, height: 800, smallWidth: 640 },
  // Food-only crop of the specials graphic, without the price badges or title.
  "pollo-asado": {
    width: 707,
    height: 536,
    smallWidth: 360,
    src: "/media/pollo-asado-plate.webp",
    srcSet: "/media/pollo-asado-plate-360.webp 360w, /media/pollo-asado-plate.webp 707w",
  },
  quesabirria: { width: 1200, height: 900, smallWidth: 640 },
  ceviche: { width: 900, height: 1200, smallWidth: 480 },
  "taco-plate": { width: 1200, height: 866, smallWidth: 640 },
  torta: { width: 1162, height: 1200, smallWidth: 620 },
  burrito: { width: 1200, height: 1043, smallWidth: 640 },
  quesadilla: { width: 1158, height: 1200, smallWidth: 618 },
  mulitas: { width: 1200, height: 800, smallWidth: 640 },
  sopes: { width: 675, height: 1200, smallWidth: 360 },
  tostadas: { width: 1200, height: 671, smallWidth: 640 },
  hotdogs: { width: 1133, height: 1200, smallWidth: 604 },
  "torta-jamon": { width: 1200, height: 675, smallWidth: 640 },
  enchiladas: { width: 675, height: 1200, smallWidth: 360 },
  "taco-combo": { width: 1174, height: 1200, smallWidth: 626 },
  "carnitas-combo": { width: 898, height: 1200, smallWidth: 479 },
  "steak-ranchero": { width: 1200, height: 800, smallWidth: 640 },
  "quesabirria-combo": { width: 845, height: 1200, smallWidth: 450 },
  "rice-beans": { width: 900, height: 1200, smallWidth: 480 },
  tamales: { width: 1200, height: 800, smallWidth: 640 },
} as const;

const ingredientLabels: Record<string, Translated> = {
  "Choice of Meat": { en: "Choice of Meat", es: "Elección de Carne" },
  Cilantro: { en: "Cilantro", es: "Cilantro" },
  Onion: { en: "Onion", es: "Cebolla" },
  Lime: { en: "Lime", es: "Limón" },
  "Salsa on the Side": { en: "Salsa on the Side", es: "Salsa al Lado" },
  Lettuce: { en: "Lettuce", es: "Lechuga" },
  Tomato: { en: "Tomato", es: "Tomate" },
  Avocado: { en: "Avocado", es: "Aguacate" },
  "Grilled Jalapeños": { en: "Grilled Jalapeños", es: "Jalapeños Asados" },
  "Grilled Onions": { en: "Grilled Onions", es: "Cebollas Asadas" },
  Rice: { en: "Rice", es: "Arroz" },
  Beans: { en: "Beans", es: "Frijoles" },
  "Refried Beans": { en: "Refried Beans", es: "Frijoles Refritos" },
  Cheese: { en: "Cheese", es: "Queso" },
  Salsa: { en: "Salsa", es: "Salsa" },
  "Sour Cream": { en: "Sour Cream", es: "Crema" },
  "Grilled Jalapeño": { en: "Grilled Jalapeño", es: "Jalapeño Asado" },
  "Pickled Veggies": { en: "Pickled Veggies", es: "Verduras en Vinagre" },
  "Onion & Cilantro": { en: "Onion & Cilantro", es: "Cebolla y Cilantro" },
  "Cotija Cheese": { en: "Cotija Cheese", es: "Queso Cotija" },
  Birria: { en: "Birria", es: "Birria" },
  "Pickled Carrots": { en: "Pickled Carrots", es: "Zanahorias en Vinagre" },
  "Grilled Pepper": { en: "Grilled Pepper", es: "Chile Asado" },
  "6oz Consomé": { en: "6oz Consomé", es: "Consomé de 6oz" },
  Carnitas: { en: "Carnitas", es: "Carnitas" },
  "Fried Onions": { en: "Fried Onions", es: "Cebollas Fritas" },
  Tortillas: { en: "Tortillas", es: "Tortillas" },
  "Grilled Chicken": { en: "Grilled Chicken", es: "Pollo Asado" },
  Ranch: { en: "Ranch", es: "Ranch" },
  "Grilled Steak": { en: "Grilled Steak", es: "Bistec Asado" },
  "Grilled Onion": { en: "Grilled Onion", es: "Cebolla Asada" },
  "3 Hotdogs": { en: "3 Hotdogs", es: "3 Hotdogs" },
  Ceviche: { en: "Ceviche", es: "Ceviche" },
  Ham: { en: "Ham", es: "Jamón" },
  "Muenster Cheese": { en: "Muenster Cheese", es: "Queso Muenster" },
  Tamales: { en: "Tamales", es: "Tamales" },
};

const menuItems: MenuItem[] = [
  {
    id: "1",
    category: "single",
    name: { en: "5 Taco Plate", es: "5 Tacos" },
    price: "$11.99",
    image: "taco-plate",
    description: {
      en: "Street-style tacos on double corn tortillas with your choice of meat, fresh cilantro and onion, plus pickled carrots, grilled pepper, and onions.",
      es: "Tacos al estilo callejero en doble tortilla de maíz con tu elección de carne, cilantro y cebolla, más zanahorias en vinagre, chile y cebolla asada.",
    },
    ingredients: ["Choice of Meat", "Cilantro", "Onion", "Lime", "Salsa on the Side"],
  },
  {
    id: "2",
    category: "single",
    name: { en: "Torta", es: "Torta" },
    price: "$9.99",
    image: "torta",
    description: {
      en: "Mexican sandwich on a toasted telera roll with your choice of meat, lettuce, tomato, avocado, and jalapeños.",
      es: "Sándwich mexicano en pan telera tostado con tu elección de carne, lechuga, tomate, aguacate y jalapeños.",
    },
    ingredients: ["Choice of Meat", "Lettuce", "Tomato", "Avocado", "Grilled Jalapeños", "Grilled Onions"],
  },
  {
    id: "3",
    category: "single",
    name: { en: "Burrito", es: "Burrito" },
    price: "$9.99",
    image: "burrito",
    description: {
      en: "Large flour tortilla filled with your choice of meat, rice, beans, lettuce, cheese, and salsa.",
      es: "Tortilla de harina grande rellena con tu elección de carne, arroz, frijoles, lechuga, queso y salsa.",
    },
    ingredients: ["Choice of Meat", "Rice", "Beans", "Lettuce", "Cheese", "Salsa"],
  },
  {
    id: "4",
    category: "single",
    name: { en: "Quesadilla", es: "Quesadilla" },
    price: "$9.99",
    image: "quesadilla",
    description: {
      en: "Crispy grilled flour tortilla filled with melted cheese and your choice of meat, with lettuce, onion, and sour cream on the side.",
      es: "Tortilla de harina crujiente a la plancha con queso derretido y tu elección de carne, con lechuga, cebolla y crema al lado.",
    },
    ingredients: ["Choice of Meat", "Cheese", "Lettuce", "Sour Cream", "Grilled Jalapeño"],
  },
  {
    id: "5",
    category: "single",
    name: { en: "3 Mulitas", es: "3 Mulitas" },
    price: "$11.99",
    image: "mulitas",
    description: {
      en: "Two griddled corn tortillas filled with your choice of meat, melted cheese, and fresh toppings. Served with pickled vegetables and lime.",
      es: "Dos tortillas de maíz a la plancha rellenas con tu elección de carne, queso derretido y acompañamientos frescos. Servidas con verduras en vinagre y limón.",
    },
    ingredients: ["Choice of Meat", "Cheese", "Lettuce", "Grilled Onions", "Pickled Veggies"],
  },
  {
    id: "6",
    category: "single",
    name: { en: "3 Sopes", es: "3 Sopes" },
    price: "$11.99",
    image: "sopes",
    description: {
      en: "Handmade corn masa fried golden, layered with refried beans and your choice of meat, then topped with lettuce, tomato, onion, cilantro, sour cream, and cotija cheese.",
      es: "Masa de maíz hecha a mano y frita hasta dorar, con frijoles refritos y tu elección de carne, cubierta con lechuga, tomate, cebolla, cilantro, crema y queso cotija.",
    },
    ingredients: ["Choice of Meat", "Refried Beans", "Lettuce", "Tomato", "Onion & Cilantro", "Sour Cream", "Cotija Cheese"],
  },
  {
    id: "7",
    category: "single",
    name: { en: "3 Tostadas", es: "3 Tostadas" },
    price: "$11.99",
    image: "tostadas",
    description: {
      en: "Crispy tostadas topped with your choice of meat, refried beans, onion, cilantro, lettuce, tomato, sour cream, and cotija cheese.",
      es: "Tostadas crujientes con tu elección de carne, frijoles refritos, cebolla, cilantro, lechuga, tomate, crema y queso cotija.",
    },
    ingredients: ["Choice of Meat", "Refried Beans", "Lettuce", "Tomato", "Sour Cream", "Cotija Cheese"],
  },
  {
    id: "13",
    category: "single",
    name: { en: "4 Quesabirria Plate", es: "4 Quesabirrias" },
    price: "$13.99",
    image: "quesabirria",
    description: {
      en: "Four quesabirria tacos with cheese, pickled carrots, lime, grilled onions and pepper, plus a 6oz consomé for dipping.",
      es: "Cuatro tacos de quesabirria con queso, zanahorias en vinagre, limón, cebolla y chile asado, más un consomé de 6oz para mojar.",
    },
    ingredients: ["Birria", "Pickled Carrots", "Lime", "Grilled Onions", "Grilled Pepper", "6oz Consomé"],
  },
  {
    id: "15",
    category: "single",
    name: { en: "3 Hotdogs", es: "3 Hotdogs" },
    price: "$8.99",
    image: "hotdogs",
    description: { en: "Three hotdogs served as a single plate.", es: "Tres hotdogs servidos como plato individual." },
    ingredients: ["3 Hotdogs"],
  },
  {
    id: "16",
    category: "single",
    name: { en: "Ceviche", es: "Ceviche" },
    price: "$8.99",
    image: "ceviche",
    description: { en: "Fresh ceviche served with two tostadas.", es: "Ceviche fresco servido con dos tostadas." },
    ingredients: ["Ceviche"],
  },
  {
    id: "17",
    category: "single",
    name: { en: "Ham Torta", es: "Torta de Jamón" },
    price: "$9.99",
    image: "torta-jamon",
    description: {
      en: "Toasted torta roll with ham, melted Muenster cheese, refried beans, lettuce, tomato, and fresh avocado.",
      es: "Pan de torta tostado con jamón, queso Muenster derretido, frijoles refritos, lechuga, tomate y aguacate fresco.",
    },
    ingredients: ["Ham", "Muenster Cheese", "Refried Beans", "Lettuce", "Tomato", "Avocado"],
  },
  {
    id: "8",
    category: "combos",
    name: { en: "Enchiladas", es: "Enchiladas" },
    price: "$11.99",
    image: "enchiladas",
    description: {
      en: "Rolled corn tortillas with your choice of meat, sauce, lettuce, tomato, sour cream, and cotija cheese. Served with rice and refried beans.",
      es: "Tortillas de maíz enrolladas con tu elección de carne, salsa, lechuga, tomate, crema y queso cotija. Servidas con arroz y frijoles refritos.",
    },
    ingredients: ["Choice of Meat", "Rice", "Refried Beans", "Lettuce", "Tomato", "Sour Cream", "Cotija Cheese"],
  },
  {
    id: "9",
    category: "combos",
    name: { en: "4 Taco Combo", es: "4 Tacos con Arroz y Frijoles" },
    price: "$13.99",
    image: "taco-combo",
    description: {
      en: "Four street-style tacos with your choice of meat, served with rice and refried beans.",
      es: "Cuatro tacos al estilo callejero con tu elección de carne, servidos con arroz y frijoles refritos.",
    },
    ingredients: ["Choice of Meat", "Rice", "Refried Beans", "Cilantro", "Onion", "Salsa on the Side"],
  },
  {
    id: "10",
    category: "combos",
    name: { en: "Carnitas Combo", es: "Carnitas con Arroz y Frijoles" },
    price: "$12.99",
    image: "carnitas-combo",
    description: {
      en: "Slow-cooked carnitas fried with onions, served with rice, refried beans, and warm tortillas.",
      es: "Carnitas cocidas a fuego lento con cebolla, servidas con arroz, frijoles refritos y tortillas calientes.",
    },
    ingredients: ["Carnitas", "Fried Onions", "Rice", "Refried Beans", "Tortillas"],
  },
  {
    id: "11",
    category: "combos",
    name: { en: "Pollo Asado", es: "Pollo Asado" },
    price: "$12.99",
    image: "pollo-asado",
    description: {
      en: "Grilled chicken served with rice, refried beans, and a fresh salad with lettuce, tomato, lime, pickled carrots, grilled pepper, and onion.",
      es: "Pollo asado servido con arroz, frijoles refritos y ensalada con lechuga, tomate, limón, zanahorias en vinagre, chile y cebolla asada.",
    },
    ingredients: ["Grilled Chicken", "Rice", "Refried Beans", "Lettuce", "Ranch", "Tomato", "Lime", "Pickled Carrots", "Grilled Pepper", "Grilled Onion"],
  },
  {
    id: "12",
    category: "combos",
    name: { en: "Steak Ranchero", es: "Bistec Ranchero" },
    price: "$13.99",
    image: "steak-ranchero",
    description: {
      en: "Ranchero-style grilled steak with rice, refried beans, and a salad with lettuce, tomato, lime, pickled carrots, grilled pepper, and onion.",
      es: "Bistec ranchero con arroz, frijoles refritos y ensalada con lechuga, tomate, limón, zanahorias en vinagre, chile y cebolla asada.",
    },
    ingredients: ["Grilled Steak", "Rice", "Refried Beans", "Lettuce", "Ranch", "Tomato", "Lime", "Pickled Carrots", "Grilled Pepper", "Grilled Onion"],
  },
  {
    id: "14",
    category: "combos",
    name: { en: "3 Quesabirria Combo", es: "3 Quesabirrias con Arroz y Frijoles" },
    price: "$13.99",
    image: "quesabirria-combo",
    description: {
      en: "Three quesabirria tacos with cheese, rice, refried beans, pickled carrots, lime, grilled onions and pepper, plus a 6oz consomé.",
      es: "Tres tacos de quesabirria con queso, arroz, frijoles refritos, zanahorias en vinagre, limón, cebolla y chile asado, más un consomé de 6oz.",
    },
    ingredients: ["Birria", "Rice", "Refried Beans", "Pickled Carrots", "Lime", "Grilled Onions", "Grilled Pepper", "6oz Consomé"],
  },
  {
    id: "side-1",
    category: "sides",
    name: { en: "Rice and Beans", es: "Arroz y Frijoles" },
    price: "$2.99",
    image: "rice-beans",
    description: { en: "Seasoned rice and refried beans served as a classic side.", es: "Arroz sazonado y frijoles refritos como acompañamiento clásico." },
    ingredients: ["Rice", "Refried Beans"],
  },
  {
    id: "side-2",
    category: "sides",
    name: { en: "Tamales", es: "Tamales" },
    price: "$2.99 each",
    image: "tamales",
    description: { en: "Traditional tamales, steamed until tender and sold individually.", es: "Tamales tradicionales al vapor, suaves y vendidos individualmente." },
    ingredients: ["Tamales"],
  },
];

type SpecialPoster = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  description: Translated;
} & (
  | { portions: { label: Translated; price: string }[] }
  | { price: string }
);

// Standalone plates don't change the price of an existing menu item.
type Special =
  | { itemId: string; price: string; poster?: SpecialPoster }
  | { id: string; name: Translated; poster: SpecialPoster };

const specialSizes = "(max-width: 720px) min(100vw - 32px, 480px), 420px";
const chickenComboPrice = "$10";
const specials: Special[] = [
  {
    itemId: "11",
    price: chickenComboPrice,
    poster: {
      src: "/media/pollo-asado-special.webp",
      width: 1000,
      height: 900,
      srcSet: "/media/pollo-asado-special-360.webp 360w, /media/pollo-asado-special-640.webp 640w, /media/pollo-asado-special-800.webp 800w, /media/pollo-asado-special.webp 1000w",
      description: {
        en: "Grilled chicken with rice, refried beans, fresh salad, lime, pickled carrots, grilled pepper and onion.",
        es: "Pollo asado con arroz, frijoles refritos, ensalada fresca, limón, zanahorias en vinagre, chile y cebolla asada.",
      },
      portions: [
        { label: { en: "1 piece", es: "1 pieza" }, price: "$7" },
        { label: { en: "2 pieces", es: "2 piezas" }, price: chickenComboPrice },
        { label: { en: "3 pieces", es: "3 piezas" }, price: "$13" },
      ],
    },
  },
  {
    id: "carne-asada",
    name: { en: "Carne Asada", es: "Carne Asada" },
    poster: {
      src: "/media/carne-asada-plate-1080.webp",
      width: 1080,
      height: 810,
      srcSet: "/media/carne-asada-plate-480.webp 480w, /media/carne-asada-plate-800.webp 800w, /media/carne-asada-plate-1080.webp 1080w, /media/carne-asada-plate-1440.webp 1440w",
      description: {
        en: "Grilled steak with onions, rice, refried beans, salad, avocado, lime and a grilled pepper.",
        es: "Carne asada con cebolla, arroz, frijoles refritos, ensalada, aguacate, limón y chile asado.",
      },
      price: "$14",
    },
  },
];

const popularItems = ["11", "13", "16"].map((id) => menuItems.find((item) => item.id === id)!);
function specialPrice(itemId: string) {
  for (const special of specials) {
    if ("itemId" in special && special.itemId === itemId) return special.price;
  }
}

// An id that no longer matches a menu item is skipped rather than crashing the page.
const specialItems = specials.map((special) => {
  if (!("itemId" in special)) return special;
  const item = menuItems.find((menuItem) => menuItem.id === special.itemId);
  if (!item || !special.poster) return item;
  return { id: item.id, name: item.name, poster: special.poster };
}).filter((item) => item !== undefined);

function Price({ item, language }: { item: MenuItem; language: Language }) {
  const sale = specialPrice(item.id);
  if (!sale) return <>{item.price}</>;
  return (
    <>
      <s className="regular-price">
        <span className="visually-hidden">{language === "en" ? "Regular price " : "Precio regular "}</span>
        {item.price}
      </s>{" "}
      <span className="visually-hidden">{language === "en" ? "Special price " : "Precio especial "}</span>
      {sale}
    </>
  );
}

const categoryLabels: Record<MenuCategory, Translated> = {
  single: { en: "Single Plates", es: "Platos Individuales" },
  combos: { en: "Combo Plates", es: "Platos Combo" },
  sides: { en: "Sides", es: "Extras" },
};

const shortcutLabels: Record<MenuCategory, Translated> = {
  single: { en: "Plates", es: "Platos" },
  combos: { en: "Combos", es: "Combos" },
  sides: { en: "Sides", es: "Extras" },
};

const meats = [
  { type: { en: "Beef", es: "Res" }, name: { en: "Grilled Steak", es: "Carne Asada" }, tone: "beef" },
  { type: { en: "Chicken", es: "Pollo" }, name: { en: "Chicken", es: "Pollo" }, tone: "chicken" },
  { type: { en: "Pork", es: "Cerdo" }, name: { en: "Marinated Pork", es: "Pastor" }, tone: "pork" },
  { type: { en: "Pork", es: "Cerdo" }, name: { en: "Slow-Cooked Pork", es: "Carnitas" }, tone: "pork" },
  { type: { en: "Beef", es: "Res" }, name: { en: "Stewed Beef", es: "Birria" }, tone: "beef" },
  { type: { en: "Beef", es: "Res" }, name: { en: "Beef Tongue", es: "Lengua" }, tone: "beef" },
];

function trackConversion(eventName: string, details: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("taqueria:conversion", { detail: { eventName, ...details } }),
  );

  const analyticsWindow = window as typeof window & {
    plausible?: (name: string, options?: { props: Record<string, string> }) => void;
    gtag?: (command: string, name: string, details: Record<string, string>) => void;
  };
  analyticsWindow.plausible?.(eventName, { props: details });
  analyticsWindow.gtag?.("event", eventName, details);
}

const thanksgivingDate = "2026-11-26";

// Christmas decoration runs all season; only the 24th and 25th change the hours.
const christmasFrom = "2026-12-10";
const christmasTo = "2027-01-01";
const christmasEve = "2026-12-24";
const christmasDay = "2026-12-25";

const tulsaClock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  weekday: "short",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function getStoreHours() {
  const parts = tulsaClock.formatToParts(new Date());
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "0";
  const weekday = value("weekday");
  const today = `${value("year")}-${value("month")}-${value("day")}`;
  const minutes = Number(value("hour")) * 60 + Number(value("minute"));
  return { today, openStatus: getOpenStatus(today, weekday, minutes) };
}

function getOpenStatus(today: string, weekday: string, minutes: number) {
  const earlyClose = today === thanksgivingDate || today === christmasEve;
  const closeMinutes = earlyClose ? 17 * 60 : weekday === "Fri" || weekday === "Sat" ? 23 * 60 : 22 * 60;
  const lateFriday = today === "2026-11-27";
  const openingMinutes = lateFriday ? 15 * 60 : 10 * 60 + 30;
  const openingLabel = lateFriday ? "3:00 PM" : "10:30 AM";
  const closeLabel = closeMinutes === 17 * 60 ? "5:00 PM" : closeMinutes === 23 * 60 ? "11:00 PM" : "10:00 PM";

  // Closed all day for Christmas. Checked before the Tuesday rule so the badge names the
  // holiday even in a year when December 25 lands on a Tuesday.
  if (today === christmasDay) {
    return {
      isOpen: false,
      en: "Closed for Christmas \u00b7 opens tomorrow at 10:30 AM",
      es: "Cerrado por Navidad \u00b7 abre ma\u00f1ana a las 10:30 AM",
    };
  }

  // Closed all day Tuesday, so Monday night points at Wednesday rather than "tomorrow".
  if (weekday === "Tue" && today !== "2026-10-20") {
    return {
      isOpen: false,
      en: "Closed today · opens Wednesday at 10:30 AM",
      es: "Cerrado hoy · abre el miércoles a las 10:30 AM",
    };
  }
  if (minutes >= openingMinutes && minutes < closeMinutes) {
    const until = closeLabel.replace(":00", "");
    return {
      isOpen: true,
      short: { en: `Open now · Until ${until}`, es: `Abierto · Hasta las ${until}` },
      en: `Open now · Today: ${openingLabel} – ${closeLabel}`,
      es: `Abierto ahora · Hoy: ${openingLabel} – ${closeLabel}`,
    };
  }
  if (minutes < openingMinutes) {
    return {
      isOpen: false,
      en: `Closed · opens today at ${openingLabel}`,
      es: `Cerrado · abre hoy a las ${openingLabel}`,
    };
  }
  // Christmas Eve closes at 5 PM and Christmas Day is dark, so that night skips to Saturday.
  const nextOpen = today === christmasEve
    ? { en: "Saturday", es: "el sábado" }
    : weekday === "Mon"
      ? { en: "Wednesday", es: "el miércoles" }
      : { en: "tomorrow", es: "mañana" };
  return {
    isOpen: false,
    en: `Closed · opens ${nextOpen.en} at ${today === thanksgivingDate ? "3:00 PM" : "10:30 AM"}`,
    es: `Cerrado · abre ${nextOpen.es} a las ${today === thanksgivingDate ? "3:00 PM" : "10:30 AM"}`,
  };
}

function ResponsiveImage({
  image,
  alt,
  className,
  sizes,
  priority = false,
  thumbnail = false,
}: {
  image: keyof typeof imageDimensions;
  alt: string;
  className: string;
  sizes: string;
  priority?: boolean;
  thumbnail?: boolean;
}) {
  const [fallback, setFallback] = useState(false);
  const spec = imageDimensions[image];
  const { width, height } = spec;
  // Pollo Asado points at the specials WebP set. Other dishes keep the jpg/avif names.
  if ("src" in spec) {
    return (
      <picture>
        <img
          className={className}
          width={width}
          height={height}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          sizes={sizes}
          srcSet={spec.srcSet}
          src={spec.src}
        />
      </picture>
    );
  }
  // The original 640 and 1200 files are named for the longest edge.
  const { smallWidth } = spec;
  const base = `/media/${image}`;
  const originals = (extension: string) =>
    `${base}-640.${extension} ${smallWidth}w, ${base}-1200.${extension} ${width}w`;
  const avif = image === "truck"
    ? `${base}-480.avif 480w, ${base}-960.avif 960w, ${originals("avif")}`
    : smallWidth === 360 ? originals("avif") : `${base}-360.avif 360w, ${originals("avif")}`;

  return (
    <picture>
      {!fallback && thumbnail && (
        <source type="image/avif" srcSet={`${base}-192.avif`} />
      )}
      {!fallback && !thumbnail && <source type="image/avif" sizes={sizes} srcSet={avif} />}
      <img
        className={className}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        sizes={sizes}
        srcSet={fallback ? undefined : originals("jpg")}
        src={fallback ? `${base}-640.jpg` : `${base}-1200.jpg`}
        onError={() => setFallback(true)}
      />
    </picture>
  );
}

function MenuCard({ item, language }: { item: MenuItem; language: Language }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `menu-item-${item.id}-details`;
  const number = item.id.startsWith("side") ? null : `#${item.id}`;
  const { width, height } = imageDimensions[item.image];
  const photoDialog = useRef<HTMLDialogElement>(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [fullPhoto, setFullPhoto] = useState(false);

  useEffect(() => {
    if (!photoOpen) return;
    photoDialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [photoOpen]);
  return (
    <article className={`menu-card${expanded ? " is-open" : ""}`}>
      <button type="button" className="menu-card-image-wrap photo-trigger"
        aria-label={`${language === "en" ? "Enlarge photo:" : "Ampliar foto:"} ${item.name[language]}`}
        aria-haspopup="dialog"
        onClick={() => setPhotoOpen(true)}>
        <ResponsiveImage
          image={item.image}
          alt={item.name[language]}
          className="menu-card-image"
          thumbnail
          sizes="(max-width: 720px) 74px, 94px"
        />
      </button>
      {photoOpen && <dialog ref={photoDialog} className="photo-dialog" aria-label={item.name[language]}
        style={fullPhoto ? { "--photo-ratio": width / height } : undefined}
        onClose={() => { setFullPhoto(false); setPhotoOpen(false); }}
        onClick={(event) => { if (event.target === event.currentTarget) photoDialog.current?.close(); }}>
        <div className="photo-preview">
          <button type="button" className="photo-close" autoFocus
            aria-label={language === "en" ? "Close photo" : "Cerrar foto"}
            onClick={() => photoDialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <button type="button" className="photo-frame" aria-pressed={fullPhoto}
            aria-label={language === "en" ? "Show full photo" : "Mostrar foto completa"}
            onClick={() => setFullPhoto(!fullPhoto)}>
            <ResponsiveImage image={item.image} alt={item.name[language]} className="photo-enlarged" sizes={fullPhoto ? "min(96vw, 1080px)" : "min(92vw, 580px)"} priority />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d={fullPhoto ? "M3 9h6V3M21 15h-6v6M9 9L3 3m12 12 6 6" : "M3 9V3h6M21 15v6h-6M3 3l7 7m11 11-7-7"} />
            </svg>
          </button>
          <div className={item.name[language].length > 16 ? "photo-info long-title" : "photo-info"}>
            <div className="photo-category">
              {number && <span>{number}</span>}
              {categoryLabels[item.category][language]}
            </div>
            <h2>{item.name[language]}</h2>
            <strong><Price item={item} language={language} /></strong>
            <p className="photo-description">{item.description[language]}</p>
          </div>
        </div>
      </dialog>}
      <button
        className="menu-card-summary"
        type="button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => {
          setExpanded((current) => !current);
          if (!expanded) trackConversion("menu_item_open", { item: item.id });
        }}
      >
        <span className="menu-card-name">
          {number && <span className="item-id">{number} </span>}
          {item.name[language]}
        </span>
        <span className="menu-card-price"><Price item={item} language={language} /></span>
        <span className="chevron" aria-hidden="true">⌄</span>
      </button>
      <div className="menu-card-details" id={detailsId} hidden={!expanded}>
        <p>{item.description[language]}</p>
      </div>
    </article>
  );
}

function ThanksgivingPopup({ language, active }: { language: Language; active: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (!active || dismissed) return;
    const popup = dialog.current;
    popup?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { popup?.close(); document.body.style.overflow = previous; };
  }, [active, dismissed]);
  const [falling, setFalling] = useState(false);
  useEffect(() => {
    if (!falling) return;
    const timer = window.setTimeout(() => setFalling(false), 5200);
    return () => window.clearTimeout(timer);
  }, [falling]);
  if (!active) return null;
  if (dismissed) return falling ? (
    <div className="taco-shower" aria-hidden="true">
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} style={{ left: (2 + (i * 37) % 94) + "%", fontSize: (20 + i % 4 * 3) + "px",
          animationDelay: ((i * 7) % 13) * 65 + "ms", animationDuration: (3300 + i % 4 * 285) + "ms" }}>
          <i style={{ animationDelay: (-i * 310) + "ms" }}>{i % 2 === 0 ? "🌮" : "🍗"}</i>
        </span>
      ))}
    </div>
  ) : null;
  const spanish = language === "es";
  return (
    <dialog ref={dialog} className="thanksgiving-popup" aria-labelledby="thanksgiving-title"
      aria-describedby="thanksgiving-message" onClose={() => { if (!dialog.current || dialog.current.open) return; setDismissed(true); setFalling(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="thanksgiving-card">
        <button className="thanksgiving-close" type="button" autoFocus
          aria-label={spanish ? "Cerrar aviso" : "Close announcement"} onClick={() => dialog.current?.close()}>×</button>
        <div className="thanksgiving-leaves" aria-hidden="true">🍂 🍁 🍂</div>
        <p className="thanksgiving-kicker">{spanish ? "Jueves · 26 de noviembre" : "Thursday · November 26"}</p>
        <h2 id="thanksgiving-title">{spanish ? "¡Feliz Día de Acción de Gracias!" : "Happy Thanksgiving!"}</h2>
        <p id="thanksgiving-message">{spanish ? "Gracias por ser parte de nuestra familia." : "Thankful for you, today and every day."}</p>
        <div className="thanksgiving-hours">
          <span>{spanish ? "Horario especial de hoy" : "Today's holiday hours"}</span>
          <strong>10:30 AM – 5:00 PM</strong>
        </div>
        <p className="thanksgiving-note">{spanish ? "Hoy cerramos a las 5 p.m." : "We're closing at 5 p.m. today."}</p>
        <button className="thanksgiving-menu" type="button" onClick={() => dialog.current?.close()}>
          OK
        </button>
      </div>
    </dialog>
  );
}

// Shared by the greeting's celebration burst and the on-load flurry.
function SnowShower({ glyphs, count = 18 }: { glyphs: string[]; count?: number }) {
  return (
    <div className="snow-shower" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} style={{ left: (2 + (i * 37) % 94) + "%", fontSize: (18 + i % 4 * 3) + "px",
          animationDelay: ((i * 7) % 13) * 65 + "ms", animationDuration: (3600 + i % 4 * 285) + "ms" }}>
          <i style={{ animationDelay: (-i * 310) + "ms" }}>{glyphs[i % glyphs.length]}</i>
        </span>
      ))}
    </div>
  );
}

// A flurry on every page load through the season. Skipped on the 24th and 25th: those days
// open with the greeting, which runs its own burst on dismiss, and snow behind the modal
// backdrop would just be wasted.
function SnowOnLoad({ active }: { active: boolean }) {
  const [falling, setFalling] = useState(false);
  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setFalling(true);
    const timer = window.setTimeout(() => setFalling(false), 5200);
    return () => window.clearTimeout(timer);
  }, [active]);
  return falling ? <SnowShower glyphs={["❄️", "❄️", "🌮"]} count={20} /> : null;
}

// Mirrors ThanksgivingPopup. Only mounted on the 24th and 25th: a modal on every visit
// across a three-week season would wear thin, so the rest of the season uses the banner.
function ChristmasPopup({ language, eve }: { language: Language; eve: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (dismissed) return;
    const popup = dialog.current;
    popup?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { popup?.close(); document.body.style.overflow = previous; };
  }, [dismissed]);
  const [falling, setFalling] = useState(false);
  useEffect(() => {
    if (!falling) return;
    const timer = window.setTimeout(() => setFalling(false), 5200);
    return () => window.clearTimeout(timer);
  }, [falling]);
  if (dismissed) return falling ? <SnowShower glyphs={["🌮", "❄️", "🎄"]} /> : null;
  const spanish = language === "es";
  return (
    <dialog ref={dialog} className="christmas-popup" aria-labelledby="christmas-title"
      aria-describedby="christmas-message" onClose={() => { if (!dialog.current || dialog.current.open) return; setDismissed(true); setFalling(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="christmas-card">
        <button className="christmas-close" type="button" autoFocus
          aria-label={spanish ? "Cerrar aviso" : "Close announcement"} onClick={() => dialog.current?.close()}>×</button>
        <div className="christmas-trees" aria-hidden="true">🎄 ⭐ 🎄</div>
        <p className="christmas-kicker">{eve ? (spanish ? "Jueves \u00b7 24 de diciembre" : "Thursday \u00b7 December 24") : (spanish ? "Viernes \u00b7 25 de diciembre" : "Friday \u00b7 December 25")}</p>
        <h2 id="christmas-title">{spanish ? "\u00a1Feliz Navidad!" : "Merry Christmas!"}</h2>
        <p id="christmas-message">{spanish ? "Gracias por acompa\u00f1arnos todo el a\u00f1o." : "Thank you for a wonderful year."}</p>
        <div className="christmas-hours">
          <span>{eve ? (spanish ? "Horario especial de hoy" : "Today\u2019s holiday hours") : (spanish ? "Hoy" : "Today")}</span>
          <strong>{eve ? "10:30 AM \u2013 5:00 PM" : (spanish ? "Cerrado" : "Closed")}</strong>
        </div>
        <p className="christmas-note">{eve
          ? (spanish ? "Hoy cerramos a las 5 p.m. y ma\u00f1ana no abrimos." : "We close at 5 p.m. today, and we\u2019re closed tomorrow.")
          : (spanish ? "Volvemos ma\u00f1ana a las 10:30 a.m." : "We\u2019re back tomorrow at 10:30 a.m.")}</p>
        <button className="christmas-ok" type="button" onClick={() => dialog.current?.close()}>
          OK
        </button>
      </div>
    </dialog>
  );
}

// The floating top nav covers dishes while browsing the menu on a phone, so tuck it
// away while the visitor scrolls down and bring it back as soon as they scroll up.
function useHideOnScrollDown(mobile: boolean, threshold = 10) {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    if (!mobile) return;
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y <= 80) setHidden(false);
      else if (y > lastY + threshold) setHidden(true);
      else if (y < lastY - threshold) setHidden(false);
      else return; // keep lastY so slow scrolling still adds up past the threshold
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [mobile, threshold]);
  return mobile && hidden;
}

const mobileScreen = window.matchMedia("(max-width: 720px)");

function TopNav({ language, mobile, text, onToggle }: {
  language: Language;
  mobile: boolean;
  text: { specials: string; menu: string; meats: string; visit: string; languageLabel: string };
  onToggle: () => void;
}) {
  const navHidden = useHideOnScrollDown(mobile);
  return (
    <nav className={navHidden ? "top-nav is-hidden" : "top-nav"} aria-label={language === "en" ? "Primary navigation" : "Navegación principal"}>
      <a className="brand-link" href="#top" aria-label={language === "en" ? "Taqueria California home" : "Inicio de Taqueria California"}>
        <img src="/media/logo-header-96.webp" width="40" height="40" alt="" />
      </a>
      <div className="nav-links">
        {!mobile && specialItems.length > 0 && <a href="#specials">{text.specials}</a>}
        <a href="#menu">{text.menu}</a>
        {!mobile && <a href="#meats">{text.meats}</a>}
        <a href="#visit">{text.visit}</a>
      </div>
      <button
        className="language-toggle"
        type="button"
        aria-label={text.languageLabel}
        onClick={onToggle}
      >
        {language === "en" ? "ES" : "EN"}
      </button>
    </nav>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M14.5 8.8h2.3V6h-2.3C12.1 6 10.4 7.7 10.4 10.1v1.7H8v2.8h2.4V21h3.1v-6.4h2.2l.4-2.8h-2.6v-1.4c0-.5.3-.6.6-.6z" />
    </svg>
  );
}

function SocialLinks({ language, location, className }: { language: Language; location: string; className: string }) {
  const spanish = language === "es";
  const links = [
    {
      network: "instagram",
      href: instagramUrl,
      label: "Instagram",
      name: spanish
        ? "Taqueria California en Instagram (se abre en una pestaña nueva)"
        : "Taqueria California on Instagram (opens in a new tab)",
      icon: <InstagramIcon />,
    },
    {
      network: "facebook",
      href: facebookUrl,
      label: "Facebook",
      name: spanish
        ? "Taqueria California en Facebook (se abre en una pestaña nueva)"
        : "Taqueria California on Facebook (opens in a new tab)",
      icon: <FacebookIcon />,
    },
  ];
  return (
    <nav className={className} aria-label={spanish ? "Redes sociales" : "Social media"}>
      {links.map((link) => (
        <a
          key={link.network}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.name}
          onClick={() => trackConversion("social_click", { network: link.network, location })}
        >
          {link.icon}
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export function TaqueriaSite() {
  const [language, setLanguage] = useState<Language>("en");
  const [mobile, setMobile] = useState(mobileScreen.matches);
  const [openCategories, setOpenCategories] = useState<Record<MenuCategory, boolean>>({
    single: true,
    combos: true,
    sides: true,
  });
  const [{ today, openStatus }, setHours] = useState(getStoreHours);
  const thanksgivingToday = today === thanksgivingDate;
  const lateFriday = today === "2026-11-27";
  const christmasSeason = today >= christmasFrom && today <= christmasTo;
  const christmasEveToday = today === christmasEve;
  const christmasDayToday = today === christmasDay;
  const christmasUpcoming = christmasSeason && today <= christmasDay;
  const christmasGreeting = !christmasUpcoming
    ? { en: "Happy Holidays!", es: "\u00a1Felices Fiestas!" }
    : christmasEveToday
      ? { en: "Christmas Eve", es: "Nochebuena" }
      : { en: "Merry Christmas!", es: "\u00a1Feliz Navidad!" };
  const christmasNotice = christmasUpcoming
    ? { en: "Dec 24 · 10:30 AM – 5 PM / Dec 25 · Closed", es: "24 dic · 10:30 AM – 5 PM / 25 dic · Cerrado" }
    : { en: "Back to regular hours", es: "Volvemos al horario normal" };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const resize = () => setMobile(mobileScreen.matches);
    mobileScreen.addEventListener("change", resize);
    return () => mobileScreen.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    function refreshHours() {
      if (document.hidden) return;
      const next = getStoreHours();
      setHours((current) => current.today === next.today && current.openStatus.en === next.openStatus.en ? current : next);
    }
    const timer = window.setInterval(refreshHours, 60_000);
    document.addEventListener("visibilitychange", refreshHours);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refreshHours);
    };
  }, []);

  const text = {
    en: {
      menu: "Menu",
      meats: "Meats",
      visit: "Visit",
      specials: "Specials",
      specialBadge: "Special",
      subhead: "Fresh Mexican food made daily in Tulsa, Oklahoma.",
      call: "Call to Order",
      directions: "Get Directions",
      viewMenu: "View Menu",
      popular: "Popular Picks",
      seeMore: "See more",
      showLess: "Show less",
      location: "Location",
      hours: "Hours",
      pickup: "Pickup only",
      pickupNote: "We do not deliver—call ahead and come see us.",
      monday: "Monday",
      tuesday: "Tuesday",
      wednesdayThursday: "Wed – Thu",
      fridaySaturday: "Fri – Sat",
      sunday: "Sunday",
      closedLabel: "Closed",
      viewGoogle: "View on Google",
      follow: "Follow",
      languageLabel: "ES · Cambiar a Español",
    },
    es: {
      menu: "Menú",
      meats: "Carnes",
      visit: "Visítanos",
      specials: "Especiales",
      specialBadge: "Especial",
      subhead: "Comida mexicana fresca, preparada todos los días en Tulsa, Oklahoma.",
      call: "Llama para Ordenar",
      directions: "Cómo Llegar",
      viewMenu: "Ver Menú",
      popular: "Los Favoritos",
      seeMore: "Ver más",
      showLess: "Ver menos",
      location: "Ubicación",
      hours: "Horario",
      pickup: "Solo para recoger",
      pickupNote: "No hacemos entregas—llama con anticipación y ven a visitarnos.",
      monday: "Lunes",
      tuesday: "Martes",
      wednesdayThursday: "Mié – Jue",
      fridaySaturday: "Vie – Sáb",
      sunday: "Domingo",
      closedLabel: "Cerrado",
      viewGoogle: "Ver en Google",
      follow: "Síguenos",
      languageLabel: "EN · Switch to English",
    },
  }[language];

  return (
    <div id="top" className={`site-shell${thanksgivingToday ? " harvest" : ""}${christmasSeason && !thanksgivingToday ? " merry" : ""}`}>
      <a className="skip-link" href="#main-content">{language === "en" ? "Skip to content" : "Saltar al contenido"}</a>
      <TopNav language={language} mobile={mobile} text={text} onToggle={() => setLanguage(language === "en" ? "es" : "en")} />

      <ThanksgivingPopup language={language} active={thanksgivingToday} />
      {thanksgivingToday && <aside className="thanksgiving-banner" aria-label={language === "en" ? "Thanksgiving hours" : "Horario de Acción de Gracias"}>
        <span aria-hidden="true">🍁</span>
        <span><strong>{language === "en" ? "Happy Thanksgiving!" : "¡Feliz Día de Acción de Gracias!"}</strong> {language === "en" ? "Today's hours" : "Horario de hoy"}: 10:30 AM – 5:00 PM</span>
      </aside>}
      {(christmasEveToday || christmasDayToday) && <ChristmasPopup key={today} language={language} eve={christmasEveToday} />}
      <SnowOnLoad active={christmasSeason && !christmasEveToday && !christmasDayToday} />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            {christmasSeason && (
              <p className="holiday-greeting">
                <span aria-hidden="true">✦</span>{christmasGreeting[language]}<span aria-hidden="true">✦</span>
              </p>
            )}
            <h1 id="hero-title">Taqueria <em>California</em></h1>
            {!mobile && <p className="hero-subhead">{text.subhead}</p>}
            <p className={`open-status ${openStatus.isOpen ? "open" : "closed"}`} aria-live="polite">
              {openStatus.short?.[language] ?? openStatus[language]}
            </p>
            <p className="pickup">11 N Lewis Ave, Tulsa · {text.pickup}</p>
            {christmasSeason && (
              <aside className="christmas-banner" aria-label={language === "en" ? "Christmas hours" : "Horario de Navidad"}>
                {christmasNotice[language]}
              </aside>
            )}
            <div className="hero-actions">
              <a className="button primary" href={phoneHref} onClick={() => trackConversion("call_click", { location: "hero" })}>
                {text.call}
              </a>
              <a className="button secondary" href="#menu" onClick={() => trackConversion("menu_click", { location: "hero" })}>
                {text.viewMenu}
              </a>
              <a className="text-link" href={googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion("directions_click", { location: "hero" })}>
                {text.directions} →
              </a>
            </div>
          </div>
          {!mobile && <div className="hero-image-wrap">
            {christmasSeason && <span className="holiday-ornament" aria-hidden="true">✳</span>}
            <ResponsiveImage image="truck" alt={language === "en" ? "Taqueria California food truck in Tulsa" : "Food truck de Taqueria California en Tulsa"} className="hero-image" sizes="min(40vw, 480px)" priority />
            {christmasSeason && <div className="postcard-caption"><span>Tulsa, Oklahoma</span><small>11 N Lewis Ave</small></div>}
          </div>}
        </section>

        {specialItems.length > 0 && (
          <section className="specials-section" id="specials" aria-label={text.specials}>
            <ul className="specials-list">
              {specialItems.map((item, index) => (
                <li className="special-card" key={item.id} id={`special-${item.id}`}>
                  {"poster" in item ? (
                    <div className="special-feature">
                      <div className="special-plate">
                        <img
                          className="special-poster"
                          alt=""
                          width={item.poster.width}
                          height={item.poster.height}
                          loading={mobile && index === 0 ? "eager" : "lazy"}
                          fetchPriority={mobile && index === 0 ? "high" : "auto"}
                          sizes={index === 0 ? specialSizes : `auto, ${specialSizes}`}
                          srcSet={item.poster.srcSet}
                          src={item.poster.src}
                        />
                        <span className="special-badge">{text.specialBadge}</span>
                      </div>
                      <h2>{item.name[language]}</h2>
                      {"portions" in item.poster ? (
                        <dl className="special-portions">
                          {item.poster.portions.map(({ label, price }) => (
                            <div key={label.en}>
                              <dt>{label[language]}</dt>
                              <dd>{price}</dd>
                            </div>
                          ))}
                        </dl>
                      ) : (
                        <p className="special-single-price">{item.poster.price}</p>
                      )}
                    </div>
                  ) : (
                    <div className="special-image-wrap">
                      <span className="popular-badge">{text.specialBadge}</span>
                      <ResponsiveImage image={item.image} alt={item.name[language]} className="special-image" sizes="(max-width: 720px) 120px, 260px" />
                    </div>
                  )}
                  <div className="special-body">
                    {!("poster" in item) && <h3>{item.name[language]}</h3>}
                    <p>{("poster" in item ? item.poster.description : item.description)[language]}</p>
                    {!("poster" in item) && <p className="special-price"><Price item={item} language={language} /></p>}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="dark-section meats-section" id="meats" aria-labelledby="meats-title">
          <h2 id="meats-title">{language === "en" ? "Meats" : "Carnes"}</h2>
          <ul className="meat-options">
            {meats.map((meat) => (
              <li key={meat.name.es}>
                <strong>{language === "en" ? meat.name.en : meat.name.es === "Pastor" ? "Al Pastor" : meat.name.es}</strong>
              </li>
            ))}
          </ul>
        </section>

        <section className="dark-section menu-section" id="menu" aria-labelledby="menu-title">
          <div className="section-heading">
            <h2 id="menu-title">{text.menu}</h2>
          </div>

          <nav className="menu-shortcuts" aria-label={language === "en" ? "Menu categories" : "Categorías del menú"}>
            {(Object.keys(categoryLabels) as MenuCategory[]).map((category) => (
              <a key={category} href={`#category-${category}`} onClick={() => setOpenCategories((current) => ({ ...current, [category]: true }))}>
                {shortcutLabels[category][language]}
              </a>
            ))}
            <a href="#drinks">{language === "en" ? "Drinks" : "Bebidas"}</a>
          </nav>

          {!mobile && (
            <>
              <h3 className="popular-heading">{text.popular}</h3>
              <div className="popular-grid">
                {popularItems.map((item) => (
                  <article className="popular-card" key={item.id}>
                    <div className="popular-image-wrap">
                      <span className="popular-badge">#{item.id} {language === "en" ? "Popular" : "Favorito"}</span>
                      <ResponsiveImage image={item.image} alt={item.name[language]} className="popular-image" sizes="auto, (max-width: 1200px) 28vw, 345px" />
                    </div>
                    <div className="popular-body">
                      <div className="popular-title-row">
                        <h4>{item.name[language]}</h4>
                        <strong><Price item={item} language={language} /></strong>
                      </div>
                      <p>{item.description[language]}</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          <div className="menu-categories">
            {(Object.keys(categoryLabels) as MenuCategory[]).map((category) => {
              const expanded = openCategories[category];
              const panelId = `menu-category-${category}`;
              const headingId = `menu-category-${category}-title`;
              const categoryItems = menuItems.filter((item) => item.category === category);
              const visibleItems = expanded ? categoryItems : categoryItems.slice(0, 1);
              return (
                <div className="menu-category" id={`category-${category}`} key={category} aria-labelledby={headingId}>
                  <h3 className="category-heading" id={headingId}>
                    {categoryLabels[category][language]}
                  </h3>
                  <div className="menu-grid" id={panelId}>
                    {visibleItems.map((item) => (
                      <MenuCard item={item} language={language} key={item.id} />
                    ))}
                  </div>
                  {categoryItems.length > 1 ? (
                    <button
                      className="category-expand"
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => {
                        setOpenCategories((current) => ({ ...current, [category]: !current[category] }));
                        if (!expanded) trackConversion("menu_category_open", { category });
                      }}
                      aria-label={`${expanded ? text.showLess : text.seeMore} ${categoryLabels[category][language]}`}
                    >
                      <span>{expanded ? text.showLess : text.seeMore}</span>
                      <span className="chevron" aria-hidden="true">⌄</span>
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>

          <section className="drinks-block" id="drinks" aria-labelledby="drinks-title">
            <div className="section-heading">
              <h3 id="drinks-title">{language === "en" ? "Drinks & Aguas Frescas" : "Bebidas y Aguas Frescas"}</h3>
            </div>
            <div className="drinks-grid">
              <article className="drink-card">
                <h4>{language === "en" ? "Drinks" : "Bebidas"}</h4>
                <dl className="drink-prices">
                  <div><dt>{language === "en" ? "Glass bottle Coke & Fanta" : "Coca-Cola y Fanta en botella de vidrio"}</dt><dd>$3.99</dd></div>
                  <div><dt>{language === "en" ? "Canned Coke & Sprite" : "Coca-Cola y Sprite en lata"}</dt><dd>$1.50</dd></div>
                  <div><dt>Jarritos</dt><dd>$2.50</dd></div>
                </dl>
                <p className="drink-flavors">{language === "en" ? "Jarritos flavors: Pineapple, Mandarin, Tamarind, Lime, Strawberry." : "Sabores de Jarritos: Piña, Mandarina, Tamarindo, Lima, Fresa."}</p>
              </article>
              <article className="drink-card">
                <h4>Aguas Frescas</h4>
                <dl className="drink-prices">
                  <div><dt>Horchata</dt><dd>$3.99</dd></div>
                  <div><dt>Jamaica</dt><dd>$3.99</dd></div>
                </dl>
              </article>
            </div>
          </section>
        </section>


        <section className="visit-section" id="visit" aria-labelledby="visit-title">
          <div className="visit-info">
            <div className="section-heading light">
              <p className="section-kicker">Tulsa, Oklahoma</p>
              <h2 id="visit-title">{text.visit}</h2>
            </div>
            <div className="visit-card">
              <h3>{text.location}</h3>
              <p>11 N Lewis Ave<br />Tulsa, OK 74110</p>
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion("directions_click", { location: "visit" })}>
                {text.viewGoogle} →
              </a>
            </div>
            <div className="visit-card">
              <h3>{text.hours}</h3>
              <p className={`inline-status ${openStatus.isOpen ? "open" : "closed"}`}>{openStatus[language]}</p>
              <table>
                <tbody>
                  <tr><th scope="row">{text.monday}</th><td>10:30 AM – 10:00 PM</td></tr>
                  <tr><th scope="row">{text.tuesday}</th><td>{today === "2026-10-20" ? "10:30 AM – 10:00 PM" : text.closedLabel}</td></tr>
                  {thanksgivingToday ? <>
                    <tr><th scope="row">{language === "en" ? "Wednesday" : "Miércoles"}</th><td>10:30 AM – 10:00 PM</td></tr>
                    <tr className="thanksgiving-hours-row"><th scope="row">{language === "en" ? "Thanksgiving (today)" : "Acción de Gracias (hoy)"}</th><td>10:30 AM – 5:00 PM</td></tr>
                  </> : <tr><th scope="row">{text.wednesdayThursday}</th><td>10:30 AM – 10:00 PM</td></tr>}
                  {thanksgivingToday || lateFriday ? <>
                    <tr><th scope="row">{language === "en" ? (lateFriday ? "Friday (today)" : "Friday (tomorrow)") : (lateFriday ? "Viernes (hoy)" : "Viernes (mañana)")}</th><td>3:00 PM – 11:00 PM</td></tr>
                    <tr><th scope="row">{language === "en" ? "Saturday" : "Sábado"}</th><td>10:30 AM – 11:00 PM</td></tr>
                  </> : <tr><th scope="row">{text.fridaySaturday}</th><td>10:30 AM – 11:00 PM</td></tr>}
                  <tr><th scope="row">{text.sunday}</th><td>10:30 AM – 10:00 PM</td></tr>
                  {christmasUpcoming && <>
                    <tr className="christmas-hours-row"><th scope="row">{language === "en" ? (christmasEveToday ? "Christmas Eve (today)" : "Christmas Eve") : (christmasEveToday ? "Nochebuena (hoy)" : "Nochebuena")}</th><td>10:30 AM – 5:00 PM</td></tr>
                    <tr className="christmas-hours-row"><th scope="row">{language === "en" ? (christmasDayToday ? "Christmas Day (today)" : "Christmas Day") : (christmasDayToday ? "Navidad (hoy)" : "Navidad")}</th><td>{text.closedLabel}</td></tr>
                  </>}
                </tbody>
              </table>
            </div>
            <div className="visit-card pickup-card">
              <h3>{text.pickup}</h3>
              <p>{text.pickupNote}</p>
              <p className="payment-notice">{language === "en" ? "Now taking card payments with a 3.5% fee + tax." : "Ahora aceptamos pagos con tarjeta con un cargo del 3.5% + impuestos."}</p>
              <a href={phoneHref} onClick={() => trackConversion("call_click", { location: "visit" })}>{phoneDisplay}</a>
            </div>
            <div className="visit-card">
              <h3>{text.follow}</h3>
              <SocialLinks language={language} location="visit" className="social-links" />
            </div>
          </div>
          <div className="map-wrap">
            <iframe title="Map to Taqueria California in Tulsa, Oklahoma" src="https://www.google.com/maps?q=11+N+Lewis+Ave,+Tulsa,+OK+74110&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>
      </main>

      <footer>
        <img src="/media/logo-96.webp" loading="lazy" width="44" height="44" alt="" />
        <p>© {new Date().getFullYear()} Taqueria California LLC · Tulsa, OK</p>
        <a href={supportEmailHref} onClick={() => trackConversion("email_click", { location: "footer" })}>{supportEmail}</a>
        <SocialLinks language={language} location="footer" className="footer-social" />
      </footer>

      <div className="mobile-actions" aria-label={language === "en" ? "Quick actions" : "Acciones rápidas"}>
        <a href={phoneHref} onClick={() => trackConversion("call_click", { location: "mobile_bar" })}>{language === "en" ? "Call to order" : "Llamar para pedir"}</a>
        <a href="#menu" onClick={() => trackConversion("menu_click", { location: "mobile_bar" })}>{text.menu}</a>
        <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackConversion("directions_click", { location: "mobile_bar" })}>{language === "en" ? "Directions" : "Cómo llegar"}</a>
      </div>
    </div>
  );
}
