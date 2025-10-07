// import { useState } from 'react';
// import Dropdown from '../components/Dropdown';
// import SearchBar from '../components/SearchBar';
// import LoadingSpinner from '../components/LoadingSpinner';
// import ResultCard from '../components/ResultCard';

// const MARKETS = ['Azadpur', 'Fish,Poultry & Egg Market, Gazipur',
//   'Flower Market,Gazipur', 'Keshopur', 'Najafgarh', 'Narela',
//      'Shahdara'];

// const TOP_CROPS = [
//   'Rice', 'Wheat', 'Maize', 'Bajra', 'Jowar', 'Barley', 'Ragi',
//   'Tur', 'Gram', 'Moong', 'Urad', 'Masoor', 'Groundnut', 'Soybean',
//   'Sunflower', 'Cotton', 'Sugarcane', 'Potato', 'Onion', 'Tomato'
// ];

// interface CropPrice {
//   crop: string;
//   price: number;
//   confidence: number;
// }

// async function mockPricePrediction(market: string, date: string): Promise<CropPrice[]> {
//   await new Promise(resolve => setTimeout(resolve, 1500));

//   return TOP_CROPS.map((crop, index) => {
//     const hash = (market + date + crop).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
//     const basePrice = 1000 + (hash % 2000);
//     const confidence = 85 + (hash % 12);

//     return {
//       crop,
//       price: basePrice,
//       confidence: parseFloat(confidence.toFixed(1))
//     };
//   });
// }

// async function mockSearchCrop(crop: string, market: string, date: string): Promise<CropPrice | null> {
//   await new Promise(resolve => setTimeout(resolve, 1000));

//   const hash = (market + date + crop).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
//   const price = 800 + (hash % 2500);
//   const confidence = 82 + (hash % 15);

//   return {
//     crop,
//     price,
//     confidence: parseFloat(confidence.toFixed(1))
//   };
// }

// export default function PricePrediction() {
//   const [market, setMarket] = useState('');
//   const [date, setDate] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [priceData, setPriceData] = useState<CropPrice[]>([]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchResult, setSearchResult] = useState<CropPrice | null>(null);
//   const [searchLoading, setSearchLoading] = useState(false);
//   const [searchError, setSearchError] = useState('');

//   const handleGetPredictions = async () => {
//     if (!market || !date) {
//       alert('Please select both market and date.');
//       return;
//     }

//     setLoading(true);
//     setPriceData([]);
//     setSearchResult(null);
//     setSearchError('');

//     try {
//       const data = await mockPricePrediction(market, date);
//       setPriceData(data);
//     } catch (error) {
//       alert('An error occurred while fetching predictions.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = async () => {
//     if (!searchQuery.trim()) {
//       setSearchError('Please enter a crop name to search.');
//       return;
//     }

//     if (!market || !date) {
//       alert('Please select market and date first.');
//       return;
//     }

//     setSearchLoading(true);
//     setSearchResult(null);
//     setSearchError('');

//     try {
//       const result = await mockSearchCrop(searchQuery.trim(), market, date);

//       if (result) {
//         setSearchResult(result);
//       } else {
//         setSearchError('No results found for this crop.');
//       }
//     } catch (error) {
//       setSearchError('An error occurred during search.');
//     } finally {
//       setSearchLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-10">
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">
//             Market Price Prediction
//           </h1>
//           <p className="text-gray-600">
//             Get price forecasts for major crops across leading markets
//           </p>
//         </div>

//         <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
//           <div className="grid md:grid-cols-2 gap-6">
//             <Dropdown
//               label="Market"
//               value={market}
//               onChange={setMarket}
//               options={MARKETS}
//               placeholder="Select a market"
//             />

//             <div>
//               <label className="block text-gray-700 font-semibold mb-2">
//                 Date
//               </label>
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white hover:border-gray-400 transition-colors"
//               />
//             </div>
//           </div>

