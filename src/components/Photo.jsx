import React from "react";

const Photo = (props) => {
  return (
    <div>
      <img
        onClick={() => {
          props.setSelectedPhoto(props.pic);
        }}
        className="h-60 w-full aspect-square object-cover rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:scale-105  hover:cursor-pointer"
        src={props.pic.thumbnailUrl}
        alt=""
      />
    </div>
  );
};

export default Photo;
