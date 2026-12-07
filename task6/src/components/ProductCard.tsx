import type { CSSProperties } from "react"
import "../card.css"

type ProductCardProps = {
    name: string
    price: number
    inStock: boolean
}

export const ProductCard = ({ name, price, inStock }: ProductCardProps) => {
    const borderStyle: CSSProperties = {
        borderColor: inStock ? "green" : "gray",
    }

    return (
        <div className="card" style={borderStyle}>
            <h3 className="card-title">{name}</h3>
            <p>Цена: {price} ₽</p>
            <p>{inStock ? "В наличии" : "Нет в наличии"}</p>
        </div>
    )
}