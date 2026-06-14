import { put, takeEvery, delay, all } from 'redux-saga/effects'
import { actionTypes, addWidgetSuccess, removeWidgetSuccess } from './actions'


function* addWidgetFlow(action) {
    // simulate async work (e.g., API call)
    yield delay(300)
    yield put(addWidgetSuccess(action.payload))
}


function* removeWidgetFlow(action) {
    yield delay(200)
    yield put(removeWidgetSuccess(action.payload))
}


export default function* rootSaga() {
    yield all([
        takeEvery(actionTypes.ADD_WIDGET_REQUEST, addWidgetFlow),
        takeEvery(actionTypes.REMOVE_WIDGET_REQUEST, removeWidgetFlow),
    ])
}