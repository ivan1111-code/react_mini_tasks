import { useState } from "react"

export const Task04 = () => {
    const [isBanned, setIsBanned] = useState<boolean>(false)

    return (
        <div>
            <p>Статус: {isBanned ? "забанен" : "активен"}</p>
            {isBanned ? (
                <button type="button" onClick={() => setIsBanned(false)}>
                    Разбанить
                </button>
            ) : (
                <button type="button" onClick={() => setIsBanned(true)}>
                    Забанить
                </button>
            )}
        </div>
    )
}