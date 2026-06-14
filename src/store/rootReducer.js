import { combineReducers } from 'redux'
import widgetsReducer from './widgets/reducer'

export default combineReducers({ widgets: widgetsReducer })