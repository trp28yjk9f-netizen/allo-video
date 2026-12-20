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

const Phone: React.FC<{ width?: number }> = ({ width = 250 }) => (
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
  const lift = interpolate(localFrame, [0, 30], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const wordLine = (value: string, start: number) => value.split(" ").map((word, i) => {
    const wordOpacity = interpolate(localFrame, [start + i * 9, start + i * 9 + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return <span key={i} style={{ display: "inline-block", marginRight: 10, opacity: wordOpacity }}>{word}</span>;
  });

  const safeArt = { position: "absolute" as const, left: "18%", right: "18%", top: "14%", height: "49%", display: "flex", alignItems: "center", justifyContent: "center" as const };
  const captionStyle: React.CSSProperties = {
    position: "absolute", left: "8%", right: "20%", top: "67%",
    textAlign: "center", fontWeight: 700, textShadow: scene.dark ? "0 3px 20px #0008" : "none"
  };

  return (
    <AbsoluteFill style={{ backgroundColor: scene.background, color: scene.dark ? "#F5F1EA" : "#20232A", fontFamily: "Arial, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity, transform: `translateY(${lift}px)` }}>
        {sceneIndex === 0 && (
          <>
            <div style={{ position: "absolute", top: "23%", left: "10%", right: "10%", textAlign: "center", fontSize: 22, letterSpacing: 6, opacity: 0.48 }}>INCOMING CALL</div>
            <div style={{ position: "absolute", top: "42%", left: "50%", width: 0, height: 0 }}>
              {[310, 420, 530].map((diameter, i) => <div key={diameter} style={{ position: "absolute", width: diameter, height: diameter, left: -diameter / 2, top: -diameter / 2, border: "4px solid #111820", borderRadius: "50%", opacity: [0.20, 0.13, 0.08][i], transform: `scale(${1 + Math.sin(localFrame / 7 + i) * 0.035})` }} />)}
              <div style={{ position: "absolute", left: -112, top: -184, width: 224, height: 368, borderRadius: 38, background: "#080A0E", padding: 10, boxSizing: "border-box", boxShadow: "0 32px 80px #0004", transform: `rotate(${Math.sin(localFrame / 4) * 2}deg) translateY(${Math.sin(localFrame / 5) * 5}px)` }}>
                <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 29, background: "linear-gradient(160deg,#242A33,#0D1016)", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ position: "absolute", top: 10, width: 62, height: 6, borderRadius: 8, background: "#050609" }} />
                  <div style={{ marginTop: 66, color: "#F5F5F7", fontSize: 18, opacity: 0.68 }}>входящий вызов</div>
                  <div style={{ marginTop: 12, color: "#FFFFFF", fontSize: 30, fontWeight: 700 }}>Бейби</div>
                  <div style={{ marginTop: 20, width: 72, height: 72, borderRadius: "50%", background: "#313A46", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38 }}>👤</div>
                  <div style={{ position: "absolute", bottom: 30, left: 28, right: 28, display: "flex", justifyContent: "space-between" }}>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#F04444", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 23 }}>×</div>
                    <div style={{ width: 48, height: 48, borderRadius: "50%", background: "#32C765", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 23 }}>⌕</div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", top: "40%", left: "7%", width: "29%", textAlign: "center", fontSize: 39, lineHeight: 1.12, fontWeight: 700, opacity: interpolate(localFrame, [8, 34, 170], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), transform: `translateX(${interpolate(localFrame, [8, 34], [105, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)` }}>бейби звонит</div>
            <div style={{ position: "absolute", top: "40%", right: "7%", width: "25%", textAlign: "center", fontSize: 45, lineHeight: 1.12, fontWeight: 700, opacity: interpolate(localFrame, [18, 44, 170], [0, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), transform: `translateX(${interpolate(localFrame, [18, 44], [-105, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)` }}>«алло»</div>
          </>
        )}
        {sceneIndex === 1 && (
          <div style={safeArt}>
            <div style={{ position: "absolute", bottom: "24%", left: "8%", right: "8%", height: 24, borderRadius: 8, background: "#8C8176", boxShadow: "0 20px 35px #0002" }} />
            <div style={{ position: "absolute", bottom: 0, left: "12%" }}><Figure scale={0.92} /></div>
            <div style={{ position: "absolute", bottom: "28%", right: "10%", transform: `rotate(${Math.sin(localFrame / 5) * 4}deg)` }}><Phone width={115} /></div>
            <div style={{ position: "absolute", top: "10%", right: "12%", fontSize: 100, opacity: 0.12 }}>〰</div>
          </div>
        )}
        {sceneIndex === 2 && (
          <div style={safeArt}>
            <div style={{ position: "absolute", bottom: 0, left: "2%" }}><Figure scale={1.05} /></div>
            <div style={{ position: "absolute", top: "3%", right: "2%", width: "54%", height: "64%", borderRadius: "48% 52% 50% 45%", background: "#F4F1EB", boxShadow: "0 25px 60px #29304418", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Figure light scale={0.65} />
            </div>
            <div style={{ position: "absolute", top: "44%", right: "48%", fontSize: 76, color: "#8B91A0" }}>?</div>
          </div>
        )}
        {sceneIndex === 3 && (
          <>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#121A27 0%,#26364A 58%,#101722 100%)" }} />
            {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ position: "absolute", bottom: "31%", left: `${i * 12 - 5}%`, width: "12%", height: `${18 + (i % 4) * 5}%`, background: "#111925", borderRadius: "8px 8px 0 0" }}>{Array.from({ length: 8 }).map((__, j) => <div key={j} style={{ display: "inline-block", width: 7, height: 10, margin: "8px 7px", background: (i + j) % 3 === 0 ? "#D4A96C" : "#425064", opacity: 0.7 }} />)}</div>)}
            <div style={{ position: "absolute", bottom: "25%", left: "32%" }}><Figure scale={0.92} /></div>
            <div style={{ position: "absolute", top: "16%", left: "8%", right: "20%", textAlign: "center", fontSize: 20, letterSpacing: 6, color: "#AAB5C4" }}>BALCONY · 02:14</div>
            <div style={{ position: "absolute", bottom: "34%", right: "24%", width: 4, height: 105, background: "#AEB8C5", transform: "rotate(18deg)", borderRadius: 8 }} />
          </>
        )}
        {sceneIndex === 4 && (
          <>
            <div style={{ position: "absolute", top: "15%", left: "8%", right: "20%", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative" }}>
                <Phone width={285} />
                <div style={{ position: "absolute", top: 90, left: 24, right: 24, padding: 14, borderRadius: 18, background: "#FFFFFF", color: "#20232A", textAlign: "center", boxShadow: "0 8px 25px #0002" }}>
                  <div style={{ fontSize: 14, opacity: 0.55 }}>ЛОКАЦИЯ</div>
                  <div style={{ fontSize: 24, fontWeight: 700, marginTop: 8 }}>Ты далеко</div>
                  <div style={{ fontSize: 34, fontWeight: 700, marginTop: 12 }}>3500 км</div>
                  <div style={{ fontSize: 12, opacity: 0.55, marginTop: 7 }}>Последнее обновление сейчас</div>
                </div>
              </div>
            </div>
            <div style={{ position: "absolute", top: "59%", left: "8%", right: "20%", textAlign: "center", fontSize: 18, letterSpacing: 4, opacity: 0.45 }}>LOCATION SHARING</div>
          </>
        )}
      </AbsoluteFill>
      {sceneIndex !== 0 && (
        <div style={captionStyle}>
          <div style={{ fontSize: 48, lineHeight: 1.22 }}>{wordLine(scene.title, 22)}</div>
          <div style={{ fontSize: 31, marginTop: 16, opacity: 0.82 }}>{wordLine(scene.subtitle, 65)}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
