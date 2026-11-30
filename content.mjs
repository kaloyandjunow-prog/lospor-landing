/**
 * Landing page copy, per locale.
 *
 * Bulgarian is the default and is served at `/`; English is served at `/en/`.
 * Both are generated as static files at build time rather than switched in the
 * browser, because `_headers` sets `script-src 'none'` — there is no JavaScript
 * on this page at all, so the language switch has to be a real link between two
 * real URLs. That is also better for indexing than a client-side toggle.
 *
 * The copy is written for a clinician first (2026-11-30): plain words from the
 * work itself, verbs rather than nouns, one idea per sentence, polite "Вие" in
 * Bulgarian. It replaced copy that spoke of infrastructure, cohorts and
 * self-hosting. Before changing it, read it aloud: if a colleague would not say
 * it that way, rewrite it.
 *
 * The expansion "Large Open Source Perioperative Register" stays in English in
 * both locales: it is what the acronym LOSPOR stands for.
 */

export const EXPANSION = "Large Open Source Perioperative Register";

export const LOCALES = ["bg", "en"];
export const DEFAULT_LOCALE = "bg";

/** Where each locale is served from, relative to the site root. */
export const LOCALE_PATH = { bg: "/", en: "/en/" };

export const CONTENT = {
  bg: {
    htmlLang: "bg",
    dir: "ltr",
    title: "LOSPOR | Безплатна програма за анестезиологичния лист",
    description:
      "LOSPOR е безплатна програма за анестезиологичния лист: от прегледа преди операцията до събуждането. Работи на телефон и на компютър, дори без интернет.",
    ogDescription:
      "Безплатна програма за анестезиологичния лист. Работи на телефон и на компютър, дори без интернет.",
    skipToContent: "Към съдържанието",
    brandHome: "LOSPOR — начало",
    primaryNav: "Основна навигация",
    destinationsNav: "Връзки към LOSPOR",
    nav: {
      how: "Как работи",
      hospitals: "За болници",
      source: "Изходен код",
      signIn: "Вход",
    },
    languageSwitch: { label: "Език", to: "English", hint: "Switch to English" },
    hero: {
      eyebrow: "Анестезиология и интензивно лечение",
      title: "По-малко писане. Повече време за пациента.",
      summary:
        "LOSPOR е безплатна програма за анестезиологичния лист. Отбелязвате лекарства, течности и показатели с едно докосване, от прегледа преди операцията до събуждането.",
      where: "Работи на телефон и на компютър, дори без интернет.",
      openApp: "Отворете приложението",
      install: "Инсталирайте в болницата",
    },
    chart: {
      label:
        "Пример за анестезиологичен лист по време на операция: пулс, лекарства, течности и събития през пет минути и отметка за настоящия момент",
      lanes: ["Пулс", "Лекарства", "Течности", "Събития"],
      drug: "Пропофол",
      fluid: "Рингер 500 ml",
      events: ["Индукция", "Разрез"],
      now: "сега",
      caption: "Пример с измислени данни.",
    },
    factsLabel: "Накратко",
    facts: [
      { title: "Безплатно, с отворен код", body: "Без такси за лиценз. Кодът е публичен и всеки може да го провери." },
      { title: "Работи и без интернет", body: "Записвате и без връзка. Приложението изпраща всичко, щом връзката се върне." },
      { title: "Данните остават в болницата", body: "Програмата работи на сървър в самата болница, а не при външна фирма." },
      { title: "На български", body: "Цялото приложение е на български, а при нужда и на английски." },
    ],
    moments: {
      title: "От прегледа до събуждането",
      steps: [
        { when: "Преди", title: "Преглед преди операцията", body: "Възраст, тегло, алергии, дихателен път, ASA. Може да го попълвате на части, нищо не се губи." },
        { when: "По време", title: "Анестезиологичният лист", body: "Лекарства, течности, показатели и събития, подредени през пет минути. Едно докосване и записът е готов. Всичко за случая е на едно място." },
        { when: "След", title: "Събуждане и предаване", body: "Оценявате болката и състоянието и отбелязвате къде отива пациентът." },
      ],
    },
    forHospitals: {
      title: "За болници и изследователи",
      hospital: {
        title: "Искате LOSPOR във Вашата болница?",
        body: "Инсталира се на един сървър в самата болница. Вие решавате кой какво вижда и кой какво може да променя, а всяка промяна остава в историята на случая.",
        link: "Как се инсталира",
      },
      research: {
        title: "Одит и научни изследвания",
        body: "Ако болницата разреши, можете да използвате данните за одит и за научна работа.",
        link: "Данни за изследователи",
      },
    },
    footer: {
      tagline: EXPANSION,
      links: [
        { href: "https://app.lospor.org", text: "Уеб приложение" },
        { href: "https://pwa.lospor.org", text: "Приложение за телефон" },
        { href: "https://database.lospor.org", text: "База данни" },
        { href: "https://docs.lospor.org", text: "Документация" },
        { href: "https://api.lospor.org/openapi.json", text: "API (OpenAPI)" },
        { href: "https://github.com/kaloyandjunow-prog", text: "GitHub" },
      ],
      copyright: "&copy; 2026 LOSPOR &middot; Продукт на PeriOp Laboratories &middot; AGPL-3.0",
    },
  },

  en: {
    htmlLang: "en",
    dir: "ltr",
    title: "LOSPOR | Free software for the anaesthetic record",
    description:
      "LOSPOR is free software for the anaesthetic record, from the preoperative assessment to recovery. It works on a phone or a computer, even without internet.",
    ogDescription:
      "Free software for the anaesthetic record. It works on a phone or a computer, even without internet.",
    skipToContent: "Skip to content",
    brandHome: "LOSPOR home",
    primaryNav: "Primary navigation",
    destinationsNav: "LOSPOR destinations",
    nav: {
      how: "How it works",
      hospitals: "For hospitals",
      source: "Source code",
      signIn: "Sign in",
    },
    languageSwitch: { label: "Language", to: "Български", hint: "Превключи на български" },
    hero: {
      eyebrow: "Anaesthesiology and intensive care",
      title: "Less writing. More time for the patient.",
      summary:
        "LOSPOR is free software for the anaesthetic record. Chart drugs, fluids and vital signs with a single tap, from the preoperative assessment to recovery.",
      where: "It works on a phone or a computer, even without internet.",
      openApp: "Open the app",
      install: "Install it in your hospital",
    },
    chart: {
      label:
        "Example of an anaesthetic record during surgery: pulse, drugs, fluids and events in five-minute steps, with a marker for now",
      lanes: ["Pulse", "Drugs", "Fluids", "Events"],
      drug: "Propofol",
      fluid: "Ringer's 500 ml",
      events: ["Induction", "Incision"],
      now: "now",
      caption: "Example with made-up data.",
    },
    factsLabel: "In short",
    facts: [
      { title: "Free and open source", body: "No licence fees. The code is public, so anyone can check it." },
      { title: "Works without internet", body: "Keep charting when the connection drops. The app sends everything once it is back." },
      { title: "Your data stays in the hospital", body: "LOSPOR runs on a server inside the hospital, not with an outside company." },
      { title: "In Bulgarian and English", body: "The whole app is in Bulgarian, and in English when you need it." },
    ],
    moments: {
      title: "From assessment to recovery",
      steps: [
        { when: "Before", title: "Preoperative assessment", body: "Age, weight, allergies, airway, ASA. Fill it in bit by bit; nothing gets lost." },
        { when: "During", title: "The anaesthetic record", body: "Drugs, fluids, vital signs and events, laid out in five-minute steps. One tap and it is charted. Everything about the case in one place." },
        { when: "After", title: "Recovery and handover", body: "Score pain and condition, and note where the patient goes next." },
      ],
    },
    forHospitals: {
      title: "For hospitals and researchers",
      hospital: {
        title: "Want LOSPOR in your hospital?",
        body: "It installs on a single server inside the hospital. You decide who sees what and who can change what, and every change stays in the case history.",
        link: "How to install",
      },
      research: {
        title: "Audit and research",
        body: "With the hospital's permission, you can use the data for audit and research.",
        link: "Data for researchers",
      },
    },
    footer: {
      tagline: EXPANSION,
      links: [
        { href: "https://app.lospor.org", text: "Web app" },
        { href: "https://pwa.lospor.org", text: "Phone app" },
        { href: "https://database.lospor.org", text: "Database" },
        { href: "https://docs.lospor.org", text: "Documentation" },
        { href: "https://api.lospor.org/openapi.json", text: "API (OpenAPI)" },
        { href: "https://github.com/kaloyandjunow-prog", text: "GitHub" },
      ],
      copyright: "&copy; 2026 LOSPOR &middot; A PeriOp Laboratories product &middot; AGPL-3.0",
    },
  },
};
