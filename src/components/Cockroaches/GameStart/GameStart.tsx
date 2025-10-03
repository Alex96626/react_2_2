import type { FC } from "react"

type GameStartProps = {
    handlerClick: () => void
}

const GameStart: FC<GameStartProps> = ({ handlerClick }) => {

    return (
        <div className="Game-start" onClick={handlerClick}>
            Start
        </div>
    )
}

export { GameStart }