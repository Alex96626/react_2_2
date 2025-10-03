import { useState, type FC } from "react";
import { CockroachesItem } from "./CockroachesItem/CockroachesItem";

type CockroachesListProps = {
    cockroachesCount: number,
    deleteCockroaches: () => void
}

const CockroachesList: FC<CockroachesListProps>  = ({ cockroachesCount, deleteCockroaches }) => {
    
    const cockroachesList = Array.from({ length: cockroachesCount }, () => undefined);

    return (
        <div className="Cockroaches__list">
            {
                cockroachesList.map(() => {
                    return <CockroachesItem deleteCockroaches = {deleteCockroaches} />
                })
            }
        </div>
    )
}

export { CockroachesList }