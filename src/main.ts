import './styles.css';
import './redesign.css';
import './refinement.css';
import './premium.css';
import './experience.css';
import './journey.css';
import './polish.css';
import './responsive.css';
import './responsive-sections.css';
import './mobile-experience.css';
import './mobile-pricing.css';
import './mobile-disclosures.css';
import './mobile-density.css';
import './mobile-motion.css';
import './mobile-navigation.css';
import './mobile-scroll-steps.css';
import './mobile-editorial.css';
import './mobile-counters.css';
import './brand-scenes.css';
import './italy-lights.css';
import './desktop-service-scene.css';
import './revolut-revision.css';
import './pricing-revision.css';
import {
  createIcons,
  ArrowUpRight,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  Check,
  CircleCheck,
  Plus,
  Zap,
  Flame,
  Wifi,
  Smartphone,
  House,
  BatteryFull,
  Signal,
  ShieldCheck,
  TrendingDown,
  SlidersHorizontal,
  ChartNoAxesCombined,
  MessageCircle,
  Sparkles,
  ScanLine,
  FileText,
  BellRing,
  PlugZap,
  Star,
  Quote,
  Layers,
  Gem,
  Apple,
  Play,
  Lightbulb,
  Building2,
  ChevronRight,
  FilePenLine,
  Pause,
  Info,
} from 'lucide';
import { renderPage } from './components';
import { pages, type Audience } from './content/pages';
import { initItalyScene, initProductDemos } from './scroll-scenes';
import {
  initAudienceDrag,
  initServiceJourney,
  initButtonMaterials,
  initSectionNavigation,
} from './interactions';
import { initFaqMotion } from './faq-motion';
import { initMobileNavigation } from './mobile-navigation';
import { initMobileExperience } from './mobile-experience';
import { initMobilePricing } from './mobile-pricing';
import { initMobileDisclosures } from './mobile-disclosures';
import { initMobileProductHero } from './mobile-product-hero';
import { initMobileScrollSteps } from './mobile-scroll-steps';
import { initMobileCopy } from './mobile-copy';
import { initMobileReview } from './mobile-review';
import { initMobileCounters } from './mobile-counters';
import { sitePath } from './site-path';
import { initBrandIntro, initBusinessWaves } from './brand-scenes';
import { initItalyLights } from './italy-lights';
import { initDesktopServiceScene } from './desktop-service-scene';
import { initMetricCounters } from './metric-counters';

const audience: Audience = location.pathname
  .replace(/\/index\.html$/, '')
  .replace(/\/$/, '')
  .endsWith('/business')
  ? 'business'
  : 'private';
document.documentElement.dataset.audience = audience;
document
  .querySelector('meta[name="theme-color"]')
  ?.setAttribute('content', audience === 'business' ? '#181629' : '#ffffff');
try {
  const pending = JSON.parse(sessionStorage.getItem('billding-audience-transition') || 'null');
  sessionStorage.removeItem('billding-audience-transition');
  if (
    pending &&
    Date.now() - pending.at < 5000 &&
    pending.next === Number(audience === 'business')
  ) {
    document.documentElement.classList.add('audience-arriving');
    setTimeout(() => document.documentElement.classList.remove('audience-arriving'), 500);
  }
} catch {
  /* An unavailable session store leaves normal navigation intact. */
}
document.title = pages[audience].title;
document.querySelector('meta[property="og:title"]')?.setAttribute('content', pages[audience].title);
document
  .querySelector('meta[property="og:description"]')
  ?.setAttribute('content', pages[audience].description);
document
  .querySelector('meta[property="og:image"]')
  ?.setAttribute(
    'content',
    sitePath(audience === 'business' ? 'assets/share-business.jpg' : 'assets/share-private.jpg'),
  );
document.querySelector<HTMLDivElement>('#app')!.innerHTML = renderPage(audience);
createIcons({
  icons: {
    ArrowUpRight,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowLeftRight,
    Check,
    CircleCheck,
    Plus,
    Zap,
    Flame,
    Wifi,
    Smartphone,
    House,
    BatteryFull,
    Signal,
    ShieldCheck,
    TrendingDown,
    SlidersHorizontal,
    ChartNoAxesCombined,
    MessageCircle,
    Sparkles,
    ScanLine,
    FileText,
    BellRing,
    PlugZap,
    Star,
    Quote,
    Layers,
    Gem,
    Apple,
    Play,
    Lightbulb,
    Building2,
    ChevronRight,
    FilePenLine,
    Pause,
    Info,
  },
});

// Content stays readable without scroll-triggered reveal effects.
document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));

const header = document.querySelector<HTMLElement>('.site-header')!;
const hero = document.querySelector<HTMLElement>('.hero')!;
const headerObserver = new IntersectionObserver(
  ([entry]) => header.classList.toggle('over-light', !entry.isIntersecting),
  { rootMargin: '-80px 0px 0px 0px' },
);
headerObserver.observe(hero);

initMobileCopy(audience);
initMobileExperience();
initMobileProductHero();
initMobileCounters();
initMobileReview();
initFaqMotion();
initMobilePricing();
initMobileDisclosures();
initMobileNavigation();

initItalyScene();
initProductDemos();
initAudienceDrag(audience);
initServiceJourney();
initMobileScrollSteps();
initButtonMaterials();
initSectionNavigation();
initBusinessWaves();
initItalyLights();
initDesktopServiceScene();
initMetricCounters();

// Vendor motion modules are copied unchanged from the supplied skill.
void initBrandIntro().finally(() => {
  for (const moduleUrl of [sitePath('assets/motion/motion.js')]) {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = moduleUrl;
    document.head.append(script);
  }
});
