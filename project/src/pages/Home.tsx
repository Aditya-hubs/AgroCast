import { Link } from 'react-router-dom';
import { TrendingUp, DollarSign } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Empowering farmers with data-driven crop insights
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Make informed decisions about your crops with our advanced prediction models
            for yield estimation and market price forecasting.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link
            to="/yield"
            className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-6 group-hover:bg-green-200 transition-colors">
                <TrendingUp className="w-12 h-12 text-green-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Yield Forecasting
              </h2>
              <p className="text-gray-600 mb-4">
                Predict expected crop yields based on state, season, and crop type
                to optimize your farming strategy.
              </p>
              <span className="text-green-700 font-semibold group-hover:underline">
                Get Started →
              </span>
            </div>
          </Link>

          <Link
            to="/price"
            className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 p-8 border border-gray-100"
          >
            <div className="flex flex-col items-center text-center">
              <div className="bg-green-100 p-4 rounded-full mb-6 group-hover:bg-green-200 transition-colors">
                <DollarSign className="w-12 h-12 text-green-700" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Market Analysis
              </h2>
              <p className="text-gray-600 mb-4">
                Get market price forecasts for major crops across leading markets
                to plan your sales effectively.
              </p>
              <span className="text-green-700 font-semibold group-hover:underline">
                Get Started →
              </span>
            </div>
          </Link>
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block bg-white rounded-lg shadow-md p-8 border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Why Choose Our Platform?
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-bold text-green-700 mb-2">Accurate Predictions</h4>
                <p className="text-gray-600 text-sm">
                  Powered by advanced machine learning models trained on extensive agricultural data.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-green-700 mb-2">Easy to Use</h4>
                <p className="text-gray-600 text-sm">
                  Simple interface designed for farmers with minimal technical knowledge.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-green-700 mb-2">Real-time Insights</h4>
                <p className="text-gray-600 text-sm">
                  Get instant predictions to make timely decisions for your farming operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
