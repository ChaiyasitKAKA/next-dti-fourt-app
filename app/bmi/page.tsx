import React from 'react';
import Image from 'next/image';
import bmi from '../images/BMI.png'

const App = () => {
    return (
        <div className="bg-custom-gradient min-h-screen flex items-center justify-center p-4">

            {/* Card Container */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center space-y-6">

                {/* Title Section */}
                <div className="text-center">
                    <h1 className="text-4xl text-slate-800 font-bold">BMI Calculator</h1>
                    <p className="text-xl text-slate-600 font-semibold mt-2">คำนวณ BMI</p>
                </div>

                {/* BMI Image (Rounded) */}
                <div className="w-48 h-48">
                    <Image src={bmi}
                        alt="BMI Chart"
                        className="w-full h-full object-cover rounded-full shadow-md"
                    />
                </div>

                {/* Input Fields */}
                <div className="w-full space-y-4">
                    <div>
                        <label htmlFor="weight" className="text-lg text-slate-700 font-medium">ป้อนน้ำหนัก (กิโลกรัม)</label>
                        <input type="number"
                            id="weight"
                            placeholder="ป้อนน้ำหนัก"
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="height" className="text-lg text-slate-700 font-medium">ป้อนส่วนสูง (เซนติเมตร)</label>
                        <input type="number"
                            id="height"
                            placeholder="ป้อนส่วนสูง"
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="w-full flex space-x-4">
                    <button className="flex-1 bg-blue-600 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors">
                        คำนวณ BMI
                    </button>
                    <button className="flex-1 bg-red-500 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-red-600 transition-colors">
                        รีเซ็ต
                    </button>
                </div>

                {/* Result Display */}
                <div className="w-full text-center mt-4">
                    <h2 className="text-2xl font-bold text-slate-800">ค่า BMI ที่คำนวณได้: <span id="bmiResult" className="text-blue-600">0.00</span></h2>
                </div>

            </div>


        </div>
    );
};

export default App;