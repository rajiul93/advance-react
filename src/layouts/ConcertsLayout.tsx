import { Outlet } from "react-router";

const ConcertsLayout = () => {
  return (
    <div>
      {/* Concerts Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">🎤 Concerts</h1>
          <div className="space-x-4">
            <a href="/concerts" className="hover:underline">All Concerts</a>
            <a href="/concerts/trending" className="hover:underline">Trending</a>
            <a href="/" className="hover:underline">Back to Home</a>
          </div>
        </nav>
      </header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Concerts Footer */}
      <footer className="bg-gray-800 text-white p-4 mt-8">
        <p className="text-center">🎵 Find your next favorite concert!</p>
      </footer>
    </div>
  );
};

export default ConcertsLayout;
