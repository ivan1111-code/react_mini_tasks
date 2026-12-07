import { useState } from "react"

export const Task08 = () => {
    const [count, setCount] = useState<number>(0)

    const handlePlusThree = () => {
        setCount((prev) => prev + 1)
        setCount((prev) => prev + 1)
        setCount((prev) => prev + 1)
    }

    return (
        <div>
            <p>count = {count}</p>
            <button type="button" onClick={handlePlusThree}>
                +3
            </button>
        </div>
    )
}