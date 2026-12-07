import { useState } from "react"

export const Task11 = () => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)
    const [username, setUsername] = useState<string>("")

    const handleLogin = () => {
        setIsLoggedIn(true)
        setUsername("Гость")
    }

    const handleLogout = () => {
        setIsLoggedIn(false)
        setUsername("")
    }

    return (
        <div>
            {isLoggedIn ? (
                <div>
                    <p>Привет, {username}!</p>
                    <button type="button" onClick={handleLogout}>
                        Выйти
                    </button>
                </div>
            ) : (
                <button type="button" onClick={handleLogin}>
                    Войти
                </button>
            )}
        </div>
    )
}