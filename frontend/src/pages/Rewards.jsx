import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import { Trophy, Flame, Star, Award, CheckCircle2, Zap } from 'lucide-react';

const Rewards = () => {
  const [rewards, setRewards] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRewards();
  }, []);

  const fetchRewards = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/rewards');
      setRewards(response.data);
    } catch (err) {
      console.error('Failed to fetch rewards', err);
    } finally {
      setLoading(false);
    }
  };

  const defaultBadges = [
    { id: 1, name: 'Early Bird', description: 'Complete a task before 9 AM', icon: Zap, color: 'bg-yellow-100 text-yellow-600', earned: true },
    { id: 2, name: 'Study Machine', description: 'Log 10 hours in one week', icon: Award, color: 'bg-blue-100 text-blue-600', earned: true },
    { id: 3, name: 'Streak Master', description: 'Maintain a 7-day study streak', icon: Flame, color: 'bg-orange-100 text-orange-600', earned: false },
    { id: 4, name: 'Task Crusher', description: 'Complete 50 tasks in total', icon: CheckCircle2, color: 'bg-green-100 text-green-600', earned: true },
    { id: 5, name: 'High Achiever', description: 'Maintain a 90% productivity score', icon: Star, color: 'bg-purple-100 text-purple-600', earned: false },
    { id: 6, name: 'Consistent Learner', description: 'Log study sessions for 30 days', icon: Trophy, color: 'bg-indigo-100 text-indigo-600', earned: false },
  ];

  if (loading) return <Layout><div>Loading Rewards...</div></Layout>;

  return (
    <Layout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">Your Achievements</h1>
        <p className="text-slate-500">Track your progress and unlock rewards.</p>
      </div>

      {/* Rewards Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-8 rounded-3xl text-white shadow-lg flex flex-col items-center justify-center text-center">
          <Trophy size={48} className="mb-4" />
          <h2 className="text-4xl font-black mb-1">{rewards?.points || 0}</h2>
          <p className="text-yellow-50 font-medium uppercase tracking-wider text-sm">Reward Points</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-8 rounded-3xl text-white shadow-lg flex flex-col items-center justify-center text-center">
          <Flame size={48} className="mb-4" />
          <h2 className="text-4xl font-black mb-1">{rewards?.streak || 0}</h2>
          <p className="text-blue-50 font-medium uppercase tracking-wider text-sm">Study Streak</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-8 rounded-3xl text-white shadow-lg flex flex-col items-center justify-center text-center">
          <Award size={48} className="mb-4" />
          <h2 className="text-4xl font-black mb-1">{defaultBadges.filter(b => b.earned).length}</h2>
          <p className="text-purple-50 font-medium uppercase tracking-wider text-sm">Badges Earned</p>
        </div>
      </div>

      {/* Badges Grid */}
      <h2 className="text-xl font-bold text-slate-900 mb-6">Study Badges</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {defaultBadges.map((badge) => (
          <div key={badge.id} className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 transition-all ${!badge.earned && 'grayscale opacity-60'}`}>
            <div className={`w-16 h-16 rounded-2xl ${badge.color} flex items-center justify-center`}>
              <badge.icon size={32} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">{badge.name}</h3>
              <p className="text-sm text-slate-500">{badge.description}</p>
              {badge.earned ? (
                <span className="text-xs font-bold text-green-600 mt-2 block">UNLOCKED</span>
              ) : (
                <span className="text-xs font-bold text-slate-400 mt-2 block">LOCKED</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default Rewards;
