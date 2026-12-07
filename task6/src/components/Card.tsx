import type { CSSProperties } from "react"
import { styles } from "../styles"
import "../card.css"

type CardProps = {
    title: string
}

const titleColor = "#222"
const titleWeight = "bold"

export const Card = ({ title }: CardProps) => {
    const cardStyle: CSSProperties = {
        border: "1px solid #ccc",
        padding: 12,
        width: 240,
        marginBottom: 8,
    }

    const titleStyle: CSSProperties = {
        fontWeight: "bold",
        color: "#222",
    }

    return (
        <div>
            <div className="card">
                <h3 className="card-title">{title} (классы)</h3>
            </div>

            <div style={cardStyle}>
                <h3 style={titleStyle}>{title} (объекты)</h3>
            </div>

            <div style={cardStyle}>
                <h3 style={{ fontWeight: "bold", color: "#222" }}>{title} (инлайн)</h3>
            </div>

            <div style={styles.cardStyle}>
                <h3 style={styles.titleStyle}>{title} (styles.ts)</h3>
            </div>

            <div style={styles.cardStyle}>
                <h3 style={{ color: titleColor, fontWeight: titleWeight }}>{title} (переменные)</h3>
            </div>
        </div>
    )
}