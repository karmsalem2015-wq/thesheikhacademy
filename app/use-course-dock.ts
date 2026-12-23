import { useEffect, type RefObject } from "react";

// Measure the untransformed layout so movement of a tile never feeds back
// into the pointer distance. Only animate transforms, not the flex layout.
export function useCourseDock(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const strip = ref.current!;
    const tiles = Array.from(strip.querySelectorAll("button"));
    const enabled = matchMedia("(min-width:768px) and (any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference)");
    let frame = 0;
    let pointer = 0;
    function paint() {
      frame = 0;
      const bounds = strip.getBoundingClientRect();
      const x = pointer - bounds.left + strip.scrollLeft;
      const cells = tiles.map(tile => ({width:tile.offsetWidth, height:tile.clientHeight, center:tile.offsetLeft + tile.offsetWidth/2}));
      const total = cells.reduce((sum, cell) => sum + cell.width, 0);
      const pitch = total/cells.length + 12;
      const weights = cells.map(({center}) => {
        const d = Math.min(1, Math.abs(center-x)/(pitch*2.55));
        return (1 + Math.cos(d*Math.PI))/2;
      });
      const peak = Math.min(52, pitch*.43, Math.max(26,innerHeight*.061));
      // Use spare space beside the strip first, then spread the rest of the
      // added width over distant tiles. Keep playback controls in place.
      const space = strip.dataset.fit==="yes" ? Math.min(66, bounds.left*.55) : 0;
      const extra = weights.reduce((sum,w,i) => sum + w*cells[i].width*.42,0);
      const shrink = Math.max(0,extra-space)/total;
      let delta = -Math.min(space,extra);
      const scale = weights.map(w => 1 - shrink + .42*w);
      const shift = cells.map(({width},i) => {
        const change = width*(scale[i]-1);
        delta += change;
        return delta-change/2;
      });
      strip.dataset.dock = "on";
      tiles.forEach((tile,i)=>{
        tile.style.setProperty("--dock-x",shift[i].toFixed(2)+"px");
        tile.style.setProperty("--dock-y",(-peak*weights[i]).toFixed(2)+"px");
        tile.style.setProperty("--dock-scale",scale[i].toFixed(3));
        tile.style.setProperty("--name-y",((scale[i]-1)*cells[i].height*.34).toFixed(2)+"px");
        tile.style.zIndex=String(Math.round(100*weights[i]));
      });
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame=0;
      delete strip.dataset.dock;
      for(const tile of tiles) {
        for (const name of ["--dock-x","--dock-y","--dock-scale","--name-y"]) tile.style.removeProperty(name);
        tile.style.removeProperty("z-index");
      }
    }
    function measure(){
      reset();
      strip.dataset.fit=strip.scrollWidth<=strip.clientWidth+1?"yes":"no";
    }
    function move(event: PointerEvent) {
      if(!enabled.matches || event.pointerType==="touch")return;
      pointer=event.clientX;
      if(!frame) frame=requestAnimationFrame(paint);
    }
    const resize=new ResizeObserver(measure);
    resize.observe(strip);
    strip.addEventListener("pointermove",move);
    strip.addEventListener("pointerleave",reset);
    strip.addEventListener("pointercancel",reset);
    strip.addEventListener("scroll",reset);
    enabled.addEventListener("change",measure);
    return ()=>{
      resize.disconnect();
      strip.removeEventListener("pointermove",move);
      strip.removeEventListener("pointerleave",reset);
      strip.removeEventListener("pointercancel",reset);
      strip.removeEventListener("scroll",reset);
      enabled.removeEventListener("change",measure);
      reset();
    };
  }, [ref]);
}
