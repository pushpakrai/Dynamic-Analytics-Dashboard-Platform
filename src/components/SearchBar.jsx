import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSearch } from '../store/widgets/actions'


export default function SearchBar() {
    const dispatch = useDispatch()
    const search = useSelector(state => state.widgets.search)
    return (
            <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 sm:h-5 sm:w-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                    </svg>
                </div>
                <input
                    value={search}
                    onChange={e => dispatch(setSearch(e.target.value))}
                    placeholder="Search widgets..."
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-input border border-border rounded-xl text-sm sm:text-base text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all duration-200 hover:border-primary/50"
                />
            </div>
    )
}