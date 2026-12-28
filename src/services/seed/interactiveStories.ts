import type { Localized } from '@/types/common';
import { loadJson, saveJson } from '@/services/storage';

export type ChoiceIconKind = 'tunnel' | 'shield' | 'flame' | 'key' | 'compass' | 'sparkles';

export interface StoryChoiceOption {
  id: string;
  label: Localized;
  hint: Localized;
  targetPage: string;
  icon: ChoiceIconKind;
}

export interface StoryEndingDef {
  id: string;
  number: 1 | 2 | 3;
  title: Localized;
  subtitle: Localized;
  badgeColor: string;
  secret?: boolean;
}

export interface InteractivePageNode {
  page: string;
  /** Linear continuation when this page is not a decision or ending. */
  next?: string;
  /** Decision prompt displayed when `choices` is present. */
  prompt?: Localized;
  choices?: StoryChoiceOption[];
  /** Present when this page concludes one of the story's endings. */
  ending?: StoryEndingDef;
}

export interface InteractiveStoryDef {
  mangaId: string;
  startPage: string;
  endings: StoryEndingDef[];
  nodes: Record<string, InteractivePageNode>;
}

const GTL_BASE = '/stories/gate-of-three-lanterns/images';
const gtl = (n: string) => `${GTL_BASE}/${n}.webp`;

export const GATE_OF_THREE_LANTERNS_ENDINGS: StoryEndingDef[] = [
  {
    id: 'dawn-beacon',
    number: 1,
    title: { en: 'Dawn of the Sky-Beacon', ar: 'فجر المنارة السماوية' },
    subtitle: {
      en: 'You raced up the minaret and relit Bab Zuweila before sunrise.',
      ar: 'صعدتما المئذنة قبل الفجر وأشعلتما منارة باب زويلة لتضيء القاهرة القديمة.',
    },
    badgeColor: '#F59E0B',
  },
  {
    id: 'gate-heir',
    number: 2,
    title: { en: 'Heir of the Gate Key', ar: 'وريث مفتاح البوابة' },
    subtitle: {
      en: 'You passed the Sentinel’s ancient clockwork trial with honor and skill.',
      ar: 'اجتزتما اختبار القفل الميكانيكي العتيق بشجاعة ومهارة ونلتما مفتاح النجوم.',
    },
    badgeColor: '#38BDF8',
  },
  {
    id: 'three-lanterns-pact',
    number: 3,
    title: { en: 'Pact of the Three Lanterns', ar: 'ميثاق الفوانيس الثلاثة' },
    subtitle: {
      en: 'Secret Ending — You freed Noor the Lantern Spirit and united all three lights over Cairo.',
      ar: 'النهاية السرية — حرّرتما روح الفانوس «نور» ووحّدتما الفوانيس الثلاثة فوق سماء القاهرة.',
    },
    badgeColor: '#34D399',
    secret: true,
  },
];

export const INTERACTIVE_STORIES: Record<string, InteractiveStoryDef> = {
  'gate-of-three-lanterns': {
    mangaId: 'gate-of-three-lanterns',
    startPage: gtl('01'),
    endings: GATE_OF_THREE_LANTERNS_ENDINGS,
    nodes: {
      [gtl('01')]: { page: gtl('01'), next: gtl('02') },
      [gtl('02')]: { page: gtl('02'), next: gtl('03') },
      [gtl('03')]: {
        page: gtl('03'),
        prompt: {
          en: 'How will Kareem & Salma cross Bab Zuweila tonight?',
          ar: 'كيف سيعبر كريم وسلمى بوابة باب زويلة الليلة؟',
        },
        choices: [
          {
            id: 'secret-tunnel',
            label: { en: 'Slip into the glowing secret tunnel', ar: 'تسلّل عبر النفق السري المضيء' },
            hint: {
              en: 'Follow the cyan fireflies beneath the stone arches',
              ar: 'اتبع اليراعات الفيروزية أسفل أقواس الحجر العتيقة',
            },
            targetPage: gtl('04'),
            icon: 'tunnel',
          },
          {
            id: 'confront-sentinel',
            label: { en: 'Step forward and face the Gate Sentinel', ar: 'تقدّم وواجه حارس البوابة وجهاً لوجه' },
            hint: {
              en: 'Walk into the moonlit courtyard with honesty and courage',
              ar: 'اخرج إلى ساحة القمر بجرأة وصدق لمواجهة الحارس',
            },
            targetPage: gtl('08'),
            icon: 'shield',
          },
        ],
      },
      // Branch A: Secret Tunnel
      [gtl('04')]: { page: gtl('04'), next: gtl('05') },
      [gtl('05')]: {
        page: gtl('05'),
        prompt: {
          en: 'Dawn is minutes away—what will you choose inside the vault?',
          ar: 'لم يبقَ على الفجر سوى دقائق… ماذا ستختار داخل القبو السري؟',
        },
        choices: [
          {
            id: 'take-sun-lens',
            label: { en: 'Take the Sun-Lens & race to the minaret', ar: 'احمل عدسة الشمس واصعد للمئذنة فوراً' },
            hint: {
              en: 'Relight the Great Beacon before sunrise touches Cairo',
              ar: 'أشعل المنارة الكبرى قبل أن تلامس الشمس قباب القاهرة',
            },
            targetPage: gtl('06'),
            icon: 'flame',
          },
          {
            id: 'free-noor',
            label: { en: 'Unlock the cage & free the Lantern Spirit', ar: 'افتح القفص وحرّر روح الفانوس أولاً' },
            hint: {
              en: 'Risk being late to rescue tiny shivering Noor',
              ar: 'خاطر بالتأخير لإنقاذ الروح الصغيرة المرتجفة «نور»',
            },
            targetPage: gtl('11'),
            icon: 'sparkles',
          },
        ],
      },
      [gtl('06')]: { page: gtl('06'), next: gtl('07') },
      [gtl('07')]: { page: gtl('07'), ending: GATE_OF_THREE_LANTERNS_ENDINGS[0] },
      // Branch B: Confront Sentinel
      [gtl('08')]: { page: gtl('08'), next: gtl('09') },
      [gtl('09')]: {
        page: gtl('09'),
        prompt: {
          en: 'The Sentinel lowers his halberd—how do you answer his test?',
          ar: 'خفض الحارس رمحه النحاسي… كيف ستجيب على اختباره؟',
        },
        choices: [
          {
            id: 'clockwork-trial',
            label: { en: 'Accept the ancient clockwork lock trial', ar: 'اقبل اختبار القفل الميكانيكي العتيق' },
            hint: {
              en: 'Prove Kareem’s craftsmanship on the star-gears',
              ar: 'أثبت براعة كريم في فك تروس النجوم النحاسية',
            },
            targetPage: gtl('10'),
            icon: 'key',
          },
          {
            id: 'ask-sentinel-truth',
            label: { en: 'Ask what secret makes his lantern dim', ar: 'اسأله عن السر الذي يُضعف ضوء فانوسه' },
            hint: {
              en: 'Look past the silver armor to the sorrow in his eyes',
              ar: 'تأمّل الحزن في عيني الحارس واكشف السر الخفي خلف البوابة',
            },
            targetPage: gtl('11'),
            icon: 'compass',
          },
        ],
      },
      [gtl('10')]: { page: gtl('10'), ending: GATE_OF_THREE_LANTERNS_ENDINGS[1] },
      // Shared Secret Branch -> Ending 3
      [gtl('11')]: { page: gtl('11'), next: gtl('12') },
      [gtl('12')]: { page: gtl('12'), ending: GATE_OF_THREE_LANTERNS_ENDINGS[2] },
    },
  },
};

