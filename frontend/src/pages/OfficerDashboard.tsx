import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Building2, Users, FilePlus, CheckCircle, BarChart3 } from 'lucide-react';

interface Student {
  id: number;
  rollNumber: string;
  cgpa: number;
  activeBacklogs: number;
  user: { firstName: string; lastName: string; email: string };
}

export const OfficerDashboard: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [packageLpa, setPackageLpa] = useState('');
  const [success, setSuccess] = useState('');

  const loadStudents = async () => {
    try {
      // Just mock list of students / database query
      setStudents([
        { id: 1, rollNumber: 'CS2022001', cgpa: 8.85, activeBacklogs: 0, user: { firstName: 'John', lastName: 'Doe', email: 'john.doe@talentbridge.edu' } },
        { id: 2, rollNumber: 'CS2022002', cgpa: 9.10, activeBacklogs: 0, user: { firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@talentbridge.edu' } },
      ]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleCreateOpening = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !desc || !packageLpa) return;
    setSuccess('');

    try {
      // Post to job endpoint
      await axios.post('/api/v1/jobs', {
        title,
        description: desc,
        packageLpa: parseFloat(packageLpa),
        company: { id: 1 }, // Map to first company (Google)
        location: 'Bangalore, India'
      });

      setSuccess('Job opening created and published successfully!');
      setTitle('');
      setDesc('');
      setPackageLpa('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 p-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Placement Officer Workspace</h1>
        <p className="text-sm text-muted-foreground">Manage campus selection procedures, eligibility criteria, and drives</p>
      </div>

      {success && (
        <div className="flex items-center gap-2 rounded-lg bg-green-500/10 p-3 text-sm text-green-500 font-medium border border-green-500/20">
          <CheckCircle className="h-5 w-5" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {/* Create Drive Form */}
        <div className="md:col-span-2 rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-border pb-3">
            <FilePlus className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-foreground">Publish New Job Opening</h3>
          </div>
          
          <form onSubmit={handleCreateOpening} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                Job Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Graduate Software Engineer"
                className="w-full rounded-lg border border-input bg-background py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                  Salary Package (LPA)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={packageLpa}
                  onChange={(e) => setPackageLpa(e.target.value)}
                  placeholder="e.g. 12"
                  className="w-full rounded-lg border border-input bg-background py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                  Target Company
                </label>
                <select className="w-full rounded-lg border border-input bg-background py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary">
                  <option value="1">Google</option>
                  <option value="2">Meta</option>
                  <option value="3">Infosys</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                Description & Eligibility Notes
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={4}
                placeholder="Include roles, technologies, and minimum CGPA guidelines."
                className="w-full rounded-lg border border-input bg-background py-2 px-3 text-sm text-foreground focus:outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary/95 transition-all shadow-md"
            >
              Publish Job opening
            </button>
          </form>
        </div>

        {/* Department Stats */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <BarChart3 className="h-5 w-5 text-primary" />
            <h3 className="font-bold text-foreground">CSE Placement Progress</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                <span>Placement Ratio</span>
                <span>85%</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                <span>Drives Registered</span>
                <span>12 Active</span>
              </div>
              <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '60%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Student Directory */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <Users className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">Registered Student Directory</h2>
        </div>

        {loading ? (
          <div className="p-6 text-center text-muted-foreground">Loading directory...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-semibold">
                  <th className="px-6 py-3">Roll Number</th>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">CGPA</th>
                  <th className="px-6 py-3">Backlogs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-secondary/10">
                    <td className="px-6 py-4 font-mono text-xs">{student.rollNumber}</td>
                    <td className="px-6 py-4 font-semibold text-foreground">
                      {student.user.firstName} {student.user.lastName}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{student.user.email}</td>
                    <td className="px-6 py-4 text-primary font-bold">{student.cgpa}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        student.activeBacklogs > 0 ? 'bg-destructive/10 text-destructive' : 'bg-green-500/10 text-green-500'
                      }`}>
                        {student.activeBacklogs} Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
