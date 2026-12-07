import type { EmployeeType } from "../types"

export const Employee = ({ surname, name, patronymic, salary }: EmployeeType) => {
    return (
        <div>
            <p>
                {surname} {name} {patronymic}
            </p>
            <p>Зарплата: {salary} ₽</p>
        </div>
    )
}