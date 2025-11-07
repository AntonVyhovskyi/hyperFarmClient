import type { FunctionComponent } from "react";
import cls from "./Control.module.css"
import { useAppSelector } from "../../hooks/hooks";
import ChangeParamsForm from "./ChangeParamsForm/ChangeParamsForm";

interface ControlProps {

}

const Control: FunctionComponent<ControlProps> = () => {
    const { coin, interval, sl, tp, rsiPeriod, minRsi, maxRsi, lavarage, exitMinRsi, exitMaxRsi } = useAppSelector(state => state.status.info.params)
    return (
        <div className={cls.control}>
            <div className={cls.container}>
                <div className={cls.params}>
                    <div className={cls.paramsLeft}>
                        <h2> Поточні Параметри</h2>

                        <div>
                            <div>Монета</div>
                            <div>{coin.name}</div>
                        </div>
                        <div>
                            <div>Інтервал</div>
                            <div>{interval}</div>
                        </div>
                        <div>
                            <div>SL (%)</div>
                            <div>{sl}</div>
                        </div>
                        <div>
                            <div>TP (%)</div>
                            <div>{tp}</div>
                        </div>
                        <div>
                            <div>RSI Період</div>
                            <div>{rsiPeriod}</div>
                        </div>
                        <div>
                            <div>Мінімальний RSI</div>
                            <div>{minRsi}</div>
                        </div>
                        <div>
                            <div>Максимальний RSI</div>
                            <div>{maxRsi}</div>
                        </div>
                        <div>
                            <div>Плече</div>
                            <div>{lavarage}</div>
                        </div>
                        <div>
                            <div>Вихід Мінімальний RSI</div>
                            <div>{exitMinRsi}</div>
                        </div>
                        <div>
                            <div>Вихід Максимальний RSI</div>
                            <div>{exitMaxRsi}</div>
                        </div>
                    </div>
                    <div className={cls.paramsRight}>
                        <ChangeParamsForm/>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Control;