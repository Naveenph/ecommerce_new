import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { CloudSun, Moon, Sun, Sparkles, Coffee, Zap, Gem } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const PersonalizedGreeting = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [greeting, setGreeting] = useState('');
    const [icon, setIcon] = useState(<Sun className="w-8 h-8 text-yellow-400 animate-pulse" />);
    const [bgClass, setBgClass] = useState('');
    const [selectedMood, setSelectedMood] = useState<string | null>(null);

    useEffect(() => {
        const hour = new Date().getHours();

        if (hour < 12) {
            setGreeting('Good Morning');
            setIcon(<Sun className="w-10 h-10 text-yellow-400 animate-spin-slow" />);
            setBgClass('from-orange-100 via-yellow-50 to-orange-100');
        } else if (hour < 18) {
            setGreeting('Good Afternoon');
            setIcon(<CloudSun className="w-10 h-10 text-orange-500 animate-bounce-slow" />);
            setBgClass('from-blue-100 via-white to-blue-100');
        } else {
            setGreeting('Good Evening');
            setIcon(<Moon className="w-10 h-10 text-indigo-500 animate-pulse" />);
            setBgClass('from-indigo-900 via-purple-900 to-indigo-900 text-white');
        }
    }, []);

    const moods = [
        { id: 'cozy', label: 'Relaxing', icon: <Coffee className="w-4 h-4" />, color: 'bg-orange-100 text-orange-700 hover:bg-orange-200', category: 'Home' },
        { id: 'active', label: 'Energetic', icon: <Zap className="w-4 h-4" />, color: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200', category: 'Sports' },
        { id: 'glam', label: 'Glamorous', icon: <Gem className="w-4 h-4" />, color: 'bg-pink-100 text-pink-700 hover:bg-pink-200', category: 'Fashion' },
    ];

    const handleMoodSelect = (mood: typeof moods[0]) => {
        setSelectedMood(mood.id);
        // Optional: Navigate or show specific content
        // navigate(`/products?category=${mood.category}`);
    };

    return (
        <div className={`relative overflow-hidden py-8 transition-all duration-1000 bg-gradient-to-r ${bgClass}`}>
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute top-2 left-10 w-20 h-20 bg-white rounded-full blur-3xl animate-blob"></div>
                <div className="absolute top-10 right-10 w-20 h-20 bg-yellow-200 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-8 left-1/2 w-32 h-32 bg-pink-200 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-white/20 backdrop-blur-md rounded-full shadow-lg border border-white/30">
                        {icon}
                    </div>
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
                            {greeting}, <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">{user?.name || 'Guest'}</span>!
                        </h2>
                        <p className={`text-lg opacity-90 font-medium mt-1 ${new Date().getHours() >= 18 ? 'text-indigo-200' : 'text-gray-600'}`}>
                            {selectedMood ? "Great choice! Here's what matches your vibe:" : "What's your shopping vibe today?"}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {!selectedMood ? (
                        moods.map((mood) => (
                            <button
                                key={mood.id}
                                onClick={() => handleMoodSelect(mood)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-sm ${mood.color} border border-white/50`}
                            >
                                {mood.icon}
                                {mood.label}
                            </button>
                        ))
                    ) : (
                        <div className="flex items-center gap-4 animate-in fade-in slide-in-from-right duration-500">
                            <span className={`px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 font-medium ${new Date().getHours() >= 18 ? 'text-white' : 'text-gray-800'}`}>
                                Showing {moods.find(m => m.id === selectedMood)?.category} Picks
                            </span>
                            <Button
                                onClick={() => navigate(`/products?category=${moods.find(m => m.id === selectedMood)?.category}`)}
                                className="bg-gradient-to-r from-pink-500 to-violet-500 text-white hover:opacity-90 border-0"
                            >
                                Shop Now <Sparkles className="w-4 h-4 ml-2" />
                            </Button>
                            <button
                                onClick={() => setSelectedMood(null)}
                                className={`text-sm underline opacity-70 hover:opacity-100 ${new Date().getHours() >= 18 ? 'text-white' : 'text-gray-600'}`}
                            >
                                Reset
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PersonalizedGreeting;
