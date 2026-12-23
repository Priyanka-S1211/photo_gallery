import React from "react";

const PhotoDetails = (props) => {
  console.log(props.selectedPhoto);

  return (
    <div className="flex flex-col items-center gap-5 p-5">
      <button
        onClick={() => {
          props.setSelectedPhoto(null);
        }}
        className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-800"
      >
        Back to gallery
      </button>
      <img
        className="w-auto h-100 rounded-lg shadow-md"
        src={props.selectedPhoto.url}
        alt={props.selectedPhoto.title}
      />
      <p className="text-lg font-semibold tracking-wide">
        {props.selectedPhoto.title}
      </p>
    </div>
  );
};

export default PhotoDetails;
