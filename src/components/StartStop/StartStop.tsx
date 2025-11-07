import type { FunctionComponent } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import cls from './StartStop.module.css'
import { startStopThink } from "../../state/slices/statusSlice";

interface StartStopProps {

}

const StartStop: FunctionComponent<StartStopProps> = () => {
    const { isTrading } = useAppSelector(s => s.status.info)
    const dispatch = useAppDispatch()

    const onClickHandler = () => {
        dispatch(startStopThink(isTrading))
    }
    return (
        <div className={cls.container}>
            {
                isTrading
                    ?
                    <button className={cls.stop} onClick={onClickHandler}>
                        Стоп
                    </button>
                    :
                    <button className={cls.start} onClick={onClickHandler}>
                        Старт
                    </button>
            }
        </div>
    );
}

export default StartStop;