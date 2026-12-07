import { useState } from "react"

type LastAction = "increment" | "decrement" | "reset" | null

export const Task12 = () => {
    const [count, setCount] = useState<number>(0)
    const [lastAction, setLastAction] = useState<LastAction>(null)

    const handleIncrement = () => {
        setCount(count + 1)
        setLastAction("increment")
    }

    const handleDecrement = () => {
        setCount(count - 1)
        setLastAction("decrement")
    }

    const handleReset = () => {
        setCount(0)
        setLastAction("reset")
    }

    return (
        <div>
            <p>count = {count}</p>
            <p>Последнее действие: {lastAction ?? "нет"}</p>
            <button type="button" onClick={handleIncrement}>
                +1
            </button>{" "}
            <button type="button" onClick={handleDecrement}>
                -1
            </button>{" "}
            <button type="button" onClick={handleReset}>
                Сброс
            </button>
        </div>
    )
}