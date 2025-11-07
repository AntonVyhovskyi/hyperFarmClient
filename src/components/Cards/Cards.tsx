import type { FunctionComponent } from "react";
import cls from "./Cards.module.css"
import { useAppSelector } from "../../hooks/hooks";

interface CardsProps {

}

const Cards: FunctionComponent<CardsProps> = () => {

    const { balance, position } = useAppSelector(state => state.userInfo.info)
    const coinName = useAppSelector(s=>s.status.info.params.coin.name)

    return (
        <div className={cls.cards}>
            <div className={cls.container}>
                <div className={`${cls.card} ${cls.balance}`}>
                    <div>Баланс</div>
                    <div>{balance.toFixed(2)}USDC</div>
                </div>

                <div className={`${cls.card} ${cls.position}`}>
                    <div>Позиція</div>
                    <div>{position.toFixed(4)} {coinName}</div>
                </div>
            </div>

        </div>
    );
}

export default Cards;