const Trending = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-6">🔥 Trending Concerts</h1>
        <p className="text-center text-gray-600 mb-8">
          The hottest concerts everyone is talking about!
        </p>
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 p-6 rounded-lg shadow-md text-white">
            <span className="text-sm bg-white/20 px-2 py-1 rounded">#1 Trending</span>
            <h3 className="font-bold text-xl mt-2">Summer Music Festival</h3>
            <p className="opacity-90">100K+ interested</p>
          </div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-lg shadow-md text-white">
            <span className="text-sm bg-white/20 px-2 py-1 rounded">#2 Trending</span>
            <h3 className="font-bold text-xl mt-2">EDM Night</h3>
            <p className="opacity-90">75K+ interested</p>
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-6 rounded-lg shadow-md text-white">
            <span className="text-sm bg-white/20 px-2 py-1 rounded">#3 Trending</span>
            <h3 className="font-bold text-xl mt-2">Classical Symphony</h3>
            <p className="opacity-90">50K+ interested</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trending;
