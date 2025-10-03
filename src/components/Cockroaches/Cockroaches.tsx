import { useState, type FC } from 'react';
import { GameStart } from './GameStart/GameStart';
import { Playground } from './Playground/Playground';

type CockroachesProps = {
    cockroachesCount: number;
};

const Cockroaches: FC<CockroachesProps> = ({ cockroachesCount }) => {
    const [gameStart, setGameStart] = useState(false);
    const [currentCockroachesCount, setCurrentCockroachesCount] = useState(cockroachesCount);

    const handlerGameStart = () => {
        setGameStart(true);
    };

    const handlerDeleteCockroaches = () => {
        setCurrentCockroachesCount((prev) => {
            const nexCockroachesCount = prev - 1;

            if (nexCockroachesCount === 0) {
                setGameStart(false);
            }

            return prev - 1
        } );

    };

    return (

        <div>
            {gameStart && <Playground  deleteCockroaches = {handlerDeleteCockroaches}/>}
            {!gameStart && <GameStart handlerClick={handlerGameStart} />}
        </div>
    );
};

export { Cockroaches };
