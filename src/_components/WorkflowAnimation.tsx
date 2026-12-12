"use client";

import { useEffect, useState, type CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/*  WorkflowAnimation                                                   */
/*  A character meets a client, walks to a desk, plans, builds a        */
/*  design system, then implements it with Claude Code.                 */
/*  No dependencies. Pure SVG + CSS keyframes.                          */
/* ------------------------------------------------------------------ */

type Props = {
  /** Label under your character */
  name?: string;
  /** Make the character look like you */
  skin?: string;
  hair?: string;
  shirt?: string;
  pants?: string;
  glasses?: boolean;
  /** Restart automatically after the last scene */
  loop?: boolean;
  /** Start playing on mount */
  autoPlay?: boolean;
  className?: string;
};

const SCENES = [
  {
    title: "Client meeting",
    note: "Listen first. Agree on what to build.",
    ms: 5600,
  },
  { title: "Back to the desk", note: "Brief in hand, time to work.", ms: 2400 },
  { title: "Planning", note: "Break the brief into small tasks.", ms: 4200 },
  {
    title: "Design system",
    note: "Colors, type and components, decided once.",
    ms: 4200,
  },
  {
    title: "Build with Claude Code",
    note: "The plan and the system go in. The app comes out.",
    ms: 7000,
  },
] as const;

const FLOOR = 380;
const CLIENT_X = 170;
const MEET_X = 330;
const DESK_X = 545;

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/* ---------------------------- Character ---------------------------- */

type PersonProps = {
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  glasses?: boolean;
  mode: "idle" | "talk" | "walk" | "type";
  sitting?: boolean;
};

function Person({
  skin,
  hair,
  shirt,
  pants,
  glasses,
  mode,
  sitting,
}: PersonProps) {
  return (
    <g className={`p-${mode}`}>
      {/* legs */}
      {sitting ? (
        <>
          <rect x={-10} y={-44} width={36} height={13} rx={6} fill={pants} />
          <rect x={17} y={-38} width={10} height={38} rx={5} fill={pants} />
          <rect x={22} y={-6} width={16} height={7} rx={3} fill="#1B2A3A" />
        </>
      ) : (
        <>
          <g className="leg legB">
            <rect x={-10} y={-44} width={9} height={44} rx={4} fill={pants} />
          </g>
          <g className="leg legF">
            <rect x={1} y={-44} width={9} height={44} rx={4} fill={pants} />
          </g>
        </>
      )}
      {/* torso */}
      <rect x={-17} y={-94} width={34} height={56} rx={13} fill={shirt} />
      {/* head */}
      <circle cx={0} cy={-112} r={18} fill={skin} />
      <path
        d="M-18 -112 A18 18 0 0 1 18 -112 Q9 -121 -3 -118 Q-12 -116 -18 -112Z"
        fill={hair}
      />
      <circle cx={7} cy={-113} r={2} fill="#1B2A3A" />
      {glasses && (
        <g fill="none" stroke="#1B2A3A" strokeWidth={1.6}>
          <circle cx={7} cy={-113} r={5.5} />
          <path d="M1.5 -113 L-8 -115" />
        </g>
      )}
      <ellipse
        className="mouth"
        cx={8}
        cy={-104}
        rx={3.2}
        ry={1.4}
        fill="#7a2e2e"
      />
      {/* arm (front) */}
      <g className="arm">
        <rect x={-4.5} y={-86} width={9} height={36} rx={4.5} fill={shirt} />
        <circle cx={0} cy={-49} r={5} fill={skin} />
      </g>
    </g>
  );
}

/* ----------------------------- Bubble ------------------------------ */

function Bubble({
  x,
  y,
  text,
  delay,
}: {
  x: number;
  y: number;
  text: string;
  delay: number;
}) {
  const w = text.length * 6.7 + 26;
  return (
    <g className="pop" style={d(delay)}>
      <rect
        x={x - w / 2}
        y={y - 30}
        width={w}
        height={30}
        rx={11}
        fill="#fff"
        stroke="#C5D0D9"
      />
      <path
        d={`M${x - 6} ${y - 1} L${x} ${y + 8} L${x + 6} ${y - 1}Z`}
        fill="#fff"
      />
      <text x={x} y={y - 10} textAnchor="middle" fontSize={12.5} fill="#1B2A3A">
        {text}
      </text>
    </g>
  );
}

/* ----------------------------- Main -------------------------------- */

export default function WorkflowAnimation({
  name = "Me",
  skin = "#C68E64",
  hair = "#1F1A17",
  shirt = "#0F9D8A",
  pants = "#26384C",
  glasses = false,
  loop = true,
  autoPlay = true,
  className,
}: Props) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(autoPlay);
  const last = SCENES.length - 1;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (step < last) setStep(step + 1);
      else if (loop) setStep(0);
      else setPlaying(false);
    }, SCENES[step].ms);
    return () => clearTimeout(t);
  }, [step, playing, loop, last]);

  const atDesk = step >= 1;
  const userX = atDesk ? DESK_X : MEET_X;
  const sitting = step >= 2;
  const userMode: PersonProps["mode"] =
    step === 0 ? "talk" : step === 1 ? "walk" : "type";
  const clientMode: PersonProps["mode"] = step === 0 ? "talk" : "idle";

  return (
    <figure
      className={`wf ${className ?? ""}`}
      aria-label="Animation: from client meeting to shipped app"
    >
      <style>{CSS}</style>

      <svg
        viewBox="0 0 800 450"
        role="img"
        aria-hidden="true"
        className="wf-svg"
      >
        {/* room */}
        <rect width={800} height={450} fill="#E6EDF2" />
        <rect y={FLOOR} width={800} height={70} fill="#C3CFD9" />
        <rect
          x={40}
          y={70}
          width={120}
          height={150}
          rx={6}
          fill="#F7FAFC"
          stroke="#C5D0D9"
          strokeWidth={2}
        />
        <path d="M100 70 V220 M40 145 H160" stroke="#C5D0D9" strokeWidth={2} />

        {/* whiteboard / terminal */}
        <Board step={step} />

        {/* meeting table */}
        <rect x={206} y={312} width={88} height={9} rx={3} fill="#8A6A4F" />
        <rect x={246} y={321} width={8} height={59} fill="#6F533C" />
        <rect
          x={222}
          y={300}
          width={12}
          height={12}
          rx={2}
          fill="#fff"
          stroke="#C5D0D9"
        />

        {/* desk, chair, monitor */}
        <rect x={576} y={312} width={178} height={10} rx={3} fill="#8A6A4F" />
        <rect x={588} y={322} width={8} height={58} fill="#6F533C" />
        <rect x={734} y={322} width={8} height={58} fill="#6F533C" />
        <rect x={654} y={298} width={12} height={14} fill="#44566A" />
        <rect x={608} y={222} width={114} height={80} rx={7} fill="#1B2A3A" />
        <Screen step={step} />
        {/* chair */}
        <rect
          x={DESK_X - 34}
          y={FLOOR - 100}
          width={7}
          height={70}
          rx={3}
          fill="#44566A"
        />
        <rect
          x={DESK_X - 34}
          y={FLOOR - 34}
          width={52}
          height={8}
          rx={4}
          fill="#44566A"
        />
        <rect
          x={DESK_X - 12}
          y={FLOOR - 26}
          width={5}
          height={24}
          fill="#44566A"
        />

        {/* client */}
        <g style={{ transform: `translate(${CLIENT_X}px, ${FLOOR}px)` }}>
          <Person
            skin="#E2B48C"
            hair="#4A3322"
            shirt="#E4572E"
            pants="#3A3F55"
            mode={clientMode}
          />
        </g>

        {/* you */}
        <g
          style={{
            transform: `translate(${userX}px, ${FLOOR}px)`,
            transition: "transform 2.1s cubic-bezier(.45,.05,.3,1)",
          }}
        >
          <g style={{ transform: `scaleX(${step === 0 ? -1 : 1})` }}>
            <Person
              skin={skin}
              hair={hair}
              shirt={shirt}
              pants={pants}
              glasses={glasses}
              mode={userMode}
              sitting={sitting}
            />
          </g>
          <text x={0} y={22} textAnchor="middle" fontSize={12} fill="#44566A">
            {name}
          </text>
        </g>

        {/* speech */}
        {step === 0 && (
          <g key="talk">
            <Bubble
              x={CLIENT_X}
              y={FLOOR - 150}
              text="We need a booking app."
              delay={0.5}
            />
            <Bubble
              x={MEET_X}
              y={FLOOR - 150}
              text="Got it. I will plan it."
              delay={2.4}
            />
            <g className="pop" style={d(4.2)}>
              <rect
                x={206}
                y={238}
                width={88}
                height={30}
                rx={15}
                fill="#0F9D8A"
              />
              <text
                x={250}
                y={258}
                textAnchor="middle"
                fontSize={13}
                fontWeight={600}
                fill="#fff"
              >
                ✓ Agreed
              </text>
            </g>
          </g>
        )}
        {step === 1 && (
          <Bubble
            key="walk"
            x={CLIENT_X}
            y={FLOOR - 150}
            text="See you at the demo!"
            delay={0.3}
          />
        )}
      </svg>

      <figcaption className="wf-cap">
        <div className="wf-text" aria-live="polite">
          <strong>{SCENES[step].title}</strong>
          <span>{SCENES[step].note}</span>
        </div>
        <div className="wf-ctrl">
          <div className="wf-dots" role="tablist" aria-label="Scenes">
            {SCENES.map((s, i) => (
              <button
                key={s.title}
                role="tab"
                aria-selected={i === step}
                aria-label={s.title}
                className={i === step ? "on" : ""}
                onClick={() => {
                  setStep(i);
                  setPlaying(true);
                }}
              />
            ))}
          </div>
          <button
            className="wf-btn"
            onClick={() => {
              if (!playing && step === last) setStep(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? "Pause" : step === last ? "Replay" : "Play"}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}

/* --------------------------- Whiteboard ---------------------------- */

function Board({ step }: { step: number }) {
  const X = 450;
  const Y = 38;
  const W = 310;
  const H = 168;

  if (step <= 1) {
    return (
      <g key="brief">
        <rect
          x={X}
          y={Y}
          width={W}
          height={H}
          rx={10}
          fill="#fff"
          stroke="#C5D0D9"
          strokeWidth={2}
        />
        <text
          x={X + 20}
          y={Y + 32}
          fontSize={16}
          fontWeight={700}
          fill="#1B2A3A"
        >
          Client brief
        </text>
        {[
          "Online booking",
          "Card payments",
          "Admin dashboard",
          "Launch in four weeks",
        ].map((t, i) => (
          <text
            key={t}
            className="fade"
            style={d(1.2 + i * 0.5)}
            x={X + 22}
            y={Y + 66 + i * 25}
            fontSize={14}
            fill="#44566A"
          >
            • {t}
          </text>
        ))}
      </g>
    );
  }

  if (step === 2) {
    const cols = ["To do", "Doing", "Done"];
    const notes = [
      { t: "Auth", c: 0, r: 0, d: 0.4 },
      { t: "Booking", c: 0, r: 1, d: 0.9 },
      { t: "Payments", c: 0, r: 2, d: 1.4 },
      { t: "Admin", c: 1, r: 0, d: 1.9 },
    ];
    return (
      <g key="plan">
        <rect
          x={X}
          y={Y}
          width={W}
          height={H}
          rx={10}
          fill="#fff"
          stroke="#C5D0D9"
          strokeWidth={2}
        />
        {cols.map((c, i) => (
          <g key={c}>
            <text
              x={X + 18 + i * 100}
              y={Y + 28}
              fontSize={13}
              fontWeight={700}
              fill="#1B2A3A"
            >
              {c}
            </text>
            <rect
              x={X + 14 + i * 100}
              y={Y + 38}
              width={92}
              height={116}
              rx={8}
              fill="#F1F5F8"
            />
          </g>
        ))}
        {notes.map((n) => (
          <g key={n.t} className="pop" style={d(n.d)}>
            <rect
              x={X + 20 + n.c * 100}
              y={Y + 46 + n.r * 34}
              width={80}
              height={27}
              rx={4}
              fill="#F6D55C"
            />
            <text
              x={X + 60 + n.c * 100}
              y={Y + 64 + n.r * 34}
              textAnchor="middle"
              fontSize={12.5}
              fill="#1B2A3A"
            >
              {n.t}
            </text>
          </g>
        ))}
      </g>
    );
  }

  if (step === 3) {
    const swatches = ["#0F9D8A", "#1B2A3A", "#F6D55C", "#E4572E", "#E6EDF2"];
    return (
      <g key="system">
        <rect
          x={X}
          y={Y}
          width={W}
          height={H}
          rx={10}
          fill="#fff"
          stroke="#C5D0D9"
          strokeWidth={2}
        />
        <text
          x={X + 20}
          y={Y + 30}
          fontSize={16}
          fontWeight={700}
          fill="#1B2A3A"
        >
          Design system
        </text>
        {swatches.map((c, i) => (
          <rect
            key={c}
            className="pop"
            style={d(0.4 + i * 0.3)}
            x={X + 20 + i * 34}
            y={Y + 44}
            width={28}
            height={28}
            rx={14}
            fill={c}
            stroke="#C5D0D9"
          />
        ))}
        <text
          className="pop"
          style={d(2)}
          x={X + 20}
          y={Y + 118}
          fontSize={40}
          fontWeight={700}
          fill="#1B2A3A"
        >
          Aa
        </text>
        <g className="pop" style={d(2.5)}>
          <rect
            x={X + 100}
            y={Y + 92}
            width={96}
            height={34}
            rx={17}
            fill="#0F9D8A"
          />
          <text
            x={X + 148}
            y={Y + 114}
            textAnchor="middle"
            fontSize={13}
            fontWeight={600}
            fill="#fff"
          >
            Book now
          </text>
        </g>
        <g className="pop" style={d(3)}>
          <rect
            x={X + 212}
            y={Y + 84}
            width={76}
            height={56}
            rx={9}
            fill="#F1F5F8"
            stroke="#C5D0D9"
          />
          <rect
            x={X + 222}
            y={Y + 96}
            width={44}
            height={6}
            rx={3}
            fill="#C5D0D9"
          />
          <rect
            x={X + 222}
            y={Y + 110}
            width={30}
            height={6}
            rx={3}
            fill="#C5D0D9"
          />
        </g>
      </g>
    );
  }

  const lines = [
    { t: "$ claude", c: "#7FE3D2", d: 0.3 },
    { t: "> Build the booking app from", c: "#E6EDF2", d: 1.1 },
    { t: "  the plan and the design system", c: "#E6EDF2", d: 1.4 },
    { t: "✓ tokens.css", c: "#9BD18B", d: 2.4 },
    { t: "✓ components/Button.tsx", c: "#9BD18B", d: 3.2 },
    { t: "✓ app/booking/page.tsx", c: "#9BD18B", d: 4.0 },
    { t: "✓ All tasks done", c: "#F6D55C", d: 5.0 },
  ];
  return (
    <g key="code">
      <rect x={X} y={Y} width={W} height={H} rx={10} fill="#14202D" />
      {["#E4572E", "#F6D55C", "#9BD18B"].map((c, i) => (
        <circle key={c} cx={X + 18 + i * 16} cy={Y + 16} r={4.5} fill={c} />
      ))}
      {lines.map((l) => (
        <text
          key={l.t}
          className="fade"
          style={d(l.d)}
          x={X + 18}
          y={Y + 46 + lines.indexOf(l) * 17}
          fontSize={12}
          fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          fill={l.c}
        >
          {l.t}
        </text>
      ))}
      <rect
        className="blink"
        x={X + 18}
        y={Y + 46 + lines.length * 17 - 10}
        width={7}
        height={13}
        fill="#7FE3D2"
      />
    </g>
  );
}

/* ----------------------------- Monitor ----------------------------- */

function Screen({ step }: { step: number }) {
  const x = 614;
  const y = 228;
  if (step <= 1)
    return <rect x={x} y={y} width={102} height={68} rx={4} fill="#22364B" />;

  if (step === 2) {
    return (
      <g key="s2">
        <rect x={x} y={y} width={102} height={68} rx={4} fill="#22364B" />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            className="fade"
            style={d(0.4 + i * 0.7)}
            x={x + 10}
            y={y + 14 + i * 14}
            width={50 + i * 12}
            height={6}
            rx={3}
            fill="#7FE3D2"
          />
        ))}
      </g>
    );
  }

  if (step === 3) {
    return (
      <g key="s3">
        <rect x={x} y={y} width={102} height={68} rx={4} fill="#F1F5F8" />
        {[
          [x + 8, y + 8, 86, 10],
          [x + 8, y + 24, 40, 36],
          [x + 54, y + 24, 40, 36],
        ].map(([rx, ry, w, h], i) => (
          <rect
            key={i}
            className="fade"
            style={d(0.5 + i * 0.7)}
            x={rx}
            y={ry}
            width={w}
            height={h}
            rx={3}
            fill="none"
            stroke="#9AA9B7"
            strokeDasharray="3 2"
          />
        ))}
      </g>
    );
  }

  return (
    <g key="s4">
      <rect x={x} y={y} width={102} height={68} rx={4} fill="#fff" />
      <rect
        className="fade"
        style={d(2.4)}
        x={x}
        y={y}
        width={102}
        height={12}
        rx={4}
        fill="#0F9D8A"
      />
      <rect
        className="fade"
        style={d(2.9)}
        x={x + 8}
        y={y + 20}
        width={56}
        height={7}
        rx={3}
        fill="#1B2A3A"
      />
      <rect
        className="fade"
        style={d(3.1)}
        x={x + 8}
        y={y + 31}
        width={40}
        height={5}
        rx={2.5}
        fill="#C5D0D9"
      />
      <rect
        className="pop"
        style={d(3.5)}
        x={x + 8}
        y={y + 44}
        width={34}
        height={13}
        rx={6.5}
        fill="#0F9D8A"
      />
      <rect
        className="pop"
        style={d(4.0)}
        x={x + 62}
        y={y + 20}
        width={32}
        height={38}
        rx={5}
        fill="#F1F5F8"
        stroke="#C5D0D9"
      />
      <g className="pop" style={d(5.2)}>
        <circle cx={x + 90} cy={y + 8} r={0} />
        <rect
          x={x + 56}
          y={y + 52}
          width={42}
          height={12}
          rx={6}
          fill="#F6D55C"
        />
        <text
          x={x + 77}
          y={y + 61}
          textAnchor="middle"
          fontSize={8}
          fontWeight={700}
          fill="#1B2A3A"
        >
          Shipped
        </text>
      </g>
    </g>
  );
}

