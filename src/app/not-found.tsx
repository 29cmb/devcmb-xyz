import ExternalLink from "@/components/ExternalLink";
import Window from "@/components/Window";

export default function NotFoundPage() {
    const messages = [
        "Maybe somone shredded it",
        "Maybe you're not supposed to be here",
        "Maybe the file was obliterated",
        "Maybe the file was the friends we made along the way"
    ]

    return <Window w={400} h={250} title="Not Found" icon="/not_found.png">
        <div className="flex flex-col m-auto text-center w-[80%]">
            <p className="text-4xl">404</p>
            <p>That doesn't seem to exist</p>
            <p className="text-[12px] text-gray-600 wrap-normal">{messages[Math.floor(Math.random() * messages.length)]}</p>
            <br/>
            <div className="mx-auto">
                <ExternalLink title="Go Home" link="/"/>
            </div>
        </div>
    </Window>
}