import { Field, Form, Formik } from "formik";
import type { FunctionComponent } from "react";
import * as Yup from "yup";
import cls from "./ChangeParamsForm.module.css"
import { useAppDispatch } from "../../../hooks/hooks";
import { changeParamsThunk, type TCoin } from "../../../state/slices/statusSlice";

interface ChangeParamsFormProps {

}

const validationSchema = Yup.object({
    symbol: Yup.number().min(0).max(2).required("Required"),
    interval: Yup.string().required("Required"),
    sl: Yup.number().positive().required("Required"),
    tp: Yup.number().positive().required("Required"),
    rsiPeriod: Yup.number().min(1).required("Required"),
    minRsi: Yup.number().min(0).max(50).min(1).required("Required"),
    maxRsi: Yup.number().max(100).min(51).required("Required"),
    exitMinRsi: Yup.number().min(0).max(50).min(1).required("Required"),
    exitMaxRsi: Yup.number().max(100).min(51).required("Required"),
    lavarage: Yup.number().min(1).required("Required"),
});

const initialValues = {
    symbol: 1,
    interval: "1m",
    sl: 1,
    tp: 1,
    rsiPeriod: 14,
    minRsi: 50,
    maxRsi: 51,
    exitMinRsi: 50,
    exitMaxRsi: 51,
    lavarage: 3,
};

const ChangeParamsForm: FunctionComponent<ChangeParamsFormProps> = () => {
    const dispatch = useAppDispatch();

    return (
        <div>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={(values) => {
                    let coin: TCoin = { name: "ETH", index: 1 }
                       if(Number(values.symbol) === 0) {
                        coin = {name: "BTC", index: 0}
                       }
                                
                    const { symbol, ...rest } = values
                    dispatch(changeParamsThunk({ ...rest, coin }))
                }}
            >
                {({ values }) => (
                    <Form className={cls.form}>
                        <label>
                            Symbol:
                            <Field as="select" name="symbol">
                                <option value={0}>BTC</option>
                                <option value={1}>ETH</option>
                            </Field>
                        </label>
                        <label>
                            Timeframe:
                            <Field as="select" name="interval">
                                <option value="1m">1m</option>
                                <option value="3m">3m</option>
                                <option value="5m">5m</option>
                                <option value="15m">15m</option>
                                <option value="30m">30m</option>
                                <option value="1h">1h</option>
                            </Field>
                        </label>
                        <label>
                            SL (%): {values.sl}
                            <Field type="range" name="sl" min={0.1} max={10} step={0.1} />
                        </label>
                        <label>
                            TP (%): {values.tp}
                            <Field type="range" name="tp" min={0.1} max={10} step={0.1} />
                        </label>
                        <label>
                            RSI Period: {values.rsiPeriod}
                            <Field type="range" name="rsiPeriod" min={1} max={50} step={1} />
                        </label>
                        <label>
                            Min RSI: {values.minRsi}
                            <Field type="range" name="minRsi" min={1} max={50} step={1} />
                        </label>
                        <label>
                            Max RSI: {values.maxRsi}
                            <Field type="range" name="maxRsi" min={51} max={100} step={1} />
                        </label>
                        <label>
                            Exit Min RSI: {values.exitMinRsi}
                            <Field type="range" name="exitMinRsi" min={1} max={50} step={1} />
                        </label>
                        <label>
                            Exit Max RSI: {values.exitMaxRsi}
                            <Field type="range" name="exitMaxRsi" min={51} max={100} step={1} />
                        </label>
                        <label>
                            Leverage: {values.lavarage}
                            <Field type="range" name="lavarage" min={1} max={10} step={1} />
                        </label>
                        <button type="submit">Змінити Параметри</button>
                    </Form>
                )}

            </Formik>
        </div>
    );
}

export default ChangeParamsForm;