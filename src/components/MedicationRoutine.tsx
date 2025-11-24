// Updated MedicationRoutine component with improved contrast for dark mode
// Dark mode classes added specifically to the "Your Medications" section

import { useState } from 'react';
import { Plus, Clock, AlertCircle, CheckCircle2, ChevronDown, ChevronUp, Edit, Trash2 } from 'lucide-react';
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
    expanded: false,
  },
];

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'on-time':
      return {
        icon: CheckCircle2,
        color: 'text-green-600 dark:text-green-400',
        bgColor: 'bg-green-50 dark:bg-green-900/30',
        borderColor: 'border-green-200 dark:border-green-700',
        label: 'On Time',
      };
    case 'missed':
      return {
        icon: AlertCircle,
        color: 'text-red-600 dark:text-red-400',
        bgColor: 'bg-red-50 dark:bg-red-900/30',
        borderColor: 'border-red-200 dark:border-red-700',
        label: 'Missed',
      };
    case 'delayed':
      return {
        icon: Clock,
        color: 'text-amber-600 dark:text-amber-400',
        bgColor: 'bg-amber-50 dark:bg-amber-900/30',
        borderColor: 'border-amber-200 dark:border-amber-700',
        label: 'Delayed',
      };
    default:
      return {
        icon: Clock,
        color: 'text-slate-600 dark:text-slate-300',
        bgColor: 'bg-slate-50 dark:bg-slate-800',
        borderColor: 'border-slate-200 dark:border-slate-700',
        label: 'Pending',
      };
  }
};

export function MedicationRoutine() {
  const [medications, setMedications] = useState(medicationsData);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const toggleExpanded = (id: number) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, expanded: !med.expanded } : med
    ));
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">

      {/* Medications List - DARK MODE IMPROVED CONTRAST */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-900">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-white">Your Medications</CardTitle>
          <CardDescription className="dark:text-slate-300">Click on any medication to view details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {medications.map((med) => {
              const statusConfig = getStatusConfig(med.status);
              const StatusIcon = statusConfig.icon;

              return (
                <div
                  key={med.id}
                  className={`border-2 rounded-xl overflow-hidden ${statusConfig.borderColor} bg-white dark:bg-slate-800 hover:shadow-md transition-shadow`}
                >
                  {/* Collapsed View */}
                  <button
                    onClick={() => toggleExpanded(med.id)}
                    className="w-full p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${statusConfig.bgColor} rounded-lg flex items-center justify-center`}>
                        <StatusIcon className={`w-6 h-6 ${statusConfig.color}`} />
                      </div>
                      <div className="text-left">
                        <h3 className="font-medium text-slate-800 dark:text-white">{med.name}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-300">{med.dosage} • {med.frequency}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-slate-800 dark:text-white">
                          {med.time.join(', ')}
                        </p>
                        <Badge variant="outline" className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                          {statusConfig.label}
                        </Badge>
                      </div>
                      {med.expanded ? (
                        <ChevronUp className="w-5 h-5 text-slate-400 dark:text-slate-200" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 dark:text-slate-200" />
                      )}
                    </div>
                  </button>

                  {/* Expanded View */}
                  {med.expanded && (
                    <div className="border-t border-slate-200 dark:border-slate-700">
                      <div className="p-4 bg-slate-50 dark:bg-slate-700 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label className="text-xs text-slate-500 dark:text-slate-300">Dosage</Label>
                            <p className="text-slate-800 dark:text-white">{med.dosage}</p>
                          </div>
                          <div>
                            <Label className="text-xs text-slate-500 dark:text-slate-300">Frequency</Label>
                            <p className="text-slate-800 dark:text-white">{med.frequency}</p>
                          </div>
                          <div>
                            <Label className="text-xs text-slate-500 dark:text-slate-300">Time(s)</Label>
                            <p className="text-slate-800 dark:text-white">{med.time.join(', ')}</p>
                          </div>
                          <div>
                            <Label className="text-xs text-slate-500 dark:text-slate-300">Status</Label>
                            <Badge variant="outline" className={`${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                              {statusConfig.label}
                            </Badge>
                          </div>
                        </div>
                        <div>
                          <Label className="text-xs text-slate-500 dark:text-slate-300">Notes</Label>
                          <p className="text-slate-800 dark:text-white">{med.notes}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
