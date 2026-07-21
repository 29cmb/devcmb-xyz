import Image from "next/image"
import Window from "@/components/Window"
import ImageSection, { ImageList } from "@/components/ImageSection";

export default function Home() {
  const languages: ImageList = [
    {
      name: "Kotlin",
      link: "https://kotlinlang.org/",
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_kotlin.svg"
    },
    {
      name: "Luau",
      link: "https://luau.org/",
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_luau.svg"
    },
    {
      name: "TypeScript",
      link: "https://www.typescriptlang.org/",
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_typescript_official.svg"
    },
    {
      name: "Lua",
      link: "https://lua.org/",
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_lua.svg"
    },
    {
      name: "GDScript",
      link: "https://godotengine.org",
      image: "/gdscript.png"
    },
    {
      name: "HTML",
      link: "https://html.spec.whatwg.org/", // i guess? like what do I put for html of all things
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_html.svg"
    },
    {
      name: "C#",
      link: "https://learn.microsoft.com/dotnet/csharp/",
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_csharp2.svg"
    },
    {
      name: "JavaScript",
      link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
      image: "https://raw.githubusercontent.com/vscode-icons/vscode-icons/89a95757aed9a585f6f5256baa96f989b89a061c/icons/file_type_js_official.svg"
    },
  ]

  const frameworks: ImageList = [
    {
      name: "Paper",
      link: "https://papermc.io/",
      image: "https://avatars.githubusercontent.com/u/7608950?s=200&v=4"
    },
    {
      name: "Spigot",
      link: "https://www.spigotmc.org/",
      image: "https://avatars.githubusercontent.com/u/4350249?s=200&v=4"
    },
    {
      name: "LÖVE",
      link: "https://love2d.org/",
      image: "https://love2d.org/favicon.ico"
    },
    {
      name: "Fusion",
      link: "https://elttob.uk/Fusion/",
      image: "https://elttob.uk/Fusion/0.3/assets/logo-dark.svg"
    },
    {
      name: "Roblox Studio",
      link: "https://create.roblox.com/",
      image: "https://upload.wikimedia.org/wikipedia/commons/4/42/Roblox_Studio_Logo_2022.png"
    },
    {
      name: "Geode",
      link: "https://geode-sdk.org/",
      image: "https://avatars.githubusercontent.com/u/88206422?s=200&v=4"
    },
    {
      name: "React",
      link: "https://react.dev/",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1280px-React-icon.svg.png"
    },
    {
      name: "Godot",
      link: "https://godotengine.org/",
      image: "https://avatars.githubusercontent.com/u/6318500?s=200&v=4"
    },
  ]

  return <Window title={"Home"} icon={"/home.png"} h={800} w={900}>
    <div className="inline-flex flex-col mx-auto w-165 gap-5">
      <div className="flex flex-row gap-x-10 mt-10 w-full">
        <div className="relative inline-block z-1 w-50">
          <Image src={"/icon_green.png"} width={200} height={200} alt={"Icon"} className="border-2 border-[#00ff00]"/>
        </div>
        <div className="flex flex-col my-auto gap-y-3">
          <p className="font-bold text-[70px]/[80%] m-0 box-border">Hi!<br/>I&apos;m <span className="font-black bg-linear-to-t from-[#0dff00] to-[#00ff99] bg-clip-text text-transparent">
            DevCmb
          </span></p>
          <p>A student developer working across the<br/> field since 2020</p>
        </div>
      </div>

      <ImageSection header="Many Languages" images={languages}/>
      <ImageSection header="Many Frameworks" images={frameworks}/>

      <div className="flex flex-row mx-auto">
        {/* TODO: Add projects page */}
        <a className="text-[#00ff00] underline text-2xl" href="/projects">Projects</a>
      </div>

      <div className="flex flex-row gap-5 mx-auto">
        <SocialIcon location="https://github.com/29cmb" imgSrc="/social/github.png" imgAlt="Github"/>
        <SocialIcon location="https://x.com/DevCmb" imgSrc="/social/twitter.png" imgAlt="Twitter"/>
      </div>
    </div>
  </Window>
}

function SocialIcon({ location, imgSrc, imgAlt }: { location: string, imgSrc: string, imgAlt: string}) {
  return <a href={location}><Image src={imgSrc} width={50} height={50} alt={imgAlt} className="hover:scale-120 transition-all"/></a>
}