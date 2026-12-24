/** One original illustrated page; its story text lives in storyBubbles.ts. */
export interface StoryPage {
  src: string;
}

/**
 * Each title has its own pool of original pages in mixed art styles
 * (ink, watercolor, sumi-e, western comic, woodcut, oil, synthwave).
 * Chapters draw from their title's pool only, so stories never share art.
 */
export const STORY_PAGES: Record<string, StoryPage[]> = {
  'moonlit-blade': [
    { src: '/pages/page-01.jpg' },
    { src: '/pages/moonlit-blade/02.jpg' },
    { src: '/pages/moonlit-blade/03.jpg' },
    { src: '/pages/moonlit-blade/04.jpg' },
    { src: '/pages/moonlit-blade/05.jpg' },
    { src: '/pages/moonlit-blade/06.jpg' },
  ],
  'neon-requiem': [
    { src: '/pages/page-03.jpg' },
    { src: '/pages/neon-requiem/02.jpg' },
    { src: '/pages/neon-requiem/03.jpg' },
    { src: '/pages/neon-requiem/04.jpg' },
    { src: '/pages/neon-requiem/05.jpg' },
    { src: '/pages/neon-requiem/06.jpg' },
  ],
  'starbound-teahouse': [
    { src: '/pages/starbound-teahouse/01.jpg' },
    { src: '/pages/starbound-teahouse/02.jpg' },
    { src: '/pages/starbound-teahouse/03.jpg' },
    { src: '/pages/starbound-teahouse/04.jpg' },
    { src: '/pages/starbound-teahouse/05.jpg' },
    { src: '/pages/starbound-teahouse/06.jpg' },
  ],
  'crimson-orchard': [
    { src: '/pages/crimson-orchard/01.jpg' },
    { src: '/pages/crimson-orchard/02.jpg' },
    { src: '/pages/crimson-orchard/03.jpg' },
    { src: '/pages/crimson-orchard/04.jpg' },
    { src: '/pages/crimson-orchard/05.jpg' },
    { src: '/pages/crimson-orchard/06.jpg' },
  ],
  'ashen-crown': [
    { src: '/pages/ashen-crown/01.jpg' },
    { src: '/pages/ashen-crown/02.jpg' },
    { src: '/pages/ashen-crown/03.jpg' },
    { src: '/pages/page-02.jpg' },
    { src: '/pages/ashen-crown/04.jpg' },
    { src: '/pages/ashen-crown/05.jpg' },
  ],
  'echo-protocol': [
    { src: '/pages/echo-protocol/01.jpg' },
    { src: '/pages/echo-protocol/02.jpg' },
    { src: '/pages/echo-protocol/03.jpg' },
    { src: '/pages/echo-protocol/04.jpg' },
    { src: '/pages/echo-protocol/05.jpg' },
    { src: '/pages/echo-protocol/06.jpg' },
  ],
  'lantern-alley': [
    { src: '/pages/lantern-alley/01.jpg' },
    { src: '/pages/lantern-alley/02.jpg' },
    { src: '/pages/lantern-alley/03.jpg' },
    { src: '/pages/lantern-alley/04.jpg' },
    { src: '/pages/lantern-alley/05.jpg' },
    { src: '/pages/lantern-alley/06.jpg' },
  ],
  'iron-petal': [
    { src: '/pages/iron-petal/01.jpg' },
    { src: '/pages/iron-petal/02.jpg' },
    { src: '/pages/iron-petal/03.jpg' },
    { src: '/pages/iron-petal/04.jpg' },
    { src: '/pages/iron-petal/05.jpg' },
  ],
};
