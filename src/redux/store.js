import {configureStore} from '@reduxjs/toolkit'
import searchReducer from './features/seachSlce'
import collectionReducer from './features/collectionSlice'

export const store= configureStore({
    reducer:{
        search:searchReducer,
        collection:collectionReducer
    }
});