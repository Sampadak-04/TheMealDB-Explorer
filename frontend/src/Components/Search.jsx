
const Search = ({ query, setQuery }) => {

  const handleSearch = (e) => {
    e.preventDefault();
    const name = query;
    window.location.href = `/mealdesc?name=${(name)}`;
  }
  return (
    <div>
       <form
        onSubmit={handleSearch}
        className="flex items-center w-full max-w-md md:max-w-lg ml-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search meals..."
          className='search-bar'
        />
        <button
          type="submit"
          className='search-button'>
          Search
        </button>
      </form>
    </div>
  )
}

export default Search
