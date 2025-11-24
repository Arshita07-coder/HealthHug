import { useState } from 'react';
import { Search, Upload, Download, Eye, MoreHorizontal, Calendar, X, FileUp, Trash2, Edit } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from './ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const recordsData = [
  {
    id: 1,
    date: 'Nov 10, 2025',
    doctor: 'Dr. Sarah Miller',
    specialty: 'Cardiologist',
    purpose: 'Routine Check-up',
    notes: 'Blood pressure normal, continue current medication',
    files: 2,
    status: 'completed',
  },
  {
    id: 2,
    date: 'Oct 28, 2025',
    doctor: 'Dr. James Wilson',
    specialty: 'General Physician',
    purpose: 'Follow-up',
    notes: 'Discussed symptoms, prescribed new medication',
    files: 1,
    status: 'completed',
  },
  {
    id: 3,
    date: 'Oct 15, 2025',
    doctor: 'Dr. Emily Chen',
    specialty: 'Neurologist',
    purpose: 'Consultation',
    notes: 'Initial consultation for headaches',
    files: 3,
    status: 'completed',
  },
  {
    id: 4,
    date: 'Sep 22, 2025',
    doctor: 'Dr. Michael Brown',
    specialty: 'Dermatologist',
    purpose: 'Skin Check',
    notes: 'Annual skin cancer screening - all clear',
    files: 0,
    status: 'completed',
  },
  {
    id: 5,
    date: 'Sep 5, 2025',
    doctor: 'Dr. Sarah Miller',
    specialty: 'Cardiologist',
    purpose: 'Lab Results Review',
    notes: 'Cholesterol levels improved',
    files: 4,
    status: 'completed',
  },
];

