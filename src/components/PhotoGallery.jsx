import React from "react";
import Photo from "./Photo";

const PhotoGallery = (props) => {
  return (
    <div className="max-w-7xl grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5  p-5 justify-items-center mx-auto">
      {props.photoList
        .slice((props.currentPage - 1) * 10, props.currentPage * 10)
        .map(function (image, id) {
          return (
            <Photo
              key={id}
              pic={image}
              setSelectedPhoto={props.setSelectedPhoto}
            />
          );
        })}
    </div>
  );
};

export default PhotoGallery;
