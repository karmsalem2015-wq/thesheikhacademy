"use client";

import { useState } from "react";
import { ArrowLeft, Share2 } from "lucide-react";
import "./page-share-actions.css";

export default function PageShareActions({listHref,listLabel,title,url,category}: {listHref?:string;listLabel?:string;title:string;url:string;category:string}) {
  const [message,setMessage] = useState("");
  const [manual,setManual] = useState(false);
  async function share() {
    setMessage("");
    setManual(false);
    if (typeof navigator.share === "function") {
      try { await navigator.share({title,url}); return; }
      catch (error) { if (error instanceof DOMException && error.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(url); setMessage("Link copied"); }
    catch { setManual(true); setMessage("Copy the link below"); }
  }
  return <div className="page-share">
    <div className={"page-share-buttons" + (listHref ? " has-back" : " no-back")}>
      {listHref && <a href={listHref} aria-label={listLabel} title={listLabel}><ArrowLeft size={22} aria-hidden="true"/></a>}
      <span className="page-share-category">{category}</span>
      <button type="button" aria-label="Share" title="Share" onClick={share}><Share2 size={22} aria-hidden="true"/></button>
    </div>
    <span role="status" aria-live="polite">{message}</span>
    {manual && <input aria-label="Page link" readOnly value={url} onFocus={event=>event.currentTarget.select()}/>}
  </div>;
}
