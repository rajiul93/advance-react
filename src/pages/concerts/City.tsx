import { useParams } from "react-router";

const City = () => {
  const { city } = useParams();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-6 capitalize">
          🎤 Concerts in {city}
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Showing all concerts in {city}
        </p>
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-lg">Rock Night</h3>
            <p className="text-gray-600">Dec 15, 2025 • 8:00 PM</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-lg">Jazz Evening</h3>
            <p className="text-gray-600">Dec 20, 2025 • 7:00 PM</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="font-bold text-lg">Pop Festival</h3>
            <p className="text-gray-600">Dec 25, 2025 • 6:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default City;
