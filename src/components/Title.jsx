import React from "react";

const Title = ({ name, collegename, rollnumber }) => {
  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-xl p-6 my-6 border border-green-500">
      <h2 className="text-xl font-bold text-green-600 mb-2">{name}</h2>
      <p className="text-gray-700 mb-1">
        <span className="font-semibold">College:</span> {collegename}
      </p>
      <p className="text-gray-700">
        <span className="font-semibold">Roll No:</span> {rollnumber}
      </p>
    </div>
  );
};

export default Title;
