import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { showreelConfig } from "./config/showreelConfig";

const C = {
  ink: "#09090b",
  gold: "#facc15",
  amber: "#f59e0b",
  cream: "#fff8e7",
  muted: "#a6a29a",
};

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

const reveal = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, start + 18, end - 16, end], [0, 1, 1, 0], clamp);

const enter = (frame: number, delay = 0) =>
  spring({
    frame: Math.max(0, frame - delay),
    fps: showreelConfig.fps,
    config: { damping: 17, stiffness: 105, mass: 0.8 },
  });

const Background: React.FC<{ frame: number }> = ({ frame }) => {
  const drift = Math.sin(frame / 70) * 55;
  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.ink,
        backgroundImage: `radial-gradient(ellipse at ${50 + drift / 18}% 38%, rgba(234,179,8,.18), transparent 38%), radial-gradient(ellipse at 10% 82%, rgba(245,158,11,.10), transparent 33%), linear-gradient(145deg, #09090b 0%, #11100d 52%, #080808 100%)`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.11,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "84px 84px",
          maskImage: "linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 850,
          height: 850,
          borderRadius: "50%",
          left: "50%",
          top: 560 + drift,
          transform: "translate(-50%, -50%)",
          background: "radial-gradient(circle, rgba(250,204,21,.11), rgba(250,204,21,0) 68%)",
          filter: "blur(8px)",
        }}
      />
    </AbsoluteFill>
  );
};

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      color: C.gold,
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: 4.5,
      textTransform: "uppercase",
    }}
  >
    {children}
  </div>
);

const Glass: React.FC<React.PropsWithChildren<{ style?: React.CSSProperties }>> = ({
  children,
  style,
}) => (
  <div
    style={{
      background: "linear-gradient(145deg, rgba(255,255,255,.11), rgba(255,255,255,.035))",
      border: "1px solid rgba(255,255,255,.16)",
      boxShadow: "0 25px 90px rgba(0,0,0,.36), inset 0 1px 0 rgba(255,255,255,.12)",
      backdropFilter: "blur(20px)",
      ...style,
    }}
  >
    {children}
  </div>
);

const PromptScene: React.FC<{ frame: number }> = ({ frame }) => {
  const visible = reveal(frame, 0, 220);
  const typed = Math.min(
    showreelConfig.hook.length,
    Math.max(0, Math.floor((frame - 30) / 1.55)),
  );
  const pulse = interpolate(frame % 36, [0, 18, 36], [0.35, 1, 0.35]);
  return (
    <AbsoluteFill
      style={{
        opacity: visible,
        transform: `translateY(${interpolate(frame, [0, 18], [45, 0], clamp)}px)`,
        justifyContent: "center",
        padding: "0 74px",
      }}
    >
      <Eyebrow>SOFTWARE, WITHOUT LIMITS</Eyebrow>
      <div
        style={{
          marginTop: 32,
          fontSize: 88,
          lineHeight: 1.08,
          fontWeight: 750,
          letterSpacing: -4,
          color: C.cream,
          maxWidth: 920,
        }}
      >
        Your next big idea,
        <br />
        <span style={{ color: C.gold }}>built to move.</span>
      </div>
      <Glass
        style={{
          marginTop: 54,
          minHeight: 118,
          borderRadius: 30,
          display: "flex",
          alignItems: "center",
          padding: "0 30px",
          gap: 23,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 18,
            display: "grid",
            placeItems: "center",
            color: C.ink,
            background: `linear-gradient(135deg, ${C.gold}, ${C.amber})`,
            fontSize: 38,
            fontWeight: 500,
          }}
        >
          +
        </div>
        <div style={{ color: "#f4efe4", fontSize: 29, lineHeight: 1.45, flex: 1 }}>
          {showreelConfig.hook.slice(0, typed)}
          <span style={{ color: C.gold, opacity: pulse }}>|</span>
        </div>
      </Glass>
      <div
        style={{
          display: "flex",
          gap: 14,
          marginTop: 34,
          color: C.muted,
          fontSize: 22,
          letterSpacing: 1.3,
        }}
      >
        <span>APPS</span><span style={{ color: C.gold }}>·</span><span>SYSTEMS</span>
        <span style={{ color: C.gold }}>·</span><span>AI AUTOMATION</span>
      </div>
      <div
        style={{
          marginTop: 138,
          display: "flex",
          justifyContent: "space-between",
          color: "rgba(255,248,231,.42)",
          fontSize: 18,
          letterSpacing: 3,
        }}
      >
        <span>STRATEGY × ENGINEERING</span><span>01 — 05</span>
      </div>
    </AbsoluteFill>
  );
};

