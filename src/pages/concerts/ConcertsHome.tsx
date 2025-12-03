const ConcertsHome = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-6">🎵 Concerts</h1>
        <p className="text-center text-gray-600 mb-8">
          Discover amazing concerts happening near you!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-lg mb-2">Dhaka</h3>
            <p className="text-gray-600">5 upcoming concerts</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-lg mb-2">Chittagong</h3>
            <p className="text-gray-600">3 upcoming concerts</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-lg mb-2">Sylhet</h3>
            <p className="text-gray-600">2 upcoming concerts</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConcertsHome;
