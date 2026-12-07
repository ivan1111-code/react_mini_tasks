type AvatarProps = {
    initials: string
}

export const Avatar = ({ initials }: AvatarProps) => {
    return (
        <span
            style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: "50%",
                background: "#ddd",
                marginRight: 8,
            }}
        >
            {initials}
        </span>
    )
}