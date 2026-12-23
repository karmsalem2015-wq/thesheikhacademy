"use client";
import { useEffect, useRef } from "react";
import { CalendarClock, GraduationCap, Globe2, Video } from "lucide-react";

import { iconData } from "./emblems";

const benefits = [
  [GraduationCap, "Expert Teachers", "Male & female tutors"],
  [Video, "Live Classes", "Personalized lessons"],
  [CalendarClock, "Flexible Schedule", "In your time zone"],
  [Globe2, "Learn Anywhere", "For kids & adults"],
] as const;

export default function Benefits(){
  const section=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const root=section.current!;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let clean:(()=>void)|undefined;
    let loading=false, visible=false, stopped=false;
    async function draw(){
      if(loading || clean || !visible || stopped || reduced.matches)return;
      loading=true;
      const module=await import("lottie-web/build/player/lottie_light").catch(()=>null);
      if(!module){loading=false;return;}
      const lottie=module.default;
      loading=false;
      if(stopped||!visible)return;
      const cleanup=Array.from(root.querySelectorAll<HTMLElement>(".benefit")).map((item,index)=>{
        const target=item.querySelector<HTMLElement>(".drawing")!;
        const animation=lottie.loadAnimation({container:target,renderer:"svg",animationData:iconData(index),autoplay:false,loop:false});
        const play=()=>{if(!reduced.matches)animation.goToAndPlay(0,true)};
        item.classList.add("ready");
        const timer=setTimeout(play,index*110);
        item.addEventListener("pointerenter",play);
        return ()=>{clearTimeout(timer);item.removeEventListener("pointerenter",play);animation.destroy();item.classList.remove("ready")};
      });
      clean=()=>cleanup.forEach(fn=>fn());
    }
    function sync(){
      if(visible) void draw();
      else {clean?.();clean=undefined}
    }
    if (typeof IntersectionObserver === "undefined") return;
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.1});
    observer.observe(root);
    const adjust=()=>{clean?.();clean=undefined;sync()};
    reduced.addEventListener("change",adjust);
    return ()=>{stopped=true;observer.disconnect();clean?.();reduced.removeEventListener("change",adjust)};
  },[]);
  return <div ref={section} className="benefits" data-stage="">
    <div className="shell grid grid-cols-2 lg:grid-cols-4">
      {benefits.map(([Icon,title,sub],i)=><div className="benefit flex items-center gap-4" key={title} data-reveal="item" data-delay={i > 0 ? String(i) : undefined}>
        <span className="medal" aria-hidden="true"><Icon strokeWidth={1.35} size={36}/><span className="drawing"/></span>
        <div><strong>{title}</strong><div>{sub}</div></div>
      </div>)}
    </div>
  </div>;
}

