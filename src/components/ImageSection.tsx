import Image from "next/image";

export default function ImageSection({ header, images }: { header: string, images: ImageList }) {
    return <div>
        <p className="text-2xl">{header}</p>
        <div className="border-2 border-[#00ff00] p-2">
            <div className="flex flex-wrap justify-center max-w-full my-auto gap-1">
                {images.map((entry, index) => <a key={index} href={entry.link} target="_blank" className="my-auto"><Image src={entry.image} width={75} height={75} alt={entry.name} className="hover:scale-107 transition-all ease"/></a>)}
            </div>
        </div>
    </div>
}

export type ImageList = { name: string; link: string; image: string }[]