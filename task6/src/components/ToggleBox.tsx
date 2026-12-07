import { useState } from "react"
import type { CSSProperties } from "react"

export const ToggleBox = () => {
    const [isActive, setIsActive] = useState<boolean>(false)

    const style: CSSProperties = {
        padding: 12,
        border: "2px solid",
        borderColor: isActive ? "green" : "gray",
        background: isActive ? "#e8ffe8" : "#f5f5f5",
        cursor: "pointer",
    }

    return (
        <div style={style} onClick={() => setIsActive(!isActive)}>
            {isActive ? "Активно" : "Неактивно"}
        </div>
    )
}