//           <button
//             onClick={handleGetPredictions}
//             disabled={loading || !market || !date}
//             className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
//           >
//             Get Predictions
//           </button>
//         </div>

//         {loading && <LoadingSpinner />}

//         {priceData.length > 0 && !loading && (
//           <div>
//             <div className="mb-8">
//               <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Specific Crop</h2>
//               <SearchBar
//                 value={searchQuery}
//                 onChange={setSearchQuery}
//                 onSearch={handleSearch}
//                 placeholder="Search crop by name..."
//               />

//               {searchLoading && (
//                 <div className="py-4">
//                   <LoadingSpinner />
//                 </div>
//               )}

//               {searchResult && !searchLoading && (
//                 <ResultCard
//                   title={`Result for "${searchResult.crop}"`}
//                   value={`₹${searchResult.price} per quintal`}
//                   confidence={searchResult.confidence}
//                 />
//               )}

//               {searchError && (
//                 <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-center">
//                   {searchError}
//                 </div>
//               )}
//             </div>

//             <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
//               <div className="px-6 py-4 bg-green-600">
//                 <h2 className="text-2xl font-bold text-white">
//                   Top 20 Crop Price Predictions
//                 </h2>
//                 <p className="text-green-100 text-sm mt-1">
//                   {market} - {new Date(date).toLocaleDateString('en-IN', {
//                     year: 'numeric',
//                     month: 'long',
//                     day: 'numeric'
//                   })}
//                 </p>
//               </div>

//               <div className="overflow-x-auto">
//                 <table className="w-full">
//                   <thead className="bg-gray-50">
//                     <tr>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Crop Name
//                       </th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Predicted Price (₹/quintal)
//                       </th>
//                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                         Confidence (%)
//                       </th>
//                     </tr>
//                   </thead>
//                   <tbody className="bg-white divide-y divide-gray-200">
//                     {priceData.map((item, index) => (
//                       <tr
//                         key={index}
//                         className="hover:bg-green-50 transition-colors cursor-pointer"
//                       >
//                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                           {item.crop}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                           ₹{item.price}
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                           {item.confidence}%
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



import { useState } from 'react';
import Dropdown from '../components/Dropdown';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import ResultCard from '../components/ResultCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const MARKETS = [
  'Azadpur',
  'Fish,Poultry & Egg Market, Gazipur',
  'Flower Market,Gazipur',
  'Keshopur',
  'Najafgarh',
  'Narela',
  'Shahdara'
];

const TOP_CROPS = [
  'Rice', 'Wheat', 'Maize', 'Bajra', 'Jowar', 'Barley', 'Ragi',
  'Tur', 'Gram', 'Moong', 'Urad', 'Masoor', 'Groundnut', 'Soybean',
  'Sunflower', 'Cotton', 'Sugarcane', 'Potato', 'Onion', 'Tomato'
];

interface CropPrice {
  crop: string;
  price: number;
  confidence: number;
  pricesOverYears?: { year: number; price: number }[];
}

async function mockPricePrediction(market: string, date: string): Promise<CropPrice[]> {
  await new Promise(resolve => setTimeout(resolve, 1500));

  return TOP_CROPS.map((crop) => {
    const hash = (market + date + crop).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const basePrice = 1000 + (hash % 2000);
    const confidence = 85 + (hash % 12);

    const pricesOverYears = Array.from({ length: 5 }, (_, i) => ({
      year: 2019 + i,
      price: basePrice + Math.floor(Math.random() * 200 - 100)
    }));

    return {
      crop,
      price: basePrice,
      confidence: parseFloat(confidence.toFixed(1)),
      pricesOverYears
    };
  });
}

