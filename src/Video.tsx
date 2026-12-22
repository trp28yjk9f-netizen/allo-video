import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};
const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
const move = (f: number, a: number, b: number, from: number, to = 0) => interpolate(f, [a, b], [from, to], clamp);
const ink = "#202126";
const paper = "#EEEAE3";
const muted = "#9A938A";

const Person: React.FC<{x:number;y:number;girl?:boolean;scale?:number;opacity?:number}> = ({x,y,girl=false,scale=1,opacity=1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    {girl ? <>
      <path d="M-42 -76 Q-78 -135 -51 -185 Q-23 -230 29 -206 Q85 -180 63 -100 L72 180 L-72 180 L-63 -85Z" fill="#BDAE9E"/>
      <ellipse cx="0" cy="-112" rx="43" ry="54" fill="#D6B69D"/>
      <path d="M-45 -126 Q-55 -192 -5 -203 Q45 -205 52 -144 Q25 -162 5 -155 Q-20 -150 -45 -126Z" fill="#C8B9A8"/>
      <path d="M-66 -45 Q-42 -65 -25 -64 L26 -64 Q48 -62 66 -42 L88 155 L-88 155Z" fill="#F5F1EA" stroke="#D2C9BE" strokeWidth="3"/>
      <path d="M-46 150 L-48 310 L-12 310 L-4 155 M15 155 L20 310 L55 310 L48 150" fill="#D8D0C6"/>
      <path d="M-54 -34 Q-84 30 -77 88 M54 -34 Q78 18 74 75" stroke="#BDAE9E" strokeWidth="18" strokeLinecap="round" fill="none"/>
    </> : <>
      <path d="M-48 -140 Q-72 -204 -16 -220 Q44 -232 57 -170 L48 -78 L-55 -76Z" fill="#15171B"/>
      <ellipse cx="0" cy="-120" rx="43" ry="54" fill="#B98F76"/>
      <path d="M-47 -135 Q-55 -205 -5 -215 Q40 -221 53 -164 L30 -157 Q6 -177 -15 -157 Q-32 -145 -47 -135Z" fill="#17191D"/>
      <path d="M-69 -52 Q-45 -70 -25 -70 L28 -70 Q49 -68 70 -50 L90 154 L-90 154Z" fill="#282C33" stroke="#171A20" strokeWidth="3"/>
      <path d="M-50 150 L-54 310 L-14 310 L-4 155 M15 155 L20 310 L58 310 L49 150" fill="#20242A"/>
      <path d="M-57 310 L-5 310 L8 329 L-72 329Z M18 310 L60 310 L76 329 L12 329Z" fill="#111419"/>
      <path d="M-53 -35 Q-83 5 -80 62 M53 -35 Q82 4 78 58" stroke="#282C33" strokeWidth="22" strokeLinecap="round" fill="none"/>
    </>}
  </g>
);

const Handset: React.FC = () => (
  <g>
    <path d="M-130 -54 Q-153 -91 -119 -116 L-82 -140 Q-57 -154 -39 -127 L-8 -82 Q8 -58 -13 -37 L-34 -17 Q-5 28 40 48 L61 27 Q80 8 103 25 L145 54 Q166 70 148 96 L122 131 Q105 153 72 139 Q-25 102 -89 25 Q-122 -13 -130 -54Z" fill="#101216" stroke="#444951" strokeWidth="7" strokeLinejoin="round"/>
    <path d="M-119 -91 L-81 -120 Q-69 -128 -59 -111 L-35 -75 Q-27 -62 -40 -50 L-61 -30 Q-94 -54 -119 -91Z M68 57 L92 34 Q104 23 117 35 L151 60 Q161 68 149 85 L121 117 Q88 98 68 57Z" fill="#292D34"/>
    <path d="M-95 -95 L-67 -113 M93 69 L121 91" stroke="#555B63" strokeWidth="4" strokeLinecap="round"/>
  </g>
);

const Phone: React.FC<{x:number;y:number;scale?:number;rotation?:number}> = ({x,y,scale=1,rotation=0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <rect x="-72" y="-137" width="144" height="274" rx="25" fill="#15181D" stroke="#555B63" strokeWidth="5"/>
    <rect x="-63" y="-128" width="126" height="256" rx="18" fill="#F8F7F3"/>
    <rect x="-20" y="-119" width="40" height="6" rx="3" fill="#20242A"/>
    <rect x="-53" y="-91" width="106" height="195" rx="10" fill="#E4EAE7"/>
    <path d="M-53 12 Q-20 -27 9 -3 T53 -10 L53 104 L-53 104Z" fill="#D4DEDA"/>
    <path d="M-53 40 Q-8 9 15 37 T53 23" fill="none" stroke="#AABBB5" strokeWidth="3"/>
    <circle cx="-24" cy="-23" r="10" fill="#D8A66C"/><circle cx="30" cy="38" r="10" fill="#849E9A"/>
    <rect x="-37" y="83" width="74" height="8" rx="4" fill="#C7D0CC"/>
  </g>
);

const Caption: React.FC<{first:string;second:string;light?:boolean}> = ({first,second,light=false}) => {
  const f=useCurrentFrame();
  const line=(s:string,start:number,size:number,color:string)=><div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",columnGap:12,rowGap:4}}>{s.split(" ").map((word,i)=><span key={i} style={{opacity:fade(f,start+i*7,start+i*7+9),transform:`translateY(${move(f,start+i*7,start+i*7+9,13)}px)`,fontSize:size}}>{word}</span>)}</div>;
  return <div style={{position:"absolute",left:"8%",right:"8%",top:"78%",textAlign:"center",fontWeight:650,lineHeight:1.3,color:light?"#F4F0E9":ink,textShadow:light?"0 2px 12px #0008":"none"}}>
    {line(first,24,37,ink)}
    <div style={{marginTop:16,opacity:.76,fontWeight:450}}>{line(second,57,26,ink)}</div>
  </div>;
};

const SceneOne: React.FC<{f:number}> = ({f}) => <>
  <div style={{position:"absolute",top:"17%",left:0,right:0,textAlign:"center",letterSpacing:7,fontSize:17,color:"#918A81"}}>INCOMING CALL</div>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
    {[215,300,390].map((r,i)=><ellipse key={r} cx="540" cy="765" rx={r+Math.sin(f/8+i)*9} ry={r*.62} fill="none" stroke="#77716A" strokeWidth="3" opacity={.24-i*.045}/>)}
    <g transform={`translate(540 765) rotate(${Math.sin(f/6)*3}) scale(1.75)`}><Handset/></g>
    <path d="M190 765 Q135 710 190 655 M890 655 Q945 710 890 765" fill="none" stroke="#918A81" strokeWidth="5" strokeLinecap="round" opacity=".7"/>
  </svg>
  <div style={{position:"absolute",top:"41%",left:"5%",width:"32%",fontSize:42,lineHeight:1.12,fontWeight:700,textAlign:"center",opacity:fade(f,12,35),transform:`translateX(${move(f,12,35,65)}px)`}}>бейби<br/>звонит</div>
  <div style={{position:"absolute",top:"41%",right:"5%",width:"27%",fontSize:48,fontWeight:700,textAlign:"center",opacity:fade(f,25,48),transform:`translateX(${move(f,25,48,-65)}px)`}}>«алло»</div>
</>;

const SceneTwo: React.FC<{f:number}> = ({f}) => <>
  <div style={{position:"absolute",top:"15%",left:0,right:0,textAlign:"center",letterSpacing:6,fontSize:16,color:"#938C83"}}>THE THOUGHTS I CAN'T TURN OFF</div>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
    <ellipse cx="540" cy="1225" rx="425" ry="38" fill="#766E65" opacity=".13"/>
    <rect x="105" y="990" width="870" height="32" rx="9" fill="#968A7F"/>
    <rect x="140" y="1020" width="28" height="270" fill="#7E746A"/><rect x="912" y="1120" width="28" height="305" fill="#7E746A"/>
    <path d="M168 1130 L912 1130" stroke="#B8ADA1" strokeWidth="5"/>
    <g transform="translate(385 990) scale(.93)"><Person x={0} y={0}/></g>
    <Phone x={760} y={920} scale={.65} rotation={Math.sin(f/6)*4}/>
    <path d="M720 850 Q750 765 820 725" stroke="#B5AAA0" strokeWidth="4" strokeDasharray="8 12" fill="none"/>
    <g opacity={fade(f,20,45)} transform={`translate(765 495) scale(${.82+.18*fade(f,20,45)})`}>
      <path d="M-185 28 Q-220 -60 -145 -98 Q-90 -169 -15 -126 Q65 -172 132 -110 Q222 -52 175 33 Q150 103 54 100 L-120 104 Q-198 105 -185 28Z" fill="#F8F5F0" stroke="#BDB4AA" strokeWidth="5"/>
      <Person x={0} y={4} girl scale={.48}/>
    </g>
    <path d="M570 1000 Q640 900 690 855" stroke="#A79B90" strokeWidth="4" strokeDasharray="8 12" fill="none"/>
    <path d="M725 965 Q750 940 775 965" stroke="#A79B90" strokeWidth="4" fill="none"/>
  </svg>
  <Caption first="бейби звонит, алло," second="но не беру телефон"/>
</>;

const SceneThree: React.FC<{f:number}> = ({f}) => <>
  <div style={{position:"absolute",top:"15%",left:0,right:0,textAlign:"center",letterSpacing:6,fontSize:16,color:"#8D867E"}}>SOMEWHERE BETWEEN US</div>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
    <ellipse cx="540" cy="1250" rx="390" ry="42" fill="#7B736A" opacity=".13"/>
    <Person x={390} y={900} scale={1.0} opacity={1-fade(f,80,164)*.98}/>
    <Person x={730} y={900} girl scale={1.0}/>
    <path d="M455 820 Q540 745 615 820" fill="none" stroke="#B5AAA0" strokeWidth="4" strokeDasharray="7 12" opacity={fade(f,40,65)}/>
    <text x="540" y="755" textAnchor="middle" fontSize="82" fontWeight="300" fill="#89837B" opacity={fade(f,40,65)}>?</text>
    {Array.from({length:42}).map((_,i)=>{
      const a=i*2.399, radius=95+(i%7)*31, t=fade(f,73+(i%8)*3,150+(i%8)*3);
      const x=390+Math.cos(a)*radius*t, y=790+Math.sin(a)*radius*t;
      return <rect key={i} x={x} y={y} width={7+i%3*3} height={8+i%4*2} rx="2" fill={i%2?"#343942":"#A79B8E"} opacity={t*.9} transform={`rotate(${i*23} ${x} ${y})`}/>;
    })}
    <path d="M520 1040 Q570 995 610 1030" stroke="#BDAE9E" strokeWidth="3" strokeDasharray="5 10" fill="none" opacity={fade(f,90,120)}/>
  </svg>
  <Caption first="меня сегодня нет рядом" second="и с нею что-то не то…"/>
</>;

const SceneFour: React.FC<{f:number}> = ({f}) => <>
  <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,#101827 0%,#26364A 52%,#111923 100%)"}}/>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
    <circle cx="835" cy="275" r="62" fill="#E8DCC3" opacity=".92"/>
    <g fill="#0C1420">
      <path d="M0 760 L0 600 L115 600 L115 760Z M125 760 L125 520 L250 520 L250 760Z M265 760 L265 650 L390 650 L390 760Z M405 760 L405 555 L540 555 L540 760Z M555 760 L555 625 L680 625 L680 760Z M695 760 L695 480 L830 480 L830 760Z M845 760 L845 590 L980 590 L980 760Z M995 760 L995 650 L1080 650 L1080 760Z"/>
    </g>
    {Array.from({length:42}).map((_,i)=><rect key={i} x={25+(i%14)*75} y={550+Math.floor(i/14)*58+(i%3)*8} width="12" height="20" rx="2" fill={i%4===0?"#D6A76B":"#71849A"} opacity=".7"/>)}
    <path d="M0 780 L1080 780 L1080 1920 L0 1920Z" fill="#101722" opacity=".38"/>
    <rect x="35" y="350" width="1010" height="760" rx="5" fill="#182432" stroke="#71808C" strokeWidth="12"/>
    <path d="M545 355 L545 1110 M42 1080 L1038 1080" stroke="#75818A" strokeWidth="9" opacity=".8"/>
    <path d="M0 1125 L1080 1125" stroke="#A3AAB0" strokeWidth="12"/>
    <path d="M0 1125 L0 1435 M1080 1125 L1080 1435" stroke="#6D7882" strokeWidth="14"/>
    {Array.from({length:13}).map((_,i)=><path key={i} d={"M" + (i*90) + " 1125 L" + (i*90) + " 1435"} stroke="#87919A" strokeWidth="7"/>)}
    <path d="M0 1435 L1080 1435" stroke="#A3AAB0" strokeWidth="13"/>
    <path d="M0 1460 L1080 1460" stroke="#050A11" strokeWidth="30" opacity=".65"/>
    <path d="M0 1475 L1080 1475 L1080 1920 L0 1920Z" fill="#172231" opacity=".9"/>
    <path d="M0 1475 L540 1570 L1080 1475 M540 1570 L540 1920" fill="none" stroke="#344457" strokeWidth="5" opacity=".55"/>
    <Person x={480} y={1005} scale={.94}/>
    <g opacity={fade(f,20,34)} transform="translate(558 925) rotate(-18)">
      <rect x="-2" y="-25" width="48" height="9" rx="4.5" fill="#E8DED0" stroke="#A99B8C" strokeWidth="2"/>
      <rect x="37" y="-25" width="9" height="9" rx="3" fill="#E5A05E"/>
      <circle cx="45" cy="-20.5" r="7" fill="#F1A45D" opacity=".45"/>
    </g>
    <path d="M566 900 Q594 869 574 843 Q554 820 584 794 Q609 773 590 744" stroke="#C9C9C5" strokeWidth="5" fill="none" opacity={fade(f,30,80)} strokeLinecap="round"/>
    <text x="890" y="315" textAnchor="middle" fontSize="27" letterSpacing="4" fill="#C5CCD3">02:14</text>
  </svg>
  <Caption first="я один, я курю," second="я вышел на балкон" light/>
</>;

const SceneFive: React.FC<{f:number}> = ({f}) => <>
  <div style={{position:"absolute",top:"15%",left:0,right:0,textAlign:"center",letterSpacing:6,fontSize:16,color:"#8D867E"}}>LOCATION SHARING</div>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
    <path d="M0 510 Q250 420 520 520 T1080 480 L1080 1340 L0 1340Z" fill="#DCE2DE"/>
    <path d="M0 800 Q270 700 540 800 T1080 750" fill="none" stroke="#C0CBC5" strokeWidth="4"/>
    <path d="M120 610 L260 555 L380 630 L520 565 L660 640 L810 570 L970 630" stroke="#C6D0CB" strokeWidth="3" fill="none"/>
    <g transform={`translate(540 ${800+Math.sin(f/8)*4}) rotate(-7)`}>
      <rect x="-110" y="-205" width="220" height="410" rx="34" fill="#15181D" stroke="#4E555D" strokeWidth="7"/>
      <rect x="-99" y="-194" width="198" height="388" rx="26" fill="#F8F7F3"/>
      <rect x="-34" y="-184" width="68" height="12" rx="6" fill="#1C2025"/>
      <text x="0" y="-140" textAnchor="middle" fontSize="18" letterSpacing="3" fill="#858B89">FIND MY</text>
      <rect x="-82" y="-120" width="164" height="226" rx="12" fill="#E2E9E5"/>
      <path d="M-82 -12 L-38 -52 L-4 -28 L35 -76 L82 -38 M-82 56 L-34 25 L8 54 L82 8" stroke="#C1CDC7" strokeWidth="7" fill="none"/>
      <path d="M-48 -10 Q-5 15 48 60" stroke="#809B94" strokeWidth="4" strokeDasharray="8 8" fill="none"/>
      <circle cx="-48" cy="-10" r="14" fill="#8EA9A0" stroke="#F8F7F3" strokeWidth="5"/>
      <circle cx="48" cy="60" r="14" fill="#D5A36B" stroke="#F8F7F3" strokeWidth="5"/>
      <text x="0" y="153" textAnchor="middle" fontSize="31" fontWeight="700" fill="#24282D">3500 км</text>
    </g>
    <g transform="translate(815 1100) rotate(-17)">
      <path d="M-70 190 Q-105 171 -112 116 L-121 43 Q-124 15 -105 5 Q-84 -5 -72 22 L-55 67 L-59 -91 Q-59 -122 -34 -125 Q-7 -128 -6 -96 L-2 15 L8 -118 Q10 -151 37 -149 Q65 -147 60 -112 L47 24 L66 -82 Q72 -112 98 -104 Q123 -96 111 -63 L87 55 L111 26 Q130 8 148 28 Q164 48 144 73 L94 160 Q69 207 18 219 Q-30 229 -70 190Z" fill="#C99F83" stroke="#A77E66" strokeWidth="5" strokeLinejoin="round"/>
      <path d="M-94 45 Q-76 83 -54 98 M-28 8 Q-22 49 -5 68 M25 19 Q31 57 47 69 M72 40 Q81 67 95 73" fill="none" stroke="#A77E66" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M-48 -83 Q-39 -101 -22 -93 M19 -105 Q34 -123 49 -105 M76 -65 Q89 -82 102 -66" fill="none" stroke="#E0BBA1" strokeWidth="4" strokeLinecap="round"/>
      <path d="M-64 185 Q-18 222 35 205" fill="none" stroke="#E4C0A5" strokeWidth="5" strokeLinecap="round" opacity=".8"/>
    </g> </svg>
  <Caption first="ты одна, ты одна," second="ты так далеко"/>
</>;

export const AlloVideo: React.FC = () => {
  const frame=useCurrentFrame();
  const scene=Math.min(4,Math.floor(frame/192));
  const f=frame-scene*192;
  const backgrounds=[paper,"#EAE6DF","#EAE6DF","#111A27","#EAE6DF"];
  return <AbsoluteFill style={{background:backgrounds[scene],overflow:"hidden",fontFamily:"Arial, sans-serif"}}>
    <AbsoluteFill style={{opacity:interpolate(f,[0,12,174,192],[0,1,1,0],clamp)}}>
      {scene===0&&<SceneOne f={f}/>}
      {scene===1&&<SceneTwo f={f}/>}
      {scene===2&&<SceneThree f={f}/>}
      {scene===3&&<SceneFour f={f}/>}
      {scene===4&&<SceneFive f={f}/>}
    </AbsoluteFill>
  </AbsoluteFill>;
};
