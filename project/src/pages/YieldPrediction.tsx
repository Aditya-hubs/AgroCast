// import { useState } from 'react';
// import Dropdown from '../components/Dropdown';
// import LoadingSpinner from '../components/LoadingSpinner';
// import ResultCard from '../components/ResultCard';

// const STATES = [
//   'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
//   'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir',
//   'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
//   'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Sikkim',
//   'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
// ];

// const SEASONS = [
//   'Autumn', 'Kharif', 'Rabi', 'Summer', 'Whole Year', 'Winter'
// ];

// const CROPS = [
//   'Arecanut', 'Arhar/Tur', 'Bajra', 'Banana', 'Barley', 'Black pepper', 'Cardamom',
//   'Cashewnut', 'Castor seed', 'Coconut', 'Coriander', 'Cotton(lint)', 'Cowpea(Lobia)',
//   'Dry chillies', 'Garlic', 'Ginger', 'Gram', 'Groundnut', 'Guar seed', 'Horse-gram',
//   'Jowar', 'Jute', 'Khesari', 'Linseed', 'Maize', 'Masoor', 'Mesta', 'Moong(Green Gram)',
//   'Moth', 'Niger seed', 'Oilseeds total', 'Onion', 'Other Rabi pulses', 'Other Cereals',
//   'Other Kharif pulses', 'Other Summer Pulses', 'Peas & beans (Pulses)', 'Potato', 'Ragi',
//   'Rapeseed & Mustard', 'Rice', 'Safflower', 'Sannhamp', 'Sesamum', 'Small millets',
//   'Soyabean', 'Sugarcane', 'Sunflower', 'Sweet potato', 'Tapioca', 'Tobacco', 'Turmeric',
//   'Urad', 'Wheat', 'Other oilseeds'
// ];

// async function mockYieldPrediction(state: string, season: string, crop: string): Promise<number> {
//   await new Promise(resolve => setTimeout(resolve, 1500));

//   const hash = (state + season + crop).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
//   const yieldValue = 1.5 + (hash % 100) / 10;

//   return parseFloat(yieldValue.toFixed(2));
// }

// export default function YieldPrediction() {
//   const [state, setState] = useState('');
//   const [season, setSeason] = useState('');
//   const [crop, setCrop] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState<number | null>(null);

//   const handlePredict = async () => {
//     if (!state || !season || !crop) {
//       alert('Please select all fields before predicting.');
//       return;
//     }

//     setLoading(true);
//     setResult(null);

//     try {
//       const yieldValue = await mockYieldPrediction(state, season, crop);
//       setResult(yieldValue);
//     } catch (error) {
//       alert('An error occurred during prediction. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRecalculate = () => {
//     setResult(null);
//     setState('');
//     setSeason('');
//     setCrop('');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
//       <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-10">
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">
//             Crop Yield Prediction
//           </h1>
//           <p className="text-gray-600">
//             Predict expected crop yields based on location, season, and crop type
//           </p>
//         </div>

//         <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
//           <Dropdown
//             label="State"
//             value={state}
//             onChange={setState}
//             options={STATES}
//             placeholder="Select a state"
//           />

//           <Dropdown
//             label="Season"
//             value={season}
//             onChange={setSeason}
//             options={SEASONS}
//             placeholder="Select a season"
//           />

//           <Dropdown
//             label="Crop"
//             value={crop}
//             onChange={setCrop}
//             options={CROPS}
//             placeholder="Select a crop"
//           />

//           <button
//             onClick={handlePredict}
//             disabled={loading || !state || !season || !crop}
//             className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
//           >
//             Predict Yield
//           </button>
//         </div>

//         <div className="mt-8">
//           {loading && <LoadingSpinner />}

//           {result !== null && !loading && (
//             <ResultCard
//               title="Predicted Yield"
//               value={`${result} tons/hectare`}
//               subtitle={`${crop} in ${state} during ${season} season`}
//               onRecalculate={handleRecalculate}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState } from 'react';
import Dropdown from '../components/Dropdown';
import LoadingSpinner from '../components/LoadingSpinner';
import ResultCard from '../components/ResultCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir',
  'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Sikkim',
  'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const SEASONS = [
  'Autumn', 'Kharif', 'Rabi', 'Summer', 'Whole Year', 'Winter'
];

