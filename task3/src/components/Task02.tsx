import { useState } from "react"

export const Task02 = () => {
    const [firstName, setFirstName] = useState<string>("Иван")
    const [lastName, setLastName] = useState<string>("Иванов")

    return (
        <div>
            <p>Имя: {firstName}</p>
            <p>Фамилия: {lastName}</p>
            <button type="button" onClick={() => setFirstName("Пётр")}>
                Сменить имя
            </button>{" "}
            <button type="button" onClick={() => setLastName("Петров")}>
                Сменить фамилию
            </button>
        </div>
    )
}