'use client'
import React from 'react'
import Image from 'next/image'
import car from '../images/car.png'
import Link from 'next/dist/client/link'
import { useState } from 'react'
const CarInstallment = () => {
    // State variables to store user input and calculation results
    const [userName, setUserName] = useState('');
    const [carPrice, setCarPrice] = useState('');
    const [interestRate, setInterestRate] = useState('');
    const [downPayment, setDownPayment] = useState(0); // Changed to a number
    const [loanTerm, setLoanTerm] = useState('12');
    const [monthlyPaymentResult, setMonthlyPaymentResult] = useState(0);
    const [error, setError] = useState('');

    const calculateInstallment = () => {
        // Clear previous error message
        setError('');

        // Convert string inputs to numbers for calculation
        const price = parseFloat(carPrice);
        const rate = parseFloat(interestRate);
        const term = parseInt(loanTerm);

        // Basic validation for required fields
        if (isNaN(price) || isNaN(rate) || isNaN(downPayment) || !term) {
            setError('โปรดป้อนข้อมูลที่ถูกต้องสำหรับทุกช่อง');
            setMonthlyPaymentResult(0);
            return;
        }

        // Calculation logic for car installment (flat rate method)
        // 1. Calculate the down payment amount from the car price and down payment percentage.
        const downPaymentAmount = price * (downPayment / 100);
        // 2. Calculate the loan amount after deducting the down payment.
        const loanAmount = price - downPaymentAmount;
        // 3. Calculate the total simple interest over the loan term.
        const annualInterest = loanAmount * (rate / 100);
        const totalInterest = annualInterest * (term / 12);
        // 4. Calculate the total amount to be paid (principal + total interest).
        const totalPayment = loanAmount + totalInterest;
        // 5. Calculate the monthly installment by dividing the total payment by the loan term in months.
        const monthlyPayment = totalPayment / term;

        // Update the state with the final result, rounded to 2 decimal places.
        setMonthlyPaymentResult(parseFloat(monthlyPayment.toFixed(2)));
    };

    const handleReset = () => {
        setUserName('');
        setCarPrice('');
        setInterestRate('');
        setDownPayment(0);
        setLoanTerm('12');
        setMonthlyPaymentResult(0);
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
                    <h1 className="text-4xl text-slate-800 font-bold">คำนวณค่างวดรถยนต์</h1>
                    <p className="text-xl text-slate-600 font-semibold mt-2">ประเมินยอดผ่อนชำระต่อเดือน</p>
                </div>

                <div className="w-48 h-48">
                    <Image
                        src={car}
                        alt="Car Loan"
                        className="w-full h-full object-cover rounded-full shadow-md"
                    />
                </div>

                <div className="w-full space-y-4">
                    <div>
                        <label htmlFor="userName" className="text-lg text-slate-700 font-medium">ชื่อผู้คำนวณ</label>
                        <input type="text"
                            id="userName"
                            placeholder='ป้อนชื่อ'
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="carPrice" className="text-lg text-slate-700 font-medium">ราคารถยนต์ (บาท)</label>
                        <input type="number"
                            id="carPrice"
                            placeholder='ป้อนราคารถยนต์'
                            value={carPrice}
                            onChange={(e) => setCarPrice(e.target.value)}
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="interestRate" className="text-lg text-slate-700 font-medium">อัตราดอกเบี้ยต่อปี (%)</label>
                        <input type="number"
                            id="interestRate"
                            placeholder='ป้อนดอกเบี้ย'
                            step="0.1"
                            value={interestRate}
                            onChange={(e) => setInterestRate(e.target.value)}
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-lg text-slate-700 font-medium">เงินดาวน์ (%)</label>
                        <div className="flex flex-wrap gap-4 mt-2">
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="10" checked={downPayment === 10} onChange={(e) => setDownPayment(parseInt(e.target.value))} className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">10%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="15" checked={downPayment === 15} onChange={(e) => setDownPayment(parseInt(e.target.value))} className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">15%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="20" checked={downPayment === 20} onChange={(e) => setDownPayment(parseInt(e.target.value))} className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">20%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="25" checked={downPayment === 25} onChange={(e) => setDownPayment(parseInt(e.target.value))} className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">25%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="30" checked={downPayment === 30} onChange={(e) => setDownPayment(parseInt(e.target.value))} className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">30%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="40" checked={downPayment === 40} onChange={(e) => setDownPayment(parseInt(e.target.value))} className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">40%</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="loanTerm" className="text-lg text-slate-700 font-medium">ระยะเวลาผ่อนชำระ (เดือน)</label>
                        <select id="loanTerm" value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)} className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
                            <option value="12">12 เดือน (1 ปี)</option>
                            <option value="24">24 เดือน (2 ปี)</option>
                            <option value="36">36 เดือน (3 ปี)</option>
                            <option value="48">48 เดือน (4 ปี)</option>
                            <option value="60">60 เดือน (5 ปี)</option>
                            <option value="72">72 เดือน (6 ปี)</option>
                            <option value="84">84 เดือน (7 ปี)</option>
                            <option value="96">96 เดือน (8 ปี)</option>
                        </select>
                    </div>
                </div>

                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                <div className="w-full flex space-x-4">
                    <button
                        onClick={calculateInstallment}
                        className="flex-1 bg-blue-600 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors">
                        คำนวณค่างวด
                    </button>
                    <button
                        onClick={handleReset}
                        className="flex-1 bg-red-500 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-red-600 transition-colors">
                        รีเซ็ต
                    </button>
                </div>

                <div className="w-full text-center mt-4">
                    <h2 className="text-2xl font-bold text-slate-800">ค่างวดต่อเดือน: <span id="monthlyPaymentResult" className="text-blue-600">{monthlyPaymentResult.toFixed(2)}</span> บาท</h2>
                </div>
                <div className="w-full flex space-x-4">
                    <Link href='/' className='w-full text-center py-3 text-blue-600'> กลับไปหน้าแรก</Link>
                </div>
            </div>
        </div>
    );
};

export default CarInstallment;