"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { usePathname } from "next/navigation";
import "./assistant.css";

const Panel = dynamic(() => import("./Panel"), { ssr: false });

export default function Launcher() {
  return <ChatButton key={usePathname()} />;
}

function ChatButton() {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className="vx-ask" aria-label="Ask Vaslix by text or voice" aria-haspopup="dialog"
      onClick={() => setOpen(true)}>
      <span aria-hidden="true"><i/><i/><i/><i/><i/></span> Ask Vaslix
    </button>
    {open && <Panel onClose={() => setOpen(false)} />}
  </>;
}
