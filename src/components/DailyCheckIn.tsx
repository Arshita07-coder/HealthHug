import { useState } from 'react';
import { Calendar, TrendingUp, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Badge } from './ui/badge';

const moodEmojis = [
  { emoji: '😢', label: 'Very Sad', value: 1 },
  { emoji: '😟', label: 'Sad', value: 2 },
  { emoji: '😐', label: 'Neutral', value: 3 },
  { emoji: '😊', label: 'Happy', value: 4 },
  { emoji: '😄', label: 'Very Happy', value: 5 },
];

const pastEntries = [
  {
    id: 1,
    date: 'Today, 9:30 AM',
    mood: 4,
    energy: 75,
    notes: 'Feeling good today! Had a great morning walk.',
  },
  {
    id: 2,
    date: 'Yesterday, 8:45 PM',
    mood: 3,
    energy: 60,
    notes: 'Tired from work but managed to take all medications on time.',
  },
  {
    id: 3,
    date: 'Nov 13, 2025',
    mood: 5,
    energy: 85,
    notes: 'Excellent day! Met a friend for coffee and felt energized.',
  },
  {
    id: 4,
    date: 'Nov 12, 2025',
    mood: 2,
    energy: 40,
    notes: 'Not feeling well. Slight headache and low energy.',
  },
  {
    id: 5,
    date: 'Nov 11, 2025',
    mood: 4,
    energy: 70,
    notes: 'Good weekend. Spent time with family.',
  },
  {
    id: 6,
    date: 'Nov 10, 2025',
    mood: 4,
    energy: 80,
    notes: 'Productive day. Completed all tasks and exercised.',
  },
];

export function DailyCheckIn() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [energyLevel, setEnergyLevel] = useState([50]);
  const [notes, setNotes] = useState('');

  const handleSubmit = () => {
    console.log({ mood: selectedMood, energy: energyLevel[0], notes });
    // Reset form
    setSelectedMood(null);
    setEnergyLevel([50]);
    setNotes('');
  };

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-slate-800 dark:text-slate-100">Daily Check-in</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-1">How are you feeling? Let's keep track together</p>
      </div>

      {/* Check-in Form */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-100">How are you feeling today?</CardTitle>
          <CardDescription>This helps us spot patterns in how you're doing</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Mood Tracker */}
          <div className="space-y-4">
            <Label>Select Your Mood</Label>
            <div className="flex justify-between gap-2">
              {moodEmojis.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`
                    flex-1 p-6 rounded-xl border-2 transition-all
                    ${selectedMood === mood.value 
                      ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-950 scale-105' 
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
                    }
                  `}
                >
                  <div className="text-4xl mb-2">{mood.emoji}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-300">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Energy Slider */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label>How much energy do you have?</Label>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {energyLevel[0]}%
              </Badge>
            </div>
            <Slider
              value={energyLevel}
              onValueChange={setEnergyLevel}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Really tired</span>
              <span>Super energized</span>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Anything on your mind? (optional)</Label>
            <Textarea
              id="notes"
              placeholder="How was your day? Anything you want to remember or share?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            disabled={selectedMood === null}
            className="w-full bg-blue-600 hover:bg-blue-700"
            size="lg"
          >
            Submit Check-in
          </Button>
        </CardContent>
      </Card>

      {/* Past Entries Timeline */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-100">Your Past Check-ins</CardTitle>
          <CardDescription>Looking back at how you've been</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pastEntries.map((entry, index) => {
              const mood = moodEmojis.find(m => m.value === entry.mood);
              
              return (
                <div 
                  key={entry.id}
                  className="relative pl-8 pb-8 border-l-2 border-slate-200 dark:border-slate-700 last:border-0 last:pb-0"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-blue-500 dark:bg-blue-600 border-4 border-white dark:border-slate-800" />
                  
                  {/* Entry Card */}
                  <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 border border-slate-200 dark:border-slate-600 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{mood?.emoji}</span>
                        <div>
                          <p className="font-medium text-slate-800 dark:text-slate-100">{mood?.label}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {entry.date}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="bg-white dark:bg-slate-800">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {entry.energy}% Energy
                      </Badge>
                    </div>
                    
                    {entry.notes && (
                      <div className="flex gap-2 text-sm text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-600">
                        <MessageSquare className="w-4 h-4 mt-0.5 flex-shrink-0 text-slate-400 dark:text-slate-500" />
                        <p>{entry.notes}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load More */}
          <div className="text-center pt-4">
            <Button variant="outline">Load More Entries</Button>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Average Mood (7 days)</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">3.7/5</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-1">
              {['😊', '😊', '😊', '😐', '😐', '😐', '😊'].map((emoji, i) => (
                <span key={i} className="text-lg">{emoji}</span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Average Energy (7 days)</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">68%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-600" style={{ width: '68%' }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Check-in Streak</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">6 days</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Keep it up!</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}