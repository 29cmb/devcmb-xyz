import Image from "next/image"
export default function WindowTopbar({ title, icon }: { title: string, icon: string }) {
    return <div className="h-15 border-[#00ff00] border-b-2 flex flex-row p-2 gap-3">
        <Image src={icon} height={40} width={40} alt="Window Icon"/>
        <p className="my-auto text-2xl">{title}</p>
    </div>
}