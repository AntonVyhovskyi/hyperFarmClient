import { configureStore } from '@reduxjs/toolkit'
import userInfoReducer from './slices/userInfoSlice'
import statusReducer from './slices/statusSlice'
import passReducer from './slices/passSlice'

export const store = configureStore({
  reducer: {
    userInfo: userInfoReducer,
    status: statusReducer,
    pass: passReducer
  },
})


export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch