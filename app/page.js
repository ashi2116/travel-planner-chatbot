'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Send, MapPin, Calendar, Cloud, Plane, Hotel, Compass, Sparkles, Menu, X } from 'lucide-react';

const TravelPlannerChatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "👋 Hi! I'm your AI Travel Assistant. I can help you plan your perfect trip! Where would you like to go?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [tripData, setTripData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const destinations = {
    'paris': {
      name: 'Paris, France',
      attractions: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame Cathedral', 'Arc de Triomphe', 'Montmartre'],
      hotels: ['Hotel Plaza Athénée', 'Le Meurice', 'Shangri-La Paris'],
      weather: 'Mild, 15-20°C',
      bestTime: 'April to June, September to October'
    },
    'tokyo': {
      name: 'Tokyo, Japan',
      attractions: ['Tokyo Tower', 'Senso-ji Temple', 'Shibuya Crossing', 'Mount Fuji Day Trip', 'Tokyo Skytree'],
      hotels: ['Park Hyatt Tokyo', 'The Peninsula Tokyo', 'Aman Tokyo'],
      weather: 'Temperate, 10-25°C',
      bestTime: 'March to May, September to November'
    },
    'new york': {
      name: 'New York, USA',
      attractions: ['Statue of Liberty', 'Central Park', 'Times Square', 'Brooklyn Bridge', 'Metropolitan Museum'],
      hotels: ['The Plaza', 'The St. Regis', 'The Peninsula New York'],
      weather: 'Variable, -5 to 30°C',
      bestTime: 'April to June, September to November'
    },
    'bali': {
      name: 'Bali, Indonesia',
      attractions: ['Uluwatu Temple', 'Tegallalang Rice Terraces', 'Sacred Monkey Forest', 'Tanah Lot', 'Mount Batur'],
      hotels: ['Four Seasons Bali', 'The Mulia', 'Alila Villas Uluwatu'],
      weather: 'Tropical, 25-30°C',
      bestTime: 'April to October'
    },
    'dubai': {
      name: 'Dubai, UAE',
      attractions: ['Burj Khalifa', 'Dubai Mall', 'Palm Jumeirah', 'Dubai Marina', 'Gold Souk'],
      hotels: ['Burj Al Arab', 'Atlantis The Palm', 'Armani Hotel Dubai'],
      weather: 'Hot, 20-40°C',
      bestTime: 'November to March'
    },
    'london': {
      name: 'London, UK',
      attractions: ['Big Ben', 'Tower of London', 'British Museum', 'Buckingham Palace', 'London Eye'],
      hotels: ['The Savoy', 'Claridge\'s', 'The Ritz London'],
      weather: 'Mild, 5-20°C',
      bestTime: 'May to September'
    }
  };

  const generateItinerary = (destination, days = 5) => {
    const activities = {
      1: 'Arrival & City Orientation',
      2: 'Main Attractions Tour',
      3: 'Cultural & Historical Sites',
      4: 'Local Markets & Shopping',
      5: 'Relaxation & Departure Prep'
    };

    const itinerary = [];
    for (let i = 1; i <= days; i++) {
      itinerary.push({
        day: i,
        activity: activities[i] || 'Exploration Day',
        attractions: destination.attractions.slice((i - 1) * 2, i * 2)
      });
    }
    return itinerary;
  };

  const processUserMessage = async (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    // Check for greetings
    if (lowerInput.match(/^(hi|hello|hey|greetings)/)) {
      return "Hello! 😊 I'm excited to help you plan your trip! Which destination are you interested in? I can provide information about Paris, Tokyo, New York, Bali, Dubai, London, and many more!";
    }

    // Check for help
    if (lowerInput.includes('help')) {
      return "I can help you with:\n• Destination recommendations\n• Itinerary planning\n• Hotel suggestions\n• Local attractions\n• Weather information\n• Best time to visit\n\nJust tell me where you want to go!";
    }

    // Check for destinations
    for (const [key, dest] of Object.entries(destinations)) {
      if (lowerInput.includes(key)) {
        setTripData({ destination: dest, key });
        return `Great choice! 🌟 ${dest.name} is amazing!\n\n📍 Top Attractions:\n${dest.attractions.slice(0, 5).map(a => `• ${a}`).join('\n')}\n\n🏨 Recommended Hotels:\n${dest.hotels.map(h => `• ${h}`).join('\n')}\n\n🌤️ Weather: ${dest.weather}\n⏰ Best Time: ${dest.bestTime}\n\nWould you like me to create a detailed itinerary for you?`;
      }
    }

    // Check for itinerary request
    if (lowerInput.includes('itinerary') || lowerInput.includes('plan') || lowerInput.includes('schedule')) {
      if (tripData) {
        const itinerary = generateItinerary(tripData.destination);
        return `Here's your ${itinerary.length}-day itinerary for ${tripData.destination.name}:\n\n${itinerary.map(day => `📅 Day ${day.day}: ${day.activity}\n${day.attractions.map(a => `  • ${a}`).join('\n')}`).join('\n\n')}\n\nWould you like recommendations for restaurants or transportation?`;
      }
      return "Please tell me your destination first, and I'll create a personalized itinerary for you!";
    }

    // Check for weather
    if (lowerInput.includes('weather')) {
      if (tripData) {
        return `🌤️ Weather in ${tripData.destination.name}:\n${tripData.destination.weather}\n\nBest time to visit: ${tripData.destination.bestTime}`;
      }
      return "Which destination's weather would you like to know about?";
    }

    // Check for hotels
    if (lowerInput.includes('hotel') || lowerInput.includes('accommodation')) {
      if (tripData) {
        return `🏨 Top-rated hotels in ${tripData.destination.name}:\n${tripData.destination.hotels.map((h, i) => `${i + 1}. ${h}`).join('\n')}\n\nAll offer excellent service and are well-located!`;
      }
      return "Which city are you looking for hotel recommendations in?";
    }

    // Default response with suggestions
    return "I'd love to help you plan your trip! 🗺️\n\nI can provide information about popular destinations like:\n• Paris 🗼\n• Tokyo 🗾\n• New York 🗽\n• Bali 🏝️\n• Dubai 🏙️\n• London 🎡\n\nWhich destination interests you?";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate API delay
    setTimeout(async () => {
      const response = await processUserMessage(input);
      
      const botMessage = {
        type: 'bot',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const quickActions = [
    { icon: MapPin, text: "Plan Paris Trip", action: "I want to visit Paris" },
    { icon: Plane, text: "Tokyo Itinerary", action: "Plan my Tokyo trip" },
    { icon: Hotel, text: "Dubai Hotels", action: "Hotels in Dubai" },
    { icon: Cloud, text: "Weather Info", action: "What's the weather like?" }
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 bg-white shadow-2xl overflow-hidden`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
              <Compass className="w-6 h-6" />
              Quick Actions
            </h2>
            <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="space-y-3">
            {quickActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(action.action);
                  setSidebarOpen(false);
                }}
                className="w-full p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl hover:from-indigo-100 hover:to-blue-100 transition-all flex items-center gap-3 group"
              >
                <action.icon className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-medium text-gray-700">{action.text}</span>
              </button>
            ))}
          </div>

          {tripData && (
            <div className="mt-6 p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl text-white">
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Current Trip
              </h3>
              <p className="text-sm opacity-90">{tripData.destination.name}</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white shadow-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-indigo-600" />
                AI Travel Planner
              </h1>
              <p className="text-sm text-gray-500">Your personal travel assistant</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Online
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-2xl ${msg.type === 'user' ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white' : 'bg-white shadow-md'} rounded-2xl p-4`}>
                {msg.type === 'bot' && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-semibold text-gray-700">Travel Assistant</span>
                  </div>
                )}
                <p className="whitespace-pre-line text-sm leading-relaxed">{msg.content}</p>
                <span className={`text-xs ${msg.type === 'user' ? 'text-indigo-200' : 'text-gray-400'} mt-2 block`}>
                  {msg.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
                </span>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white shadow-md rounded-2xl p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white shadow-lg">
          <div className="max-w-4xl mx-auto flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything about your trip..."
              className="flex-1 p-4 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 font-medium"
            >
              <Send className="w-5 h-5" />
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelPlannerChatbot;