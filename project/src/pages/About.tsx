import { Brain, TrendingUp, Leaf } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About Crop Prediction System
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming agriculture through data science and machine learning
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Crop Prediction System is designed to empower farmers and agricultural professionals
            with data-driven insights for better decision-making. By leveraging advanced machine learning
            models, we provide accurate predictions for crop yields and market prices, helping stakeholders
            optimize their farming strategies and maximize returns.
          </p>
          <p className="text-gray-700 leading-relaxed">
            In an era of climate uncertainty and fluctuating markets, our platform serves as a reliable
            tool for planning cultivation, managing resources efficiently, and timing market entry to
            achieve the best possible outcomes.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Brain className="w-10 h-10 text-green-700" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Machine Learning
            </h3>
            <p className="text-gray-600 text-sm">
              Our models are trained on extensive agricultural datasets, incorporating factors like
              location, season, climate patterns, and historical trends to deliver accurate predictions.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <TrendingUp className="w-10 h-10 text-green-700" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Data-Driven Analytics
            </h3>
            <p className="text-gray-600 text-sm">
              We analyze vast amounts of agricultural data to identify patterns and trends,
              providing insights that help farmers make informed decisions about crop selection and timing.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-green-100 p-4 rounded-full">
                <Leaf className="w-10 h-10 text-green-700" />
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Sustainable Agriculture
            </h3>
            <p className="text-gray-600 text-sm">
              By optimizing crop selection and resource allocation, we contribute to more sustainable
              farming practices that benefit both farmers and the environment.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            The Importance of Crop Prediction
          </h2>
          <div className="space-y-4 text-gray-700">
            <div>
              <h3 className="font-semibold text-green-700 mb-2">Resource Optimization</h3>
              <p className="text-sm">
                Accurate yield predictions help farmers allocate resources like water, fertilizers,
                and labor more efficiently, reducing waste and improving profitability.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-green-700 mb-2">Market Planning</h3>
              <p className="text-sm">
                Price forecasts enable farmers to time their market entry strategically, avoiding
                periods of oversupply and maximizing revenue from their harvests.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-green-700 mb-2">Risk Management</h3>
              <p className="text-sm">
                Understanding potential yields and market conditions helps farmers mitigate risks
                associated with crop failures, price volatility, and changing climate patterns.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-green-700 mb-2">Food Security</h3>
              <p className="text-sm">
                At a broader level, accurate crop predictions contribute to national food security
                planning and help ensure stable food supplies for growing populations.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center bg-green-600 text-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-3">
            Join Us in Revolutionizing Agriculture
          </h2>
          <p className="text-green-100 mb-6">
            Together, we can build a more sustainable and prosperous future for farming communities worldwide.
          </p>
          <p className="text-sm text-green-200">
            Developed with dedication to sustainable agriculture and farmer empowerment.
          </p>
        </div>
      </div>
    </div>
  );
}
