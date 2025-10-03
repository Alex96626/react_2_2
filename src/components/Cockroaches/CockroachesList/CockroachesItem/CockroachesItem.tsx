import { useId, useState, type ChangeEvent, type FC } from "react";

import "./CockroachesItem.css";

type CockroachesItem = {
    deleteCockroaches: () => void
};


const setRandomPosition = () => {
    const x = Math.floor(Math.random() * (window.innerWidth - 50)) + 1;
    const y = Math.floor(Math.random() * (window.innerHeight - 50)) + 1;

    return { x, y }
}

const CockroachesItem: FC<CockroachesItem> = ({ deleteCockroaches }) => {
    const [visible, setVisible] = useState(true);

    const cockroachesPosition = setRandomPosition();

    const cockroachesItemStyle = {
        left: cockroachesPosition.x,
        top: cockroachesPosition.y
    };

    const handlerClickOnCockroaches = () => {
        setVisible(false);
        deleteCockroaches()
    }

    return  visible ? (
        <div 
            className="Cockroaches__item" 
            style={cockroachesItemStyle} 
            onClick={handlerClickOnCockroaches}
        >
        </div>
    ) : null
}

export { CockroachesItem }