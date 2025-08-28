'use client'
import React from 'react'
import Image from 'next/image'
import car from '../images/car.png'

function carinstallment() {
    return (
        <div className="bg-custom-gradient min-h-screen flex items-center justify-center p-4">

            {/* Card Container */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg w-full flex flex-col items-center space-y-6">

                {/* Title Section */}
                <div className="text-center">
                    <h1 className="text-4xl text-slate-800 font-bold">คำนวณค่างวดรถยนต์</h1>
                    <p className="text-xl text-slate-600 font-semibold mt-2">ประเมินยอดผ่อนชำระต่อเดือน</p>
                </div>

                {/* Car Loan Image */}
                <div className="w-48 h-48">
                    <Image src={car}
                        alt="Car Loan"
                        className="w-full h-full object-cover rounded-full shadow-md"
                    />
                </div>

                {/* Input Fields */}
                <div className="w-full space-y-4">
                    <div>
                        <label htmlFor="userName" className="text-lg text-slate-700 font-medium">ชื่อผู้คำนวณ</label>
                        <input type="text"
                            id="userName"
                            placeholder='ป้อนชื่อ'
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="carPrice" className="text-lg text-slate-700 font-medium">ราคารถยนต์ (บาท)</label>
                        <input type="number"
                            id="carPrice"
                            placeholder='ป้อนราคารถยนต์'
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="interestRate" className="text-lg text-slate-700 font-medium">อัตราดอกเบี้ยต่อปี (%)</label>
                        <input type="number"
                            id="interestRate"
                            placeholder='ป้อนดอกเบี้ย'
                            step="0.1"
                            className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                    </div>
                    <div>
                        <label className="text-lg text-slate-700 font-medium">เงินดาวน์ (%)</label>
                        <div className="flex flex-wrap gap-4 mt-2">
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="10" className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">10%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="15" className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">15%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="20" className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">20%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="25" className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">25%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="30" className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">30%</span>
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="downPayment" value="40" className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500" />
                                <span className="text-slate-700">40%</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="loanTerm" className="text-lg text-slate-700 font-medium">ระยะเวลาผ่อนชำระ (เดือน)</label>
                        <select id="loanTerm" className="mt-2 w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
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

                {/* Buttons */}
                <div className="w-full flex space-x-4">
                    <button className="flex-1 bg-blue-600 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-colors">
                        คำนวณค่างวด
                    </button>
                    <button className="flex-1 bg-red-500 text-white text-lg font-bold py-3 rounded-xl shadow-lg hover:bg-red-600 transition-colors">
                        รีเซ็ต
                    </button>
                </div>

                {/* Result Display */}
                <div className="w-full text-center mt-4">
                    <h2 className="text-2xl font-bold text-slate-800">ค่างวดต่อเดือน: <span id="monthlyPaymentResult" className="text-blue-600">0.00</span> บาท</h2>
                </div>
            </div>

        </div>
    )
}

export default carinstallment 