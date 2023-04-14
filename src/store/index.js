import { configureStore } from '@reduxjs/toolkit'
import isEnglishSlice from './slices/language.slice'
import isDarkSlice from './slices/isDark.slice'

export default configureStore({
  reducer: {
    isEnglish: isEnglishSlice,
    isDark: isDarkSlice
	}
})