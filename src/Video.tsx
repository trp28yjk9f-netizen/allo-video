import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const scenes = [
  { title: "бейби звонит", subtitle: "— алло…", background: "#E8E3DC", dark: false },
  { title: "бейби звонит алло,", subtitle: "но не беру телефон", background: "#D8D5D0", dark: false },
  { title: "меня сегодня нет рядом", subtitle: "и с нею что-то не то…", background: "#D9DDE5", dark: false },
  { title: "я один, я курю,", subtitle: "я вышел на балкон", background: "#18202D", dark: true },
  { title: "ты одна, ты одна,", subtitle: "ты так далеко", background: "#D9DDE5", dark: false }
];

const Figure: React.FC<{ light?: boolean; scale?: number }> = ({ light = false, scale = 1 }) => (
  <div style={{ position: "relative", width: 210 * scale, height: 440 * scale }}>
    <div style={{ position: "absolute", top: 0, left: 50 * scale, width: 112 * scale, height: 122 * scale, borderRadius: "48% 48% 44% 44%", background: light ? "#E9D7C8" : "#17191F", zIndex: 2 }} />
    <div style={{ position: "absolute", top: 18 * scale, left: 40 * scale, width: 132 * scale, height: 112 * scale, borderRadius: "55% 48% 38% 42%", background: light ? "#E9D7C8" : "#101217", transform: "rotate(-7deg)", zIndex: 3 }} />
    <div style={{ position: "absolute", top: 112 * scale, left: 18 * scale, width: 174 * scale, height: 190 * scale, borderRadius: "38% 38% 16% 16%", background: light ? "#E8E5DF" : "#252A34", zIndex: 1 }} />
    <div style={{ position: "absolute", top: 270 * scale, left: 32 * scale, width: 66 * scale, height: 160 * scale, borderRadius: 18 * scale, background: light ? "#D5D1CA" : "#171B23", transform: "rotate(3deg)" }} />
    <div style={{ position: "absolute", top: 270 * scale, left: 112 * scale, width: 66 * scale, height: 160 * scale, borderRadius: 18 * scale, background: light ? "#D5D1CA" : "#171B23", transform: "rotate(-3deg)" }} />
  </div>
);

const Phone: React.FC<{ width?: number }> = ({ width = 190 }) => (
  <div style={{ width, height: width * 1.65, borderRadius: width * 0.16, background: "#252A32", padding: width * 0.09, boxShadow: "0 30px 70px #0003", boxSizing: "border-box" }}>
    <div style={{ width: "100%", height: "100%", borderRadius: width * 0.1, background: "#F8F7F3", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "5%", left: "35%", width: "30%", height: 7, borderRadius: 9, background: "#252A32" }} />
      <div style={{ position: "absolute", top: "36%", left: "15%", right: "15%", textAlign: "center", fontSize: width * 0.14, color: "#252A32", fontWeight: 700 }}>📞</div>
      <div style={{ position: "absolute", bottom: "13%", left: "20%", right: "20%", height: 12, borderRadius: 10, background: "#D8D5D0" }} />
    </div>
  </div>
);

