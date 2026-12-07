import type { CSSProperties } from "react"

type Status = "ok" | "warning" | "error"

type StatusDotProps = {
    status: Status
}

const colorByStatus: Record<Status, string> = {
    ok: "green",
    warning: "gold",
    error: "red",
}

export const StatusDot = ({ status }: StatusDotProps) => {
    const style: CSSProperties = {
        display: "inline-block",
        width: 12,
        height: 12,
        borderRadius: "50%",
        backgroundColor: colorByStatus[status],
    }

    return <span style={style} />
}