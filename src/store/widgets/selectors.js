export const selectCategories = (state) => state.widgets.categories
export const selectSearch = (state) => state.widgets.search
export const selectFilteredCategories = (state) => {
    const search = (state.widgets.search || '').toLowerCase()
    if (!search) return state.widgets.categories
    return state.widgets.categories
        .map(cat => ({
            ...cat,
            widgets: cat.widgets.filter(w => (w.title + ' ' + w.text).toLowerCase().includes(search))
        }))
        .filter(cat => cat.widgets.length > 0)
}