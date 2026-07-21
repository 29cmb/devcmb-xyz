"use client";

import { useEffect, useState } from "react"

export default function RandomMessage() {
    const [message, setMessage] = useState<string | null>(null)
    useEffect(() => {
        const messages = [
            "Maybe somone shredded it",
            "Maybe you're not supposed to be here",
            "Maybe the file was obliterated",
            "Maybe the file was the friends we made along the way"
        ]

        // eslint-disable-next-line react-hooks/set-state-in-effect
        setMessage(messages[Math.floor(Math.random() * messages.length)])   
    }, [])

    return <p className="text-[12px] text-gray-600 wrap-normal">{message}</p>
}