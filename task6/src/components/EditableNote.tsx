import { useState } from "react"

type EditableNoteProps = {
    note: string
}

export const EditableNote = ({ note }: EditableNoteProps) => {
    const [isEdit, setIsEdit] = useState<boolean>(false)
    const maxLength = 200

    return (
        <div>
            <p>{isEdit ? "Режим редактирования" : "Режим просмотра"}</p>
            <p>{note}</p>
            <p>Максимум символов: {maxLength}</p>
            <button type="button" onClick={() => setIsEdit(!isEdit)}>
                Переключить режим
            </button>
        </div>
    )
}