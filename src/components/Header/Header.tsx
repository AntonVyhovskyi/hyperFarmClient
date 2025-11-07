import { useState, type FunctionComponent } from "react";
import cls from "./Header.module.css"
import { useAppDispatch, useAppSelector } from "../../hooks/hooks";
import { setPass } from "../../state/slices/passSlice";
import api from "../../api/api";



interface HeaderProps {

}

const Header: FunctionComponent<HeaderProps> = () => {

    const [password, setpassword] = useState<string>('');
    const [correct, setCorrect] = useState<boolean>(false);

    const pass = useAppSelector(s=>s.pass.pass)

    const dispatch = useAppDispatch()

    const { isTrading } = useAppSelector(state => state.status.info)

    const handlerPass = (val:string) => {
        setpassword(val)
        dispatch(setPass(val))
         api.defaults.headers.common["x-password"] = val;
        
    }
   
    const checkPassHandler = () => {
        api.get('/trade/checkPass', {
            headers: {
                "x-password": pass
            }
        }).then(res=>{
            console.log(res.status);
            
            if(res.status === 200 || res.status === 204 ) {
                setCorrect(true)
            } else {
                 setCorrect(false)
            }
        })
    }

    return (
        <div className={cls.header}>
            <div className={cls.container}>
                <div className={cls.logo}>
                    <img src="./ChatGPT Image 26 окт. 2025 г., 19_15_29.png" alt="" />
                </div>
                <div className={cls.pass}>
                    <div>Пароль {correct
                        ?

                        <div className={cls.green}>succes</div>

                        :

                        <div className={cls.red}>falt</div>

                    }</div>
                    <div><input type="text" value={password} onChange={(e) => handlerPass(e.target.value)} /></div>
                    <button className={cls.checkButton} onClick={checkPassHandler}>check</button>
                </div>
                <div>{isTrading ? <div className={cls.trading}>Торгівля</div> : <div className={cls.stopped}>Зупинено</div>}</div>
            </div>

        </div>
    );
}

export default Header;