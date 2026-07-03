import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Building2, Users, FileText, CheckCircle2, XCircle } from 'lucide-react';

interface Application {
  id: number;
  jobOpening: { title: string };
  student: {
    rollNumber: string;
    cgpa: number;
    user: { firstName: string; lastName: string; email: string };
  };
  status: string;
}

export const CompanyDashboard: React.FC = () => {
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const res = await axios.get('/api/v1/jobs/1/applications'); // Fetch for Google (Job 1)
      setApps(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdate = async (appId: number, status: string) => {
    try {
      await axios.put(`/api/v1/jobs/applications/${appId}?status=${status}&notes=RecruiterDecision`);
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 p-6 max-w-6xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">HR Recruiter Dashboard</h1>
        <p className="text-sm text-muted-foreground">Manage job openings, applicant lists, and schedule assessments</p>
      </div>

      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <Users className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">Applicant Tracking Pipeline</h2>
        </div>

        {loading ? (
          <div className="p-6 text-center text-muted-foreground">Loading candidates...</div>
        ) : apps.length === 0 ? (
          <div className="p-6 text-center text-muted-foreground">No candidate applications received for your openings.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-semibold">
                  <th className="px-6 py-3">Applicant Name</th>
                  <th className="px-6 py-3">Job Title</th>
                  <th className="px-6 py-3">CGPA</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {apps.map((app) => (
                  <tr key={app.id} className="hover:bg-secondary/10">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-foreground">
                        {app.student.user.firstName} {app.student.user.lastName}
                      </div>
                      <div className="text-xs text-muted-foreground">{app.student.user.email}</div>
                    </td>
                    <td className="px-6 py-4 text-foreground font-medium">{app.jobOpening.title}</td>
                    <td className="px-6 py-4 text-primary font-bold">{app.student.cgpa}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        app.status === 'SELECTED' 
                          ? 'bg-green-500/10 text-green-500' 
                          : app.status === 'REJECTED'
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-primary/10 text-primary'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => handleUpdate(app.id, 'SHORTLISTED')}
                        className="inline-flex items-center gap-1 rounded bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/20"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Shortlist</span>
                      </button>
                      <button
                        onClick={() => handleUpdate(app.id, 'REJECTED')}
                        className="inline-flex items-center gap-1 rounded bg-destructive/10 px-3 py-1.5 text-xs font-bold text-destructive hover:bg-destructive/20"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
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
