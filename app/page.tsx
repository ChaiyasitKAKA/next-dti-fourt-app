import React from 'react';
import Image from 'next/image';
import bmi from './images/BMI.png'
import bmr from './images/BMR.jpg'
import car from './images/car.png'
import logo from './images/Github-Octicons-Checklist-16.512.png'

import Link from 'next/link';

const App: React.FC = () => {
  return (
    <div className="bg-gray-100 flex flex-col items-center justify-center min-h-screen p-4">

      {/* Header Section with Logo and Title */}
      <header className="text-center mb-12">
        <div className=" mb-4">
          {/* Replace this SVG with your logo or image */}
          <Image src={logo} alt='logo' width={120} height={150} className='mx-auto' />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">เครื่องมือคำนวณ</h1>
        <p className="text-lg text-gray-600">เลือกเครื่องมือที่คุณต้องการใช้</p>
      </header>

      {/* Cards Grid */}
      <div className="max-w-4xl w-full mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Card 1: BMI Calculator */}
        <Link href="/bmi" className="card bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center p-6 text-center">
          <div className="bg-blue-100 p-4 rounded-full mb-4">
            <Image src={bmi} alt='logo' width={120} height={150} className='mx-auto' />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">คำนวณ BMI</h2>
          <p className="text-gray-500">ตรวจสอบดัชนีมวลกายของคุณ</p>
        </Link>

        {/* Card 2: BMR Calculator */}
        <Link href="/bmr" className="card bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center p-6 text-center">
          <div className="bg-green-100 p-4 rounded-full mb-4">
            <Image src={bmr} alt='logo' width={120} height={150} className='mx-auto' />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">คำนวณ BMR</h2>
          <p className="text-gray-500">คำนวณอัตราการเผาผลาญพื้นฐาน</p>
        </Link>

        {/* Card 3: Car Installment Calculator */}
        <Link href="/carinstallment" className="card bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col items-center p-6 text-center">
          <div className="bg-purple-100 p-4 rounded-full mb-4">
            <Image src={car} alt='logo' width={120} height={150} className='mx-auto' />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">คำนวณการผ่อนรถ</h2>
          <p className="text-gray-500">ประมาณการค่าผ่อนชำระต่อเดือน</p>
        </Link>

      </div>
    </div>
  );
}

export default App;