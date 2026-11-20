export type Language = 'ca' | 'es' | 'en' | 'fr' | 'de' | 'it';

export type Theme = 'dark' | 'light';

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
  category?: string;
}

export interface AreaItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
  highlight: string;
  highlightIcon: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface StepItem {
  step: number;
  title: string;
  description: string;
  extra: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  tag: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Translations {
  common: {
    selectLanguage: string;
    languagesCount: string;
    lightMode: string;
    darkMode: string;
    closeMenu: string;
    openMenu: string;
    verified: string;
    currentPrefix?: string;
    appearance?: string;
    interestedService?: string;
  };
  nav: {
    services: string;
    airportTransfers: string;
    areas: string;
    whyRodaTaxi: string;
    howItWorks: string;
    reviews: string;
    faq: string;
    blog: string;
    airport: string;
    barrios: string;
    rates: string;
    languageSelect?: string;
    sixLanguages?: string;
    selectLanguage?: string;
    currentPrefix?: string;
    appearance?: string;
    lightMode?: string;
    darkMode?: string;
    followFacebook?: string;
  };
  actions: {
    callNow: string;
    callNowFull: string;
    callForTransfer: string;
    callShort: string;
    bookWhatsApp: string;
    whatsappDirect: string;
    askTaxiHere: string;
    requestOnWhatsApp: string;
  };
  bookingWidget: {
    pickup: string;
    pickupPlaceholder: string;
    dropoff: string;
    dropoffPlaceholder: string;
    when: string;
    now: string;
    reserve: string;
    passengers: string;
    passengersSelect: string;
    passengersPax: string;
    luggage: string;
    luggageSelect: string;
    luggageBag: string;
    luggageBags: string;
    dateTime: string;
    submitBtn: string;
    confirmationNote: string;
    useCurrentLocation: string;
    errorPickup: string;
    errorDropoff: string;
    errorDateTime: string;
    errorRequired: string;
    messageHeader: string;
    messagePickup: string;
    messageDropoff: string;
    messageTime: string;
    messagePax: string;
    messageLuggage: string;
    messageRequest: string;
    chooseDateTimeHelper?: string;
    openCalendarTitle?: string;
    quickSelect?: string;
    tomorrow?: string;
    bookingFixedFor?: string;
    change?: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    description: string;
    trust1: string;
    trust2: string;
    trust3: string;
    trust4: string;
    responseTime: string;
    badgeOfficial: string;
    badgeSub: string;
    phoneSupport: string;
    available247: string;
  };
  servicesSection: {
    tag: string;
    title: string;
    subtitle: string;
    badge: string;
    items: ServiceItem[];
    keyAreas: string;
    barriosBtn: string;
    coverageDesc?: string;
    t1t2Info?: string;
    neighborhoods?: string;
    customQuoteMsg?: string;
  };
  airportSection: {
    tag: string;
    title: string;
    description: string;
    imageAlt: string;
    badgeTitle: string;
    badgeSub: string;
    f1Title: string;
    f1Desc: string;
    f2Title: string;
    f2Desc: string;
    f3Title: string;
    f3Desc: string;
    specialPageLink: string;
    transferMsg?: string;
  };
  areasSection: {
    tag: string;
    title: string;
    subtitle: string;
    areas: AreaItem[];
    coordTitle: string;
    coordAddress: string;
    exploreBarriosLink: string;
    baseStationTitle: string;
    service24h: string;
    quickPickup: string;
    openGoogleMaps: string;
    gpsNote?: string;
    service24hWeekends?: string;
    fastPickup510?: string;
    howToGetThere?: string;
    facebookTitle?: string;
    baseWhatsAppMsg?: string;
  };
  whySection: {
    tag: string;
    title: string;
    subtitle: string;
    pillars: PillarItem[];
  };
  howSection: {
    tag: string;
    title: string;
    subtitle: string;
    steps: StepItem[];
  };
  reviewsSection: {
    tag: string;
    title: string;
    subtitle: string;
    score: string;
    platform: string;
    items: ReviewItem[];
    verified: string;
  };
  faqSection: {
    tag: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  blogPreview: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    viewAll: string;
    readArticle: string;
  };
  finalCta: {
    tag: string;
    title: string;
    description: string;
    immediateAttention: string;
    officialFacebook: string;
  };
  footer: {
    about: string;
    routesTitle: string;
    areasTitle: string;
    langTitle: string;
    langSub: string;
    rights: string;
    legalNotice: string;
    privacyPolicy: string;
    cookiePolicy: string;
    routesList: string[];
    areasList: string[];
    viewGoogleMaps: string;
    pagesTitle: string;
    barriosTitle: string;
    airportPage: string;
    barriosPage: string;
    ratesPage: string;
    blogPage: string;
  };
  blogPage: {
    home: string;
    backHome: string;
    backToBlog: string;
    share: string;
    linkCopied: string;
    relatedArticles: string;
    readArticle: string;
    allArticles: string;
    searchPlaceholder: string;
    noArticlesFound: string;
    resetFilters: string;
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    reserveWhatsApp: string;
    phone247: string;
    officialServiceBadge: string;
    readTimeMin: string;
    publishedOn: string;
    readCompleteArticle?: string;
    breadcrumbHome?: string;
    breadcrumbBlog?: string;
    catalogBadge?: string;
    catalogTitleStart?: string;
    catalogTitleHighlight?: string;
    catalogTitleEnd?: string;
    catalogDescription?: string;
    whatsappReserve?: string;
    phoneSupport?: string;
    backToHome?: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    callAria?: string;
    whatsappAria?: string;
  };
}
