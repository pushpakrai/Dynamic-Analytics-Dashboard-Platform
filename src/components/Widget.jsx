import React from 'react'

export default function Widget({ widget, onRemove }) {
    return (
        <div className="group bg-background border border-border rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>

            <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-foreground text-lg leading-tight">{widget.title}</h3>
                <button
                    onClick={onRemove}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all duration-200"
                    title="Remove widget"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                </button>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">{widget.text}</p>

            <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span className="text-xs text-muted-foreground font-medium">Active</span>
            </div>
        </div>
    )
}