import { Calendar, TrendingUp, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useState, useMemo } from 'react';

const adherenceData7Day = [
  { day: 'Mon', taken: 3, total: 3 },
  { day: 'Tue', taken: 2, total: 3 },
  { day: 'Wed', taken: 3, total: 3 },
  { day: 'Thu', taken: 3, total: 3 },
  { day: 'Fri', taken: 1, total: 3 },
  { day: 'Sat', taken: 2, total: 3 },
  { day: 'Sun', taken: 3, total: 3 },
];

const moodConsistencyData = [
  { day: 'Mon', mood: 7, consistency: 100 },
  { day: 'Tue', mood: 5, consistency: 67 },
  { day: 'Wed', mood: 8, consistency: 100 },
  { day: 'Thu', mood: 7, consistency: 100 },
  { day: 'Fri', mood: 4, consistency: 33 },
  { day: 'Sat', mood: 6, consistency: 67 },
  { day: 'Sun', mood: 8, consistency: 100 },
];

const behaviorInsights = [
  {
    id: 1,
    title: "Morning Schedule Pattern Detected",
    description: "You tend to skip morning meds — want to shift to post-breakfast?",
    icon: "☀️",
    impact: "high",
  },
  {
    id: 2,
    title: "Mood-Adherence Correlation",
    description: "Low mood coincided with low consistency last week. Consider setting gentle reminders.",
    icon: "🧠",
    impact: "medium",
  },
  {
    id: 3,
    title: "Weekend Success Pattern",
    description: "You have 95% adherence on weekends. Your relaxed schedule helps!",
    icon: "📈",
    impact: "positive",
  },
  {
    id: 4,
    title: "Energy Dip Timing",
    description: "Energy levels drop around 3 PM. Consider moving afternoon meds to lunch time.",
    icon: "⚡",
    impact: "medium",
  },
];

const upcomingAppointments = [
  { id: 1, doctor: "Dr. Sarah Miller", specialty: "Cardiologist", date: "Nov 15, 2025", time: "2:00 PM" },
  { id: 2, doctor: "Dr. James Wilson", specialty: "General Physician", date: "Nov 18, 2025", time: "10:30 AM" },
  { id: 3, doctor: "Dr. Emily Chen", specialty: "Neurologist", date: "Nov 22, 2025", time: "3:15 PM" },
];

export function Dashboard() {
  const [insightIndex, setInsightIndex] = useState(0);

  const nextInsight = () => {
    setInsightIndex((prev) => (prev + 1) % behaviorInsights.length);
  };

  const prevInsight = () => {
    setInsightIndex((prev) => (prev - 1 + behaviorInsights.length) % behaviorInsights.length);
  };

  const currentInsight = behaviorInsights[insightIndex];

  return (
    <div className="space-y-8 max-w-[1600px] mx-auto">
      {/* Greeting Section */}
      <div className="space-y-2">
        <h1 className="text-slate-800 dark:text-slate-100">Hey Arshita! 👋</h1>
        <p className="text-slate-600 dark:text-slate-400">Here's how things are going today</p>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Consistency Score</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">82%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">+5% from last week</span>
            </div>
            <div className="mt-3 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600" style={{ width: '82%' }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Missed Meds Pattern</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">Morning</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
              <AlertCircle className="w-4 h-4" />
              <span className="text-sm">Happened 4 times this week</span>
            </div>
            <Badge variant="secondary" className="mt-3">We've got an idea to help</Badge>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Average Mood</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">6.5/10</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <span className="text-sm">Stable this week</span>
            </div>
            <div className="flex gap-1 mt-3">
              {['😊', '😊', '😊', '😐', '😐', '😐', '😊'].map((emoji, i) => (
                <span key={i} className="text-lg">{emoji}</span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow dark:bg-slate-800">
          <CardHeader className="pb-3">
            <CardDescription>Next Appointment</CardDescription>
            <CardTitle className="text-slate-800 dark:text-slate-100">Tomorrow</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Dr. Sarah Miller at 2:00 PM</span>
            </div>
            <Button variant="outline" size="sm" className="mt-3">View Details</Button>
          </CardContent>
        </Card>
      </div>

      {/* Behavior Insights Slider */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden dark:bg-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-100">Things We Noticed</CardTitle>
          <CardDescription>Patterns in your routine that might help you</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <div className="flex items-start gap-4 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl">
              <span className="text-4xl">{currentInsight.icon}</span>
              <div className="flex-1">
                <h3 className="font-medium text-slate-800 dark:text-slate-100 mb-2">{currentInsight.title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{currentInsight.description}</p>
                <div className="flex gap-2 mt-4">
                  <Button size="sm">Adjust Schedule</Button>
                  <Button size="sm" variant="outline">Learn More</Button>
                </div>
              </div>
              <Badge 
                variant={currentInsight.impact === 'high' ? 'destructive' : currentInsight.impact === 'positive' ? 'default' : 'secondary'}
              >
                {currentInsight.impact === 'positive' ? '✓ Positive' : `${currentInsight.impact} impact`}
              </Badge>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-2 mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={prevInsight}
                className="w-10 h-10 p-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-1">
                {behaviorInsights.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setInsightIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === insightIndex ? 'bg-blue-600 w-6' : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                  />
                ))}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={nextInsight}
                className="w-10 h-10 p-0"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 7-Day Medication Adherence */}
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-100">Your Medication Schedule (Last 7 Days)</CardTitle>
            <CardDescription>How many you took vs. how many you needed</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={adherenceData7Day}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis dataKey="day" stroke="#64748b" className="dark:stroke-slate-400" />
                <YAxis stroke="#64748b" className="dark:stroke-slate-400" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Bar dataKey="taken" fill="#3b82f6" name="Taken" radius={[8, 8, 0, 0]} />
                <Bar dataKey="total" fill="#e2e8f0" name="Total" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Mood vs Consistency Correlation */}
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-100">How Your Mood Connects to Your Meds</CardTitle>
            <CardDescription>See how taking your meds might affect how you feel</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={moodConsistencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis dataKey="day" stroke="#64748b" className="dark:stroke-slate-400" />
                <YAxis yAxisId="left" stroke="#64748b" className="dark:stroke-slate-400" />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" className="dark:stroke-slate-400" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Line 
                  yAxisId="left"
                  type="monotone" 
                  dataKey="mood" 
                  stroke="#8b5cf6" 
                  strokeWidth={2}
                  name="Mood (1-10)"
                  dot={{ fill: '#8b5cf6', r: 4 }}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="consistency" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Consistency %"
                  dot={{ fill: '#3b82f6', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-100">Coming Up Soon</CardTitle>
          <CardDescription>Your doctor appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingAppointments.map((apt) => (
              <div 
                key={apt.id}
                className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-800 dark:text-slate-100">{apt.doctor}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{apt.specialty}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{apt.date}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{apt.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}