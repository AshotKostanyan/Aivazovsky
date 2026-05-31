import React, { createContext, useContext, useState } from 'react';

const T = {
  en: {
    nav: { concept: "Concept", menu: "Menu", gallery: "Gallery", visit: "Visit", book: "Book a Table" },
    hero: {
      eyebrow: "Marine Art · Armenian Table · Yerevan",
      h1a: "Dine at the crest", h1of: "of the ", h1b: "ninth wave",
      sub: "An Armenian table set to the rhythm of Aivazovsky's sea — heritage cooking, open fire and candlelight, held in the drama of the deep.",
      cta1: "Book a Table", cta2: "Explore the Menu", scroll: "scroll",
    },
    concept: {
      eyebrow: "The Concept", h: "A painter's sea, ", ha: "plated.",
      p1: "Ivan Aivazovsky spent a lifetime translating the Black Sea into light. We borrow his palette — storm-green, foam, last sun on the water — and pour it into Armenian hospitality.",
      p2: "Whitefish wrapped in grape leaves, lamb khashlama from the open mangal, prosecco by candlelight. Heritage on every plate, drama in every room.",
      stats: [["Est.", "Yerevan"], ["Open", "09:30 – 00:00"], ["Cuisine", "Armenian"]],
    },
    menu: {
      eyebrow: "The Menu", h: "Tides of ", ha: "flavour",
      sub: "Hover each course to let it ripple. Six chapters, from the morning table to the last sweet — served 09:30 to midnight.",
      full: "View full menu card", view: "View dishes",
      items: [
        { k: "Signature Plates", t: "The Armenian Table", p: "from 2 000֏", d: "Dolma in grape leaves, lamb khashlama, beef putuk and ojakhuri — the heart of the menu, made to share." },
        { k: "Morning", t: "Aivazovsky Breakfast", p: "3 900֏", d: "Poached eggs, lightly salted salmon, cream cheese with tarragon, eggplant caviar and a glass of prosecco as a gift." },
        { k: "From the Deep", t: "Fish & Sturgeon", p: "from 5 000֏", d: "Boiled whitefish in grape leaves, salt-covered whitefish and sturgeon BBQ by the kilo." },
        { k: "Barbecue · Mangal", t: "From the Open Fire", p: "from 1 800֏", d: "Assorted lamb, pork ribs, beef tenderloin and ostrich kebab — smoke, char and pomegranate, straight off the mangal." },
        { k: "Evening", t: "Candlelight for Two", p: "", d: "A romantic set for two — heritage courses, wine and tulips, under the painter's light." },
        { k: "To Finish", t: "Sweets & Pakhlava", p: "from 2 000֏", d: "Gata, pakhlava with honey and nuts, grandma's dried-fruit sweets and the Aivazovsky dessert." },
      ],
    },
    gallery: { eyebrow: "From the Room", h: "Candlelight, fire & ", ha: "foam" },
    reserve: {
      eyebrow: "Reservations", h: "Take your seat ", ha: "by the sea",
      sub: "Tables for two to twenty. Tell us when, and we will set the candles. For larger parties and events, ask about the full hall.",
      info: [["Hours", "Daily · 09:30 – 00:00"], ["Find us", "Yerevan, Armenia"], ["Note", "Service charge 10%"]],
      name: "Name", phone: "Phone", guests: "guests", occasion: "Occasion or requests (optional)",
      submit: "Request a Table", thanks: "Merci",
      thanksT: "Your request has set sail. We'll confirm your table by message shortly.",
      again: "Book another",
    },
    footer: {
      brand: "AIVAZOVSKY", tag: "ART · HERITAGE", addr: "Yerevan, Armenia", hrs: "Daily · 09:30 – 00:00",
      links: [["Instagram", "https://instagram.com"], ["Reserve", "#reserve"], ["Menu", "#menu"]],
      copy: "Aivazovsky Restaurant", motto: "where the ninth wave meets the table", svc: "Service charge 10%",
    },
  },

  ru: {
    nav: { concept: "Концепция", menu: "Меню", gallery: "Галерея", visit: "Контакты", book: "Забронировать" },
    hero: {
      eyebrow: "Морское искусство · Армянский стол · Ереван",
      h1a: "Ужин на гребне", h1of: "", h1b: "девятого вала",
      sub: "Армянский стол в ритме моря Айвазовского — кухня наследия, открытый огонь и свет свечей в драме глубин.",
      cta1: "Забронировать", cta2: "Изучить меню", scroll: "листайте",
    },
    concept: {
      eyebrow: "Концепция", h: "Море живописца, ", ha: "на тарелке.",
      p1: "Иван Айвазовский посвятил жизнь переводу Чёрного моря в свет. Мы заимствуем его палитру — штормовую зелень, пену, последнее солнце на воде — и вливаем её в армянское гостеприимство.",
      p2: "Сиг в виноградных листьях, хашлама из ягнёнка на открытом мангале, просекко при свечах. Наследие в каждом блюде, драма в каждом зале.",
      stats: [["Город", "Ереван"], ["Часы", "09:30 – 00:00"], ["Кухня", "Армянская"]],
    },
    menu: {
      eyebrow: "Меню", h: "Приливы ", ha: "вкуса",
      sub: "Наведите на каждое блюдо. Шесть глав — от утреннего стола до последнего десерта — с 09:30 до полуночи.",
      full: "Посмотреть всё меню", view: "Подробнее",
      items: [
        { k: "Фирменные блюда", t: "Армянский стол", p: "от 2 000֏", d: "Долма в виноградных листьях, хашлама из ягнёнка, путук из говядины и оджахури — сердце меню." },
        { k: "Утро", t: "Завтрак Айвазовский", p: "3 900֏", d: "Яйца пашот, слабосолёная сёмга, крем-сыр с тархуном, баклажанная икра и бокал просекко в подарок." },
        { k: "Из глубин", t: "Рыба и осётр", p: "от 5 000֏", d: "Отварной сиг в виноградных листьях, сиг в соляной корке и осётр-барбекю на вес." },
        { k: "Барбекю · Мангал", t: "С открытого огня", p: "от 1 800֏", d: "Ассорти из ягнёнка, свиные рёбра, говяжья вырезка и кебаб из страуса — дым, угли и гранат, прямо с мангала." },
        { k: "Вечер", t: "Ужин при свечах", p: "", d: "Романтический сет на двоих — блюда наследия, вино и тюльпаны, в свете живописца." },
        { k: "На десерт", t: "Сладости и пахлава", p: "от 2 000֏", d: "Гата, пахлава с мёдом и орехами, бабушкины сухофруктовые сладости и десерт «Айвазовский»." },
      ],
    },
    gallery: { eyebrow: "Из зала", h: "Свечи, огонь и ", ha: "пена" },
    reserve: {
      eyebrow: "Бронирование", h: "Займите место ", ha: "у моря",
      sub: "Столики от двух до двадцати персон. Скажите когда — мы зажжём свечи. Для больших компаний спрашивайте о полном зале.",
      info: [["Часы", "Ежедневно · 09:30 – 00:00"], ["Адрес", "Ереван, Армения"], ["Сервис", "Обслуживание 10%"]],
      name: "Имя", phone: "Телефон", guests: "гостей", occasion: "Повод или пожелания (необязательно)",
      submit: "Забронировать столик", thanks: "Мерси",
      thanksT: "Ваш запрос отправлен. Мы подтвердим бронирование сообщением.",
      again: "Ещё одно бронирование",
    },
    footer: {
      brand: "АЙВАЗОВСКИЙ", tag: "ИСКУССТВО · НАСЛЕДИЕ", addr: "Ереван, Армения", hrs: "Ежедневно · 09:30 – 00:00",
      links: [["Инстаграм", "https://instagram.com"], ["Бронь", "#reserve"], ["Меню", "#menu"]],
      copy: "Ресторан Айвазовский", motto: "где девятый вал встречает стол", svc: "Обслуживание 10%",
    },
  },

  hy: {
    nav: { concept: "Կոնցեպտ", menu: "Մենյու", gallery: "Պատկերասրահ", visit: "Հասցե", book: "Ամրագրել սեղան" },
    hero: {
      eyebrow: "Ծովանկարչություն · Հայկական սեղան · Երևան",
      h1a: "Ճաշեցեք իններորդ ալիքի", h1of: "", h1b: "կատարին",
      sub: "Հայկական սեղան՝ Այվազովսկու ծովի ռիթմով․ ավանդական խոհանոց, կրակ և մոմի լույս՝ խորխորատների դրամայում։",
      cta1: "Ամրագրել սեղան", cta2: "Բացահայտել մենյուն", scroll: "անցնել",
    },
    concept: {
      eyebrow: "Կոնցեպտը", h: "Նկարչի ծովը՝ ", ha: "ափսեում:",
      p1: "Հովհաննես Այվազովսկին իր կյանքը նվիրեց Սև ծովը լույսի վերածելուն։ Մենք փոխառում ենք նրա գունապնակը՝ փոթորկալից կանաչը, փրփուրը, ջրի վրայի վերջին արևը և ներարկում այն հայկական հյուրընկալության մեջ։",
      p2: "Խաղողի տերևներով փաթաթված սիգ, գառան խաշլամա բաց մանղալից, պրոսեկո՝ մոմի լույսի ներքո։ Ժառանգություն ամեն ափսեում, դրամա ամեն սրահում։",
      stats: [["Հիմնադրված", "Երևան"], ["Բաց է", "09:30 – 00:00"], ["Խոհանոց", "Հայկական"]],
    },
    menu: {
      eyebrow: "Մենյու", h: "Համի ", ha: "ալիքներ",
      sub: "Պահեք կուրսորը յուրաքանչյուր ուտեստի վրա՝ ալիքավորումը զգալու համար։ Վեց գլուխ՝ առավոտյան սեղանից մինչև վերջին քաղցրավենիքը, մատուցվում է 09:30-ից կեսգիշեր։",
      full: "Տեսնել ամբողջական մենյուն", view: "Դիտել ուտեստները",
      items: [
        { k: "Հեղինակային ափսեներ", t: "Հայկական սեղան", p: "2 000֏-ից", d: "Տոլմա խաղողի տերևներով, գառան խաշլամա, տավարի պուտուկ և օջախուրի՝ մենյուի սիրտը, ստեղծված կիսվելու համար։" },
        { k: "Առավոտյան", t: "Այվազովսկի նախաճաշ", p: "3 900֏", d: "Պոշե ձվեր, թեթևակի աղի դրած սաղմոն, կրեմ-պանիր թարխունով, սմբուկի խավիար և մեկ գավաթ պրոսեկո որպես նվեր։" },
        { k: "Խորքերից", t: "Ձուկ և թառափ", p: "5 000֏-ից", d: "Եփած սիգ խաղողի տերևներով, աղի կեղևով պատված սիգ և թառափի խորոված՝ ըստ կշռի։" },
        { k: "Խորոված · Մանղալ", t: "Բաց կրակի վրա", p: "1 800֏-ից", d: "Գառան, խոզի կողերի, տավարի փափկամսի և ջայլամի խորովածների տեսականի՝ ծուխ, կրակ և նուռ, ուղիղ մանղալից։" },
        { k: "Երեկոյան", t: "Մոմի լույս երկուսի համար", p: "", d: "Ռոմանտիկ հավաքածու երկուսի համար՝ ավանդական ուտեստներ, գինի և կակաչներ՝ նկարչի լույսի ներքո։" },
        { k: "Վերջում", t: "Քաղցրավենիք և փախլավա", p: "2 000֏-ից", d: "Գաթա, փախլավա մեղրով և ընկույզով, տատիկի չրերով քաղցրավենիք և «Այվազովսկի» աղանդեր։" },
      ],
    },
    gallery: { eyebrow: "Սրահից", h: "Մոմի լույս, կրակ և ", ha: "փրփուր" },
    reserve: {
      eyebrow: "Ամրագրումներ", h: "Զբաղեցրեք ձեր տեղը ", ha: "ծովի մոտ",
      sub: "Սեղաններ երկուսից քսան հոգու համար։ Ասեք մեզ, թե երբ, և մենք կվառենք մոմերը։ Ավելի մեծ խմբերի և միջոցառումների համար հարցրեք ամբողջական սրահի մասին։",
      info: [["Ժամեր", "Ամեն օր · 09:30 – 00:00"], ["Գտեք մեզ", "Երևան, Հայաստան"], ["Նշում", "Սպասարկման վճար 10%"]],
      name: "Անուն", phone: "Հեռախոս", guests: "հյուր", occasion: "Առիթ կամ խնդրանքներ (ոչ պարտադիր)",
      submit: "Հայցել սեղան", thanks: "Մերսի",
      thanksT: "Ձեր հայտն ընթացքի մեջ է։ Շուտով հաղորդագրությամբ կհաստատենք ձեր սեղանը։",
      again: "Ամրագրել նորից",
    },
    footer: {
      brand: "ԱՅՎԱԶՈՎՍԿԻ", tag: "ԱՐՎԵՍՏ · ԺԱՌԱՆԳՈՒԹՅՈՒՆ", addr: "Երևան, Հայաստան", hrs: "Ամեն օր · 09:30 – 00:00",
      links: [["Ինստագրամ", "https://instagram.com"], ["Ամրագրել", "#reserve"], ["Մենյու", "#menu"]],
      copy: "Այվազովսկի Ռեստորան", motto: "որտեղ իններորդ ալիքը հանդիպում է սեղանին", svc: "Սպասարկման վճար 10%",
    },
  },
};

const Ctx = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  return <Ctx.Provider value={{ lang, setLang, t: T[lang] }}>{children}</Ctx.Provider>;
}

export function useLanguage() {
  return useContext(Ctx);
}
