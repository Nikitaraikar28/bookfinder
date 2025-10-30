import React, { useState, FormEvent } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);

  const searchBooks = async (title: string, newPage: number = 1) => {
    if (!title) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          title
        )}&page=${newPage}`
      );
      const data = await res.json();

      if (data.docs.length === 0 && newPage === 1) {
        setError("No results found. Try another title.");
        setBooks([]);
        setHasMore(false);
      } else {
        if (newPage === 1) {
          setBooks(data.docs.slice(0, 12));
        } else {
          setBooks((prev) => [...prev, ...data.docs.slice(0, 12)]);
        }
        setHasMore(data.docs.length > 0);
      }
    } catch {
      setError("Something went wrong while fetching data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPage(1);
    searchBooks(query, 1);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    searchBooks(query, nextPage);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 flex flex-col font-[Inter]">
      {/* Header */}
      <header className="bg-white/60 backdrop-blur-md shadow-sm py-4 px-8 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
            alt="Book Finder Logo"
            className="w-8 h-8"
          />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Book Finder
          </h1>
        </div>
        <p className="text-sm italic text-gray-600">Powered by Open Library</p>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center flex-grow px-4">
        <div className="text-center mb-10 mt-10">
          <div className="flex items-center justify-center mb-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
              alt="Book Icon"
              className="w-16 h-16 drop-shadow-md"
            />
          </div>
          <h2 className="text-4xl font-extrabold text-indigo-700 drop-shadow-sm">
            Discover Your Next Favorite Book
          </h2>
        </div>

        {/* Search Box */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-xl border border-gray-100"
        >
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter book title... (e.g., Pride and Prejudice)"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md transition-all"
            >
              Search
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">
            Results powered by Open Library API
          </p>
        </form>

        {/* Results */}
        {loading && (
          <p className="mt-6 text-gray-500 animate-pulse">Loading...</p>
        )}
        {error && <p className="mt-6 text-red-600">{error}</p>}

        {/* Books Grid */}
        <div className="mt-10 grid gap-8 w-full max-w-6xl sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4">
          {books.map((book) => {
            const cover = book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
              : "https://via.placeholder.com/150x220?text=No+Cover";
            return (
              <div
                key={book.key}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col items-center text-center border border-gray-100"
              >
                <img
                  src={cover}
                  alt={book.title}
                  className="w-32 h-44 object-cover rounded-md mb-3"
                />
                <h3 className="text-lg font-semibold text-indigo-700 mb-1">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-sm mb-1">
                  {book.author_name
                    ? book.author_name.join(", ")
                    : "Unknown Author"}
                </p>
                <p className="text-gray-400 text-xs">
                  {book.first_publish_year || "Year Unknown"}
                </p>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {hasMore && !loading && (
          <button
            onClick={loadMore}
            className="mt-8 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl shadow-md transition-all"
          >
            Load More
          </button>
        )}

        {/* Empty state */}
        {!loading && !error && books.length === 0 && (
          <div className="flex flex-col items-center mt-12">
            <p className="italic text-gray-600">
              Start typing to search for books 📚
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <img
                src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
                alt="Book Stack"
                className="w-14 h-14 opacity-80"
              />
              <img
                src="https://cdn-icons-png.flaticon.com/512/2232/2232688.png"
                alt="Book Open"
                className="w-14 h-14 opacity-80"
              />
              <img
                src="https://cdn-icons-png.flaticon.com/512/2977/2977030.png"
                alt="Reading"
                className="w-14 h-14 opacity-80"
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-600 text-sm py-6 border-t border-gray-200 bg-white/60 backdrop-blur-md">
        <p className="mt-1">
          💫 Built by{" "}
          <span className="text-indigo-800 font-semibold">Nikita Raikar</span>
        </p>
      </footer>
    </div>
  );
}
