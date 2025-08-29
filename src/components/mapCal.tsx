import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

const MapCal: React.FC = () => {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [date, setDate] = useState<Value>(new Date()); // <-- Change type

  const toggleCalendar = () => {
    setIsCalendarOpen(!isCalendarOpen);
  };

  return (
    <div>
      <div className="absolute top-[120px] left-[450px] h-[45.2px] w-[108px] border rounded-[40px] grid grid-cols-[54px_54px] items-center">
        <div className="relative left-[20px]">Map</div>
        <div className="relative left-[10px]">
          <i className="fa-regular fa-map"></i>
        </div>
      </div>
      <div>
        {/* Calendar icon button */}
        <div
          className="absolute top-[120px] left-[570px] h-[45.2px] w-[45.2px] border rounded-[40px] grid justify-center items-center cursor-pointer"
          onClick={toggleCalendar}
        >
          <i className="fa-regular fa-calendar"></i>
        </div>

        {/* Popup Calendar */}
        {isCalendarOpen && (
          <div className="absolute top-[180px] left-[450px] w-[400px] bg-white rounded-2xl shadow-lg z-50 p-4">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-bold">Choose the days you want</h2>
              <button
                onClick={toggleCalendar}
                className="text-gray-600 hover:text-black"
              >
                ✕
              </button>
            </div>

            {/* Calendar itself */}
            <Calendar
              onChange={setDate}
              value={date}
              calendarType="gregory"
              prev2Label={null}
              next2Label={null}

            />

            < div className="flex justify-between items-center mt-4">
              <span className="text-gray-700">
                Selected:{" "}
                {Array.isArray(date)
                  ? `${date[0]?.toDateString()} - ${date[1]?.toDateString()}`
                  : date?.toDateString()}
              </span>
              <button
                onClick={toggleCalendar}
                className="bg-orange-500 text-white rounded px-4 py-1 hover:bg-orange-600"
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </div >
  );
};

export default MapCal;


