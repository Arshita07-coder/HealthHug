import { useState } from 'react';
import { Plus, Heart, Clock, Check, AlertCircle, TrendingUp, Pill, Sun, Sunset, Moon, ChevronDown, ChevronUp, Edit, Trash2, CheckCircle2, Zap, Award, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface Medication {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
  time: string[];
  status: 'on-time' | 'missed' | 'delayed';
  notes: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening';
  message?: string;
  expanded: boolean;
}

const medicationsData: Medication[] = [
  {
    id: 1,
    name: 'Aspirin',
    dosage: '75mg',
    frequency: 'Once daily',
    time: ['9:00 AM'],
    status: 'on-time',
    notes: 'Take with food',
    timeOfDay: 'morning',
    message: "You're right on time 💚",
    expanded: false,
  },
  {
    id: 2,
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    time: ['8:00 AM'],
    status: 'missed',
    notes: 'For blood pressure',
    timeOfDay: 'morning',
    message: "No worries, you can still take it now 💛",
    expanded: false,
  },
  {
    id: 3,
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    time: ['8:00 AM', '8:00 PM'],
    status: 'on-time',
    notes: 'Take with meals',
    timeOfDay: 'morning',
    message: "Perfect timing! 💚",
    expanded: false,
  },
  {
    id: 4,
    name: 'Atorvastatin',
    dosage: '20mg',
    frequency: 'Once daily',
    time: ['9:00 PM'],
    status: 'delayed',
    notes: 'For cholesterol',
    timeOfDay: 'evening',
    message: "Running a little late—totally fine 💛",
    expanded: false,
  },
];

const weeklyData = [
  { day: 'Mon', completed: true },
  { day: 'Tue', completed: true },
  { day: 'Wed', completed: true },
  { day: 'Thu', completed: true },
  { day: 'Fri', completed: false },
  { day: 'Sat', completed: false },
  { day: 'Sun', completed: false },
];

export function MedicationRoutineCreative() {
  const [medications, setMedications] = useState(medicationsData);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  const completedToday = medications.filter(m => m.status === 'on-time').length;
  const totalToday = medications.length;
  const progressPercentage = (completedToday / totalToday) * 100;
  const weeklyProgress = (weeklyData.filter(d => d.completed).length / weeklyData.length) * 100;

  const toggleExpanded = (id: number) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, expanded: !med.expanded } : med
    ));
  };

  const getStatusColor = (status: Medication['status']) => {
    switch (status) {
      case 'on-time':
        return 'bg-gradient-to-br from-green-100 to-emerald-100 border-green-200';
      case 'delayed':
        return 'bg-gradient-to-br from-yellow-100 to-amber-100 border-yellow-200';
      case 'missed':
        return 'bg-gradient-to-br from-red-100 to-rose-100 border-red-200';
      default:
        return 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200';
    }
  };

  const getStatusIcon = (status: Medication['status']) => {
    switch (status) {
      case 'on-time':
        return <CheckCircle2 className="w-6 h-6 text-green-600" />;
      case 'delayed':
        return <Clock className="w-6 h-6 text-yellow-600" />;
      case 'missed':
        return <AlertCircle className="w-6 h-6 text-red-600" />;
      default:
        return <Clock className="w-6 h-6 text-purple-400" />;
    }
  };

  const getStatusBadge = (status: Medication['status']) => {
    switch (status) {
      case 'on-time':
        return { label: 'On Time', color: 'bg-green-50 text-green-700 border-green-200' };
      case 'delayed':
        return { label: 'Delayed', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case 'missed':
        return { label: 'Missed', color: 'bg-red-50 text-red-700 border-red-200' };
      default:
        return { label: 'Pending', color: 'bg-purple-50 text-purple-700 border-purple-200' };
    }
  };

  const getTimeIcon = (timeOfDay: Medication['timeOfDay']) => {
    switch (timeOfDay) {
      case 'morning':
        return <Sun className="w-5 h-5 text-amber-400" />;
      case 'afternoon':
        return <Sunset className="w-5 h-5 text-orange-400" />;
      case 'evening':
        return <Moon className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-pink-200/30 to-purple-200/30 dark:from-pink-900/20 dark:to-purple-900/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-green-200/30 dark:from-blue-900/20 dark:to-green-900/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-48 h-48 bg-gradient-to-br from-yellow-200/20 to-pink-200/20 dark:from-yellow-900/10 dark:to-pink-900/10 rounded-full blur-2xl" />
      
      {/* Wavy Shape */}
      <svg className="absolute top-0 left-0 w-full opacity-10" viewBox="0 0 1440 320">
        <path fill="#E0BBE4" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,165.3C384,171,480,149,576,133.3C672,117,768,107,864,122.7C960,139,1056,181,1152,181.3C1248,181,1344,139,1392,117.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Greeting Header */}
        <div className="bg-gradient-to-r from-white/80 to-purple-50/80 dark:from-slate-800/90 dark:to-purple-900/30 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-white/50 dark:border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-200 to-purple-200 dark:from-pink-600 dark:to-purple-600 rounded-full flex items-center justify-center shadow-md">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-slate-800 dark:text-slate-100 mb-1">Hey Arshita 👋</h1>
                <p className="text-slate-600 dark:text-slate-300">Hope you're having a good day!</p>
              </div>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg rounded-full">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Medication
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md rounded-3xl">
                <DialogHeader>
                  <DialogTitle>Add New Medication</DialogTitle>
                  <DialogDescription>Tell us about your new medication</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="med-name">Medication Name</Label>
                    <Input id="med-name" placeholder="e.g., Aspirin" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dosage">Dosage</Label>
                    <Input id="dosage" placeholder="e.g., 75mg" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="frequency">Frequency</Label>
                    <Input id="frequency" placeholder="e.g., Once daily" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time(s)</Label>
                    <Input id="time" placeholder="e.g., 9:00 AM" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes</Label>
                    <Textarea id="notes" placeholder="Any special instructions..." rows={3} className="rounded-xl" />
                  </div>
                </div>
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="rounded-full">Cancel</Button>
                  <Button onClick={() => setIsAddDialogOpen(false)} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-full">Add Medication</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* AI Suggestion Banner */}
        <Card className="bg-gradient-to-r from-blue-100/90 to-indigo-100/90 dark:from-blue-900/40 dark:to-indigo-900/40 backdrop-blur-sm border-blue-200/50 dark:border-blue-700/50 shadow-lg rounded-3xl overflow-hidden">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-white/80 dark:bg-slate-700/80 rounded-full flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-2xl">💡</span>
              </div>
              <div className="flex-1">
                <h3 className="text-slate-800 dark:text-slate-100 mb-2">Here's a Suggestion for You</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4">
                  We noticed you've missed your 8:00 AM Lisinopril 4 times this week. Looks like you're often in meetings around that time. 
                  How about trying 7:00 AM or maybe after breakfast at 9:30 AM? That might work better for you.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" className="bg-white/80 dark:bg-slate-700/80 hover:bg-white dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 shadow-md rounded-full">Try 7:00 AM</Button>
                  <Button size="sm" variant="outline" className="rounded-full border-white/50 dark:border-slate-600 bg-white/50 dark:bg-slate-700/50 hover:bg-white/80 dark:hover:bg-slate-600/80">Try 9:30 AM</Button>
                  <Button size="sm" variant="ghost" className="rounded-full">Not Now</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Today's Progress Card */}
        <Card className="bg-gradient-to-br from-white/90 to-pink-50/90 dark:from-slate-800/90 dark:to-pink-900/20 backdrop-blur-sm border-pink-200/50 dark:border-pink-700/50 shadow-xl rounded-3xl overflow-hidden">
          <div className="p-6 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-slate-800 dark:text-slate-100 mb-1">Today's Progress</h2>
                <p className="text-slate-600 dark:text-slate-300">You're doing great! ✨</p>
              </div>
              
              {/* Circular Progress */}
              <div className="relative w-24 h-24">
                <svg className="w-24 h-24 transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="#E0BBE4"
                    strokeWidth="8"
                    fill="none"
                    className="opacity-30"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - progressPercentage / 100)}`}
                    className="transition-all duration-500"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#A8E6CF" />
                      <stop offset="100%" stopColor="#88D8B0" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-slate-800 dark:text-slate-100">{completedToday}/{totalToday}</span>
                </div>
              </div>
            </div>

            {/* Weekly Overview */}
            <div className="bg-white/60 dark:bg-slate-700/60 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                <h3 className="text-slate-700 dark:text-slate-200">How You Did This Week</h3>
              </div>
              <div className="flex justify-between gap-2">
                {weeklyData.map((day) => (
                  <div key={day.day} className="flex flex-col items-center gap-2">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      day.completed 
                        ? 'bg-gradient-to-br from-green-200 to-emerald-200 dark:from-green-600 dark:to-emerald-600 shadow-md' 
                        : 'bg-purple-100/50 dark:bg-purple-800/50'
                    }`}>
                      {day.completed && <Check className="w-5 h-5 text-green-700 dark:text-green-100" />}
                    </div>
                    <span className="text-xs text-slate-600 dark:text-slate-300">{day.day}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-purple-100/50 rounded-full h-2 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-500"
                  style={{ width: `${weeklyProgress}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Medication Cards */}
        <div className="space-y-4">
          <h2 className="text-slate-800 dark:text-slate-100 px-2">Your Medications</h2>
          
          {medications.map((med) => {
            const statusBadge = getStatusBadge(med.status);
            
            return (
              <Card 
                key={med.id}
                className={`${getStatusColor(med.status)} backdrop-blur-sm border-2 shadow-lg rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-xl`}
              >
                {/* Collapsed View */}
                <button
                  onClick={() => toggleExpanded(med.id)}
                  className="w-full p-5 flex items-center justify-between hover:bg-white/20 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/80 dark:bg-slate-700/80 rounded-2xl flex items-center justify-center shadow-md">
                      <Pill className="w-6 h-6 text-purple-500 dark:text-purple-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-slate-800 dark:text-slate-100">{med.name}</h3>
                      <p className="text-slate-600 dark:text-slate-300 text-sm">{med.dosage} • {med.frequency}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm text-slate-700 dark:text-slate-200 mb-1">
                        {med.time.join(', ')}
                      </p>
                      <Badge variant="outline" className={`${statusBadge.color} border-0 rounded-full`}>
                        {statusBadge.label}
                      </Badge>
                    </div>
                    {med.expanded ? (
                      <ChevronUp className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                    )}
                  </div>
                </button>

                {/* Expanded View - ALL ORIGINAL DETAILS */}
                {med.expanded && (
                  <div className="border-t border-white/40 dark:border-slate-600/40">
                    <div className="p-5 bg-white/40 dark:bg-slate-700/40 space-y-4">
                      {/* All Original Information Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white/60 dark:bg-slate-600/60 rounded-xl p-3">
                          <Label className="text-xs text-slate-500 dark:text-slate-400 mb-1">Dosage</Label>
                          <p className="text-slate-800 dark:text-slate-100">{med.dosage}</p>
                        </div>
                        <div className="bg-white/60 dark:bg-slate-600/60 rounded-xl p-3">
                          <Label className="text-xs text-slate-500 dark:text-slate-400 mb-1">Frequency</Label>
                          <p className="text-slate-800 dark:text-slate-100">{med.frequency}</p>
                        </div>
                        <div className="bg-white/60 dark:bg-slate-600/60 rounded-xl p-3">
                          <Label className="text-xs text-slate-500 dark:text-slate-400 mb-1">Time(s)</Label>
                          <div className="flex items-center gap-2">
                            {getTimeIcon(med.timeOfDay)}
                            <p className="text-slate-800 dark:text-slate-100">{med.time.join(', ')}</p>
                          </div>
                        </div>
                        <div className="bg-white/60 dark:bg-slate-600/60 rounded-xl p-3">
                          <Label className="text-xs text-slate-500 dark:text-slate-400 mb-1">Status</Label>
                          <Badge variant="outline" className={`${statusBadge.color} border-0 rounded-full`}>
                            {statusBadge.label}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Notes Section */}
                      <div className="bg-white/60 dark:bg-slate-600/60 rounded-xl p-3">
                        <Label className="text-xs text-slate-500 dark:text-slate-400 mb-1">Notes</Label>
                        <p className="text-slate-800 dark:text-slate-100">{med.notes}</p>
                      </div>

                      {/* Friendly Message */}
                      {med.message && (
                        <div className="bg-gradient-to-r from-purple-100/60 to-pink-100/60 dark:from-purple-900/40 dark:to-pink-900/40 rounded-xl p-3 border border-purple-200/50 dark:border-purple-700/50">
                          <p className="text-sm text-slate-700 dark:text-slate-200 italic">{med.message}</p>
                        </div>
                      )}

                      {/* All Original Action Buttons */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="bg-white/80 hover:bg-white shadow-md rounded-full border-green-200"
                        >
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Mark as Taken
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="bg-white/80 hover:bg-white shadow-md rounded-full border-blue-200"
                        >
                          <Edit className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="bg-white/80 hover:bg-white text-red-600 hover:text-red-700 shadow-md rounded-full border-red-200"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Weekly Overview Stats - Bold Dribbble-Inspired Design */}
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-violet-600 via-purple-600 to-cyan-500 p-[3px] shadow-2xl">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[1.85rem] p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-white mb-2 flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-cyan-400 rounded-2xl flex items-center justify-center shadow-lg">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  How You Did This Week
                </h2>
                <p className="text-violet-200">You're doing amazing! 🚀 Keep going!</p>
              </div>
              <div className="hidden md:block">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl px-6 py-3 shadow-xl">
                  <p className="text-xs text-slate-900">Streak</p>
                  <p className="text-white text-2xl">4 days 🔥</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* On Time - Energetic Green */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-400 via-green-400 to-teal-400 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-4 border-emerald-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-emerald-900 mb-1 uppercase tracking-wide">On Time</p>
                  <p className="text-white text-4xl mb-2">18</p>
                  <p className="text-xs text-emerald-100">That's awesome! 🎯</p>
                </div>
              </div>

              {/* Missed - Bold Red */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-400 via-red-400 to-pink-400 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-4 border-rose-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <AlertCircle className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-rose-900 mb-1 uppercase tracking-wide">Missed</p>
                  <p className="text-white text-4xl mb-2">4</p>
                  <p className="text-xs text-rose-100">No worries, you got this! 💪</p>
                </div>
              </div>

              {/* Delayed - Vibrant Orange */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-400 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-4 border-amber-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-amber-900 mb-1 uppercase tracking-wide">Delayed</p>
                  <p className="text-white text-4xl mb-2">2</p>
                  <p className="text-xs text-amber-100">Not bad! ⚡</p>
                </div>
              </div>

              {/* Adherence Rate - Electric Blue/Cyan */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-400 to-indigo-400 p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer border-4 border-cyan-300">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white/30 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm text-cyan-900 mb-1 uppercase tracking-wide">Adherence</p>
                  <p className="text-white text-4xl mb-2">82%</p>
                  <p className="text-xs text-cyan-100">Almost there! 🌟</p>
                </div>
              </div>
            </div>

            {/* Motivational Progress Bar */}
            <div className="mt-8 bg-slate-700/50 rounded-2xl p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-3">
                <p className="text-white">Your Weekly Goal Progress</p>
                <p className="text-cyan-300">82% there</p>
              </div>
              <div className="relative h-4 bg-slate-600 rounded-full overflow-hidden">
                <div 
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500 rounded-full transition-all duration-1000 shadow-lg"
                  style={{ width: '82%' }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>
              <p className="text-violet-200 text-sm mt-3 text-center">Just 18% more to reach your goal! You're so close! 🎉</p>
            </div>
          </div>
        </div>

        {/* Encouragement Card */}
        <Card className="bg-gradient-to-br from-green-100/90 to-emerald-100/90 dark:from-green-900/40 dark:to-emerald-900/40 backdrop-blur-sm border-green-200/50 dark:border-green-700/50 shadow-lg rounded-3xl overflow-hidden">
          <div className="p-6 flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-green-200 to-emerald-200 dark:from-green-600 dark:to-emerald-600 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
              <Heart className="w-8 h-8 text-green-600 dark:text-green-100" />
            </div>
            <div>
              <h3 className="text-slate-800 dark:text-slate-100 mb-2">You're Doing Great!</h3>
              <p className="text-slate-600 dark:text-slate-300">
                Taking your medications regularly is a big deal. Every day you show up for yourself is a win. Keep it up!
              </p>
            </div>
          </div>
        </Card>

        {/* Spacing for floating button */}
        <div className="h-20" />
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsAddDialogOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-90 z-10"
        aria-label="Add Medication"
      >
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
}