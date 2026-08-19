import { useEffect, useRef, useState } from 'react'
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx'
import Pagination from './components/Pagination.jsx'
import { useDebounce } from 'react-use'
import { getTrendMovies, updateSearchCount } from './appwrite.js'

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [debounced, setdebounced] = useState('')
  const [search, setsearch] = useState('');

  const [movieList, setMovieList] = useState([]);
  const [errorMe, seterrorMe] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [trendingMovies, setTrendingMovies] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [newP , setnewP] = useState(0);
  

  const maxPage = 500;

  
  useDebounce(() => setdebounced(search), 500, [search])

  const fetchMovies = async (query = '', page = 1) => {
    setIsLoading(true);
    seterrorMe('');

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&page=${page}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&page=${page}`;

      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();

      if(data.Response === 'False') {
        seterrorMe(data.Error || 'Failed to fetch movies');
        setMovieList([]);
        setTotalPages(1);
        return;
      }

      setMovieList(data.results || []);
      let ff = data.total_pages
      setnewP(typeof(ff))
      setTotalPages(data.total_pages || 1);
      console.log(typeof(ff))

      if(query && data.results.length > 0) {
        await updateSearchCount(query, data.results[0]);
      }
    } catch (e) {
      console.error(`Error fetching movies: ${e}`);
      seterrorMe('Error fetching movies Please try again later.');
    } finally {
      setIsLoading(false);
    }
  }

  const handlePageChange = (page) => {
    console.log(page)
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendMovies();

      setTrendingMovies(movies);

    
    } catch (error) {
      console.error(`Error fetching trending movies: ${error}`);
    }
  }

  const prevsearch = useRef(debounced);

  useEffect(() => {
    const searchChanged = prevsearch.current !== debounced;
    prevsearch.current = debounced;

    if (searchChanged && currentPage !== 1) {
      
      setCurrentPage(1);
      return;
    }

    fetchMovies(debounced, currentPage);
  }, [debounced, currentPage]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern"/>

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="Hero Banner" />
          <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle</h1>

          <Search search={search} setsearch={setsearch} />
        </header>

        {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_URL} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="all-movies">
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMe ? (
            <p className="text-red-500">{errorMe}</p>
          ) : (
            <>
              <ul>
                {movieList.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </ul>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      </div>
    </main>
  )
}

export default App