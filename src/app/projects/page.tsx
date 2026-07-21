import ExternalLink from "@/components/ExternalLink";
import Window from "@/components/Window";
import Image from "next/image";
import "@/styles/globals.css"

export default function ProjectsPage() {
    const projects: { [category: string]: { name: string, collaboration?: string, image: string, link: string, description: string }[] } = {
        Minecraft: [
            {
                name: "Tree Tumblers",
                collaboration: "Nibbl_z, TheMasked_Panda, MatMart",
                image: "/tree_tumble_icon.png",
                link: "https://github.com/CmbsMinecraftPlugins/TreeTumblers",
                description: "An MCC-styled Minecraft event server plugin with a unqiue set of games for 8 teams of 4 to play through. After all the games are done, the top 2 teams face off in a finale game to determine the best among them."
            },
            {
                name: "Gnome",
                image: "https://github.com/29cmb/Gnome/blob/master/src/main/resources/assets/gnome/icon.png?raw=true",
                link: "https://modrinth.com/mod/gnome",
                description: "A utility mod for MCC Island fishers wanting to know more about what's going on during their fishing sessions."
            },
            {
                name: "Achievements MC",
                image: "https://github.com/CmbsMinecraftPlugins/AchievementsMC/blob/master/docs/logo.png?raw=true",
                link: "https://modrinth.com/plugin/achievements-mc",
                description: "A simple paper plugin for setting up achievements for players to work towards"
            },
            {
                name: "Cmb Minigames",
                image: "/icon_green.png", // TODO: dig up the high quality version of the icon
                link: "https://modrinth.com/plugin/cmb-minigames",
                description: "A paper plugin for running a set of minigames on a server, ranging from manhunt, to death shuffle."
            }
        ],
        Roblox: [
            {
                name: "Kaboom Kompetition",
                collaboration: "Nibbl_z, DanaHuman",
                image: "https://tr.rbxcdn.com/180DAY-8bd62f732efeb4f8c9081c05c5caa7da/512/512/Image/Webp/noFilter",
                link: "https://www.roblox.com/games/13146174045/Kaboom-Kompetition",
                description: "A destruction simiular paired with competition. Use your rocket launcher and timebomb to destroy the map while fighting everyone else in the process. Play to win, kill, climb leaderboards, or anything in between."
            },
            {
                name: "Cooker",
                image: "/icon_green.png", // TODO: Give cooker an icon
                link: "https://wally.run/package/29cmb/cooker?version=1.2.1",
                description: "A simple yet effective game creation framework with module lifecycle and access saftey in mind."
            },
            {
                name: "Platinum Minigames",
                collaboration: "Nibbl_z, DanaHuman",
                image: "https://tr.rbxcdn.com/180DAY-b9ffccb9134eb96fdc0e530a22e94a3d/512/512/Image/Webp/noFilter",
                link: "https://www.roblox.com/games/6132510146/Platinum-Minigames",
                description: "A totally original concept where you play a series of minigames seperated by a short intermission. Don't play this game."
            }
        ],
        Other: [
            {
                name: "Cleaner Menu",
                image: "https://github.com/29cmb/CleanMenu/blob/main/logo.png?raw=true",
                link: "https://geode-sdk.org/mods/devcmb.cleanermenu",
                description: "A geometry dash mod that re-arranges elements on the various menus."
            },
            {
                name: "Balatro Profile Manager",
                image: "/square_joker.png",
                link: "https://github.com/29cmb/Balatro-Profile-Manager",
                description: "A lightweight mod profile manager for Balatro mods that use the lovely injection system; made in .NET"
            }
        ]
    }

    return <Window w={800} h={700} title="Projects" icon="/projects.png">
        <div className="w-full mx-auto overflow-x-hidden overflow-y-scroll">
            <div className="flex flex-col w-full mx-auto my-5 overflow-x-hidden overflow-y-scroll">
                {Object.entries(projects).map((entry, index) => {
                    return <div key={index} className="flex flex-col gap-2">
                        <p className="font-black text-4xl text-center m-4">{entry[0]}</p>
                        {entry[1].map((project, index) => {
                            return <Project
                                key={index}
                                name={project.name} 
                                collaboration={project.collaboration} 
                                description={project.description}
                                link={project.link}
                                image={project.image}
                            />
                        })}
                    </div>
                })}
            </div>
        </div>
    </Window>
}

function Project(
    { name, collaboration, description, link, image }
    : { name: string, collaboration?: string, description: string, link: string, image: string }
) {
    return <div className="border-2 border-[#00ff00] w-180 min-h-45 flex flex-row gap-2 p-3 mx-auto">
        <Image src={image} className="my-auto" height={150} width={150} alt="Project image"/>
        <div className="flex flex-col my-auto gap-1 px-1">
            <p className="text-3xl font-bold">{name}</p>
            {collaboration != null && (<p className="text-gray-600 text-[16px]">Collaboration with: {collaboration}</p>)}
            <p>{description}</p>
            <ExternalLink title="Check it out" link={link}/>
        </div>
    </div>
}