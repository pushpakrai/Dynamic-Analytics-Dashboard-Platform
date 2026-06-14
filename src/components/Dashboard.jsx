import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { selectCategories, selectFilteredCategories } from '../store/widgets/selectors'
import { addWidgetRequest, removeWidgetRequest, addCategory, setSearch } from '../store/widgets/actions'
import Category from './Category'
import AddWidgetModal from './AddWidgetModal'
import AddCategory from './AddCategory'
import SearchBar from './SearchBar'


export default function Dashboard() {
    const dispatch = useDispatch()
    const filtered = useSelector(selectFilteredCategories)
    const categories = useSelector(state => state.widgets.categories)
    const [modal, setModal] = useState(null)

    const openAddWidget = (categoryId) => setModal(categoryId)
    const closeModal = () => setModal(null)

    const handleAddWidget = (categoryId, data) => {
        dispatch(addWidgetRequest({ categoryId, widget: data }))
        closeModal()
    }

    const handleRemove = (categoryId, widgetId) => {
        dispatch(removeWidgetRequest({ categoryId, widgetId }))
    }

    const handleAddCategory = (payload) => dispatch(addCategory(payload))

    return (
        <div className="space-y-6 sm:space-y-8">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg">
                <div className="flex flex-col gap-3 sm:gap-4">
                    <SearchBar />
                    <AddCategory onAdd={handleAddCategory} />
                </div>
            </div>


            <div className="grid gap-4 sm:gap-6">
                {filtered.length === 0 ? (
                    <div className="text-center py-12 sm:py-16">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-muted-foreground mb-2">No results found</h3>
                        <p className="text-sm sm:text-base text-muted-foreground px-4">Try adjusting your search terms</p>
                    </div>
                ) : (
                    filtered.map(cat => (
                        <Category key={cat.id} category={cat} onAdd={() => openAddWidget(cat.id)} onRemove={handleRemove} />
                    ))
                )}
            </div>


            {modal && (
                <AddWidgetModal categoryId={modal} onClose={closeModal} onAdd={handleAddWidget} />
            )}
        </div>
    )
}