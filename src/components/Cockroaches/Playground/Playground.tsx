import { type FC } from "react";
import { CockroachesList } from "../CockroachesList/CockroachesList";

type PlaygroundProps = {
    deleteCockroaches: () => void
}

const Playground: FC<PlaygroundProps>  = ({ deleteCockroaches }) => {

    return (
        <div className="Playground">
            <CockroachesList cockroachesCount={10}  deleteCockroaches={deleteCockroaches}/>
        </div>
    )
}

export { Playground }