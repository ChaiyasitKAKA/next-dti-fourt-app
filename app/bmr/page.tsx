'use client'

import Image from 'next/image';
import Bmr from '../images/BMR.jpg'
import Link from 'next/dist/client/link';
import React, { useState } from 'react';

const BmrCalculator = () => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');
    const [bmrResult, setBmrResult] = useState(0);
    const [error, setError] = useState('');

    const calculateBMR = () => {

        setError('');


        const w = parseFloat(weight);
        const h = parseFloat(height);
        const a = parseFloat(age);


        if (isNaN(w) || isNaN(h) || isNaN(a) || !gender) {
            setError('โปรดป้อนข้อมูลที่ถูกต้องสำหรับทุกช่องและเลือกเพศ');
            setBmrResult(0);
            return;
        }

        let bmr;
        if (gender === 'male') {
            bmr = (10 * w) + (6.25 * h) - (5 * a) + 5;
        } else {
            bmr = (10 * w) + (6.25 * h) - (5 * a) - 161;
        }


        setBmrResult(parseFloat(bmr.toFixed(2)));
    };

    const handleReset = () => {
        setWeight('');
        setHeight('');
        setAge('');
        setGender('');
        setBmrResult(0);
        setError('');
    };

    return (
        <div className="bg-custom-gradient min-h-screen flex items-center justify-center p-4">
            <style>
                {`
                .bg-custom-gradient {
                    background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
                    --tw-gradient-from: #93c5fd;
                    --tw-gradient-to: #6366f1;
                    --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
                }
                `}
            </style>
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center space-y-6">
                <div className="text-center">
                    <h1 className="text-4xl text-slate-800 font-bold">BMR Calculator</h1>
                    <p className="text-xl text-slate-600 font-semibold mt-2">คำนวณอัตราการเผาผลาญพลังงาน (BMR)</p>
                </div>

                <div className="w-48 h-48">
                    <Image
                        src={Bmr}
                        alt="BMR Chart"
                        className="w-full h-full object-cover rounded-full shadow-md mx-auto"
                    />
                </div>

                <div className="w-full space-y-4">
                    <div>
                        <label htmlFor="gender" className="text-lg text-slate-700 font-medium">เพศ</label>
                        <div className="flex space-x-4 mt-2">
                            <label className="flex items-center">
                                <input type="radio"
                                    id='male'
                                    name="gender"
                                    value="male"
                                    checked={gender === 'male'}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-slate-700">ชาย</span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    id='female'
                                    type="radio"
                                    name="gender"
                                    value="female"
                                    checked={gender === 'female'}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-slate-700">หญิง</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="weight" className="text-lg text-slate-700 font-medium">ป้อนน้ำหนัก (กิโลกรัม)</label>
                        <input type="number"
                            id="weight"
                            placeholder="ป้อนน้ำหนัก"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="height" className="text-lg text-slate-700 font-medium">ป้อนส่วนสูง (เซนติเมตร)</label>
                        <input type="number"
                            id="height"
                            placeholder="ป้อนส่วนสูง"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="age" className="text-lg text-slate-700 font-medium">ป้อนอายุ (ปี)</label>
                        <input type="number"
                            id="age"
                            placeholder="ป้อนอายุ"
                            value={age}
                            onChange={(e) => setAge(e.target.value)}
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                </div>

                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                <div className="w-full flex space-x-4">
                    <button
                        onClick={calculateBMR}
                        className="flex-1 bg-blue-600 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors">
                        คำนวณ BMR
                    </button>
                    <button
                        onClick={handleReset}
                        className="flex-1 bg-red-500 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-red-600 transition-colors">
                        รีเซ็ต
                    </button>
                </div>

                <div className="w-full text-center mt-4">
                    <h2 className="text-2xl font-bold text-slate-800">ค่า BMR ที่คำนวณได้: <span id="bmrResult" className="text-blue-600">{bmrResult}</span></h2>
                </div>

                <div className="w-full flex space-x-4">
                    <Link href='/' className='w-full text-center py-3 text-blue-600'> กลับไปหน้าแรก</Link>
                </div>
            </div>
        </div>
    );
};

export default BmrCalculator;