export const AlloVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneIndex = Math.min(Math.floor(frame / 192), scenes.length - 1);
  const scene = scenes[sceneIndex];
  const localFrame = frame - sceneIndex * 192;
  const opacity = interpolate(localFrame, [0, 18, 168, 192], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lift = interpolate(localFrame, [0, 30], [35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const wordLine = (value: string, start: number, size: number) => value.split(" ").map((word, i) => {
    const wordOpacity = interpolate(localFrame, [start + i * 9, start + i * 9 + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return <span key={i} style={{ display: "inline-block", marginRight: 18, opacity: wordOpacity }}>{word}</span>;
  });

  return (
    <AbsoluteFill style={{ backgroundColor: scene.background, color: scene.dark ? "#F5F1EA" : "#20232A", fontFamily: "Arial, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity, transform: `translateY(${lift}px)` }}>
        {sceneIndex === 0 && (
          <>
            <div style={{ position: "absolute", top: 135, left: 0, right: 0, textAlign: "center", fontSize: 28, letterSpacing: 8, opacity: 0.5 }}>INCOMING CALL</div>
            <div style={{ position: "absolute", top: 270, left: "50%", transform: `translateX(-50%) rotate(${Math.sin(localFrame / 4) * 5}deg)` }}><Phone width={245} /></div>
            <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontSize: 54, color: "#A0A09B" }}>●　　　 ●　　　 ●</div>
          </>
        )}
        {sceneIndex === 1 && (
          <>
            <div style={{ position: "absolute", bottom: 220, left: 250, right: 250, height: 34, borderRadius: 8, background: "#8C8176", boxShadow: "0 20px 35px #0002" }} />
            <div style={{ position: "absolute", bottom: 0, left: 360 }}><Figure scale={1.25} /></div>
            <div style={{ position: "absolute", bottom: 255, right: 470, transform: `rotate(${Math.sin(localFrame / 5) * 4}deg)` }}><Phone width={130} /></div>
            <div style={{ position: "absolute", top: 180, right: 250, fontSize: 120, opacity: 0.12 }}>〰</div>
          </>
        )}
        {sceneIndex === 2 && (
          <>
            <div style={{ position: "absolute", bottom: 80, left: 280 }}><Figure scale={1.35} /></div>
            <div style={{ position: "absolute", top: 125, right: 300, width: 560, height: 430, borderRadius: "48% 52% 50% 45%", background: "#F4F1EB", boxShadow: "0 25px 60px #29304418", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Figure light scale={0.78} />
            </div>
            <div style={{ position: "absolute", top: 470, right: 785, fontSize: 100, color: "#8B91A0" }}>?</div>
          </>
        )}
        {sceneIndex === 3 && (
          <>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#121A27 0%,#26364A 58%,#101722 100%)" }} />
            {Array.from({ length: 12 }).map((_, i) => <div key={i} style={{ position: "absolute", bottom: 210, left: i * 165 - 20, width: 125, height: 180 + (i % 4) * 55, background: "#111925", borderRadius: "8px 8px 0 0" }}>{Array.from({ length: 8 }).map((__, j) => <div key={j} style={{ display: "inline-block", width: 9, height: 12, margin: "9px 10px", background: (i + j) % 3 === 0 ? "#D4A96C" : "#425064", opacity: 0.7 }} />)}</div>)}
            <div style={{ position: "absolute", bottom: 0, left: 660 }}><Figure scale={1.15} /></div>
            <div style={{ position: "absolute", bottom: 330, right: 310, width: 5, height: 130, background: "#AEB8C5", transform: "rotate(18deg)", borderRadius: 8 }} />
            <div style={{ position: "absolute", top: 100, left: 0, right: 0, textAlign: "center", fontSize: 25, letterSpacing: 9, color: "#AAB5C4" }}>BALCONY  ·  02:14</div>
          </>
        )}
        {sceneIndex === 4 && (
          <>
            <div style={{ position: "absolute", top: 110, left: "50%", transform: "translateX(-50%)" }}>
              <Phone width={360} />
              <div style={{ position: "absolute", top: 115, left: 30, right: 30, padding: 18, borderRadius: 20, background: "#FFFFFF", color: "#20232A", textAlign: "center", boxShadow: "0 8px 25px #0002" }}>
                <div style={{ fontSize: 18, opacity: 0.55 }}>ЛОКАЦИЯ</div>
                <div style={{ fontSize: 30, fontWeight: 700, marginTop: 10 }}>Ты далеко</div>
                <div style={{ fontSize: 42, fontWeight: 700, marginTop: 15 }}>{Math.round(interpolate(localFrame, [0, 150], [3500, 3500], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))} км</div>
                <div style={{ fontSize: 16, opacity: 0.55, marginTop: 8 }}>Последнее обновление сейчас</div>
              </div>
            </div>
            <div style={{ position: "absolute", bottom: 100, left: 0, right: 0, textAlign: "center", fontSize: 26, letterSpacing: 5, opacity: 0.45 }}>LOCATION SHARING</div>
          </>
        )}
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 110, right: 110, bottom: 105, textAlign: "center", fontWeight: 700, textShadow: scene.dark ? "0 3px 20px #0008" : "none" }}>
        <div style={{ fontSize: 66, lineHeight: 1.2 }}>{wordLine(scene.title, 22, 66)}</div>
        <div style={{ fontSize: 42, marginTop: 22, opacity: 0.82 }}>{wordLine(scene.subtitle, 65, 42)}</div>
      </div>
      <div style={{ position: "absolute", bottom: 38, left: 90, right: 90, height: 5, background: scene.dark ? "#FFFFFF30" : "#20232A20", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${(frame / 959) * 100}%`, background: scene.dark ? "#F5F1EA" : "#20232A" }} />
      </div>
    </AbsoluteFill>
  );
};