const Portrait: React.FC<{ frame: number }> = ({ frame }) => {
  const flash = Math.max(
    interpolate(frame, [186, 192, 198, 205], [0, 0.8, 0, 0], clamp),
    interpolate(frame, [304, 309, 314, 321], [0, 0.55, 0, 0], clamp),
  );
  const vanish = Math.max(
    interpolate(frame, [188, 193, 198, 205], [0, 1, 0, 0], clamp),
    interpolate(frame, [306, 310, 315, 322], [0, 0.62, 0, 0], clamp),
  );
  const scale = 1 + Math.sin(frame / 34) * 0.018;
  return (
    <div
      style={{
        position: "relative",
        width: 505,
        height: 720,
        borderRadius: 270,
        padding: 5,
        background: `linear-gradient(145deg, ${C.gold}, rgba(245,158,11,.12) 48%, rgba(255,255,255,.5))`,
        boxShadow: `0 0 90px rgba(250,204,21,${0.19 + flash * 0.7}), 0 42px 100px rgba(0,0,0,.6)`,
        transform: `scale(${scale * (1 - vanish * 0.17)})`,
        opacity: 1 - vanish,
        filter: `blur(${vanish * 8}px)`,
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile(showreelConfig.avatar)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "53% 24%",
          transform: "scale(1.35)",
          transformOrigin: "50% 34%",
          borderRadius: 265,
          filter: "saturate(.88) contrast(1.05)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "55% 0 0",
          background: "linear-gradient(transparent, rgba(8,8,8,.68))",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48%",
          width: "180%",
          height: 6,
          transform: `translateX(-50%) rotate(-24deg)`,
          background: `linear-gradient(90deg, transparent, rgba(255,255,255,${flash}), ${C.gold}, transparent)`,
          opacity: flash,
          filter: "blur(7px)",
        }}
      />
    </div>
  );
};

