import { User } from "./components/User"
import { Employee } from "./components/Employee"
import { UserRow } from "./components/UserRow"
import { ProductRow } from "./components/ProductRow"
import { Badge } from "./components/Badge"
import { Card } from "./components/Card"
import type { UserType, ProductType, PersonType } from "./types"

const users: UserType[] = [
    { id: 1, name: "Иван", surname: "Иванов", age: 25 },
    { id: 2, name: "Пётр", surname: "Петров", age: 30 },
    { id: 3, name: "Анна", surname: "Сидорова", age: 28 },
]

const products: ProductType[] = [
    { id: 1, name: "Яблоко", price: 50, quantity: 10, inStock: true },
    { id: 2, name: "Груша", price: 70, quantity: 5, inStock: false },
    { id: 3, name: "Банан", price: 40, quantity: 8, inStock: true },
]

const people: PersonType[] = [
    { id: 1, name: "Иван Иванов", initials: "ИИ" },
    { id: 2, name: "Пётр Петров", initials: "ПП" },
    { id: 3, name: "Анна Сидорова", initials: "АС" },
]

const totalSum = products.reduce((acc, p) => acc + p.price * p.quantity, 0)
const inStockProducts = products.filter((p) => p.inStock)

export const App = () => {
    const userName = "Иван"
    const userAge = 25

    return (
        <div style={{ padding: 16, fontFamily: "sans-serif" }}>
            <h1>Занятие 5 — задачи</h1>

            <section>
                <h2>Задача 1. Компонент User</h2>
                <User name="Иван" age={25} />
            </section>

            <section>
                <h2>Задача 2. Несколько пользователей</h2>
                <User name="Иван" age={25} />
                <User name="Пётр" age={30} />
                <User name="Анна" age={28} />
            </section>

            <section>
                <h2>Задача 3. Пропсы для User</h2>
                <User name="Иван" age={25} />
            </section>

            <section>
                <h2>Задача 4. Employee — сотрудник</h2>
                <Employee surname="Иванов" name="Иван" patronymic="Иванович" salary={50000} />
                <Employee surname="Петров" name="Пётр" patronymic="Петрович" salary={60000} />
                <Employee surname="Сидорова" name="Анна" patronymic="Сергеевна" salary={70000} />
            </section>

            <section>
                <h2>Задача 5. Переменные вместо литералов</h2>
                <User name={userName} age={userAge} />
            </section>

            <section>
                <h2>Задача 6. Пользователи из массива вручную</h2>
                <User name={users[0].name} age={users[0].age} />
                <User name={users[1].name} age={users[1].age} />
                <User name={users[2].name} age={users[2].age} />
            </section>

            <section>
                <h2>Задача 7. Пользователи в таблице</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Имя</th>
                            <th>Фамилия</th>
                            <th>Возраст</th>
                        </tr>
                    </thead>
                    <tbody>
                        <UserRow id={users[0].id} name={users[0].name} surname={users[0].surname} age={users[0].age} />
                        <UserRow id={users[1].id} name={users[1].name} surname={users[1].surname} age={users[1].age} />
                        <UserRow id={users[2].id} name={users[2].name} surname={users[2].surname} age={users[2].age} />
                    </tbody>
                </table>
            </section>

            <section>
                <h2>Задача 8. Пользователи через .map()</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Имя</th>
                            <th>Фамилия</th>
                            <th>Возраст</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <UserRow key={u.id} {...u} />
                        ))}
                    </tbody>
                </table>
            </section>

            <section>
                <h2>Задача 9. Список товаров с общей суммой</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Название</th>
                            <th>Цена</th>
                            <th>Количество</th>
                            <th>Сумма</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <ProductRow key={p.id} {...p} />
                        ))}
                    </tbody>
                </table>
                <p>Общая сумма: {totalSum} ₽</p>
            </section>

            <section>
                <h2>Задача 10. Необязательные пропсы</h2>
                <Badge label="Успех" />
                {" "}
                <Badge label="Внимание" variant="warning" />
            </section>

            <section>
                <h2>Задача 11. Вложенная композиция</h2>
                {people.map((p) => (
                    <Card key={p.id} name={p.name} initials={p.initials} />
                ))}
            </section>

            <section>
                <h2>Задача 12. Фильтрация перед рендерингом</h2>
                <ul>
                    {inStockProducts.map((p) => (
                        <li key={p.id}>{p.name}</li>
                    ))}
                </ul>
            </section>
        </div>
    )
}