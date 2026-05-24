import {configureStore} from '@reduxjs/toolkit'
import searchReducer from './features/seachSlce'

export const store= configureStore({
    reducer:{
        search:searchReducer,
    }
});