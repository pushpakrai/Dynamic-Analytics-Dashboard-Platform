import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import rootReducer from './rootReducer'
import rootSaga from './widgets/sagas'


const sagaMiddleware = createSagaMiddleware()


const persisted = localStorage.getItem('dashboard_state')
const preloadedState = persisted ? JSON.parse(persisted) : undefined


const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefault) => getDefault({ thunk: false }).concat(sagaMiddleware),
    preloadedState,
})


sagaMiddleware.run(rootSaga)


store.subscribe(() => {
    localStorage.setItem('dashboard_state', JSON.stringify(store.getState()))
})


export default store