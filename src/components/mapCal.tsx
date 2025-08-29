import React, { useState } from "react";

const MapCal: React.FC = () => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const toggleCalendar = () => {
    setIsCalendarOpen(!isCalendarOpen);
  };

  return (
    <div>
      {/* Map button */}
      <div className="absolute top-[120px] left-[450px] h-[45.2px] w-[108px] border rounded-[40px] grid grid-cols-[54px_54px] items-center">
        <div className="relative left-[20px]">Map</div>
        <div className="relative left-[10px]">
          <i className="fa-regular fa-map"></i>
        </div>
      </div>

      {/* Calendar button */}
      <div
        className="absolute top-[120px] left-[570px] h-[45.2px] w-[45.2px] border rounded-[40px] grid justify-center items-center cursor-pointer"
        onClick={toggleCalendar}
      >
        <i className="fa-regular fa-calendar"></i>
      </div>

      {/* Calendar Popup */}
      {isCalendarOpen && (
        <div className="absolute top-[180px] left-[400px] w-[400px] h-[450px] bg-white rounded-2xl shadow-lg z-50">
          <div className="flex justify-between items-center p-4 border-b bg-orange-500 text-white rounded-t-2xl">
            <button onClick={toggleCalendar}>←</button>
            <span className="font-bold">AUGUST</span>
            <button onClick={toggleCalendar}>→</button>
          </div>

          {/* Calendar body */}
          <div className="p-4 text-center text-gray-700">
            <p>Here will be the calendar grid...</p>
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center p-4 border-t">
            <button onClick={toggleCalendar} className="text-gray-600">
              Close
            </button>
            <button className="bg-gray-300 rounded px-4 py-1 text-gray-600">
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapCal;
