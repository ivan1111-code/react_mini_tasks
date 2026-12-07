import { useState } from "react"

export const Task05 = () => {
    const [age, setAge] = useState<number>(18)

    return (
        <div>
            <p>Возраст: {age}</p>
            <button type="button" onClick={() => setAge(age + 1)}>
                +1
            </button>{" "}
            <button type="button" onClick={() => setAge(age - 1)}>
                -1
            </button>
        </div>
    )
}