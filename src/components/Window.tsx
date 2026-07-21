import React from "react";
import Image from "next/image";

export default function Window({ title, icon, w, h, children }: { title: string, icon: string, w: number, h: number, children: React.ReactNode }) {
    return <>
        <div className="flex flex-col m-auto mb-0 border-2 border-[#00ff00]" style={{width: `${w}px`, height: `${h}px`}}>
            <div className="grid grid-cols-2 border-[#00ff00] border-b-2">
                <div className="h-15 flex flex-row p-2 gap-2">
                    <Image src={icon} height={40} width={40} alt="Window Icon"/>
                    <p className="my-auto text-2xl">{title}</p>
                </div>
                {title != "Home" && <a className="text-right m-auto w-full underline px-4 text-2xl" href="/">Go Home</a>}
            </div>
            {children}
        </div>
        <div className="h-8 p-2 border-2 border-t-0 border-[#00ff00] text-[14px]/[80%] mx-auto mb-auto grid grid-cols-2" style={{ width: `${w}px`}}>
            <p>Made with ❤️, not AI</p>
            <a href="https://github.com/29cmb/devcmb-xyz" className="text-right mx-auto w-full underline">
                Open Source
            </a>
        </div>
    </>
}