import React from "react";
import { useLoaderData } from "react-router";
import { BarChart, XAxis, YAxis, Bar, Tooltip } from "recharts";

const Grap = () => {
  const data = useLoaderData();

  return (
    <div className="flex justify-center mt-20">
      <BarChart
        width={700}
        height={500}
        data={data}
        barGap={10}
        barCategoryGap="20%"
      >
        <XAxis dataKey="bookName" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="totalPages" />
      </BarChart>
    </div>
  );
};

export default Grap;
