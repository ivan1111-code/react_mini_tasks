import { useState } from "react"

export const Task03 = () => {
    const [available, setAvailable] = useState<boolean>(false)

    return (
        <div>
            <p>{available ? "в наличии" : "нет в наличии"}</p>
            <button type="button" onClick={() => setAvailable(!available)}>
                Переключить
            </button>
        </div>
    )
}