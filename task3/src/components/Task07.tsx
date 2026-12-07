import { useState } from "react"

type Theme = "light" | "dark"

export const Task07 = () => {
    const [theme, setTheme] = useState<Theme>("light")

    return (
        <div>
            <p>Тема: {theme}</p>
            <button
                type="button"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
                Переключить тему
            </button>
        </div>
    )
}