import { EditableNote } from "./components/EditableNote"
import { Card } from "./components/Card"
import { StatusDot } from "./components/StatusDot"
import { ToggleBox } from "./components/ToggleBox"
import { Badge } from "./components/Badge"
import { ProductCard } from "./components/ProductCard"
import { NotesApp } from "./components/NotesApp"

export const App = () => {
    return (
        <div style={{ padding: 16, fontFamily: "sans-serif" }}>
            <h1>Занятие 6 — задачи</h1>

            <section>
                <h2>Задача 1. Пропсы, стейт или переменная?</h2>
                <p>
                    <strong>note</strong> - проп: приходит от родителя, компонент его не меняет.
                </p>
                <p>
                    <strong>isEdit</strong> - стейт: меняется по клику и должен вызывать перерисовку.
                </p>
                <p>
                    <strong>maxLength</strong> - обычная константа: не меняется, нужна только внутри
                    компонента, перерисовка не требуется.
                </p>
                <EditableNote note="Пример заметки" />
            </section>

            <section>
                <h2>Задача 2. Презентационный или контейнерный?</h2>
                <p>
                    <strong>Library</strong> - контейнерный: хранит стейт с массивом книг и функции
                    editTitle/removeBook, сам разметку не рисует.
                </p>
                <p>
                    <strong>Book</strong> - презентационный: получает все данные через пропсы и
                    только выводит разметку.
                </p>
                <p>
                    <strong>SearchPage</strong> - контейнерный: хранит стейт query и делает запрос к
                    API, передаёт результат в ResultsList.
                </p>
            </section>

            <section>
                <h2>Задача 3. Единый источник истины</h2>
                <p>
                    Проблема: notesCount дублирует длину notes и обновляется вручную - при
                    рассинхронизации (забыли вызвать setNotesCount, двойной вызов setState и т.п.)
                    значение расходится с реальным. notes - единственный источник истины,
                    количество нужно вычислять как notes.length, а не хранить отдельно.
                </p>
                <NotesApp />
            </section>

            <section>
                <h2>Задача 4. Глобальный CSS</h2>
                <Card title="Товар" />
            </section>

            <section>
                <h2>Задача 5. Инлайн-объект стилей</h2>
                <Card title="Товар" />
            </section>

            <section>
                <h2>Задача 6. Стили прямо в JSX</h2>
                <Card title="Товар" />
            </section>

            <section>
                <h2>Задача 7. Стили в отдельном файле</h2>
                <Card title="Товар" />
            </section>

            <section>
                <h2>Задача 8. Стили через переменные</h2>
                <Card title="Товар" />
            </section>

            <section>
                <h2>Задача 9. Динамический стиль по пропу</h2>
                <p>
                    <StatusDot status="ok" /> ok{" "}
                    <StatusDot status="warning" /> warning{" "}
                    <StatusDot status="error" /> error
                </p>
            </section>

            <section>
                <h2>Задача 10. Условная стилизация по стейту</h2>
                <ToggleBox />
            </section>

            <section>
                <h2>Задача 11. Стиль-хелпер функция</h2>
                <Badge label="Успех" variant="success" />{" "}
                <Badge label="Ошибка" variant="danger" />
            </section>

            <section>
                <h2>Задача 12. Карточка товара: CSS + динамический стиль вместе</h2>
                <ProductCard name="Яблоко" price={50} inStock={true} />
                <ProductCard name="Груша" price={70} inStock={false} />
            </section>
        </div>
    )
}