import { createStore,compose, applyMiddleware } from 'redux'
import * as thunk from 'redux-thunk'
import { reducers } from './reducers/root.reducer'
import * as Intefaces from '@/controller/interfaces'

const middleware = [thunk.thunk]

const initState = {
    
}

export default createStore(
    reducers,
    initState,
    compose(
        applyMiddleware(...middleware)
    )
)