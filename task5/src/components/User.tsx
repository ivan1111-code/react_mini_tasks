type UserProps = {
    name: string
    age: number
}

export const User = ({ name, age }: UserProps) => {
    return (
        <p>
            Пользователь: {name}, возраст: {age}
        </p>
    )
}