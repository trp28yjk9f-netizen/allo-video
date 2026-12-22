import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const fade=(f:number,a=0,b=20)=>interpolate(f,[a,b],[0,1],clamp);
const ink="#191B20", paper="#EAE6DF", skin="#C8A58C", hoodie="#292D34";
const Person:React.FC<{x:number;y:number;scale?:number;girl?:boolean;opacity?:number}> = ({x,y,scale=1,girl=false,opacity=1}) => <g transform={"translate("+x+" "+y+") scale("+scale+")"} opacity={opacity}>
  {girl?<><path d="M-55 40 Q-80 -70 -35 -105 Q35 -135 57 -50 L55 180 L-60 180Z" fill="#C9BDAF"/><ellipse cy="-45" rx="40" ry="50" fill={skin}/><path d="M-42 -52 Q-55 -112 0 -112 Q52 -100 43 -43 Q15 -72 -12 -65Z" fill="#C9BDAF"/><path d="M-75 50 Q-50 15 -28 15 L28 15 Q55 18 75 50 L95 210 L-95 210Z" fill="#F2EEE7"/><path d="M-55 205 L-58 345 L-12 345 L-5 210 M15 210 L17 345 L60 345 L58 205" fill="#D9D1C8"/></>:<><path d="M-43 -60 Q-55 -118 -5 -120 Q50 -120 47 -65 L35 12 L-45 12Z" fill="#111318"/><ellipse cy="-43" rx="41" ry="50" fill={skin}/><path d="M-44 -52 Q-54 -110 -7 -115 Q30 -127 48 -72 L26 -63 Q4 -83 -16 -68Z" fill="#111318"/><path d="M-78 45 Q-48 14 -30 16 L30 16 Q55 16 78 45 L98 210 L-98 210Z" fill={hoodie}/><path d="M-65 204 L-61 345 L-12 345 L-5 210 M14 210 L16 345 L65 345 L66 204" fill="#20242B"/><path d="M-72 345 L-6 345 L-5 360 L-80 360 M16 345 L66 345 L83 360 L14 360" fill="#101318"/></>}