async function mockSearchCrop(crop: string, market: string, date: string): Promise<CropPrice | null> {
  await new Promise(resolve => setTimeout(resolve, 1000));

  const hash = (market + date + crop).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const price = 800 + (hash % 2500);
  const confidence = 82 + (hash % 15);

  const pricesOverYears = Array.from({ length: 5 }, (_, i) => ({
    year: 2019 + i,
    price: price + Math.floor(Math.random() * 200 - 100)
  }));

  return {
    crop,
    price,
    confidence: parseFloat(confidence.toFixed(1)),
    pricesOverYears
  };
}

export default function PricePrediction() {
  const [market, setMarket] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [priceData, setPriceData] = useState<CropPrice[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<CropPrice | null>(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<CropPrice | null>(null);

  const handleGetPredictions = async () => {
    if (!market || !date) {
      alert('Please select both market and date.');
      return;
    }

    setLoading(true);
    setPriceData([]);
    setSearchResult(null);
    setSearchError('');
    setSelectedCrop(null);

    try {
      const data = await mockPricePrediction(market, date);
      setPriceData(data);
    } catch (error) {
      alert('An error occurred while fetching predictions.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchError('Please enter a crop name to search.');
      return;
    }

    if (!market || !date) {
      alert('Please select market and date first.');
      return;
    }

    setSearchLoading(true);
    setSearchResult(null);
    setSearchError('');

    try {
      const result = await mockSearchCrop(searchQuery.trim(), market, date);

      if (result) {
        setSearchResult(result);
        setSelectedCrop(result); // Show graph for search result
      } else {
        setSearchError('No results found for this crop.');
      }
    } catch (error) {
      setSearchError('An error occurred during search.');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleRowClick = (crop: CropPrice) => {
    setSelectedCrop(crop);
  };

  const getPriceRange = (prices?: { year: number; price: number }[]) => {
    if (!prices || prices.length === 0) return '-';
    const min = Math.min(...prices.map(p => p.price));
    const max = Math.max(...prices.map(p => p.price));
    return `₹${min} - ₹${max}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Market Price Prediction</h1>
          <p className="text-gray-600">Get price forecasts for major crops across leading markets</p>
        </div>

        {/* Market & Date Selection */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-8">
          <div className="grid md:grid-cols-2 gap-6">
            <Dropdown
              label="Market"
              value={market}
              onChange={setMarket}
              options={MARKETS}
              placeholder="Select a market"
            />
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white hover:border-gray-400 transition-colors"
              />
            </div>
          </div>
          <button
            onClick={handleGetPredictions}
            disabled={loading || !market || !date}
            className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            Get Predictions
          </button>
        </div>

        {loading && <LoadingSpinner />}

        {priceData.length > 0 && !loading && (
          <div>
            {/* Search Bar Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Search Specific Crop</h2>
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
                placeholder="Search crop by name..."
              />
              {searchLoading && <LoadingSpinner />}
              {searchResult && !searchLoading && (
                <ResultCard
                  title={`Result for "${searchResult.crop}"`}
                  value={`₹${searchResult.price} per quintal`}
                  confidence={searchResult.confidence}
                />
              )}
              {searchError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-center">
                  {searchError}
                </div>
              )}
            </div>

            {/* Table + Graph Section */}
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              {/* Crop Table */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 bg-green-600">
                  <h2 className="text-2xl font-bold text-white">Most Popular Crops</h2>
                  <p className="text-green-100 text-sm mt-1">
                    {market} - {new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Crop Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Predicted Price (₹/quintal)</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Range (₹/quintal)</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence (%)</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {priceData.map((item, index) => (
                        <tr
                          key={index}
                          className="hover:bg-green-50 transition-colors cursor-pointer"
                          onClick={() => handleRowClick(item)}
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.crop}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">₹{item.price}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{getPriceRange(item.pricesOverYears)}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.confidence}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Selected Crop Graph */}
              {selectedCrop && selectedCrop.pricesOverYears && (
                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-700 mb-4">{selectedCrop.crop} Price Trend</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={selectedCrop.pricesOverYears}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
