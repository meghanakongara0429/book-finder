import { useState } from "react";

export default function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      const data = await res.json();
      setBooks(data.items || []);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchBooks();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-500 via-pink-500 to-orange-400 animate-gradient">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.2),transparent_70%)] pointer-events-none"></div>

      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center min-h-screen px-4 py-8 sm:px-6 lg:px-8 text-white transition-all duration-500 ${books.length > 0 ? 'justify-start pt-8' : 'justify-center'}`}>
        {/* Header Section */}
        <div className={`mb-12 animate-fade-in text-center ${books.length > 0 ? 'mb-6' : ''}`}>
          <div className="inline-block p-4 bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl mb-4 border border-white/30 hover:scale-110 transition-transform duration-300">
            <span className="text-6xl drop-shadow-lg">📚</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold bg-gradient-to-r from-yellow-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent mb-3 drop-shadow-xl">
            Book Finder
          </h1>
          <p className="text-lg sm:text-xl font-medium text-white/90 drop-shadow-sm">
            Discover your next favorite read ✨
          </p>
        </div>

        {/* Search Bar */}
        <div className={`w-full max-w-2xl mb-12 animate-slide-up ${books.length > 0 ? 'mb-6' : ''}`}>
          <div className="flex flex-col sm:flex-row gap-3 bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl p-3 border border-white/30">
            <input
              type="text"
              placeholder="Search for books, authors, or genres..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-grow px-5 py-4 rounded-xl text-base text-white placeholder-white/70 bg-transparent focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
            />
            <button
              onClick={searchBooks}
              disabled={loading}
              className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 hover:from-pink-500 hover:to-yellow-400 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              {loading ? "Searching..." : "🔍 Search"}
            </button>
          </div>
        </div>

        {/* Results */}
        {books.length > 0 && (
          <div className="w-full max-w-7xl animate-fade-in-up">
            <p className="text-white/90 font-semibold text-lg mb-6 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full inline-block shadow-lg">
              Found {books.length} {books.length === 1 ? "book" : "books"}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 w-full px-0">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="group bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/30 hover:shadow-pink-500/50 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={
                        book.volumeInfo.imageLinks?.thumbnail ||
                        "https://via.placeholder.com/300x450?text=No+Image"
                      }
                      alt={book.volumeInfo.title}
                      className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-4 text-left">
                    <h2 className="text-lg font-bold text-white line-clamp-2 mb-2 group-hover:text-yellow-300 transition-colors">
                      {book.volumeInfo.title}
                    </h2>
                    <p className="text-white/80 text-sm mb-2">
                      {book.volumeInfo.authors?.join(", ") || "Unknown Author"}
                    </p>
                    {book.volumeInfo.publishedDate && (
                      <p className="text-xs text-white/60">
                        📅{" "}
                        {new Date(
                          book.volumeInfo.publishedDate
                        ).getFullYear()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="text-center py-8 bg-white/20 backdrop-blur-lg rounded-3xl px-8 shadow-2xl border border-white/30 animate-fade-in">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mb-4"></div>
            <p className="text-white text-lg font-medium">
              Searching for books...
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && books.length === 0 && query && (
          <div className="text-center py-8 bg-white/20 backdrop-blur-lg rounded-3xl px-8 shadow-xl border border-white/30 animate-fade-in">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-white text-lg font-medium">
              No books found. Try a different search term!
            </p>
          </div>
        )}

        {/* Initial State */}
        {!loading && books.length === 0 && !query && (
          <div className="text-center py-8 bg-white/20 backdrop-blur-lg rounded-3xl px-8 shadow-xl border border-white/30 animate-fade-in">
            <div className="text-6xl mb-4 animate-bounce">📖</div>
            <p className="text-white text-lg font-medium mb-2">
              Start your literary journey
            </p>
            <p className="text-white/80 text-sm">
              Enter a book title, author name, or genre to discover thousands of
              books
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
