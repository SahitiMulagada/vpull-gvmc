import React from 'react';

const PersonPlaceholder = () => {
  return (
    <svg
      className="w-full h-full bg-gray-200 rounded-full"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="100" cy="100" r="100" fill="#E5E7EB" />
      <circle cx="100" cy="85" r="35" fill="#D1D5DB" />
      <path
        d="M100 130C66.8629 130 40 156.863 40 190V200H160V190C160 156.863 133.137 130 100 130Z"
        fill="#D1D5DB"
      />
    </svg>
  );
};

export default PersonPlaceholder;
