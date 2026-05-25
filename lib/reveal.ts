import { isUnlockedAt, resolveUnlockAt } from "./unlock";

export type MemoryItem = {
  type: "photo" | "video";
  src: string;
  title: string;
  caption: string;
};

export type RevealContent = {
  hero: {
    title: string;
    nickname: string;
    subtitle: string;
  };
  letter: {
    salutation: string;
    paragraphs: string[];
    signature: string;
  };
  memories: MemoryItem[];
  closing: string;
};

const revealContent: RevealContent = {
  hero: {
    title: "Happy Birthday, Bestie",
    nickname: "Oheema D",
    subtitle: "A sealed little corner of the internet, made with love for your birthday."
  },
  letter: {
    salutation: "Dear Bestie,",
    paragraphs: [
      "Today is yours, and I wanted the first minutes of it to feel a little magical.",
      "You are the kind of friend who makes ordinary days feel lighter, funnier, and easier to carry. I hope this small digital gift reminds you how deeply loved and celebrated you are.",
      "May this new year bring you soft mornings, loud laughter, answered prayers, beautiful surprises, and the kind of joy that stays."
    ],
    signature: "With love, from your bestie"
  },
  memories: [
    {
      type: "photo",
      src: "/media/oheema-d-01.jpg",
      title: "A favorite smile",
      caption: "The kind of smile that makes the whole day softer."
    },
    {
      type: "photo",
      src: "/media/oheema-d-02.jpg",
      title: "Oheema D glow",
      caption: "A little reminder that today is for celebrating you properly."
    },
    {
      type: "photo",
      src: "/media/oheema-d-03.jpg",
      title: "Beautifully you",
      caption: "One of those moments that deserves to stay close."
    },
    {
      type: "photo",
      src: "/media/oheema-d-04.jpg",
      title: "Birthday queen",
      caption: "Grace, joy, and queen energy in one frame."
    },
    {
      type: "photo",
      src: "/media/oheema-d-05.jpg",
      title: "Golden hour energy",
      caption: "The kind of picture that deserves the spotlight."
    },
    {
      type: "photo",
      src: "/media/oheema-d-06.jpg",
      title: "A sweet little moment",
      caption: "Proof that even the simple memories matter."
    },
    {
      type: "photo",
      src: "/media/oheema-d-07.jpg",
      title: "Main character glow",
      caption: "Soft, beautiful, and completely Bestie."
    },
    {
      type: "photo",
      src: "/media/oheema-d-08.jpg",
      title: "Joy kept close",
      caption: "A memory with the kind of warmth you can feel."
    },
    {
      type: "photo",
      src: "/media/oheema-d-09.jpg",
      title: "Always worth celebrating",
      caption: "Because Oheema D deserves every good thing."
    },
    {
      type: "video",
      src: "/media/oheema-d-video.mp4",
      title: "One for the replay",
      caption: "A moving little memory for the birthday girl."
    }
  ],
  closing: "Happy birthday, Oheema D. You are loved, today and always."
};

export function getRevealContentForTime(
  now = new Date(),
  unlockAt = resolveUnlockAt()
): RevealContent | null {
  if (!isUnlockedAt(now, unlockAt)) {
    return null;
  }

  return revealContent;
}
