import Image from "next/image";
import { ArrowRight, ArrowUpRight, FileText, FlaskConical, Mail, Network, PenLine, Route, Send, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { Tile } from "@/components/Tile";
import { SeoulClock } from "@/components/SeoulClock";
import { ThemeToggle } from "@/components/ThemeToggle";
import { HashModal } from "@/components/HashModal";
import { StoryTimeline } from "@/components/StoryTimeline";
import { LangToggle } from "@/components/LangToggle";
import { T } from "@/components/T";
import { ProjectsCover } from "@/components/ProjectsCover";
import { DrawOnView } from "@/components/DrawOnView";
import { AskChat, AskTrigger } from "@/components/chat";
import { WorkGallery } from "@/components/projects/WorkGallery";
import { CareerTimeline, CareerTimelineEyebrow } from "@/components/CareerTimeline";
import { withBase } from "@/lib/base";

const eyebrow = "text-[11px] font-semibold tracking-[0.22em] uppercase";
const display = "font-extrabold tracking-tight leading-[0.92]";

// Cover slideshow order: start with the configured cover, then the rest.
const coverImages = [
  site.projects.cover,
  ...site.projects.list.map((p) => p.image).filter((src) => src !== site.projects.cover),
].map(withBase);

export default function Home() {
  return (
    <main className="safe-x mx-auto max-w-[1400px] pb-10 pt-20 md:pt-24">
      {/* Phones: scrolls away with the page so it never sits on top of a tile. */}
      <div data-modal-background className="safe-corner absolute z-50 flex gap-2 md:fixed">
        <LangToggle />
        <ThemeToggle />
      </div>

      <div data-modal-background className="bento grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 md:gap-5">
        {/* ── Row 1 ─────────────────────────────────────────── */}

        {/* Name + one-liner — no card, type sits straight on the page */}
        <Tile plain index={0} className="md:col-span-2 lg:col-span-6 lg:min-h-[240px] flex items-stretch justify-between gap-6 px-1 py-2">
          {/* lg: as wide as the name (h1 is nowrap); the tagline wraps inside that width. */}
          <div className="flex min-w-0 flex-col justify-between lg:w-min lg:shrink-0">
          <h1 className="text-[56px] leading-[0.92] lg:text-[clamp(40px,3.9vw,58px)] lg:whitespace-nowrap">
            <span className="block font-extralight tracking-[0.02em]">{site.name.first}</span>
            <span className="block font-bold tracking-[0.02em]">{site.name.last}</span>
          </h1>
          {/* One-liner: under the name below 1200px; beside the photo on wider screens. */}
          <p className="mt-4 max-w-[22rem] text-balance break-keep text-[13px] leading-snug text-muted min-[1200px]:hidden">
            <T en={site.intro} ko={site.introKo} />
          </p>
          <div className="mt-6">
            <p className={`flex items-start gap-3 text-muted ${eyebrow} tracking-[0.18em] leading-relaxed`}>
              <span className="mt-[0.7em] h-px w-10 shrink-0 bg-muted" />
              <T en={site.tagline} ko={site.taglineKo} />
            </p>
            <div className="mt-4 flex gap-2">
              <SocialLink href={site.social.github} label="GitHub">
                <GithubIcon />
              </SocialLink>
              <SocialLink href={site.social.linkedin} label="LinkedIn">
                <LinkedinIcon />
              </SocialLink>
              <SocialLink href={site.social.tistory} label="Blog (Tistory)">
                <PenLine className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={`mailto:${site.email}`} label="Email">
                <Mail className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>
          </div>
          {/* ≥1200px: one-liner in a narrow column left of the photo, top-aligned with the name. */}
          {/* The block hugs its lines and sits centred in the space between name and photo. */}
          <div className="flex shrink-0 items-start gap-6 self-start lg:min-w-0 lg:flex-1 lg:shrink">
          <div className="hidden min-w-0 flex-1 justify-center pt-2 min-[1200px]:flex">
            <p className="w-max max-w-full break-keep text-left text-[13px] leading-snug text-muted">
              <T
                en={site.introLines.map((l) => <span key={l} className="block">{l}</span>)}
                ko={site.introLinesKo.map((l) => <span key={l} className="block">{l}</span>)}
              />
            </p>
          </div>
          {/* Column width follows the "Now at …" line so it never overflows the
              page edge on phones; the photo keeps its own size. */}
          <div className="flex shrink-0 flex-col items-center">
            <div className="relative aspect-square w-20 sm:w-28 lg:w-[clamp(92px,8vw,124px)]">
              <Image src={withBase(site.photo)} alt={`${site.name.first} ${site.name.last}`} fill sizes="170px" className="object-contain" preload />
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-center text-xs leading-tight text-muted">
              <span>
                <T
                  en={<><span className="block"><span className="relative mr-1.5 inline-flex h-1.5 w-1.5 align-middle" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" /></span>Now at</span><span className="whitespace-nowrap font-semibold text-fg"><Image src={withBase(site.now.logo.symbol)} alt="" width={363} height={182} className="mr-1 inline-block h-2.5 w-auto align-[-1px]" />{site.now.org}</span></>}
                  ko={<><span className="block"><span className="relative mr-1.5 inline-flex h-1.5 w-1.5 align-middle" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-60 motion-reduce:animate-none" /><span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" /></span>현재</span><span className="whitespace-nowrap font-semibold text-fg"><Image src={withBase(site.now.logo.symbol)} alt="" width={363} height={182} className="mr-1 inline-block h-2.5 w-auto align-[-1px]" />{site.now.orgKo}</span></>}
                />
              </span>
            </p>
          </div>
          </div>
        </Tile>

        {/* Ask jo._.on — the v2 headline feature. No card: like the name block it
            sits on the page; the aurora lives on the prompt field as a ring/glow.
            Compact (~70% scale), centred both ways in its column. */}
        <Tile plain index={1} className="md:col-span-2 lg:col-span-6 lg:min-h-[240px] flex flex-col justify-center px-1 py-2 lg:pl-4">
          <div data-ask-block className="md:mx-auto md:w-[70%] lg:w-[88%]">
            <h2 className={`${display} flex items-center gap-2 text-[1.25rem] lg:text-[clamp(1.05rem,1.6vw,1.5rem)]`}>
              <span className="ask-tile hidden h-6 w-6 shrink-0 place-items-center rounded-lg text-ask-ink sm:grid lg:h-7 lg:w-7" aria-hidden="true">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <span className="min-w-0">{site.chat.title}</span>
            </h2>
            <AskTrigger
              aria-label="Ask about jo._.on — open chat"
              className="ask-field group/ask mt-3.5 flex min-h-11 items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-fg"
            >
              <span className="flex-1 truncate text-[13px] text-muted transition-colors group-hover/ask:text-fg"><T en={site.chat.placeholder} ko={site.chat.placeholderKo} /></span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-fg text-bg transition-transform duration-300 group-hover/ask:-rotate-12 motion-reduce:transition-none motion-reduce:group-hover/ask:rotate-0">
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </AskTrigger>
            {/* Chips send their text as the question, so render one set per language.
                On phones they scroll sideways in one row instead of wrapping. */}
            {([
              ["en", site.chat.suggestions],
              ["ko", site.chat.suggestionsKo],
            ] as const).map(([lang, list]) => (
              <div
                key={lang}
                {...(lang === "en" ? { "data-lang-en": "" } : { "data-lang-ko": "" })}
                data-allow-overflow
                className="no-scrollbar -mx-5 mt-2.5 flex gap-1.5 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
              >
                {list.map((q) => (
                  <AskTrigger
                    key={q}
                    question={q}
                    className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border border-line px-4 text-[12px] font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg active:bg-fg/5 md:min-h-7 md:px-3"
                  >
                    {q}
                  </AskTrigger>
                ))}
              </div>
            ))}
          </div>
        </Tile>

        {/* ── Row 2 ─────────────────────────────────────────── */}

        {/* Selected projects (tall, image cover) */}
        <Tile index={3} href="#projects" ariaLabel="Selected projects" bare className="bg-card lg:col-span-3 lg:row-span-2 min-h-[360px] lg:min-h-[500px]">
          <ProjectsCover
            images={coverImages}
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
          />
          {/* Theme-neutral scrim so the cover reads the same in light and dark */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
          <div className="relative flex h-full flex-col justify-between p-6 text-white md:p-7">
            <span className={`w-fit rounded-full bg-white/15 px-3 py-1.5 backdrop-blur ${eyebrow} tracking-[0.16em]`}>
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-live align-middle" />
              <T en="Featured works" ko="대표 작업" />
            </span>
            <div>
              <p className="mb-2 text-sm text-white/70"><T en={`${String(site.projects.list.length).padStart(2, "0")} projects`} ko={`프로젝트 ${site.projects.list.length}개`} /></p>
              <h2 className={`${display} text-5xl lg:text-[clamp(1.9rem,3.2vw,3rem)]`}>
                SELECTED
                <br />
                PROJECTS
              </h2>
            </div>
          </div>
        </Tile>

        {/* Résumé */}
        <Tile index={4} href="#resume" ariaLabel="Résumé at a glance" className="resume-card text-fg min-h-[180px] gap-6 lg:col-span-3 lg:min-h-[240px] flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="ask-tile grid h-11 w-11 place-items-center rounded-xl resume-icon">
              <FileText className="h-5 w-5" />
            </span>
            <ArrowUpRight className="h-5 w-5 opacity-60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
          </div>
          <div>
            <h2 className={`${display} text-5xl lg:text-[clamp(1.9rem,3.2vw,3rem)]`}>RÉSUMÉ</h2>
            <p className={`mt-2 opacity-70 ${eyebrow} tracking-[0.16em]`}><T en="At a glance" ko="한눈에 보기" /></p>
          </div>
        </Tile>

        {/* My journey (big) */}
        <Tile index={5} href="#journey" ariaLabel="My journey — read the story" className="bg-card md:col-span-2 lg:col-span-4 lg:row-span-2 min-h-[360px] lg:min-h-[500px] flex flex-col">
          <div className="flex items-start justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-grad text-accent-ink">
              <Route className="h-5 w-5" />
            </span>
            <span className={`rounded-full border border-line px-3 py-1 text-muted ${eyebrow} tracking-[0.16em]`}>
              <T en="Research → Strategy" ko="연구 → 전략" />
            </span>
          </div>
          <h2 className={`${display} mt-8 text-5xl lg:text-[clamp(2.4rem,4vw,3.75rem)]`}>
            MY
            <br />
            <span className="text-accent-grad">JOURNEY</span>
          </h2>
          <JourneyCurve />
          <span className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 text-muted ${eyebrow} tracking-[0.16em]`}>
            <T en="Read story" ko="스토리 보기" /> <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Tile>

        {/* Network Lab — opens the hands-on networking pages in /public/network-lab */}
        <Tile index={6} href={withBase("/network-lab/")} ariaLabel="Network Lab — learn how the internet works, hands-on" className="bg-card lg:col-span-2 lg:min-h-[240px] flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-grad text-accent-ink">
              <Network className="h-5 w-5" />
            </span>
            <ArrowUpRight className="h-5 w-5 opacity-60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100" />
          </div>
          <div>
            <p className={`text-muted ${eyebrow}`}><T en="Hands-on lab" ko="네트워크 실습" /></p>
            <h2 className={`${display} mt-1 text-4xl lg:text-[clamp(1.25rem,1.85vw,1.9rem)]`}>
              NETWORK
              <br />
              <span className="text-accent-grad">LAB</span>
            </h2>
            <p className="mt-2 inline-flex items-center gap-1 text-sm text-muted">
              <T en="Start the lab" ko="실습 시작" /> <ArrowRight className="h-3.5 w-3.5" />
            </p>
          </div>
        </Tile>

        {/* Research */}
        <Tile index={7} href="#research" ariaLabel="Research and papers" className="bg-card lg:col-span-3 lg:min-h-[240px] flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h2 className={`flex items-center gap-2 text-muted ${eyebrow}`}>
              <FlaskConical className="h-4 w-4" /> <T en="Research" ko="연구" />
            </h2>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
          <ul className="mt-4 space-y-3">
            {site.research.map((r) => (
              <li key={r.venue} className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 rounded-md bg-fg/10 px-2 py-0.5 text-[11px] font-bold tabular-nums">
                  {r.venue}
                </span>
                <span className="text-sm leading-snug">
                  <T en={r.title} ko={r.titleKo} />
                  <span className="block text-xs text-muted"><T en={r.status} ko={r.statusKo} /></span>
                </span>
              </li>
            ))}
          </ul>
        </Tile>

        {/* Now + Seoul clock */}
        <Tile index={8} className="bg-card md:col-span-2 lg:col-span-2 lg:min-h-[240px] flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className={`text-muted ${eyebrow}`}>{site.now.zoneLabel}</span>
            <span className="relative mt-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-50" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-live" />
            </span>
          </div>
          <SeoulClock timeZone={site.now.timeZone} compact />
        </Tile>

        {/* ── Row 4 ─────────────────────────────────────────── */}


        {/* Placeholder — the next section will go here */}
        <Tile index={9} className="md:col-span-2 lg:col-span-12 lg:min-h-[200px] flex flex-col justify-between gap-6 border-dashed bg-transparent">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-dashed border-line text-muted">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className={`text-muted ${eyebrow}`}><T en="Next section" ko="다음 영역" /></p>
            <h2 className={`${display} mt-1 text-4xl text-muted lg:text-[clamp(1.6rem,2.4vw,2.25rem)]`}>COMING SOON</h2>
            <p className="mt-2 text-sm text-muted"><T en="Something new is on the way." ko="새로운 공간을 준비하고 있어요." /></p>
          </div>
        </Tile>

      </div>

      {/* ── Detail modals (opened via #hash links on the tiles) ── */}
      <HashModal id="ask" title={["ASK ABOUT", "JO._.ON"]} fill>
        <AskChat />
      </HashModal>

      <HashModal id="projects" title={["WORK", "GALLERY"]} inlineTitle>
        <WorkGallery />
      </HashModal>

      <HashModal id="resume" title={["RÉSUMÉ", "AT A GLANCE"]} eyebrow={<CareerTimelineEyebrow />}>
        <CareerTimeline />
      </HashModal>

      <HashModal id="journey" title={["THE", "STORY"]}>
        <StoryTimeline items={site.story} />
      </HashModal>

      <HashModal id="research" title={["RESEARCH", "& PAPERS"]}>
        <div className="grid gap-4 md:grid-cols-2">
          {site.research.map((r) => (
            <a
              key={r.venue}
              href={withBase(r.href)}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-[24px] border border-line bg-bg/40 p-6 transition-colors hover:border-accent/60"
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-md bg-fg/10 px-2 py-0.5 font-bold tabular-nums">{r.venue}</span>
                <span className="text-muted"><T en={r.status} ko={r.statusKo} /></span>
              </div>
              <h3 className="mt-4 text-xl font-bold leading-snug"><T en={r.title} ko={r.titleKo} /></h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted"><T en={r.summary} ko={r.summaryKo} /></p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold">
                <T en={r.linkLabel} ko={r.linkLabelKo} /> <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </HashModal>
    </main>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="grid h-11 w-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/40 hover:text-fg active:bg-fg/5 md:h-9 md:w-9"
    >
      {children}
    </a>
  );
}

// Brand marks (lucide-react no longer ships brand icons).
function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.741 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.881 3.87 6 2.5 6S.02 4.881.02 3.5C.02 2.12 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8h4.52v13H.24V8zm7.5 0h4.33v1.78h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V21h-4.52v-6.75c0-1.61-.03-3.68-2.24-3.68-2.24 0-2.58 1.75-2.58 3.56V21H7.74V8z" />
    </svg>
  );
}

/** Rising curve with the three career stages marked on it. */
function JourneyCurve() {
  // Exact points on the cubic Bézier below (t = 0.18, 0.55, 0.9), in viewBox units.
  const pts = [
    { x: 63.3, y: 201.3 },
    { x: 193.2, y: 154.6 },
    { x: 333.7, y: 59.1 },
  ];
  return (
    <DrawOnView className="relative mt-6 mb-12 flex-1 min-h-[180px]">
      <svg viewBox="0 0 380 220" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="journey-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="journey-stroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent-from)" />
            <stop offset="55%" stopColor="var(--accent)" />
            <stop offset="100%" stopColor="var(--accent-to)" />
          </linearGradient>
        </defs>
        <path className="draw-fill" d="M0 210 C 120 200, 220 160, 380 20 L 380 220 L 0 220 Z" fill="url(#journey-fill)" />
        <path className="draw-stroke" pathLength={1} d="M0 210 C 120 200, 220 160, 380 20" fill="none" stroke="url(#journey-stroke)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {site.journey.map((j, i) => (
        <div
          key={j.year}
          className="draw-point absolute"
          style={{ left: `${(pts[i].x / 380) * 100}%`, top: `${(pts[i].y / 220) * 100}%`, transitionDelay: `${0.35 + i * 0.35}s` }}
        >
          {/* dot centred on the curve */}
          <span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-bg" />
          {/* label sits up-left of the dot, clear of the rising line */}
          <span className={`absolute ${i === 0 ? "top-3 left-2 text-left" : "bottom-3 right-1 text-right"}`}>
            <span className="block text-[11px] font-bold tabular-nums text-muted">{j.year}</span>
            <span className="block whitespace-nowrap text-xs font-semibold">
              {i === site.journey.length - 1 && (
                <Image src={withBase(site.now.logo.symbol)} alt="" width={363} height={182} className="mr-1 inline-block h-2.5 w-auto align-[-1px]" />
              )}
              <T en={j.label} ko={j.labelKo} />
            </span>
          </span>
        </div>
      ))}
    </DrawOnView>
  );
}
