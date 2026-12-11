// Keep Dutch in the HTML so every page is readable without JavaScript.
(() => {
  const english = {
    "service.laadinfrastructuur.link": "Charge",
    "service.batterijopslag.link": "Store",
    "service.zonne-energie.link": "Generate",
    "service.laadinfrastructuur.name": "EV charging",
    "service.laadinfrastructuur.short": "From a home charger to a charging hub for your fleet.",
    "service.batterijopslag.name": "Battery storage",
    "service.batterijopslag.short": "Store your electricity and manage peaks in demand.",
    "service.zonne-energie.name": "Solar panels",
    "service.zonne-energie.short": "Turn your roof into a source of electricity.",
    "service.engineering.name": "Engineering",
    "service.engineering.short": "Technical design suited to your grid connection.",
    "service.schouwen.name": "Site survey",
    "service.schouwen.short": "We assess what is possible at your site.",
    "alt.overig-16": "Installers mounting solar panels on a tiled roof",
    "home.kicker": "Energy installations for homes and businesses",
    "home.head.first": "Power",
    "home.head.second": "that works.",
    "home.intro": "EV chargers, batteries and solar panels. Designed, connected and commissioned by Energo.",
    "closing.cta": "Discuss your project",
    "home.photo": "Solar installation on a tiled roof",
    "nav.solutions": "Solutions",
    "work.kicker": "Selected work",
    "work.title": "Energo at work.",
    "work.all": "View all projects",
    "alt.project-1-cover": "Open distribution cabinet next to outdoor switchgear",
    "work.switchgear": "Power distribution",
    "alt.overig-20": "Solar panels on a flat roof",
    "alt.overig-12": "Wall charger with a green light ring on a brick wall",
    "work.charge": "EV chargers",
    "expertise.kicker": "Our solutions",
    "expertise.first": "From plan",
    "expertise.second": "to power.",
    "expertise.body": "One team for the survey, design and installation.",
    "title.home": "Energo | Power that works",
    "description.home": "Energo designs and installs EV chargers, battery storage and solar panels for homes and businesses in the Netherlands.",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "skip": "Skip to content",
    "nav.main": "Main navigation",
    "nav.language": "Language",
    "nav.quote": "Request a quote",
    "closing.title": "Have a project in mind?",
    "closing.body": "Tell us what you want to get done.",
    "foot.area": "Energy installations across the Netherlands",
    "service.laadinfrastructuur.point0": "AC and DC charging points",
    "service.laadinfrastructuur.point1": "Dynamic load balancing",
    "service.laadinfrastructuur.point2": "From grid connection to management",
    "service.laadinfrastructuur.detail": "Charge your car at home or give staff and visitors a place to plug in. We size the installation to your grid connection and the number of vehicles.",
    "service.batterijopslag.point0": "Home batteries and commercial storage",
    "service.batterijopslag.point1": "Peak shaving and solar self-consumption",
    "service.batterijopslag.point2": "Integration with chargers and solar panels",
    "alt.overig-18": "White battery modules and inverter under a staircase",
    "service.batterijopslag.detail": "Use more of your solar power or cover peaks in demand. We choose a battery suited to your consumption, generation and available capacity.",
    "service.zonne-energie.point0": "For homes and businesses",
    "service.zonne-energie.point1": "Design, mounting and connection",
    "service.zonne-energie.point2": "Monitor your solar generation",
    "service.zonne-energie.detail": "Generate electricity for your home or business. We assess your roof and consumption and can plan for monitoring, storage and charging on solar power.",
    "service.engineering.point0": "Feasibility and system sizing",
    "service.engineering.point1": "Grid congestion and power management",
    "service.engineering.point2": "Detailed design and installation support",
    "alt.project-1-2": "Open distribution cabinet with red conduits during installation",
    "service.engineering.detail": "We assess your power needs and available grid capacity, then turn those findings into a technical design installers can work from.",
    "service.schouwen.point0": "Grid connection and distribution board",
    "service.schouwen.point1": "Positioning, cable routes and safety",
    "service.schouwen.point2": "Advice for planning the installation",
    "alt.overig-7": "Electrical distribution board with busbars and circuit protection",
    "service.schouwen.detail": "We inspect your existing connection, equipment and cable routes on site. You get a clear picture of what is needed to carry out the work safely.",
    "solutions.kicker": "Solutions",
    "solutions.title": "From design to installation.",
    "solutions.intro": "Solar, storage and charging that work together. Energo also handles design and site surveys.",
    "nav.services": "Services",
    "title.solutions": "Energo | Solutions",
    "description.solutions": "Explore Energo’s EV charging, battery storage, solar panels, engineering and site surveys.",
    "gallery.verdeelinrichting": "Power distribution",
    "gallery.zonnepanelen": "Solar panels",
    "gallery.laadpunten": "EV chargers",
    "gallery.batterijen": "Battery storage",
    "alt.project-1-cover-thumb": "Outdoor distribution cabinets",
    "caption.project-1-cover-thumb": "Outdoor distribution cabinets",
    "alt.project-1-1-thumb": "Close-up of the connected distribution cabinet",
    "caption.project-1-1-thumb": "Close-up of the connected distribution cabinet",
    "alt.project-1-2-thumb": "Distribution cabinet and conduits",
    "caption.project-1-2-thumb": "Distribution cabinet and conduits",
    "alt.project-1-3-thumb": "Outdoor cabinets on a concrete base",
    "caption.project-1-3-thumb": "Outdoor cabinets on a concrete base",
    "alt.project-1-4-thumb": "Foundation and conduit openings",
    "caption.project-1-4-thumb": "Foundation and conduit openings",
    "alt.overig-7-thumb": "Busbars and circuit protection in a distribution board",
    "caption.overig-7-thumb": "Busbars and circuit protection in a distribution board",
    "alt.overig-16-thumb": "Installers mounting solar panels",
    "caption.overig-16-thumb": "Installers mounting solar panels",
    "alt.overig-15-thumb": "Solar panels on a red tiled roof",
    "caption.overig-15-thumb": "Solar panels on a red tiled roof",
    "alt.overig-20-thumb": "Solar panels on a flat roof",
    "caption.overig-20-thumb": "Solar panels on a flat roof",
    "alt.overig-10-thumb": "Solar panels along the roof edge",
    "caption.overig-10-thumb": "Solar panels along the roof edge",
    "alt.overig-1-thumb": "Solar panels on a pitched roof",
    "caption.overig-1-thumb": "Solar panels on a pitched roof",
    "alt.overig-2-thumb": "Solar panels above a gutter",
    "caption.overig-2-thumb": "Solar panels above a gutter",
    "alt.overig-3-thumb": "Row of solar panels on a flat roof",
    "caption.overig-3-thumb": "Row of solar panels on a flat roof",
    "alt.overig-12-thumb": "EV charger with a green light ring",
    "caption.overig-12-thumb": "EV charger with a green light ring",
    "alt.overig-19-thumb": "Freestanding charger in a front garden",
    "caption.overig-19-thumb": "Freestanding charger in a front garden",
    "alt.overig-11-thumb": "Wall charger on timber cladding",
    "caption.overig-11-thumb": "Wall charger on timber cladding",
    "alt.overig-17-thumb": "Wall charger with a display",
    "caption.overig-17-thumb": "Wall charger with a display",
    "alt.overig-18-thumb": "Battery modules and inverter under a staircase",
    "caption.overig-18-thumb": "Battery modules and inverter under a staircase",
    "alt.overig-13-thumb": "Battery and inverter against a brick wall",
    "caption.overig-13-thumb": "Battery and inverter against a brick wall",
    "alt.overig-4-thumb": "Battery in a narrow utility room",
    "caption.overig-4-thumb": "Battery in a narrow utility room",
    "alt.overig-14-thumb": "Battery in a timber outbuilding",
    "caption.overig-14-thumb": "Battery in a timber outbuilding",
    "alt.overig-9-thumb": "Dark battery beside a masonry wall",
    "caption.overig-9-thumb": "Dark battery beside a masonry wall",
    "alt.overig-8-thumb": "Battery beside a timber fence",
    "caption.overig-8-thumb": "Battery beside a timber fence",
    "alt.overig-5-thumb": "Inverter above a white battery",
    "caption.overig-5-thumb": "Inverter above a white battery",
    "alt.overig-6-thumb": "Battery and inverter in a utility room",
    "caption.overig-6-thumb": "Battery and inverter in a utility room",
    "alt.overig-21-thumb": "Battery underneath cable trays",
    "caption.overig-21-thumb": "Battery underneath cable trays",
    "projects.kicker": "Projects",
    "projects.title": "A closer look.",
    "projects.intro": "From the rooftop to the distribution cabinet. Explore Energo installations and the details behind them.",
    "nav.categories": "Project categories",
    "gallery.dialog": "Project photo",
    "gallery.close": "Close",
    "gallery.prev": "Previous photo",
    "gallery.next": "Next photo",
    "title.projects": "Energo | Projects",
    "description.projects": "See Energo installations, including power distribution, solar panels, EV chargers and batteries.",
    "contact.kicker": "Contact",
    "contact.head.first": "Tell us about",
    "contact.head.second": "your project.",
    "contact.intro": "Planning an installation or looking for advice? Call or email us and we’ll look at what’s possible at your site.",
    "contact.call": "Call Energo",
    "contact.mail": "Email your enquiry",
    "contact.area": "For homeowners and businesses across the Netherlands.",
    "alt.overig-15": "Solar panels on a tiled roof under a blue sky",
    "contact.photo": "Residential solar installation",
    "title.contact": "Energo | Contact",
    "description.contact": "Discuss your energy project or request a quote. Call 06 1234 5678 or email info@energobv.com."
  };
  const fields = ['text', 'alt', 'aria-label', 'content'];
  const elements = fields.flatMap((field) =>
    Array.from(document.querySelectorAll(`[data-en-${field}]`), (element) => {
      const key = element.getAttribute(`data-en-${field}`);
      const dutch = field === 'text' ? element.textContent.trim() : element.getAttribute(field);
      return { element, field, key, dutch };
    })
  );
  const languageGroup = document.querySelector('.languages');
  const buttons = languageGroup.querySelectorAll('[data-language]');
  const contactEmail = document.querySelector('[data-contact-email]');

  function setLanguage(language) {
    document.documentElement.lang = language;
    for (const { element, field, key, dutch } of elements) {
      const value = language === 'en' ? (english[key] ?? dutch) : dutch;
      if (field === 'text') {
        element.textContent = value;
      } else {
        element.setAttribute(field, value);
      }
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
    if (contactEmail) {
      const subject = language === 'en' ? 'Energo - Project enquiry' : 'Energo - Projectaanvraag';
      contactEmail.href = `mailto:info@energobv.com?subject=${encodeURIComponent(subject)}`;
    }
    document.dispatchEvent(new Event('site:languagechange'));
  }

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem('lang');
  } catch {
    // Switching languages still works if browser storage is unavailable.
  }
  setLanguage(savedLanguage === 'en' ? 'en' : 'nl');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      setLanguage(language);
      try {
        localStorage.setItem('lang', language);
      } catch {
        // The current page already reflects the selected language.
      }
    });
  }
  languageGroup.hidden = false;
})();
