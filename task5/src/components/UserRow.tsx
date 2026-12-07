import type { UserType } from "../types"

export const UserRow = ({ name, surname, age }: UserType) => {
    return (
        <tr>
            <td>{name}</td>
            <td>{surname}</td>
            <td>{age}</td>
        </tr>
    )
}