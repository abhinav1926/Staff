import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Calendar() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.get('/api/calendar');
      setEvents(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching events:", error);
      toast.error("Failed to load events");
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      const date = `${year}-${month}-${day}`;

      const response = await axios.post('/api/calendar', { title, date, description });
      
      const updatedEvents = [...events, response.data].sort((a, b) => new Date(a.date) - new Date(b.date));
      setEvents(updatedEvents);
      
      setTitle('');
      setDescription('');
      toast.success("Note added successfully");
    } catch (error) {
      console.error("Error creating event:", error);
      toast.error("Failed to add note");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/calendar/${id}`);
      setEvents(events.filter(event => event.id !== id));
      toast.success("Note deleted");
    } catch (error) {
      console.error("Error deleting event:", error);
      toast.error("Failed to delete note");
    }
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayIndex = new Date(year, month, 1).getDay();
    
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const days = [];
    
    // Previous month days
    for (let i = firstDayIndex; i > 0; i--) {
      days.push({
        day: daysInPrevMonth - i + 1,
        month: month - 1,
        year: month === 0 ? year - 1 : year,
        isCurrentMonth: false,
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        month: month,
        year: year,
        isCurrentMonth: true,
      });
    }
    
    // Next month days
    const remainingCells = (7 - (days.length % 7)) % 7;
    for (let i = 1; i <= remainingCells; i++) {
      days.push({
        day: i,
        month: month + 1,
        year: month === 11 ? year + 1 : year,
        isCurrentMonth: false,
      });
    }
    
    return days;
  };

  const days = generateCalendarDays();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const selectedDateEvents = events.filter(e => {
    const eDate = new Date(e.date);
    return eDate.getDate() === selectedDate.getDate() && 
           eDate.getMonth() === selectedDate.getMonth() && 
           eDate.getFullYear() === selectedDate.getFullYear();
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-slate-800">School Calendar & Notes</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Calendar Widget */}
        <div className="lg:col-span-8 bg-white rounded-[32px] p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl text-gray-900">
              <span className="font-normal">{monthNames[currentDate.getMonth()]}</span> <span className="font-bold">{currentDate.getFullYear()}</span>
            </h2>
            <div className="flex gap-4">
              <button onClick={prevMonth} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                <ChevronLeft className="w-6 h-6 stroke-[3]" />
              </button>
              <button onClick={nextMonth} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
                <ChevronRight className="w-6 h-6 stroke-[3]" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-3 mb-4">
            {dayNames.map(day => (
              <div key={day} className="text-center font-semibold text-slate-900 pb-2">
                {day}
              </div>
            ))}
            
            {days.map((d, i) => {
              const isSelected = selectedDate.getDate() === d.day && selectedDate.getMonth() === d.month && selectedDate.getFullYear() === d.year;
              
              const hasEvents = events.some(e => {
                const eDate = new Date(e.date);
                return eDate.getDate() === d.day && eDate.getMonth() === d.month && eDate.getFullYear() === d.year;
              });

              return (
                <button
                  key={i}
                  onClick={() => setSelectedDate(new Date(d.year, d.month, d.day))}
                  className={`
                    aspect-square flex flex-col items-center justify-center rounded-2xl text-xl transition-all relative
                    ${isSelected ? 'bg-[#222222] text-white shadow-md' : 'bg-[#F4F5F7] text-slate-800 hover:bg-[#E2E4E9]'}
                    ${!d.isCurrentMonth && !isSelected ? 'text-slate-300 bg-[#FAFAFA]' : ''}
                  `}
                >
                  <span>{d.day}</span>
                  {hasEvents && !isSelected && <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-indigo-500"></div>}
                  {hasEvents && isSelected && <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-white"></div>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notes Form and List */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-medium text-slate-800 mb-4 flex items-center">
              <Plus className="w-5 h-5 mr-2 text-indigo-500" />
              Add Note for {selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 border-0 p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
                  placeholder="Note Title"
                />
              </div>
              
              <div>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full rounded-xl bg-slate-50 border-0 p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none placeholder:text-slate-400"
                  placeholder="Write your note here..."
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-[#222222] hover:bg-black text-white font-medium py-3 rounded-xl transition-colors"
              >
                Save Note
              </button>
            </form>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm min-h-[300px] flex flex-col">
            <h2 className="text-lg font-medium text-slate-800 mb-4">
              Notes for {selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </h2>
            
            <div className="flex-grow overflow-y-auto">
              {loading ? (
                <div className="h-full flex items-center justify-center text-slate-500">
                  Loading...
                </div>
              ) : selectedDateEvents.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8">
                  <p className="text-slate-400 text-sm">No notes for this date.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateEvents.map((event) => (
                    <div key={event.id} className="group bg-slate-50 rounded-xl p-4 relative pr-10">
                      <button
                        onClick={() => handleDelete(event.id)}
                        className="absolute top-4 right-4 text-slate-400 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <h3 className="font-medium text-slate-800 mb-1">{event.title}</h3>
                      <p className="text-sm text-slate-600 whitespace-pre-wrap">{event.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