const CROPS = [
  'Arecanut', 'Arhar/Tur', 'Bajra', 'Banana', 'Barley', 'Black pepper', 'Cardamom',
  'Cashewnut', 'Castor seed', 'Coconut', 'Coriander', 'Cotton(lint)', 'Cowpea(Lobia)',
  'Dry chillies', 'Garlic', 'Ginger', 'Gram', 'Groundnut', 'Guar seed', 'Horse-gram',
  'Jowar', 'Jute', 'Khesari', 'Linseed', 'Maize', 'Masoor', 'Mesta', 'Moong(Green Gram)',
  'Moth', 'Niger seed', 'Oilseeds total', 'Onion', 'Other Rabi pulses', 'Other Cereals',
  'Other Kharif pulses', 'Other Summer Pulses', 'Peas & beans (Pulses)', 'Potato', 'Ragi',
  'Rapeseed & Mustard', 'Rice', 'Safflower', 'Sannhamp', 'Sesamum', 'Small millets',
  'Soyabean', 'Sugarcane', 'Sunflower', 'Sweet potato', 'Tapioca', 'Tobacco', 'Turmeric',
  'Urad', 'Wheat', 'Other oilseeds'
];

async function mockYieldPrediction(state, season, crop, area, fertilizer, pesticides) {
  await new Promise(resolve => setTimeout(resolve, 1500));

  const hash = (state + season + crop).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  const yieldValue =
    1.5 +
    (hash % 100) / 10 +
    (area * 0.02) +
    (fertilizer * 0.001) -
    (pesticides * 0.0005)

  return parseFloat(yieldValue.toFixed(2));
}

export default function YieldPrediction() {
  const [state, setState] = useState('');
  const [season, setSeason] = useState('');
  const [crop, setCrop] = useState('');
  const [area, setArea] = useState('');
  const [fertilizer, setFertilizer] = useState('');
  const [pesticides, setPesticides] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [chartData, setChartData] = useState([]); // Added for chart

  const handlePredict = async () => {
    if (!state || !season || !crop || !area || !fertilizer || !pesticides) {
      alert('Please fill all fields before predicting.');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const yieldValue = await mockYieldPrediction(
        state,
        season,
        crop,
        parseFloat(area),
        parseFloat(fertilizer),
        parseFloat(pesticides),
      );
      setResult(yieldValue);

      // Added mock chart data
      const mockData = Array.from({ length: 6 }, (_, i) => ({
        year: 2019 + i,
        yield: parseFloat((yieldValue - Math.random() * 0.5 + Math.random() * 0.5).toFixed(2)),
      }));
      setChartData(mockData);

    } catch (error) {
      alert('An error occurred during prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRecalculate = () => {
    setResult(null);
    setChartData([]); // Clear chart
    setState('');
    setSeason('');
    setCrop('');
    setArea('');
    setFertilizer('');
    setPesticides('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Crop Yield Prediction
          </h1>
          <p className="text-gray-600">
            Predict expected crop yields based on inputs like location, season, and other factors.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 space-y-4">
          <Dropdown
            label="State"
            value={state}
            onChange={setState}
            options={STATES}
            placeholder="Select a state"
          />

          <Dropdown
            label="Season"
            value={season}
            onChange={setSeason}
            options={SEASONS}
            placeholder="Select a season"
          />

          <Dropdown
            label="Crop"
            value={crop}
            onChange={setCrop}
            options={CROPS}
            placeholder="Select a crop"
          />

          {/* Numeric input fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Area (hectares)</label>
              <input
                type="number"
                step="0.01"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                placeholder="Enter area in hectares"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Fertilizer (kgs)</label>
              <input
                type="number"
                step="0.01"
                value={fertilizer}
                onChange={(e) => setFertilizer(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                placeholder="Enter fertilizer used"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Pesticides (kgs)</label>
              <input
                type="number"
                step="0.01"
                value={pesticides}
                onChange={(e) => setPesticides(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-500"
                placeholder="Enter pesticides used"
              />
            </div>

          </div>

          <button
            onClick={handlePredict}
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            Predict Yield
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {loading && <LoadingSpinner />}

          {result !== null && !loading && (
            <>
              <ResultCard
                title="Predicted Yield"
                value={`${result} tons/hectare`}
                subtitle={`${crop} in ${state} during ${season} season`}
                onRecalculate={handleRecalculate}
              />

              {/* Added graph section */}
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-700 mb-4">Yield Trend Over Years</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="yield" stroke="#16a34a" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
