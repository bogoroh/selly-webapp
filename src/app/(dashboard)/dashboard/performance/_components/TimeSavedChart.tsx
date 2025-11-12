"use client";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const BAR_SIZE = 22;

const data = [
  { period: "01", listings: 15, sales: 20, shipping: 25, accounting: 30 },
  { period: "02", listings: 10, sales: 15, shipping: 20, accounting: 25 },
  { period: "03", listings: 25, sales: 30, shipping: 35, accounting: 40 },
  { period: "04", listings: 20, sales: 25, shipping: 30, accounting: 35 },
  { period: "05", listings: 30, sales: 35, shipping: 40, accounting: 45 },
  { period: "06", listings: 35, sales: 40, shipping: 45, accounting: 50 },
  { period: "07", listings: 18, sales: 22, shipping: 28, accounting: 32 },
];

export default function TimeSavedChart() {
  return (
    <div className='w-full h-64'>
      <ResponsiveContainer width='100%' height='100%'>
        <BarChart
          data={data}
          margin={{ top: 0, right: 20, left: -20, bottom: 0 }}
          barSize={BAR_SIZE}
          barGap={0}
          barCategoryGap='0%'
        >
          {/* Gradients */}
          <defs>
            <linearGradient id='colorAccounting' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#86D8FF' stopOpacity={1} />
              <stop offset='100%' stopColor='#86D8FF' stopOpacity={1} />
            </linearGradient>
            <linearGradient id='colorShipping' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#6D96AF' stopOpacity={1} />
              <stop offset='100%' stopColor='#6D96AF' stopOpacity={1} />
            </linearGradient>
            <linearGradient id='colorSales' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#5A6B7A' stopOpacity={1} />
              <stop offset='100%' stopColor='#5A6B7A' stopOpacity={1} />
            </linearGradient>
            <linearGradient id='colorListings' x1='0' y1='0' x2='0' y2='1'>
              <stop offset='0%' stopColor='#4D5662' stopOpacity={1} />
              <stop offset='100%' stopColor='#4D5662' stopOpacity={1} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray='3 3'
            stroke='#374151'
            horizontal
            vertical={false}
          />

          <XAxis
            dataKey='period'
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickMargin={12}
            interval='preserveStartEnd'
            scale='point'
            padding={{ left: 0, right: 0 }}
          />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickMargin={15}
          />

          <Tooltip
            cursor={false}
            contentStyle={{
              backgroundColor: "#1F2937",
              border: "1px solid #374151",
              borderRadius: "6px",
              color: "#F9FAFB",
            }}
          />
          {/* <Legend
            iconType='circle'
            iconSize={8}
            verticalAlign='bottom'
            align='center'
            wrapperStyle={{
              paddingTop: "0px",
              fontSize: "12px",
              color: "#9CA3AF",
              marginLeft: "20px",
            }}
          /> */}

          <Bar
            dataKey='accounting'
            stackId='a'
            fill='url(#colorAccounting)'
            name='Accounting'
          />
          <Bar
            dataKey='shipping'
            stackId='a'
            fill='url(#colorShipping)'
            name='Shipping'
          />
          <Bar
            dataKey='sales'
            stackId='a'
            fill='url(#colorSales)'
            name='Sales'
          />
          <Bar
            dataKey='listings'
            stackId='a'
            fill='url(#colorListings)'
            name='Listings'
          />
        </BarChart>
      </ResponsiveContainer>
      <div className='flex justify-between items-center mt-2'>
        <div className='flex items-center gap-1'>
          <div className='w-2 h-2 bg-[#4D5662] rounded-full' />
          <p className='text-xs font-normal text-[#6B7280]'>Listings</p>
        </div>
        <div className='flex items-center gap-1'>
          <div className='w-2 h-2 bg-[#5A6B7A] rounded-full' />
          <p className='text-xs font-normal text-[#6B7280]'>Sales</p>
        </div>
        <div className='flex items-center gap-1'>
          <div className='w-2 h-2 bg-[#6D96AF] rounded-full' />
          <p className='text-xs font-normal text-[#6B7280]'>Shipping</p>
        </div>
        <div className='flex items-center gap-1'>
          <div className='w-2 h-2 bg-[#85D8FF] rounded-full' />
          <p className='text-xs font-normal text-[#6B7280]'>Accounting</p>
        </div>
      </div>
    </div>
  );
}
