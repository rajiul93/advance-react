import { Outlet } from "react-router";

const PublicLayout = () => {
  return (
    <div>
      {/* Public Header */}
      <header className="bg-white shadow-sm p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">🎵 My App</h1>
          <div className="space-x-4">
            <a href="/" className="hover:text-blue-500">Home</a>
            <a href="/about" className="hover:text-blue-500">About</a>
            <a href="/concerts" className="hover:text-blue-500">Concerts</a>
            <a href="/login" className="hover:text-blue-500">Login</a>
          </div>
        </nav>
      </header>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Public Footer */}
      <footer className="bg-gray-100 p-4 mt-8">
        <p className="text-center text-gray-600">© 2025 My App. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default PublicLayout;
