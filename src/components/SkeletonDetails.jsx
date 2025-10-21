// src/components/SkeletonDetails.jsx
const SkeletonDetails = () => {
    return (
      <div className="bg-white rounded-xl shadow p-6 grid md:grid-cols-2 gap-6">
        <div className="h-72 bg-gray-200 rounded-lg animate-pulse" />
        <div className="space-y-3">
          <div className="h-6 w-2/3 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse" />
          <div className="h-10 w-40 bg-gray-200 rounded animate-pulse" />
          <div className="h-20 bg-gray-200 rounded animate-pulse" />
          <div className="h-10 w-48 bg-gray-200 rounded animate-pulse" />
        </div>
      </div>
    );
  };
  
  export default SkeletonDetails;
  