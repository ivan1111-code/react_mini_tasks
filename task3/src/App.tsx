import { useState } from "react"
import type { ComponentType } from "react"

import { Task01 } from "./components/Task01"
import { Task02 } from "./components/Task02"
import { Task03 } from "./components/Task03"
import { Task04 } from "./components/Task04"
import { Task05 } from "./components/Task05"
import { Task06 } from "./components/Task06"
import { Task07 } from "./components/Task07"
import { Task08 } from "./components/Task08"
import { Task09 } from "./components/Task09"
import { Task10 } from "./components/Task10"
import { Task11 } from "./components/Task11"
import { Task12 } from "./components/Task12"

type Task = {
    id: number
    title: string
    Component: ComponentType
}

const tasks: Task[] = [
    { id: 1, title: "Данные пользователя", Component: Task01 },
    { id: 2, title: "Имя и фамилия с кнопками", Component: Task02 },
    { id: 3, title: "Товар в наличии", Component: Task03 },
    { id: 4, title: "Бан / разбан", Component: Task04 },
    { id: 5, title: "Счётчик возраста", Component: Task05 },
    { id: 6, title: "Счётчик с шагом и сбросом", Component: Task06 },
    { id: 7, title: "Переключатель темы", Component: Task07 },
    { id: 8, title: "Функциональное обновление", Component: Task08 },
    { id: 9, title: "Переключатель видимости", Component: Task09 },
    { id: 10, title: "Счётчик с ограничением", Component: Task10 },
    { id: 11, title: "Вход и выход", Component: Task11 },
    { id: 12, title: "Счётчик с историей", Component: Task12 },
]

export const App = () => {
    const [activeId, setActiveId] = useState<number>(1)

    const activeTask = tasks.find((t) => t.id === activeId) ?? tasks[0]
    const ActiveComponent = activeTask.Component

    return (
        <div style={{ padding: 16, fontFamily: "sans-serif" }}>
            <h1>Занятие 3</h1>

            <nav style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
                {tasks.map((t) => (
                    <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveId(t.id)}
                        disabled={t.id === activeId}
                        title={t.title}
                    >
                        {t.id}
                    </button>
                ))}
            </nav>

            <h2>
                Задача {activeTask.id}. {activeTask.title}
            </h2>

            <ActiveComponent />
        </div>
    )
}