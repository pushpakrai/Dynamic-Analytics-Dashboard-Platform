import React from 'react'
import Widget from './Widget'

export default function Category({ category, onAdd, onRemove }) {
    return (
        <section className="bg-card/80 backdrop-blur-sm border border-border rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                        <svg
                            className="w-3 h-3 sm:w-4 sm:h-4 text-primary-foreground"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                            />
                        </svg>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-card-foreground">{category.name}</h2>
                    <span className="px-2 sm:px-3 py-1 bg-muted text-muted-foreground text-xs sm:text-sm rounded-full font-medium">
                        {category.widgets.length} widget{category.widgets.length !== 1 ? "s" : ""}
                    </span>
                </div>
                <button
                    onClick={onAdd}
                    className="flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium hover:bg-secondary/90 transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 w-full sm:w-auto"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span className="sm:inline">Add Widget</span>
                </button>
            </div>

            {category.widgets.length === 0 ? (
                <div onClick={onAdd} className="text-center py-12 border-2 border-dashed border-border rounded-xl">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-6 h-6 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                    </div>
                    <p className="text-muted-foreground font-medium">No widgets yet</p>
                    <p className="text-muted-foreground text-sm">Click "Add Widget" to get started</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.widgets.map((widget, index) => (
                        <div key={widget.id} className="animate-slide-in" style={{ animationDelay: `${index * 0.05}s` }}>
                            <Widget widget={widget} onRemove={() => onRemove(category.id, widget.id)} />
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}