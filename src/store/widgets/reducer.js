import { actionTypes } from './actions'
import defaultDashboard from '../../data/defaultDashboard.json'


const defaultState = {
    categories: defaultDashboard.categories,
    collapsed: {},
    search: ''
}


export default function widgetsReducer(state = defaultState, action) {
    switch (action.type) {
        case actionTypes.ADD_WIDGET_SUCCESS: {
            const { categoryId, widget } = action.payload
            return {
                ...state,
                categories: state.categories.map(cat =>
                    cat.id === categoryId ? { ...cat, widgets: [...cat.widgets, widget] } : cat
                )
            }
        }
        case actionTypes.REMOVE_WIDGET_SUCCESS: {
            const { categoryId, widgetId } = action.payload
            return {
                ...state,
                categories: state.categories.map(cat =>
                    cat.id === categoryId ? { ...cat, widgets: cat.widgets.filter(w => w.id !== widgetId) } : cat
                )
            }
        }
        case actionTypes.ADD_CATEGORY: {
            const { id, name } = action.payload
            return { ...state, categories: [...state.categories, { id, name, widgets: [] }] }
        }
        case actionTypes.TOGGLE_CATEGORY: {
            const { id } = action.payload
            return { ...state, collapsed: { ...state.collapsed, [id]: !state.collapsed[id] } }
        }
        case actionTypes.SET_SEARCH: {
            return { ...state, search: action.payload }
        }
        default:
            return state
    }
}