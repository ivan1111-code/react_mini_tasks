import type { ProductType } from "../types"

export const ProductRow = ({ name, price, quantity }: ProductType) => {
    return (
        <tr>
            <td>{name}</td>
            <td>{price}</td>
            <td>{quantity}</td>
            <td>{price * quantity}</td>
        </tr>
    )
}