</g>;
const Phone:React.FC<{x:number;y:number;scale?:number;angle?:number}> = ({x,y,scale=1,angle=0})=><g transform={"translate("+x+" "+y+") rotate("+angle+") scale("+scale+")"}><rect x="-72" y="-137" width="144" height="274" rx="24" fill="#171A20" stroke="#555B63" strokeWidth="5"/><rect x="-63" y="-128" width="126" height="256" rx="18" fill="#F8F6F1"/><rect x="-22" y="-119" width="44" height="6" rx="3" fill="#20242B"/><path d="M-63 -15 Q0 -60 63 -15 L63 70 L-63 70Z" fill="#DCE5E4"/><circle cx="-25" cy="0" r="12" fill="#E8B879"/><circle cx="35" cy="34" r="12" fill="#8EA6A5"/><rect x="-40" y="88" width="80" height="22" rx="11" fill="#E5E1DA"/></g>;
const Handset:React.FC=()=> <g><path d="M-115 -47 Q-145 -83 -117 -105 L-82 -128 Q-60 -140 -43 -118 L-12 -75 Q2 -55 -17 -37 L-36 -18 Q-3 34 39 49 L59 28 Q77 10 98 25 L137 53 Q159 69 143 91 L119 125 Q103 148 72 136 Q-20 100 -82 27 Q-113 -10 -115 -47Z" fill="#090B0F" stroke="#343941" strokeWidth="7" strokeLinejoin="round"/><path d="M-108 -87 L-77 -110 Q-67 -116 -58 -103 L-34 -69 Q-27 -58 -38 -48 L-57 -29 Q-82 -48 -108 -87Z M65 57 L89 33 Q99 23 111 33 L143 57 Q154 66 143 81 L120 113 Q91 99 65 57Z" fill="#252A32"/></g>;
const Caption:React.FC<{line1:string;line2:string;color?:string}> = ({line1,line2,color=ink})=>{const f=useCurrentFrame();const words=(s:string,start:number)=><>{s.split(" ").map((w,i)=><span key={i} style={{display:"inline-block",marginRight:10,opacity:fade(f,start+i*8,start+i*8+9),transform:"translateY("+interpolate(f,[start+i*8,start+i*8+9],[12,0],clamp)+"px)"}}>{w}</span>)}</>;return <><div style={{position:"absolute",top:"70%",left:"7%",right:"7%",textAlign:"center",fontSize:42,fontWeight:700,color,lineHeight:1.2}}>{words(line1,22)}</div><div style={{position:"absolute",top:"75%",left:"8%",right:"8%",textAlign:"center",fontSize:31,color:color==ink?"#77716A":"#C4C8CE"}}>{words(line2,58)}</div></>};
export const AlloVideo:React.FC=()=>{
 const frame=useCurrentFrame(), scene=Math.min(4,Math.floor(frame/192)), f=frame-scene*192;
 const bg=[paper,"#E8E4DE","#E6E2DC","#111A27","#E7E4DE"][scene];
 return <AbsoluteFill style={{background:bg,overflow:"hidden",fontFamily:"Arial,sans-serif"}}>
 <AbsoluteFill style={{opacity:interpolate(f,[0,12,174,192],[0,1,1,0],clamp)}}>
 {scene===0&&<>
  <div style={{position:"absolute",top:"19%",left:0,right:0,textAlign:"center",fontSize:18,letterSpacing:8,color:"#8C8881"}}>INCOMING CALL</div>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   {[210,300,390].map((r,i)=><ellipse key={r} cx="540" cy="780" rx={r+Math.sin(f/8+i)*7} ry={r*.62} fill="none" stroke="#22262C" strokeWidth="4" opacity={.17-i*.035}/>)}
   <g transform={"translate(540 780) rotate("+(Math.sin(f/5)*3)+") scale(1.7)"}><Handset/></g>
   <path d="M210 780 Q170 740 210 700 M870 700 Q910 740 870 780" fill="none" stroke="#8E8981" strokeWidth="4" opacity=".6"/>
  </svg>
  <div style={{position:"absolute",top:"41%",left:"5%",width:"32%",textAlign:"center",fontSize:42,fontWeight:700,lineHeight:1.1,opacity:fade(f,12,36),transform:"translateX("+interpolate(f,[12,36],[75,0],clamp)+"px)"}}>бейби<br/>звонит</div>
  <div style={{position:"absolute",top:"41%",right:"5%",width:"27%",textAlign:"center",fontSize:47,fontWeight:700,opacity:fade(f,24,48),transform:"translateX("+interpolate(f,[24,48],[-75,0],clamp)+"px)"}}>«алло»</div>
 </>}
 {scene===1&&<>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <ellipse cx="530" cy="1295" rx="420" ry="42" fill="#6F675F" opacity=".13"/><rect x="110" y="1070" width="860" height="34" rx="12" fill="#8D8278"/><rect x="145" y="1102" width="28" height="320" fill="#776D65"/><rect x="907" y="1102" width="28" height="320" fill="#776D65"/>
   <Person x={360} y={1090} scale={1.05}/><g transform={"translate(770 "+(1000+Math.sin(f/5)*5)+") rotate("+(Math.sin(f/6)*3)+")"}><Phone x={0} y={0} scale={.65}/></g>
   <path d="M690 790 Q765 675 850 790" fill="none" stroke="#B4AAA0" strokeWidth="5" strokeDasharray="9 13"/>
   <g opacity={fade(f,20,45)} transform={"translate(750 475) scale("+(.8+.2*fade(f,20,45))+")"}><path d="M-180 30 Q-220 -60 -130 -100 Q-70 -180 15 -120 Q110 -170 160 -85 Q250 -10 160 60 Q130 125 20 100 L-120 105 Q-205 110 -180 30Z" fill="#F8F5F0" stroke="#BEB7AE" strokeWidth="5"/><Person x={0} y={5} scale={.43} girl/></g>
   <path d="M550 1015 Q620 930 670 900" fill="none" stroke="#9B9187" strokeWidth="4" strokeDasharray="8 12"/>
  </svg>
  <div style={{position:"absolute",top:"15%",left:0,right:0,textAlign:"center",fontSize:18,letterSpacing:6,color:"#89837B"}}>THE THOUGHTS I CAN'T TURN OFF</div><Caption line1="бейби звонит алло," line2="но не беру телефон"/>
 </>}
 {scene===2&&<>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <ellipse cx="540" cy="1320" rx="410" ry="45" fill="#6F675F" opacity=".12"/>
   <Person x={355} y={1025} scale={1.02} opacity={1-fade(f,76,164)*.94}/><Person x={730} y={1025} scale={1.02} girl/>
   {Array.from({length:28}).map((_,i)=>{const a=i*2.399,r=120+(i%6)*34,t=fade(f,75+(i%7)*3,155+(i%7)*3),x=355+Math.cos(a)*r*t,y=900+Math.sin(a)*r*t;return <rect key={i} x={x} y={y} width={8+i%3*3} height={8+i%3*3} rx="2" fill={i%2?"#343943":"#9A9288"} opacity={t*.9} transform={"rotate("+i*21+" "+x+" "+y+")"}/>})}
   <path d="M470 780 Q540 700 615 780" fill="none" stroke="#B9B1A8" strokeWidth="4" strokeDasharray="8 12"/><text x="540" y="740" textAnchor="middle" fontSize="76" fill="#8B8985">?</text>
  </svg>
  <div style={{position:"absolute",top:"15%",left:0,right:0,textAlign:"center",fontSize:18,letterSpacing:6,color:"#89837B"}}>SOMEWHERE BETWEEN US</div><Caption line1="меня сегодня нет рядом" line2="и с нею что-то не то…"/>
 </>}
 {scene===3&&<>
  <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,#111A27 0%,#26364A 57%,#101722 100%)"}}/>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <circle cx="825" cy="330" r="76" fill="#E7D7B7" opacity=".85"/>
   {Array.from({length:11}).map((_,i)=><g key={i}><rect x={i*104-12} y={720+i%4*35} width="110" height={570-i%3*50} fill="#0C1420"/>{Array.from({length:8}).map((__,j)=><rect key={j} x={i*104+10+j%3*27} y={770+j*45} width="10" height="17" fill={(i+j)%3===0?"#D6A76B":"#53647A"} opacity=".7"/>)}</g>)}
   <path d="M0 1300 Q250 1250 500 1310 T1080 1280 L1080 1920 L0 1920Z" fill="#0D1420"/>
   <Person x={400} y={1000} scale={.94} opacity={1-fade(f,75,160)*.94}/>
   {Array.from({length:32}).map((_,i)=>{const a=i*2.399,r=100+i%7*29,t=fade(f,75+i%8*3,155+i%8*3),x=400+Math.cos(a)*r*t,y=890+Math.sin(a)*r*t;return <rect key={i} x={x} y={y} width="10" height="13" rx="2" fill={i%2?"#353D49":"#A69B8D"} opacity={t*.85} transform={"rotate("+i*19+" "+x+" "+y+")"}/>})}
   <Person x={730} y={1000} scale={.94} girl/>
   <path d="M445 1010 Q490 940 530 1015" stroke="#D7C6AE" strokeWidth="7" strokeLinecap="round" fill="none" opacity={fade(f,80,100)}/>
   <circle cx="550" cy="1000" r={8+fade(f,80,150)*26} fill="#E8B879" opacity=".7"/>
  </svg>
  <div style={{position:"absolute",top:"18%",left:0,right:0,textAlign:"center",fontSize:18,letterSpacing:7,color:"#B9C1CA"}}>BALCONY · 02:14</div><Caption line1="я один, я курю," line2="я вышел на балкон" color="#F5F1EA"/>
 </>}
 {scene===4&&<>
  <svg viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,width:"100%",height:"100%"}}>
   <path d="M0 510 Q250 420 520 520 T1080 480 L1080 1320 L0 1320Z" fill="#D6DCD9"/><path d="M0 800 Q270 700 540 800 T1080 750" fill="none" stroke="#B8C2C0" strokeWidth="4"/>
   <g transform={"translate(540 "+(780+Math.sin(f/8)*4)+") rotate(-7)"}><Phone x={0} y={0} scale={1.48}/></g>
   <g transform="translate(540 780)"><rect x="-84" y="-86" width="168" height="188" rx="18" fill="#F9F8F4"/><text x="0" y="-52" textAnchor="middle" fontSize="14" letterSpacing="3" fill="#8A8F91">FIND MY</text><circle cx="-42" cy="-15" r="13" fill="#8BA9A6"/><circle cx="43" cy="35" r="13" fill="#D6A66E"/><path d="M-42 -15 Q-8 -8 43 35" fill="none" stroke="#839A98" strokeWidth="3" strokeDasharray="6 6"/><text x="0" y="82" textAnchor="middle" fontSize="29" fontWeight="700" fill="#252A30">3500 км</text></g>
   <g transform="translate(820 1120) rotate(-17) scale(1.2)"><path d="M-90 160 Q-130 70 -100 -10 Q-80 -70 -45 -45 Q-25 -35 -20 10 L-10 -110 Q0 -145 25 -130 Q45 -120 35 -80 L35 -5 L53 -75 Q65 -100 84 -85 Q101 -70 82 -25 L70 25 Q112 -12 130 10 Q146 30 112 72 L65 150 Q25 205 -40 195Z" fill="#C9A98F" stroke="#A88973" strokeWidth="5"/></g>
  </svg>
  <div style={{position:"absolute",top:"16%",left:0,right:0,textAlign:"center",fontSize:18,letterSpacing:5,color:"#8A8983"}}>LOCATION SHARING</div><Caption line1="ты одна, ты одна," line2="ты так далеко"/>
 </>}
 </AbsoluteFill></AbsoluteFill>;
};