import { Avatar } from "./Avatar"

type CardProps = {
    name: string
    initials: string
}

export const Card = ({ name, initials }: CardProps) => {
    return (
        <div style={{ display: "flex", alignItems: "center", padding: 8, border: "1px solid #ccc", marginBottom: 8 }}>
            <Avatar initials={initials} />
            <span>{name}</span>
        </div>
    )
}