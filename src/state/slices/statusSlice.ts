import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import api from '../../api/api'

export type TCoin =
    | { name: "BTC"; index: 0 }
    | { name: "ETH"; index: 1 }
    | { name: "SOL"; index: 2 };

export interface IParams {
    coin: TCoin;
    interval: string;
    sl: number;
    tp: number;
    rsiPeriod: number;
    minRsi: number;
    maxRsi: number;
    lavarage: number;
    exitMinRsi: number;
    exitMaxRsi: number;
}

interface StatusInfo {
    isTrading: boolean;
    params: IParams;

}


interface StatusInfoState {
    info: StatusInfo,
    loaded: boolean,
    error: string | null
}

const initialState: StatusInfoState = {
    info: {
        isTrading: false,
        params: {
            coin: {
                name: "ETH",
                index: 1,
            },
            interval: "1m",
            sl: 1,
            tp: 1,
            rsiPeriod: 14,
            minRsi: 50,
            maxRsi: 51,
            lavarage: 3,
            exitMinRsi: 50,
            exitMaxRsi: 51,
        },
    },
    loaded: false,
    error: null
}

export const getStatusInfoThunk = createAsyncThunk<
    StatusInfo,
    void,
    { rejectValue: string }>('statusInfo/getStatusInfo', async (_, thunkApi) => {
        try {
            const response = await api.get<StatusInfo>('/trade/status')
            console.log(response.data);

            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue('нема данних')
        }
    })
export const changeParamsThunk = createAsyncThunk<
    IParams,
    IParams,
    { rejectValue: string }>('statusInfo/changeParams', async (params, { rejectWithValue }) => {
        try {

            const response = await api.put('/trade/changeParams', params)

            if (response.status === 200) {

                return params
            } else {
                return rejectWithValue("Error changing params");
            }
        } catch (error) {
            return rejectWithValue("нема данних");
        }
    })
export const startStopThink = createAsyncThunk<
    boolean,
    boolean,
    { rejectValue: string }>('statusInfo/startStop', async (isTrading, { rejectWithValue }) => {
        try {

            if (isTrading) {
                const res = await api.post('/trade/stop')
                if (res.status === 200) {
                    return false
                } else {
                    return rejectWithValue("Error stop");
                }
            } else {
                const res = await api.post('/trade/start')
                if (res.status === 200) {
                    return true
                }
                else {
                    return rejectWithValue("Error start");
                }

            }

        } catch (error) {
            return rejectWithValue("нема данних");
        }
    })

export const statusIndoSlice = createSlice({
    name: 'userInfo',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getStatusInfoThunk.fulfilled, (state, action: PayloadAction<StatusInfo>) => {
            state.info = action.payload
            state.loaded = true
            state.error = null
        })
        builder.addCase(getStatusInfoThunk.rejected, (state, action) => {
            state.loaded = true
            state.error = action.payload || 'unknown error'
        })
        builder.addCase(getStatusInfoThunk.pending, (state) => {
            state.loaded = false
            state.error = null
        })


        builder.addCase(changeParamsThunk.fulfilled, (state, action: PayloadAction<IParams>) => {
            state.info.params = action.payload
            state.loaded = true
            state.error = null
        })
        builder.addCase(changeParamsThunk.rejected, (state, action) => {
            state.loaded = true
            state.error = action.payload || 'unknown error'
        })
        builder.addCase(changeParamsThunk.pending, (state) => {
            state.loaded = false
            state.error = null
        })


        builder.addCase(startStopThink.fulfilled, (state, action) => {
            state.loaded = true
            state.error = null
            state.info.isTrading = action.payload
        })
        builder.addCase(startStopThink.rejected, (state, action) => {
            state.loaded = true
            state.error = action.payload || 'unknown error'
        })
        builder.addCase(startStopThink.pending, (state) => {
            state.loaded = false
            state.error = null
        })
    }
})


export default statusIndoSlice.reducer
