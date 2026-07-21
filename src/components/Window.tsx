import React from "react";
import WindowTopbar from "./WindowTopbar";

export default function Window({ title, icon, w, h, children }: { title: string, icon: string, w: number, h: number, children: React.ReactNode }) {
    return <div className="bg-black flex flex-col m-auto border-2 border-[#00ff00]" style={{width: `${w}px`, height: `${h}px`}}>
        <WindowTopbar title={title} icon={icon}/>
        {children}
    </div>
}