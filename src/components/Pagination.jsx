import React, { useState } from "react";

const Pagination = (props) => {
  const [CurrentPageGroup, setCurrentPageGroup] = useState(1);
  const pageNumber = [];

  const totalPages = Math.ceil(props.photoList.length / 10);

  const totalGroups = Math.ceil(totalPages / 10);

  for (let i = 1; i <= totalPages; i++) {
    pageNumber.push(i);
  }

  return (
    <div className="flex justify-around p-5">
      <button
        onClick={() => {
          setCurrentPageGroup(CurrentPageGroup - 1);
        }}
        disabled={CurrentPageGroup == 1}
        className="hover:cursor-pointer px-6 py-2.5 bg-indigo-600 hover:bg-indigo-900 rounded-lg text-white font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Previous
      </button>
      <div className="flex gap-2">
        {pageNumber
          .slice((CurrentPageGroup - 1) * 10, CurrentPageGroup * 10)
          .map((num) => {
            return (
              <button
                key={num}
                onClick={() => {
                  props.setCurrentPage(num);
                }}
                className={`hover:cursor-pointer px-4 py-2 transition-colors rounded-full font-semibold ${props.currentPage === num ? "bg-indigo-800 text-white shadow-md" : "bg-white text-slate-700 hover:bg-indigo-100"}`}
              >
                {num}
              </button>
            );
          })}
      </div>
      <button
        onClick={() => {
          setCurrentPageGroup(CurrentPageGroup + 1);
        }}
        disabled={CurrentPageGroup == totalGroups}
        className="hover:cursor-pointer px-7 py-2.5 bg-indigo-600 hover:bg-indigo-900 rounded-lg text-white font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
