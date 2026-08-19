import React from 'react'

const Spinner = () => {
  return (
    <div role="status">
     <svg
  className="w-8 h-8 animate-spin text-indigo-500"
  viewBox="0 0 24 24"
  fill="none"
>
  <circle
    cx="12"
    cy="12"
    r="9"
    stroke="currentColor"
    strokeWidth="3"
    opacity="0.25"
  />
  <path
    d="M21 12a9 9 0 0 0-9-9"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
  />
</svg>
      <span className="sr-only">Loading....</span>
    </div>
  )
}
export default Spinner
