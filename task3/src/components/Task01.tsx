import { useState } from "react"

export const Task01 = () => {
    const [firstName] = useState<string>("Иван")
    const [lastName] = useState<string>("Иванов")
    const [age] = useState<number>(25)

    return (
        <div>
            <p>Имя: {firstName}</p>
            <p>Фамилия: {lastName}</p>
            <p>Возраст: {age}</p>
        </div>
    )
}