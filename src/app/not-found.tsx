import RandomMessage from "@/components/RandomMessage";
import Window from "@/components/Window";

export default function NotFoundPage() {
    return <Window w={400} h={250} title="Not Found" icon="/not_found.png">
        <div className="flex flex-col m-auto text-center w-[80%]">
            <p className="text-4xl">404</p>
            <p>That doesn&apos;t seem to exist</p>
            <RandomMessage/>
        </div>
    </Window>
}