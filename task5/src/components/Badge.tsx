type BadgeProps = {
    label: string
    variant?: "success" | "warning"
}

export const Badge = ({ label, variant = "success" }: BadgeProps) => {
    const color = variant === "success" ? "green" : "orange"

    return (
        <span style={{ color, border: `1px solid ${color}`, padding: "2px 6px", borderRadius: 4 }}>
            {label}
        </span>
    )
}