import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Helper functions for date logic
const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [notes, setNotes] = useState({}); // format: { 'YYYY-MM-DD': 'Note content' }
  const [currentNoteText, setCurrentNoteText] = useState('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = getFirstDayOfMonth(year, month);

  // Get days from previous month to fill the first row
  const daysInPrevMonth = getDaysInMonth(year, month - 1);
  const prevMonthDays = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    prevMonthDays.push(daysInPrevMonth - i);
  }

  // Current month days
  const currentMonthDays = [];
  for (let i = 1; i <= daysInMonth; i++) {
    currentMonthDays.push(i);
  }

  // Next month days to complete the grid (usually 6 rows = 42 days total)
  const totalSlots = 42;
  const nextMonthDaysCount = totalSlots - (prevMonthDays.length + currentMonthDays.length);
  const nextMonthDays = [];
  for (let i = 1; i <= nextMonthDaysCount; i++) {
    nextMonthDays.push(i);
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const formatDateString = (y, m, d) => {
    const date = new Date(y, m, d);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  };

  const handleDayClick = (day, offset = 0) => {
    const targetMonth = month + offset;
    const clickedDate = new Date(year, targetMonth, day);
    
    // Update calendar view if clicking prev/next month days
    if (offset !== 0) {
      setCurrentDate(new Date(year, targetMonth, 1));
    }
    
    setSelectedDate(clickedDate);
    const dateStr = formatDateString(clickedDate.getFullYear(), clickedDate.getMonth(), clickedDate.getDate());
    setCurrentNoteText(notes[dateStr] || '');
    setIsNoteModalOpen(true);
  };

  const handleSaveNote = () => {
    if (!selectedDate) return;
    const dateStr = formatDateString(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    
    setNotes(prev => {
      const newNotes = { ...prev };
      if (currentNoteText.trim() === '') {
        delete newNotes[dateStr];
      } else {
        newNotes[dateStr] = currentNoteText;
      }
      return newNotes;
    });
    
    setIsNoteModalOpen(false);
  };

  const isToday = (d) => {
    const today = new Date();
    return d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
  };

  const hasNote = (d, mOffset = 0) => {
    const targetMonth = month + mOffset;
    const date = new Date(year, targetMonth, d);
    const dateStr = formatDateString(date.getFullYear(), date.getMonth(), date.getDate());
    return !!notes[dateStr];
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold flex items-baseline gap-2">
          {MONTH_NAMES[month]} <span className="text-3xl font-bold">{year}</span>
        </h2>
        <div className="flex gap-2 text-gray-500">
          <button 
            onClick={handlePrevMonth}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <button 
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <ChevronRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Days of week */}
      <div className="grid grid-cols-7 mb-4">
        {DAYS_OF_WEEK.map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-gray-800">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {/* Previous Month Days */}
        {prevMonthDays.map((day, index) => (
          <button
            key={`prev-${index}`}
            onClick={() => handleDayClick(day, -1)}
            className="aspect-square flex flex-col items-center justify-center rounded-xl text-gray-300 font-medium text-lg hover:bg-gray-50 transition-colors bg-gray-50/50 cursor-pointer relative"
          >
            {day}
            {hasNote(day, -1) && <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-gray-300" />}
          </button>
        ))}

        {/* Current Month Days */}
        {currentMonthDays.map((day) => {
          const isSelected = selectedDate && 
            selectedDate.getDate() === day && 
            selectedDate.getMonth() === month && 
            selectedDate.getFullYear() === year;
          
          return (
            <button
              key={`curr-${day}`}
              onClick={() => handleDayClick(day)}
              className={cn(
                "aspect-square flex flex-col items-center justify-center rounded-xl font-medium text-lg transition-colors cursor-pointer relative",
                isSelected
                  ? "bg-gray-900 text-white"
                  : isToday(day)
                    ? "bg-blue-50 text-blue-600 hover:bg-blue-100"
                    : "bg-gray-50 text-gray-800 hover:bg-gray-100"
              )}
            >
              {day}
              {hasNote(day) && (
                <div 
                  className={cn(
                    "absolute bottom-2 w-1.5 h-1.5 rounded-full",
                    isSelected ? "bg-white" : isToday(day) ? "bg-blue-400" : "bg-gray-400"
                  )} 
                />
              )}
            </button>
          );
        })}

        {/* Next Month Days */}
        {nextMonthDays.map((day, index) => (
          <button
            key={`next-${index}`}
            onClick={() => handleDayClick(day, 1)}
            className="aspect-square flex flex-col items-center justify-center rounded-xl text-gray-300 font-medium text-lg hover:bg-gray-50 transition-colors bg-gray-50/50 cursor-pointer relative"
          >
            {day}
            {hasNote(day, 1) && <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-gray-300" />}
          </button>
        ))}
      </div>

      {/* Note Modal Overlay */}
      {isNoteModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-4 border-b border-gray-100">
              <h3 className="font-semibold text-lg text-gray-800">
                {selectedDate?.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}
              </h3>
              <button 
                onClick={() => setIsNoteModalOpen(false)}
                className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-4">
              <label htmlFor="note" className="block text-sm font-medium text-gray-700 mb-2">
                Notes for this day
              </label>
              <textarea
                id="note"
                rows={4}
                className="w-full border border-gray-200 rounded-xl p-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent resize-none"
                placeholder="Write your notes here..."
                value={currentNoteText}
                onChange={(e) => setCurrentNoteText(e.target.value)}
                autoFocus
              />
            </div>
            
            <div className="p-4 bg-gray-50 flex justify-end gap-2 rounded-b-2xl">
              <button
                onClick={() => setIsNoteModalOpen(false)}
                className="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-200 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNote}
                className="px-4 py-2 rounded-lg font-medium text-white bg-gray-900 hover:bg-black transition-colors cursor-pointer"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
