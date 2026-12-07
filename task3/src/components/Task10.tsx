import { useState } from "react"

export const Task10 = () => {
    const [count, setCount] = useState<number>(0)

    const handleIncrement = () => {
        if (count < 10) {
            setCount(count + 1)
        }
    }

    return (
        <div>
            <p>count = {count} (макс. 10)</p>
            <button type="button" onClick={handleIncrement} disabled={count >= 10}>
                +1
            </button>
        </div>
    )
}