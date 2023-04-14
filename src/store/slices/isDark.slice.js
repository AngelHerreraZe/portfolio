import { createSlice } from '@reduxjs/toolkit';

export const isDarkSlice = createSlice({
    name: 'isDark',
    initialState: false,
    reducers: {
        setIsDark: (state, action) => {
            const isDark = action.payload;
            return isDark;
        }
    }
})

export const setIsDarkThunk = (value) => (dispatch) => {
    return dispatch(setIsDark(value))
}

export const { setIsDark } = isDarkSlice.actions;

export default isDarkSlice.reducer;
