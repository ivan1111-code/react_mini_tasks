import type { CSSProperties } from "react"

type BadgeVariant = "success" | "danger"

type BadgeProps = {
    label: string
    variant: BadgeVariant
}

const getBadgeStyle = (variant: BadgeVariant): CSSProperties => {
    return variant === "success"
        ? { background: "#e8ffe8", color: "green", padding: "2px 8px", borderRadius: 4 }
        : { background: "#ffe8e8", color: "red", padding: "2px 8px", borderRadius: 4 }
}

export const Badge = ({ label, variant }: BadgeProps) => {
    return <span style={getBadgeStyle(variant)}>{label}</span>
}