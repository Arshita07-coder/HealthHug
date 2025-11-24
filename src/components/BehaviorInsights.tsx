import { Brain, TrendingUp, Calendar, Lightbulb, Bell, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Area, AreaChart } from 'recharts';

const timePatternData = [
  { hour: '6 AM', adherence: 45, energy: 60 },
  { hour: '8 AM', adherence: 30, energy: 55 },
  { hour: '10 AM', adherence: 85, energy: 75 },
  { hour: '12 PM', adherence: 90, energy: 80 },
  { hour: '2 PM', adherence: 70, energy: 50 },
  { hour: '4 PM', adherence: 60, energy: 45 },
  { hour: '6 PM', adherence: 80, energy: 65 },
  { hour: '8 PM', adherence: 95, energy: 70 },
];

const weekdayPatternData = [
  { day: 'Mon', consistency: 75, mood: 6 },
  { day: 'Tue', consistency: 60, mood: 5 },
  { day: 'Wed', consistency: 85, mood: 7 },
  { day: 'Thu', consistency: 90, mood: 8 },
  { day: 'Fri', consistency: 40, mood: 4 },
  { day: 'Sat', consistency: 95, mood: 9 },
  { day: 'Sun', consistency: 95, mood: 8 },
];

const correlationData = [
  { week: 'Week 1', adherence: 65, mood: 5.5, energy: 60 },
  { week: 'Week 2', adherence: 78, mood: 6.8, energy: 70 },
  { week: 'Week 3', adherence: 82, mood: 7.2, energy: 75 },
  { week: 'Week 4', adherence: 75, mood: 6.5, energy: 68 },
];

const insights = [
  {
    id: 1,
    title: 'Mornings Are Tough for You',
    description: 'You miss your 8 AM medication about 60% of the time. Looks like morning meetings and your commute get in the way. What if you tried 7 AM or after breakfast at 9:30 AM instead?',
    icon: '☀️',
    impact: 'high',
    category: 'Schedule',
    actionable: true,
  },
  {
    id: 2,
    title: 'You Get Tired at Night',
    description: 'Your energy drops pretty consistently after 6 PM. Maybe try taking your evening meds a bit earlier to match when you feel better?',
    icon: '⚡',
    impact: 'medium',
    category: 'Energy',
    actionable: true,
  },
  {
    id: 3,
    title: 'Weekends Work Great for You!',
    description: 'You\'re at 95% on weekends vs 70% on weekdays. Your relaxed schedule really helps! Can we find a way to make weekdays feel more like that?',
    icon: '📈',
    impact: 'positive',
    category: 'Pattern',
    actionable: false,
  },
  {
    id: 4,
    title: 'Your Mood Gets Better When You\'re Consistent',
    description: 'On days when you take your meds on schedule, your mood scores are about 25% higher. Looks like sticking to your routine really helps how you feel!',
    icon: '🧠',
    impact: 'positive',
    category: 'Connection',
    actionable: false,
  },
  {
    id: 5,
    title: 'Reminders Before Meetings Really Help',
    description: 'When we remind you 30 minutes before a calendar event, you remember 90% of the time. Want to try more reminders like that?',
    icon: '🔔',
    impact: 'medium',
    category: 'Reminders',
    actionable: true,
  },
  {
    id: 6,
    title: 'Lunchtime Is Your Sweet Spot',
    description: 'Meds taken between 1-2 PM? You\'ve hit 100% on those. This seems to be your most reliable time!',
    icon: '🍽️',
    impact: 'positive',
    category: 'Timing',
    actionable: false,
  },
];

export function BehaviorInsights() {
  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-slate-800 dark:text-slate-100">What We've Noticed</h1>
        <p className="text-slate-600 dark:text-slate-300 mt-1">Patterns in your health habits that might be helpful</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardDescription>Overall Pattern Score</CardDescription>
              <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <CardTitle className="text-slate-800 dark:text-slate-100">85/100</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300">Your health routine has some strong patterns we can help you improve</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardDescription>Helpful Ideas</CardDescription>
              <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <CardTitle className="text-slate-800 dark:text-slate-100">3 Available</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300">Suggestions ready to make things easier</p>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardDescription>Strongest Connection</CardDescription>
              <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <CardTitle className="text-slate-800 dark:text-slate-100">Mood ↔ Meds</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600 dark:text-slate-300">Your mood is 25% better on days you stick to your schedule</p>
          </CardContent>
        </Card>
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {insights.map((insight) => (
          <Card 
            key={insight.id} 
            className={`border-2 shadow-sm ${
              insight.impact === 'high' 
                ? 'border-red-200 dark:border-red-800 bg-red-50/30 dark:bg-red-950/30' 
                : insight.impact === 'positive' 
                ? 'border-green-200 dark:border-green-800 bg-green-50/30 dark:bg-green-950/30' 
                : 'border-amber-200 dark:border-amber-800 bg-amber-50/30 dark:bg-amber-950/30'
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{insight.icon}</span>
                  <div>
                    <CardTitle className="text-slate-800 dark:text-slate-100">{insight.title}</CardTitle>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        {insight.category}
                      </Badge>
                      <Badge 
                        variant={
                          insight.impact === 'high' 
                            ? 'destructive' 
                            : insight.impact === 'positive' 
                            ? 'default' 
                            : 'secondary'
                        }
                        className="text-xs"
                      >
                        {insight.impact === 'positive' ? '✓ Positive' : `${insight.impact} impact`}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 dark:text-slate-300 mb-4">{insight.description}</p>
              {insight.actionable && (
                <div className="flex gap-2">
                  <Button size="sm">Adjust Schedule</Button>
                  <Button size="sm" variant="outline">Set Reminder</Button>
                  <Button size="sm" variant="ghost">Add Note</Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Time-of-Day Pattern */}
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-100">When You Take Your Meds Best</CardTitle>
            <CardDescription>Your energy and success throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={timePatternData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
                <XAxis dataKey="hour" stroke="#64748b" className="dark:stroke-slate-400" />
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
                <Area 
                  type="monotone" 
                  dataKey="adherence" 
                  stackId="1"
                  stroke="#3b82f6" 
                  fill="#3b82f6" 
                  fillOpacity={0.6}
                  name="Adherence %"
                />
                <Area 
                  type="monotone" 
                  dataKey="energy" 
                  stackId="2"
                  stroke="#8b5cf6" 
                  fill="#8b5cf6" 
                  fillOpacity={0.6}
                  name="Energy Level"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekday Pattern */}
        <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-100">Weekdays vs Weekends</CardTitle>
            <CardDescription>How your routine changes by day of the week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weekdayPatternData}>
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
                <Bar dataKey="consistency" fill="#3b82f6" name="Consistency %" radius={[8, 8, 0, 0]} />
                <Bar dataKey="mood" fill="#8b5cf6" name="Mood (1-10)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Long-term Correlation Trends */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-100">Past 4 Weeks Trends</CardTitle>
          <CardDescription>How your meds, mood, and energy connect over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={correlationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" className="dark:stroke-slate-700" />
              <XAxis dataKey="week" stroke="#64748b" className="dark:stroke-slate-400" />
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
              <Line 
                type="monotone" 
                dataKey="adherence" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="Adherence %"
                dot={{ fill: '#3b82f6', r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="mood" 
                stroke="#8b5cf6" 
                strokeWidth={3}
                name="Mood Score"
                dot={{ fill: '#8b5cf6', r: 5 }}
              />
              <Line 
                type="monotone" 
                dataKey="energy" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Energy Level"
                dot={{ fill: '#10b981', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}