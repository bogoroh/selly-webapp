"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jun 1", current: 25000, previous: 15000 },
  { name: "Jun 6", current: 30000, previous: 25000 },
  { name: "Jun 11", current: 55000, previous: 10000 },
  { name: "Jun 15", current: 35000, previous: 25000 },
  { name: "Jun 19", current: 55000, previous: 10000 },
  { name: "Jun 24", current: 35000, previous: 22000 },
  { name: "Jun 29", current: 38000, previous: 25000 },
  { name: "Jun 31", current: 20000, previous: 15000 },
];

const SalesPerformanceChart = () => {
  return (
    <div className='w-full h-[300px] bg-transparent relative'>
      {/* Custom Legend */}
      <div className='absolute top-0 right-0 flex gap-4 z-10'>
        <div className='flex items-center gap-2'>
          <div
            className='w-[11px] h-[1px] rounded-[14px] border-[3.5px] border-solid'
            style={{ borderColor: "#9FE0FF" }}
          ></div>
          <span className='text-xs text-[#838F9499]'>Current Sales</span>
        </div>
        <div className='flex items-center gap-2'>
          <div
            className='w-[15px] h-[1px] rounded-[14px] border-[3.5px] border-dashed'
            style={{ borderColor: "#8CDBC6" }}
          ></div>
          <span className='text-xs text-[#838F9499]'>Previous Sales</span>
        </div>
      </div>
      <ResponsiveContainer width='100%' height='100%'>
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: -20,
            bottom: 30,
          }}
        >
          <CartesianGrid
            strokeDasharray='3 3'
            stroke='#838F9499'
            opacity={0.3}
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey='name'
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#838F9499", fontSize: 12 }}
            tickMargin={20}
            padding={{ left: 0, right: 0 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#838F9499", fontSize: 12 }}
            tickMargin={10}
            domain={[0, 55000]}
            ticks={[0, 10000, 25000, 35000, 45000, 55000]}
            tickFormatter={(value) => `${value / 1000}K`}
            padding={{ top: 0, bottom: 0 }}
          />
          <Line
            type='linear'
            dataKey='current'
            stroke='#9FE0FF'
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4, fill: "#9FE0FF" }}
            name='Current Sales'
            style={{
              filter: "drop-shadow(0px 2px 5px rgba(159, 224, 255, 0.3))",
            }}
          />
          <Line
            type='linear'
            dataKey='previous'
            stroke='#8CDBC6'
            strokeWidth={2.5}
            strokeDasharray='5 5'
            dot={false}
            activeDot={{ r: 4, fill: "#8CDBC6" }}
            name='Previous Sales'
            style={{
              filter: "drop-shadow(0px 2px 5px rgba(140, 219, 198, 0.4))",
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesPerformanceChart;
