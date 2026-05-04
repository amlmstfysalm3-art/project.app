import React from 'react';

const CourseCard = ({ image, title, instructor }) => {
  return (
    <div className="max-w-sm bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden transition-transform duration-300 hover:scale-105">
      <img 
        className="w-full h-48 object-cover" 
        src={image || "https://via.placeholder.com/400x250"} 
        alt={title} 
      />
      <div className="p-5 text-right" dir="rtl"> 
        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
          {title || "عنوان الكورس"}
        </h5>
        <p className="mb-3 font-normal text-gray-600">
          المحاضر: {instructor || "أمل"}
        </p>
        <button className="w-full py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
          سجل الآن
        </button>
      </div>
    </div>
  );
};

export default CourseCard;