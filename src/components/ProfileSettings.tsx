import { User, Bell, Volume2, Smartphone, Mail, Calendar as CalendarIcon, Save, Moon, Sun, ChevronDown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';
import { useTheme } from './ThemeProvider';
import { useState } from 'react';

export function ProfileSettings() {
  const { theme, toggleTheme } = useTheme();
  const [pushOpen, setPushOpen] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);
  const [smsOpen, setSmsOpen] = useState(false);
  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-slate-800">Profile & Settings</h1>
        <p className="text-slate-600 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Information */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-slate-800">Profile Information</CardTitle>
          <CardDescription>Update your personal details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arshita" />
              <AvatarFallback>AR</AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm">Change Photo</Button>
              <p className="text-xs text-slate-500 mt-2">JPG, PNG or GIF. Max size 2MB</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="full-name">Full Name</Label>
              <Input id="full-name" defaultValue="Arshita" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="patient-id">Patient ID</Label>
              <Input id="patient-id" defaultValue="CS-2024" disabled className="bg-slate-50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="arshita@caresync.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" defaultValue="+1 (555) 123-4567" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" defaultValue="1990-05-15" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="blood-type">Blood Type</Label>
              <Select defaultValue="a-positive">
                <SelectTrigger id="blood-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a-positive">A+</SelectItem>
                  <SelectItem value="a-negative">A-</SelectItem>
                  <SelectItem value="b-positive">B+</SelectItem>
                  <SelectItem value="b-negative">B-</SelectItem>
                  <SelectItem value="o-positive">O+</SelectItem>
                  <SelectItem value="o-negative">O-</SelectItem>
                  <SelectItem value="ab-positive">AB+</SelectItem>
                  <SelectItem value="ab-negative">AB-</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-200">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Appearance Settings */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-200">Appearance</CardTitle>
          <CardDescription>Customize how HealthHug looks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                ) : (
                  <Sun className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                )}
              </div>
              <div>
                <h4 className="font-medium text-slate-800 dark:text-slate-200">Dark Mode</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  {theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
                </p>
              </div>
            </div>
            <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
          </div>
        </CardContent>
      </Card>

      {/* Notification Preferences */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-200">Notification Preferences</CardTitle>
          <CardDescription>Choose how you want to be notified</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Bell className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-200">Medication Reminders</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Get notified when it's time to take your medication</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <CalendarIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-200">Appointment Reminders</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Receive reminders before upcoming appointments</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-200">Daily Check-in Reminders</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Prompt to log your daily mood and energy</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-slate-200">Weekly Insights Summary</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Email summary of your health patterns and insights</p>
                </div>
              </div>
              <Switch />
            </div>
          </div>

          {/* Notification Channels */}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <h4 className="text-sm font-medium text-slate-800 dark:text-slate-200 mb-2">Notification Channels</h4>
            <div className="space-y-1.5">
              {/* Push Notifications */}
              <Collapsible open={pushOpen} onOpenChange={setPushOpen}>
                <CollapsibleTrigger asChild>
                  <button className="w-full px-2.5 py-1.5 border border-blue-500 dark:border-blue-600 bg-blue-50 dark:bg-blue-950 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">Push</span>
                      </div>
                      <ChevronDown className={`w-3 h-3 text-slate-600 dark:text-slate-400 transition-transform ${pushOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-1 px-2.5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-md space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Medication Reminders</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Appointment Alerts</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Daily Check-ins</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Health Tips</span>
                    <Switch className="scale-75" />
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* Email */}
              <Collapsible open={emailOpen} onOpenChange={setEmailOpen}>
                <CollapsibleTrigger asChild>
                  <button className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">Email</span>
                      </div>
                      <ChevronDown className={`w-3 h-3 text-slate-600 dark:text-slate-400 transition-transform ${emailOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-1 px-2.5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-md space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Weekly Summary</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Monthly Reports</span>
                    <Switch className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Appointment Confirmations</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Product Updates</span>
                    <Switch className="scale-75" />
                  </div>
                </CollapsibleContent>
              </Collapsible>

              {/* SMS */}
              <Collapsible open={smsOpen} onOpenChange={setSmsOpen}>
                <CollapsibleTrigger asChild>
                  <button className="w-full px-2.5 py-1.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200">SMS</span>
                      </div>
                      <ChevronDown className={`w-3 h-3 text-slate-600 dark:text-slate-400 transition-transform ${smsOpen ? 'rotate-180' : ''}`} />
                    </div>
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-1 px-2.5 py-2 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-md space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Critical Medication Alerts</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Urgent Appointments</span>
                    <Switch defaultChecked className="scale-75" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-700 dark:text-slate-300">Emergency Contacts</span>
                    <Switch className="scale-75" />
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reminder Settings */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-200">Reminder Tone Preferences</CardTitle>
          <CardDescription>Customize how reminders feel</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Reminder Style</Label>
              <Select defaultValue="friendly">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gentle">Gentle - Soft and caring</SelectItem>
                  <SelectItem value="friendly">Friendly - Warm and encouraging</SelectItem>
                  <SelectItem value="strict">Strict - Direct and firm</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Snooze Duration</Label>
              <Select defaultValue="10">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="10">10 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Advance Notice</Label>
              <Select defaultValue="15">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">At scheduled time</SelectItem>
                  <SelectItem value="5">5 minutes before</SelectItem>
                  <SelectItem value="15">15 minutes before</SelectItem>
                  <SelectItem value="30">30 minutes before</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 bg-amber-50 dark:bg-amber-950 rounded-lg border border-amber-200 dark:border-amber-800">
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              <div>
                <h4 className="font-medium text-slate-800 dark:text-slate-200">Sound Alerts</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">Play a sound with each reminder</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Doctor Sync Settings */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-200">Doctor Sync Settings</CardTitle>
          <CardDescription>Manage how your data is shared with healthcare providers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200">Auto-sync Medical Records</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">Automatically share records with your primary care physician</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200">Share Behavior Insights</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">Allow doctors to view AI-generated insights</p>
            </div>
            <Switch />
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
            <div>
              <h4 className="font-medium text-slate-800 dark:text-slate-200">Medication Adherence Reports</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400">Send weekly adherence summaries to healthcare team</p>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <Button variant="outline" className="w-full">
              <User className="w-4 h-4 mr-2" />
              Manage Connected Doctors
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
