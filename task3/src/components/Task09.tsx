import { useState } from "react"

export const Task09 = () => {
    const [isVisible, setIsVisible] = useState<boolean>(true)

    return (
        <div>
            <button type="button" onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? "Скрыть" : "Показать"}
            </button>
            {isVisible && (
                <div style={{ marginTop: 8, padding: 8, border: "1px solid #ccc" }}>
                    Этот блок можно скрыть целиком.
                </div>
            )}
        </div>
    )
}