/* ------------------------------ Styles ----------------------------- */

const CSS = `
.wf{margin:0;max-width:880px;width:100%;border-radius:18px;overflow:hidden;background:#E6EDF2;border:1px solid #C5D0D9;font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
.wf-svg{display:block;width:100%;height:auto}
.wf-cap{display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;padding:14px 18px;background:#fff;border-top:1px solid #C5D0D9;color:#1B2A3A}
.wf-text{display:flex;flex-direction:column;gap:2px;min-width:200px}
.wf-text strong{font-size:16px}
.wf-text span{font-size:14px;color:#44566A}
.wf-ctrl{display:flex;align-items:center;gap:14px}
.wf-dots{display:flex;gap:8px}
.wf-dots button{width:12px;height:12px;border-radius:50%;border:0;padding:0;background:#C5D0D9;cursor:pointer;transition:width .25s,background .25s}
.wf-dots button.on{width:30px;border-radius:6px;background:#0F9D8A}
.wf-btn{font:inherit;font-size:14px;font-weight:600;padding:7px 16px;border-radius:999px;border:1.5px solid #1B2A3A;background:transparent;color:#1B2A3A;cursor:pointer}
.wf-btn:hover{background:#1B2A3A;color:#fff}
.wf button:focus-visible{outline:3px solid #0F9D8A;outline-offset:2px}

.fade{opacity:0;animation:wf-fade .5s ease forwards;animation-delay:var(--d,0s)}
.pop{opacity:0;transform-box:fill-box;transform-origin:center;animation:wf-pop .45s cubic-bezier(.3,1.5,.5,1) forwards;animation-delay:var(--d,0s)}
.blink{animation:wf-blink 1s steps(2) infinite}
@keyframes wf-fade{to{opacity:1}}
@keyframes wf-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes wf-blink{50%{opacity:0}}

.arm{transform-box:fill-box;transform-origin:50% 10%}
.leg{transform-box:fill-box;transform-origin:50% 0}
.mouth{transform-box:fill-box;transform-origin:center}

.p-talk .arm{animation:wf-gesture 1.1s ease-in-out infinite alternate}
.p-talk .mouth{animation:wf-mouth .28s ease-in-out infinite alternate}
.p-walk .arm{animation:wf-swing .45s ease-in-out infinite alternate}
.p-walk .legB{animation:wf-swing .45s ease-in-out infinite alternate}
.p-walk .legF{animation:wf-swing .45s ease-in-out infinite alternate-reverse}
.p-type .arm{transform:rotate(-82deg);animation:wf-type .22s ease-in-out infinite alternate}

@keyframes wf-gesture{from{transform:rotate(-8deg)}to{transform:rotate(-55deg)}}
@keyframes wf-mouth{from{transform:scaleY(.5)}to{transform:scaleY(1.9)}}
@keyframes wf-swing{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
@keyframes wf-type{from{transform:rotate(-86deg)}to{transform:rotate(-76deg)}}

@media (prefers-reduced-motion:reduce){
  .fade,.pop{animation:none;opacity:1}
  .blink,.p-talk .arm,.p-talk .mouth,.p-walk .arm,.p-walk .leg,.p-type .arm{animation:none}
  .p-type .arm{transform:rotate(-82deg)}
}
`;
