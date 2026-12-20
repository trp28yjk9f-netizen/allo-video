import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const scenes = [
  { title: "бейби звонит", subtitle: "— алло…", background: "#E8E3DC" },
  { title: "бейби звонит алло,", subtitle: "но не беру телефон", background: "#D8D5D0" },
  { title: "меня сегодня нет рядом", subtitle: "и с нею что-то не то…", background: "#D9DDE5" },
  { title: "я один, я курю,", subtitle: "я вышел на балкон", background: "#222936" },
  { title: "ты одна, ты одна,", subtitle: "ты так далеко", background: "#D9DDE5" }
];

export const AlloVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneIndex = Math.min(Math.floor(frame / 192), scenes.length - 1);
  const scene = scenes[sceneIndex];
  const localFrame = frame - sceneIndex * 192;
  const opacity = interpolate(localFrame, [0, 18, 168, 192], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });
  const translateY = interpolate(localFrame, [0, 24], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp"
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.background,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
        color: sceneIndex === 3 ? "#F5F1EA" : "#20232A"
      }}
    >
      <div
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          textAlign: "center",
          padding: 80
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          {scene.title}
        </div>
        <div style={{ fontSize: 48, marginTop: 24, opacity: 0.78 }}>
          {scene.subtitle}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 42,
          left: 64,
          right: 64,
          height: 5,
          background: "rgba(0,0,0,0.12)",
          borderRadius: 999,
          overflow: "hidden"
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${(frame / 959) * 100}%`,
            background: sceneIndex === 3 ? "#F5F1EA" : "#20232A"
          }}
        />
      </div>
    </AbsoluteFill>
  );
};