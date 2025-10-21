const SkeletonCard = () => {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* صورة */}
        <div className="h-56 bg-gray-200 animate-pulse" />
  
        {/* تفاصيل */}
        <div className="p-4 space-y-3">
          <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
          <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
          <div className="flex items-center justify-between pt-2">
            <div className="h-5 bg-gray-200 rounded w-20 animate-pulse" />
            <div className="h-8 bg-gray-200 rounded-full w-10 animate-pulse" />
          </div>
        </div>
      </div>
    );
  };
  
  export default SkeletonCard;
  