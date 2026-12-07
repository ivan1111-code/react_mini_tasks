import { useState } from "react"

export const Task06 = () => {
    const [count, setCount] = useState<number>(0)

    return (
        <div>
            <p>count = {count}</p>
            <button type="button" onClick={() => setCount(count + 1)}>
                +1
            </button>{" "}
            <button type="button" onClick={() => setCount(count + 5)}>
                +5
            </button>{" "}
            <button type="button" onClick={() => setCount(0)}>
                Сброс
            </button>
        </div>
    )
}