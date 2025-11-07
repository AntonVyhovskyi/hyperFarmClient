import { createSlice, type PayloadAction } from "@reduxjs/toolkit"


interface StatusInfoState {
  pass: string;
}

const initialState: StatusInfoState = {
  pass: "",
};

export const statusInfoSlice = createSlice({
  name: "statusInfo",
  initialState,
  reducers: {
    setPass(state, action: PayloadAction<string>) {
      state.pass = action.payload;
    },
  },
});

export const { setPass } = statusInfoSlice.actions;
export default statusInfoSlice.reducer;