export function getInteractiveStory(mangaId: string): InteractiveStoryDef | null {
  return INTERACTIVE_STORIES[mangaId] ?? null;
}

export function isInteractiveStory(mangaId: string): boolean {
  return Boolean(INTERACTIVE_STORIES[mangaId]);
}

export interface ResolvedInteractivePath {
  /** Ordered page URLs along the reader's chosen decisions, stopping at the first pending choice. */
  pages: string[];
  /** Pending decision at the end of `pages` (if the reader hasn't picked yet). */
  pendingDecision: InteractivePageNode | null;
  /** Ending reached at the end of `pages` (if complete). */
  reachedEnding: StoryEndingDef | null;
  /** Map of decision pageSrc -> chosen option id for pages included in this path. */
  activeDecisions: Array<{ page: string; pageIndex: number; choiceId: string }>;
}

export function resolveInteractivePath(
  def: InteractiveStoryDef,
  choices: Record<string, string>,
): ResolvedInteractivePath {
  const pages: string[] = [];
  const activeDecisions: Array<{ page: string; pageIndex: number; choiceId: string }> = [];
  const visited = new Set<string>();
  let cur: string | undefined = def.startPage;

  while (cur && !visited.has(cur)) {
    visited.add(cur);
    const node: InteractivePageNode | undefined = def.nodes[cur];
    if (!node) break;
    const pageIndex = pages.length;
    pages.push(node.page);

    if (node.ending) {
      return { pages, pendingDecision: null, reachedEnding: node.ending, activeDecisions };
    }
    if (node.choices && node.choices.length > 0) {
      const pickedId: string | undefined = choices[node.page];
      const picked: StoryChoiceOption | undefined = node.choices.find((c) => c.id === pickedId);
      if (!picked) {
        return { pages, pendingDecision: node, reachedEnding: null, activeDecisions };
      }
      activeDecisions.push({ page: node.page, pageIndex, choiceId: picked.id });
      cur = picked.targetPage;
      continue;
    }
    cur = node.next;
  }

  return { pages, pendingDecision: null, reachedEnding: null, activeDecisions };
}

const endingsKey = (mangaId: string) => `endings:${mangaId}`;
const choicesKey = (mangaId: string) => `choices:${mangaId}`;

export function loadUnlockedEndings(mangaId: string): string[] {
  return loadJson<string[]>(endingsKey(mangaId), []);
}

export function unlockStoryEnding(mangaId: string, endingId: string): string[] {
  const current = loadUnlockedEndings(mangaId);
  if (current.includes(endingId)) return current;
  const next = [...current, endingId];
  saveJson(endingsKey(mangaId), next);
  return next;
}

export function loadSavedChoices(mangaId: string): Record<string, string> {
  return loadJson<Record<string, string>>(choicesKey(mangaId), {});
}

export function saveStoryChoices(mangaId: string, choices: Record<string, string>): void {
  saveJson(choicesKey(mangaId), choices);
}
