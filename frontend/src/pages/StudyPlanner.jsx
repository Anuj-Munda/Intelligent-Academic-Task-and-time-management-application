import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Clock, 
  Zap, 
  CheckCircle2, 
  BarChart, 
  ArrowRight,
  Brain
} from 'lucide-react';
import { format, startOfWeek, addDays, isSameDay } from 'date-fns';

const StudyPlanner = () => {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    duration: 60,
    date: format(new Date(), 'yyyy-MM-dd')
  });

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const weekDays = [...Array(7)].map((_, i) => addDays(weekStart, i));

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/study');
      setSessions(response.data);
    } catch (err) {
      console.error('Failed to fetch sessions', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5001/api/study', formData);
      fetchSessions();
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to create session', err);
    }
  };

  const stats = [
    { label: 'Total Hours', value: sessions.reduce((acc, s) => acc + s.duration, 0) / 60, unit: 'hrs', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Sessions', value: sessions.length, unit: '', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Free Time', value: '12', unit: 'hrs', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { label: 'Efficiency', value: '92', unit: '%', icon: BarChart, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <Layout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Study Planner</h1>
          <p className="text-slate-500">Plan and track your study hours.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} /> Log Study Session
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
              <stat.icon size={24} className={stat.color} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}{stat.unit}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Weekly Calendar */}
        <div className="xl:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-slate-900">Weekly Calendar</h2>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400"><ArrowRight className="rotate-180" size={20} /></button>
                <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400"><ArrowRight size={20} /></button>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-4">
              {weekDays.map((day, idx) => {
                const daySessions = sessions.filter(s => isSameDay(new Date(s.date), day));
                return (
                  <div key={idx} className="flex flex-col gap-2">
                    <div className={`text-center py-2 rounded-lg ${isSameDay(day, new Date()) ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-600'}`}>
                      <p className="text-xs font-medium uppercase">{format(day, 'EEE')}</p>
                      <p className="text-lg font-bold">{format(day, 'd')}</p>
                    </div>
                    <div className="flex flex-col gap-2 min-h-[150px]">
                      {daySessions.map((session, sIdx) => (
                        <div key={sIdx} className="p-2 bg-blue-50 border border-blue-100 rounded-lg text-xs">
                          <p className="font-bold text-blue-700 truncate">{session.subject}</p>
                          <p className="text-blue-500">{session.duration} mins</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Adaptive Schedule */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-2xl text-white shadow-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Brain size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Brain size={24} />
                <h2 className="text-lg font-bold">AI Adaptive Schedule</h2>
              </div>
              <p className="text-indigo-100 text-sm mb-6">
                Based on your current progress and deadlines, we recommend:
              </p>
              <div className="space-y-4">
                <div className="bg-white bg-opacity-10 p-4 rounded-xl backdrop-blur-sm">
                  <p className="text-xs font-medium text-indigo-200 uppercase mb-1">Priority Subject</p>
                  <p className="font-bold">Advanced Mathematics</p>
                  <p className="text-xs text-indigo-100 mt-1">Focus on Chapter 4: Integration</p>
                </div>
                <div className="bg-white bg-opacity-10 p-4 rounded-xl backdrop-blur-sm">
                  <p className="text-xs font-medium text-indigo-200 uppercase mb-1">Recommended Session</p>
                  <p className="font-bold">90 Minutes Study Block</p>
                  <p className="text-xs text-indigo-100 mt-1">Best time: 2:00 PM - 3:30 PM</p>
                </div>
              </div>
              <button className="w-full mt-6 py-2 bg-white text-blue-600 rounded-lg font-bold hover:bg-indigo-50 transition-colors">
                Apply to Calendar
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-2xl">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Log Study Session</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                <input 
                  type="text" 
                  value={formData.subject} 
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Duration (minutes)</label>
                <input 
                  type="number" 
                  value={formData.duration} 
                  onChange={(e) => setFormData({...formData, duration: parseInt(e.target.value)})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input 
                  type="date" 
                  value={formData.date} 
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-200 rounded-lg font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Log Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default StudyPlanner;