const HeroScene: React.FC<{ frame: number }> = ({ frame }) => {
  const visible = reveal(frame, 160, 460);
  const slide = enter(frame, 162);
  const oscillation = Math.sin(frame / 12) * 22;
  const badges = showreelConfig.badges;
  return (
    <AbsoluteFill style={{ opacity: visible, padding: "124px 64px 105px", justifyContent: "center" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Eyebrow>THE BUILDER BEHIND THE SYSTEM</Eyebrow>
        <span style={{ color: C.gold, fontSize: 20, letterSpacing: 3 }}>01 / PROFILE</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 38, marginTop: 54 }}>
        <div style={{ flex: 1, transform: `translateX(${(1 - slide) * -70 + oscillation}px)` }}>
          <div
            style={{
              width: 95,
              height: 5,
              background: C.gold,
              marginBottom: 26,
              boxShadow: "0 0 28px rgba(250,204,21,.7)",
            }}
          />
          <div style={{ fontSize: 94, lineHeight: 0.96, fontWeight: 780, color: C.cream, letterSpacing: -5 }}>
            {showreelConfig.englishName.short}
          </div>
          <div style={{ marginTop: 20, color: C.gold, fontSize: 27, fontWeight: 650 }}>
            {showreelConfig.englishName.full}
          </div>
          <div dir="rtl" style={{ marginTop: 13, color: "#f0e5c7", fontSize: 36, fontWeight: 600, textAlign: "left" }}>
            {showreelConfig.arabicName.full}
          </div>
          <div style={{ marginTop: 31, color: "#f2eee5", fontSize: 25, lineHeight: 1.35 }}>
            {showreelConfig.role}
          </div>
          <div style={{ marginTop: 9, color: C.muted, fontSize: 20, lineHeight: 1.4 }}>
            {showreelConfig.companyFocus}
          </div>
        </div>
        <Portrait frame={frame} />
      </div>
      <div
        style={{
          marginTop: 54,
          height: 2,
          background: "linear-gradient(90deg, transparent, rgba(250,204,21,.72), transparent)",
          transform: `translateX(${Math.sin(frame / 10) * 110}px)`,
        }}
      />
      <Glass
        style={{
          alignSelf: "center",
          overflow: "hidden",
          width: 690,
          marginTop: 19,
          borderRadius: 22,
          padding: "15px 25px",
          color: C.cream,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 4,
          textAlign: "center",
          transform: `translateX(${Math.sin(frame / 13) * 34}px)`,
        }}
      >
        {showreelConfig.englishName.short.toUpperCase()}
        <span style={{ color: C.gold, margin: "0 22px" }}>✦</span>
        <span dir="rtl">{showreelConfig.arabicName.short}</span>
      </Glass>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 13, marginTop: 31 }}>
        {badges.map((badge, index) => {
          const pop = enter(frame, 204 + index * 6);
          return (
            <Glass
              key={badge}
              style={{
                transform: `translateY(${(1 - pop) * 24}px)`,
                opacity: pop,
                borderRadius: 30,
                padding: "14px 21px",
                color: index === 0 ? C.gold : "#eee9dc",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 0.2,
              }}
            >
              {badge}
            </Glass>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const ShowcaseScene: React.FC<{ frame: number }> = ({ frame }) => {
  const visible = reveal(frame, 396, 690);
  const shift = interpolate(frame, [405, 670], [130, -70], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ opacity: visible, padding: "145px 48px 125px", justifyContent: "center" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 58 }}>
        <div>
          <Eyebrow>MADE FOR THE REAL WORLD</Eyebrow>
          <div style={{ marginTop: 18, color: C.cream, fontSize: 55, fontWeight: 730, letterSpacing: -2 }}>
            Three disciplines.<br />One build mindset.
          </div>
        </div>
        <div style={{ color: C.gold, fontSize: 19, letterSpacing: 3 }}>02 / CAPABILITIES</div>
      </div>
      <div style={{ display: "flex", gap: 17, perspective: 1300, transform: `translateX(${shift}px)` }}>
        {showreelConfig.showcases.map((item, index) => {
          const pop = enter(frame, 430 + index * 10);
          return (
            <Glass
              key={item.number}
              style={{
                width: 318,
                minHeight: 650,
                flexShrink: 0,
                borderRadius: 27,
                padding: "27px 24px",
                transform: `rotateY(${index === 0 ? 8 : index === 2 ? -8 : 0}deg) translateY(${(1 - pop) * 50}px)`,
                opacity: pop,
                background: index === 1
                  ? "linear-gradient(155deg, rgba(250,204,21,.2), rgba(255,255,255,.035) 48%)"
                  : undefined,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", color: C.gold, fontSize: 20, letterSpacing: 2 }}>
                <span>{item.number}</span><span>{item.icon}</span>
              </div>
              <div style={{ fontSize: 36, fontWeight: 720, lineHeight: 1.08, whiteSpace: "pre-line", color: C.cream, marginTop: 47, letterSpacing: -1.5 }}>
                {item.title}
              </div>
              <div style={{ color: C.gold, fontSize: 13, letterSpacing: 1.9, marginTop: 24, minHeight: 36 }}>
                {item.accent}
              </div>
              <div style={{ height: 1, background: "rgba(255,255,255,.18)", margin: "27px 0" }} />
              {item.features.map((feature, featureIndex) => (
                <div
                  key={feature}
                  style={{
                    display: "flex",
                    gap: 10,
                    color: "#e5e0d4",
                    fontSize: 18,
                    lineHeight: 1.28,
                    marginBottom: 22,
                  }}
                >
                  <span style={{ color: C.gold, fontSize: 19 }}>↗</span>
                  <span>{feature}</span>
                </div>
              ))}
              <div style={{ position: "absolute", bottom: 25, left: 24, right: 24, color: "rgba(255,255,255,.22)", fontSize: 13, letterSpacing: 2 }}>
                DESIGN · BUILD · SCALE
              </div>
            </Glass>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const TreeScene: React.FC<{ frame: number }> = ({ frame }) => {
  const visible = reveal(frame, 640, 840);
  const nodes = showreelConfig.capabilityTree;
  return (
    <AbsoluteFill style={{ opacity: visible, padding: "145px 70px", justifyContent: "center", alignItems: "center" }}>
      <Eyebrow>ONE CORE. MANY POSSIBILITIES.</Eyebrow>
      <div style={{ marginTop: 17, color: C.cream, fontSize: 52, fontWeight: 740, letterSpacing: -2, textAlign: "center" }}>
        Connected by engineering.
      </div>
      <Glass
        style={{
          marginTop: 67,
          borderRadius: 28,
          padding: "24px 44px",
          color: C.cream,
          fontSize: 28,
          fontWeight: 700,
          textAlign: "center",
          boxShadow: "0 0 55px rgba(250,204,21,.18)",
        }}
      >
        SOFTWARE <span style={{ color: C.gold }}>+</span> AUTOMATION
      </Glass>
      <div style={{ width: 2, height: 85, background: "linear-gradient(transparent, #facc15)" }} />
      <div style={{ height: 2, width: 790, background: "linear-gradient(90deg, transparent, #facc15, #facc15, transparent)" }} />
      <div style={{ display: "flex", width: "100%", justifyContent: "space-between" }}>
        {nodes.map((node, index) => {
          const pop = enter(frame, 703 + index * 8);
          return (
            <div key={node} style={{ width: 215, display: "flex", alignItems: "center", flexDirection: "column", opacity: pop }}>
              <div style={{ width: 2, height: 58, background: "linear-gradient(#facc15, rgba(250,204,21,.12))" }} />
              <Glass
                style={{
                  width: "100%",
                  minHeight: 130,
                  padding: "21px 13px",
                  borderRadius: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  color: C.cream,
                  fontSize: 22,
                  fontWeight: 630,
                  transform: `translateY(${(1 - pop) * 30}px)`,
                }}
              >
                {node}
              </Glass>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 55, color: C.muted, fontSize: 20, letterSpacing: 1.5, textAlign: "center" }}>
        From first conversation to systems that scale.
      </div>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{ frame: number }> = ({ frame }) => {
  const visible = reveal(frame, 800, 900);
  const pulse = 1 + Math.sin(frame / 8) * 0.035;
  return (
    <AbsoluteFill
      style={{
        opacity: visible,
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 64px",
      }}
    >
      <Eyebrow>LET’S BUILD WHAT’S NEXT</Eyebrow>
      <div style={{ marginTop: 28, color: C.cream, fontSize: 88, fontWeight: 780, lineHeight: 0.98, letterSpacing: -5 }}>
        Make your next
        <br />
        <span style={{ color: C.gold }}>move matter.</span>
      </div>
      <div style={{ marginTop: 34, color: "#d0c8b7", fontSize: 26 }}>
        {showreelConfig.englishName.short} · Founder & Software Architect
      </div>
      <div
        style={{
          marginTop: 76,
          borderRadius: 100,
          padding: "28px 80px",
          background: `linear-gradient(105deg, ${C.gold}, #f59e0b)`,
          color: "#17130b",
          fontSize: 38,
          fontWeight: 850,
          letterSpacing: 5,
          boxShadow: "0 0 85px rgba(250,204,21,.48), 0 20px 70px rgba(0,0,0,.45)",
          transform: `scale(${pulse})`,
        }}
      >
        {showreelConfig.callToAction}
      </div>
      <div style={{ marginTop: 42, color: C.muted, fontSize: 21, letterSpacing: 2 }}>
        CUSTOM SOFTWARE · BUILT TO SCALE
      </div>
      <div style={{ position: "absolute", bottom: 92, left: 64, right: 64, display: "flex", justifyContent: "space-between", color: "rgba(255,248,231,.4)", fontSize: 17, letterSpacing: 2 }}>
        <span>HOSSAM ABDELMONEIM</span><span>03 — 03</span>
      </div>
    </AbsoluteFill>
  );
};

export const Showreel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const grainOpacity = 0.035 + Math.abs(Math.sin(frame / fps)) * 0.012;

  return (
    <AbsoluteFill style={{ backgroundColor: C.ink, color: C.cream, fontFamily: "Arial, Helvetica, sans-serif" }}>
      <Background frame={frame} />
      <PromptScene frame={frame} />
      <HeroScene frame={frame} />
      <ShowcaseScene frame={frame} />
      <TreeScene frame={frame} />
      <OutroScene frame={frame} />
      <Sequence from={0} durationInFrames={showreelConfig.durationInSeconds * fps}>
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            opacity: grainOpacity,
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent 0, rgba(255,255,255,.2) 1px, transparent 2px, transparent 4px)",
            mixBlendMode: "soft-light",
          }}
        />
      </Sequence>
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          border: "1px solid rgba(255,255,255,.07)",
          margin: 28,
          borderRadius: 3,
        }}
      />
    </AbsoluteFill>
  );
};
