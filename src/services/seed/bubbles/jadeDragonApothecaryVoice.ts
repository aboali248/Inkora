import type { RawVoiceEntry, SpeakerProfile } from '../storyVoices';

export type JadeDragonApothecarySpeakerId = 'narrator' | 'meilin' | 'storyteller' | 'maker' | 'child';

export const JADE_DRAGON_APOTHECARY_SPEAKERS: Record<JadeDragonApothecarySpeakerId, SpeakerProfile> = {
  narrator: { id: 'narrator', name: { en: 'Narrator', ar: 'الراوي' }, color: '#94A3B8' },
  meilin: { id: 'meilin', name: { en: 'Mei-Lin', ar: 'مي لين' }, color: '#34D399' },
  storyteller: { id: 'storyteller', name: { en: 'Storyteller', ar: 'الراوي العجوز' }, color: '#F59E0B' },
  maker: { id: 'maker', name: { en: 'Lantern Maker', ar: 'صانع الفوانيس' }, color: '#38BDF8' },
  child: { id: 'child', name: { en: 'Village Child', ar: 'طفل القرية' }, color: '#F472B6' },
};

const AUDIO_BASE = '/stories/jade-dragon-apothecary/audio';
const entry = (speaker: JadeDragonApothecarySpeakerId, id: string): RawVoiceEntry<JadeDragonApothecarySpeakerId> => ({
  speaker,
  ar: `${AUDIO_BASE}/ar/${id}.mp3`,
  en: `${AUDIO_BASE}/en/${id}.mp3`,
});

export const JADE_DRAGON_APOTHECARY_VOICE_MAP: Record<string, RawVoiceEntry<JadeDragonApothecarySpeakerId>[]> = {
  '/stories/jade-dragon-apothecary/images/01.webp': [
    entry('narrator', '01-0'),
    entry('meilin', '01-1'),
    entry('meilin', '01-2'),
    entry('storyteller', '01-3'),
    entry('meilin', '01-4'),
    entry('meilin', '01-5'),
  ],
  '/stories/jade-dragon-apothecary/images/02.webp': [
    entry('narrator', '02-0'),
    entry('meilin', '02-1'),
    entry('narrator', '02-2'),
    entry('meilin', '02-3'),
    entry('meilin', '02-4'),
    entry('meilin', '02-5'),
  ],
  '/stories/jade-dragon-apothecary/images/03.webp': [
    entry('narrator', '03-0'),
    entry('meilin', '03-1'),
    entry('narrator', '03-2'),
    entry('meilin', '03-3'),
    entry('storyteller', '03-4'),
    entry('narrator', '03-5'),
  ],
  '/stories/jade-dragon-apothecary/images/04.webp': [
    entry('narrator', '04-0'),
    entry('storyteller', '04-1'),
    entry('meilin', '04-2'),
    entry('child', '04-3'),
    entry('narrator', '04-4'),
  ],
  '/stories/jade-dragon-apothecary/images/05.webp': [
    entry('narrator', '05-0'),
    entry('maker', '05-1'),
    entry('narrator', '05-2'),
    entry('maker', '05-3'),
    entry('meilin', '05-4'),
    entry('meilin', '05-5'),
  ],
  '/stories/jade-dragon-apothecary/images/06.webp': [
    entry('narrator', '06-0'),
    entry('meilin', '06-1'),
    entry('narrator', '06-2'),
    entry('meilin', '06-3'),
    entry('meilin', '06-4'),
  ],
  '/stories/jade-dragon-apothecary/images/07.webp': [
    entry('narrator', '07-0'),
    entry('meilin', '07-1'),
    entry('meilin', '07-2'),
    entry('maker', '07-3'),
    entry('maker', '07-4'),
    entry('narrator', '07-5'),
  ],
  '/stories/jade-dragon-apothecary/images/08.webp': [
    entry('narrator', '08-0'),
    entry('maker', '08-1'),
    entry('narrator', '08-2'),
    entry('maker', '08-3'),
    entry('meilin', '08-4'),
    entry('narrator', '08-5'),
  ],
  '/stories/jade-dragon-apothecary/images/09.webp': [
    entry('narrator', '09-0'),
    entry('meilin', '09-1'),
    entry('maker', '09-2'),
    entry('narrator', '09-3'),
    entry('child', '09-4'),
    entry('narrator', '09-5'),
  ],
  '/stories/jade-dragon-apothecary/images/10.webp': [
    entry('narrator', '10-0'),
    entry('meilin', '10-1'),
    entry('meilin', '10-2'),
    entry('meilin', '10-3'),
    entry('narrator', '10-4'),
  ],
  '/stories/jade-dragon-apothecary/images/11.webp': [
    entry('narrator', '11-0'),
    entry('storyteller', '11-1'),
    entry('meilin', '11-2'),
    entry('narrator', '11-3'),
    entry('meilin', '11-4'),
    entry('meilin', '11-5'),
  ],
  '/stories/jade-dragon-apothecary/images/12.webp': [
    entry('narrator', '12-0'),
    entry('meilin', '12-1'),
    entry('narrator', '12-2'),
    entry('meilin', '12-3'),
    entry('meilin', '12-4'),
    entry('narrator', '12-5'),
  ],
  '/stories/jade-dragon-apothecary/images/13.webp': [
    entry('narrator', '13-0'),
    entry('meilin', '13-1'),
    entry('meilin', '13-2'),
    entry('narrator', '13-3'),
    entry('meilin', '13-4'),
    entry('narrator', '13-5'),
  ],
  '/stories/jade-dragon-apothecary/images/14.webp': [
    entry('narrator', '14-0'),
    entry('meilin', '14-1'),
    entry('meilin', '14-2'),
    entry('narrator', '14-3'),
    entry('storyteller', '14-4'),
    entry('narrator', '14-5'),
  ],
  '/stories/jade-dragon-apothecary/images/15.webp': [
    entry('narrator', '15-0'),
    entry('maker', '15-1'),
    entry('meilin', '15-2'),
    entry('meilin', '15-3'),
    entry('narrator', '15-4'),
  ],
};
