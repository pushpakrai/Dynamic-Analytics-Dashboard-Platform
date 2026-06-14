import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'

export default function AddCategory({ onAdd }) {
    const [name, setName] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const submit = (e) => {
        e.preventDefault()
        if (!name) return
        onAdd({ id: uuidv4(), name })
        setName('')
    }

    if (!isExpanded) {
        return (
            <button
                onClick={() => setIsExpanded(true)}
                className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-primary text-primary-foreground rounded-xl text-sm sm:text-base font-medium hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 whitespace-nowrap w-full sm:w-auto"
            >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                <span className="sm:inline">Add Category</span>
            </button>
        )
    }

    return (
        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2 animate-slide-in w-full">
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Category name"
                className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 bg-input border border-border rounded-xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200 min-w-0 sm:min-w-48"
                autoFocus
            />
            <div className="flex gap-2">
                <button
                    type="submit"
                    className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all duration-200 shadow-lg"
                >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </button>
                <button
                    type="button"
                    onClick={() => {
                        setIsExpanded(false)
                        setName("")
                    }}
                    className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 sm:py-3 bg-muted text-muted-foreground rounded-xl hover:bg-muted/80 transition-all duration-200"
                >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        </form>
    )
}