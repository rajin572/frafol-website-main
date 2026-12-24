// SEO title + meta description of every fixed public page, in one place for the client's review.
// Home, photography, videography, marketplace, forums and workshops: texts from the SEO team's
// "Meta Information" sheet. The other descriptions still need the client's review (copy: seo/meta-texts.md).
import type { Metadata } from "next";
import { pageMetadata } from "./site";

export const PAGE_SEO = {
  home: {
    path: "/",
    title: "Fotograf a kameraman na Slovensku | Frafol",
    description:
      "Hľadáte fotografa alebo kameramana na svadbu, rodinné fotenie, portrét či firemné video? Prezrite si portfóliá tvorcov z celého Slovenska a objednajte si ich.",
  },
  photography: {
    path: "/photography",
    title: "Fotograf na Slovensku – svadba, rodina, portrét | Frafol",
    description:
      "Nájdite fotografa na Slovensku na svadbu, rodinné a detské fotenie, portréty, produkty či eventy. Prezrite si portfóliá a ceny tvorcov a objednajte si fotenie.",
  },
  videography: {
    path: "/videography",
    title: "Kameraman na Slovensku – svadobné a firemné video | Frafol",
    description:
      "Nájdite kameramana na Slovensku na svadobné video, záznam podujatia, reklamu či video na sociálne siete. Porovnajte portfóliá a ceny a objednajte si natáčanie.",
  },
  marketplace: {
    path: "/marketplace",
    title: "Foto bazár – fotoaparáty, objektívy, videotechnika | Frafol",
    description:
      "Foto bazár pre fotografov a kameramanov. Prezrite si ponuky fotoaparátov, objektívov, audiotechniky a príslušenstva a kúpte techniku priamo od tvorcov.",
  },
  workshops: {
    path: "/workshops",
    title: "Fotografické kurzy a video workshopy | Frafol",
    description:
      "Rozvíjajte svoje zručnosti vo fotografovaní a natáčaní. Objavte praktické fotografické kurzy a video workshopy vedené fotografmi a kameramanmi z praxe.",
  },
  forums: {
    path: "/forums",
    title: "Fórum pre fotografov a kameramanov | Frafol",
    description:
      "Diskutujte o fotografovaní, natáčaní, fototechnike a pracovných skúsenostiach. Pýtajte sa, zdieľajte rady a učte sa od fotografov a kameramanov zo Slovenska.",
  },
  aboutUs: {
    path: "/about-us",
    title: "O nás – Spoznajte Frafol",
    description:
      "Frafol je slovenská platforma, ktorá spája fotografov a kameramanov s klientmi. Spoznajte náš príbeh, víziu a to, ako pomáhame tvorcom aj klientom.",
  },
  contactUs: {
    path: "/contact-us",
    title: "Kontakt – Kontaktujte Frafol",
    description:
      "Kontaktujte tím Frafol (FRAFOL s.r.o., Žilina). Napíšte nám na cvak@frafol.sk alebo zavolajte na 0917 174 707, radi vám pomôžeme.",
  },
  howItWorks: {
    path: "/how-it-works",
    title: "Ako funguje Frafol pre fotografov a kameramanov",
    description:
      "Zistite, ako na Frafol získať nových klientov: registrácia, profil a portfólio, balíky služieb, prijímanie objednávok a vyplácanie platieb.",
  },
  howOrderingWorks: {
    path: "/how-ordering-works",
    title: "Ako objednať fotografa alebo kameramana | Frafol",
    description:
      "Ako si na Frafol objednať fotenie alebo natáčanie: výber tvorcu, balík alebo nezáväzná požiadavka, bezpečná platba vopred a dodanie fotografií či videa.",
  },
  searchAlgorithm: {
    path: "/search-algorithm",
    title: "Ako funguje vyhľadávanie tvorcov | Frafol",
    description:
      "Ako Frafol zoraďuje fotografov a kameramanov vo výsledkoch vyhľadávania a čo ovplyvňuje poradie profilov.",
  },
  helpfulDocuments: {
    path: "/helpful-documents",
    title: "Užitočné dokumenty | Frafol",
    description:
      "Stiahnite si užitočné šablóny a právne dokumenty pre vaše fotografické a video projekty",
  },
  termsOfService: {
    path: "/terms-of-service",
    title: "Všeobecné obchodné podmienky Zmluvné vzťahy | Frafol",
    description:
      "Všeobecné obchodné podmienky platformy Frafol, ktoré upravujú zmluvné vzťahy medzi klientmi, fotografmi, kameramanmi a prevádzkovateľom FRAFOL s.r.o.",
  },
  termsOfServiceMarketplace: {
    path: "/terms-of-service-marketplace",
    title: "Obchodné podmienky online trh | Frafol",
    description:
      "Obchodné podmienky bazára Frafol pre nákup a predaj foto a video techniky medzi používateľmi platformy.",
  },
  dataProtection: {
    path: "/data-protection",
    title: "Ochrana osobných údajov | Frafol",
    description:
      "Ako FRAFOL s.r.o. spracúva a chráni osobné údaje používateľov platformy Frafol v súlade s GDPR.",
  },
  websiteFunctionality: {
    path: "/website-functionality-compatibility",
    title: "Funkčnosť a kompatibilita webu | Frafol",
    description:
      "Informácie o fungovaní platformy Frafol a o podporovaných prehliadačoch a zariadeniach.",
  },
  digitalServicesAct: {
    path: "/digital-services-act",
    title: "Informácie v zmysle Aktu o digitálnych službách | Frafol",
    description:
      "Informácie platformy Frafol v zmysle Aktu o digitálnych službách (DSA).",
  },
  cookiePolicy: {
    path: "/cookie-policy",
    title: "Zásady používania cookies | Frafol",
    description:
      "Ako platforma Frafol používa súbory cookies a ako môžete ich používanie nastaviť.",
  },
} as const;

export type PageSeoKey = keyof typeof PAGE_SEO;

export const staticPageMetadata = (key: PageSeoKey): Metadata => pageMetadata(PAGE_SEO[key]);
