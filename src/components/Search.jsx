import React from 'react'

const Search = ({ search, setsearch }) => {
  return (
    <div className="search">
      <div>
        <img src="search.svg" alt="" />

        <input
          type="text"
          placeholder="Search through thousands of movies"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
      </div>
    </div>
  )
}
export default Search
