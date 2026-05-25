"use client";

import { useEffect, useMemo, useState } from "react";

type UnlockStatus = {
  unlocked: boolean;
  unlockAt: string;
  timezone: "Africa/Accra";
};

type MemoryItem = {
  type: "photo" | "video";
  src: string;
  title: string;
  caption: string;
};

type RevealContent = {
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

type LoadState = "loading" | "locked" | "revealed" | "error";

function formatCountdown(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Minutes", value: minutes },
    { label: "Seconds", value: seconds }
  ];
}

function MediaFrame({ memory }: { memory: MemoryItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="mediaFallback">
        <span>{memory.type === "video" ? "Video" : "Photo"} placeholder</span>
        <small>Add {memory.src.replace("/media/", "")} in public/media</small>
      </div>
    );
  }

  if (memory.type === "video") {
    return (
      <video className="memoryMedia" controls playsInline onError={() => setFailed(true)}>
        <source src={memory.src} type="video/mp4" />
      </video>
    );
  }

  return <img className="memoryMedia" src={memory.src} alt={memory.title} onError={() => setFailed(true)} />;
}

export default function BirthdayExperience() {
  const [status, setStatus] = useState<UnlockStatus | null>(null);
  const [content, setContent] = useState<RevealContent | null>(null);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;

    async function loadStatus() {
      try {
        const response = await fetch("/api/unlock-status", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Could not check unlock status");
        }

        const nextStatus = (await response.json()) as UnlockStatus;
        if (!active) {
          return;
        }

        setStatus(nextStatus);
        setLoadState(nextStatus.unlocked ? "revealed" : "locked");
      } catch {
        if (active) {
          setLoadState("error");
        }
      }
    }

    loadStatus();
    const poll = window.setInterval(loadStatus, 15000);

    return () => {
      active = false;
      window.clearInterval(poll);
    };
  }, []);

  useEffect(() => {
    if (loadState !== "revealed" || content) {
      return;
    }

    let active = true;

    async function loadReveal() {
      try {
        const response = await fetch("/api/reveal", { cache: "no-store" });
        if (!response.ok) {
          throw new Error("Reveal still sealed");
        }

        const nextContent = (await response.json()) as RevealContent;
        if (active) {
          setContent(nextContent);
        }
      } catch {
        if (active) {
          setLoadState("locked");
        }
      }
    }

    loadReveal();

    return () => {
      active = false;
    };
  }, [content, loadState]);

  const countdown = useMemo(() => {
    if (!status) {
      return [];
    }

    return formatCountdown(new Date(status.unlockAt).getTime() - now);
  }, [now, status]);

  if (loadState === "loading") {
    return (
      <main className="shell lockedShell">
        <section className="panel centered">
          <p className="eyebrow">Checking the seal</p>
          <h1>Preparing Dorothy's birthday gift...</h1>
        </section>
      </main>
    );
  }

  if (loadState === "error") {
    return (
      <main className="shell lockedShell">
        <section className="panel centered">
          <p className="eyebrow">One small pause</p>
          <h1>The gift is still safe.</h1>
          <p className="lede">Refresh in a moment so the countdown can reconnect.</p>
        </section>
      </main>
    );
  }

  if (loadState !== "revealed" || !content) {
    return (
      <main className="shell lockedShell">
        <section className="panel lockedPanel">
          <p className="eyebrow">For Oheema D</p>
          <h1>Bestie's birthday gift is sealed until midnight.</h1>
          <p className="lede">
            A little corner of the internet has been wrapped for Bestie. It opens at 12:00 AM,
            Africa/Accra time.
          </p>

          <div className="countdown" aria-label="Countdown to unlock">
            {countdown.map((item) => (
              <div className="timeBox" key={item.label}>
                <strong>{String(item.value).padStart(2, "0")}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="shell revealShell">
      <section className="hero">
        <p className="eyebrow">Unlocked for {content.hero.nickname}</p>
        <h1>{content.hero.title}</h1>
        <p className="lede">{content.hero.subtitle}</p>
      </section>

      <section className="letter">
        <p className="script">{content.letter.salutation}</p>
        {content.letter.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="signature">{content.letter.signature}</p>
      </section>

      <section className="memories" aria-label="Birthday memories">
        <div className="sectionHeader">
          <p className="eyebrow">Memory gallery</p>
          <h2>Moments worth keeping close</h2>
        </div>

        <div className="memoryGrid">
          {content.memories.map((memory, index) => (
            <article className={`memoryCard ${index === 0 ? "featureMemory" : ""}`} key={`${memory.type}-${memory.title}`}>
              <MediaFrame memory={memory} />
              <div className="memoryText">
                <h3>{memory.title}</h3>
                <p>{memory.caption}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="closing">
        <p>{content.closing}</p>
      </section>
    </main>
  );
}
