import { useGlobalContext } from "./Context"

const SearchForm = () => {
    const {setSearchTerm} = useGlobalContext()
    const handleSubmit = (e) => {
        e.preventDefault()
        const searchValue = e.target.elements.search.value
        if(!searchValue) return;
        setSearchTerm(searchValue)
    }
  return (
    <section>
        <h1 className="title">Search Unsplash Images</h1>
        <form onSubmit={handleSubmit} className="search-form">
            <input className="form-input search-input"
            type="text" 
            placeholder="cat"
            name="search"
            id="search"
            />
            <button type="submit" className="btn">Search</button>
        </form>
    </section>
  )
}
export default SearchForm