export const actionTypes = {
    INIT_LOAD: 'widgets/INIT_LOAD',
    ADD_WIDGET_REQUEST: 'widgets/ADD_WIDGET_REQUEST',
    ADD_WIDGET_SUCCESS: 'widgets/ADD_WIDGET_SUCCESS',
    REMOVE_WIDGET_REQUEST: 'widgets/REMOVE_WIDGET_REQUEST',
    REMOVE_WIDGET_SUCCESS: 'widgets/REMOVE_WIDGET_SUCCESS',
    ADD_CATEGORY: 'widgets/ADD_CATEGORY',
    TOGGLE_CATEGORY: 'widgets/TOGGLE_CATEGORY',
    SET_SEARCH: 'widgets/SET_SEARCH'
}


export const initLoad = (payload) => ({ type: actionTypes.INIT_LOAD, payload })
export const addWidgetRequest = (payload) => ({ type: actionTypes.ADD_WIDGET_REQUEST, payload })
export const addWidgetSuccess = (payload) => ({ type: actionTypes.ADD_WIDGET_SUCCESS, payload })
export const removeWidgetRequest = (payload) => ({ type: actionTypes.REMOVE_WIDGET_REQUEST, payload })
export const removeWidgetSuccess = (payload) => ({ type: actionTypes.REMOVE_WIDGET_SUCCESS, payload })
export const addCategory = (payload) => ({ type: actionTypes.ADD_CATEGORY, payload })
export const toggleCategory = (payload) => ({ type: actionTypes.TOGGLE_CATEGORY, payload })
export const setSearch = (payload) => ({ type: actionTypes.SET_SEARCH, payload })