export function RecordsCheckups() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDoctor, setFilterDoctor] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [records, setRecords] = useState(recordsData);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [viewRecordId, setViewRecordId] = useState<number | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    date: '',
    doctor: '',
    specialty: '',
    purpose: '',
    notes: '',
    status: 'completed',
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setUploadedFiles([...uploadedFiles, ...filesArray]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(uploadedFiles.filter((_, i) => i !== index));
  };

  const handleDeleteRecord = (recordId: number) => {
    if (confirm('Are you sure you want to delete this record? This action cannot be undone.')) {
      setRecords(records.filter(record => record.id !== recordId));
    }
  };

  const handleViewDetails = (recordId: number) => {
    setViewRecordId(recordId);
  };

  const handleDownloadFiles = (recordId: number) => {
    // In a real app, this would download the actual files
    alert(`Downloading ${records.find(r => r.id === recordId)?.files} file(s) for this record...`);
  };

  const handleEditRecord = (recordId: number) => {
    // In a real app, this would open an edit dialog with the record's data
    alert(`Edit functionality for record ${recordId} would open here.`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create new record
    const newRecord = {
      id: records.length + 1,
      date: new Date(formData.date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      doctor: formData.doctor,
      specialty: formData.specialty,
      purpose: formData.purpose,
      notes: formData.notes,
      files: uploadedFiles.length,
      status: formData.status,
    };

    // Add to records (at the beginning for most recent first)
    setRecords([newRecord, ...records]);

    // Reset form
    setFormData({
      date: '',
      doctor: '',
      specialty: '',
      purpose: '',
      notes: '',
      status: 'completed',
    });
    setUploadedFiles([]);
    setIsUploadDialogOpen(false);
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-slate-800 dark:text-slate-100">Medical Records & Check-ups</h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">Keep track of all your doctor visits and health records</p>
        </div>
        <Button 
          className="bg-blue-600 hover:bg-blue-700"
          onClick={() => setIsUploadDialogOpen(true)}
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Records
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="border-slate-200 dark:border-slate-700 shadow-sm dark:bg-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-100">All Records</CardTitle>
          <CardDescription>Find any of your past visits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search by doctor name, reason for visit, or your notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter by Doctor */}
            <Select value={filterDoctor} onValueChange={setFilterDoctor}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by Doctor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                <SelectItem value="sarah">Dr. Sarah Miller</SelectItem>
                <SelectItem value="james">Dr. James Wilson</SelectItem>
                <SelectItem value="emily">Dr. Emily Chen</SelectItem>
                <SelectItem value="michael">Dr. Michael Brown</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter by Type */}
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="checkup">Check-up</SelectItem>
                <SelectItem value="followup">Follow-up</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="lab">Lab Results</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50 dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-900">
                  <TableHead>Date</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Files</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-500" />
                        <span className="dark:text-slate-200">{record.date}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium text-slate-800 dark:text-slate-200">{record.doctor}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{record.specialty}</div>
                      </div>
                    </TableCell>
                    <TableCell className="dark:text-slate-200">{record.purpose}</TableCell>
                    <TableCell className="max-w-xs">
                      <p className="text-sm text-slate-600 dark:text-slate-300 truncate">{record.notes}</p>
                    </TableCell>
                    <TableCell>
                      {record.files > 0 ? (
                        <Badge variant="secondary">{record.files} file{record.files > 1 ? 's' : ''}</Badge>
                      ) : (
                        <span className="text-sm text-slate-400 dark:text-slate-500">No files</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {record.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewDetails(record.id)}>
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownloadFiles(record.id)}>
                            <Download className="w-4 h-4 mr-2" />
                            Download Files
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditRecord(record.id)}>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Record
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteRecord(record.id)}>
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete Record
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {records.map((record) => (
              <Card key={record.id} className="border-slate-200 dark:border-slate-700 dark:bg-slate-800">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-medium text-slate-800 dark:text-slate-200">{record.doctor}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{record.specialty}</p>
                    </div>
                    <Badge variant="outline" className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-700">
                      {record.status}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <Calendar className="w-4 h-4" />
                      {record.date}
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400">Purpose: </span>
                      <span className="text-slate-800 dark:text-slate-200">{record.purpose}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{record.notes}</p>
                    {record.files > 0 && (
                      <Badge variant="secondary">{record.files} file{record.files > 1 ? 's' : ''}</Badge>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleViewDetails(record.id)}>
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1" onClick={() => handleDownloadFiles(record.id)}>
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditRecord(record.id)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Record
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteRecord(record.id)}>
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete Record
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm text-slate-600 dark:text-slate-300">Showing 1-{records.length} of {records.length} records</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Upload Record Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add a Medical Record</DialogTitle>
            <DialogDescription>
              Tell us about your doctor visit and upload any files you'd like to keep.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Date Input */}
            <div className="space-y-2">
              <Label htmlFor="date">When did you visit? *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                max={new Date().toISOString().split('T')[0]}
              />
            </div>

            {/* Doctor Name */}
            <div className="space-y-2">
              <Label htmlFor="doctor">Doctor's Name *</Label>
              <Input
                id="doctor"
                type="text"
                placeholder="e.g., Dr. John Smith"
                value={formData.doctor}
                onChange={(e) => setFormData({ ...formData, doctor: e.target.value })}
                required
              />
            </div>

            {/* Specialty */}
            <div className="space-y-2">
              <Label htmlFor="specialty">What kind of doctor? *</Label>
              <Select
                value={formData.specialty}
                onValueChange={(value) => setFormData({ ...formData, specialty: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pick from the list" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cardiologist">Cardiologist</SelectItem>
                  <SelectItem value="Dermatologist">Dermatologist</SelectItem>
                  <SelectItem value="Neurologist">Neurologist</SelectItem>
                  <SelectItem value="Orthopedist">Orthopedist</SelectItem>
                  <SelectItem value="General Physician">General Physician</SelectItem>
                  <SelectItem value="Pediatrician">Pediatrician</SelectItem>
                  <SelectItem value="Psychiatrist">Psychiatrist</SelectItem>
                  <SelectItem value="Ophthalmologist">Ophthalmologist</SelectItem>
                  <SelectItem value="ENT Specialist">ENT Specialist</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Purpose */}
            <div className="space-y-2">
              <Label htmlFor="purpose">Why did you visit? *</Label>
              <Select
                value={formData.purpose}
                onValueChange={(value) => setFormData({ ...formData, purpose: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pick the reason" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Routine Check-up">Routine Check-up</SelectItem>
                  <SelectItem value="Follow-up">Follow-up</SelectItem>
                  <SelectItem value="Consultation">Consultation</SelectItem>
                  <SelectItem value="Lab Results Review">Lab Results Review</SelectItem>
                  <SelectItem value="Emergency Visit">Emergency Visit</SelectItem>
                  <SelectItem value="Vaccination">Vaccination</SelectItem>
                  <SelectItem value="Procedure">Procedure</SelectItem>
                  <SelectItem value="Annual Physical">Annual Physical</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Any notes? (optional)</Label>
              <Textarea
                id="notes"
                placeholder="What did the doctor say? Any diagnosis, treatment plan, or things to remember..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
              />
            </div>

            {/* File Upload */}
            <div className="space-y-2">
              <Label htmlFor="files">Upload Files (optional)</Label>
              <div className="border-2 border-dashed border-slate-200 rounded-lg p-6">
                <input
                  id="files"
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
                <label
                  htmlFor="files"
                  className="flex flex-col items-center justify-center cursor-pointer"
                >
                  <FileUp className="w-10 h-10 text-slate-400 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-300">Click to add files</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">PDF, images, or documents (up to 10MB each)</p>
                </label>

                {/* Uploaded Files List */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {uploadedFiles.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-slate-50 dark:bg-slate-700 p-2 rounded"
                      >
                        <span className="text-sm text-slate-700 dark:text-slate-300 truncate flex-1">
                          {file.name}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          className="ml-2"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Dialog Footer */}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsUploadDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                Add Record
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}