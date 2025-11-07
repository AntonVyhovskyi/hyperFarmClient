import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import api from '../../api/api'


interface UserInfo {
    balance: number,
    position: number,

}

interface UserInfoState {
    info: UserInfo,
    loaded: boolean,
    error: string | null
}

const initialState: UserInfoState = {
    info: {
        balance: 0,
        position: 0,
    },
    loaded: false,
    error: null
}

export const getUserInfoThunk = createAsyncThunk<UserInfo,
    void,
    { rejectValue: string }>('userInfo/getUserInfo', async (_, thunkApi) => {
        try {
            const response = await api.get<UserInfo>('/trade/userInfo')
            console.log(response.data);
            
            return response.data
        } catch (error) {
            return thunkApi.rejectWithValue('нема данних')
        }
    })

export const userInfoSlice = createSlice({
    name: 'userInfo',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getUserInfoThunk.fulfilled, (state, action: PayloadAction<UserInfo>) => {
            state.info = action.payload
            state.loaded = true
            state.error = null
        })
        builder.addCase(getUserInfoThunk.rejected, (state, action) => {
            state.loaded = true
            state.error = action.payload || 'unknown error'
        })
        builder.addCase(getUserInfoThunk.pending, (state) => {
            state.loaded = false
            state.error = null
        })
    }
})


export default userInfoSlice.reducer
