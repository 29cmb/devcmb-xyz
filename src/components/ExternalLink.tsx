import Image from "next/image"
export default function ExternalLink({ title, link }: { title: string, link: string, }) {
    return <a className="flex flex-row gap-2 text-[#00ff00] underline text-2xl" href={link}>
        <Image src="/link.png" width={35} height={35} alt="Link"/> {title}
    </a>
}