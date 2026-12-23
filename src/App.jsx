import React, { useEffect, useState } from "react";
import Photo from "./components/Photo";
import Pagination from "./components/Pagination";
import PhotoGallery from "./components/PhotoGallery";
import PhotoDetails from "./components/PhotoDetails";

const App = () => {
  const [photoList, setPhotoList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos")
      .then((obj) => {
        return obj.json();
      })
      .then((res) => {
        console.log(res);

        setPhotoList(res);
      })
      .catch();
  }, []);

  return (
    <div className="bg-slate-100 py-8 px-4 min-h-screen w-full mx-auto">
      <h1 className="text-4xl font-bold text-center text-slate-800 mb-8">
        Picture Paradise
      </h1>
      {selectedPhoto === null ? (
        <>
          <PhotoGallery
            photoList={photoList}
            currentPage={currentPage}
            setSelectedPhoto={setSelectedPhoto}
          />
          <Pagination
            photoList={photoList}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
          />
        </>
      ) : (
        <PhotoDetails
          photoList={photoList}
          currentPage={currentPage}
          selectedPhoto={selectedPhoto}
          setSelectedPhoto={setSelectedPhoto}
        />
      )}
    </div>
  );
};

export default App;
