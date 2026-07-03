import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Briefcase, Building2, MapPin, BadgeDollarSign, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface JobOpening {
  id: number;
  title: string;
  description: string;
  requirements: string;
  location: string;
  packageLpa: number;
  employmentType: string;
  company: {
    name: string;
    logoUrl: string;
    industry: string;
  };
}

export const StudentDrives: React.FC = () => {
  const [openings, setOpenings] = useState<JobOpening[]>([]);
  const [appliedJobIds, setAppliedJobIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState<number | null>(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      const openingsRes = await axios.get('/api/v1/jobs');
      const appsRes = await axios.get('/api/v1/jobs/applications');

      setOpenings(openingsRes.data);
      setAppliedJobIds(appsRes.data.map((app: any) => app.jobOpening.id));
    } catch (err) {
      console.error(err);
      setError('Failed to load active drives.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleApply = async (jobId: number) => {
    setActionId(jobId);
    setError('');
    setSuccess('');

    try {
      await axios.post(`/api/v1/jobs/${jobId}/apply`);
      setSuccess('Applied successfully! AI has registered your credentials.');
      setAppliedJobIds([...appliedJobIds, jobId]);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Eligibility check failed. Verify CGPA requirements.');
    } finally {
      setActionId(null);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-muted-foreground">Loading active recruitment drives...</div>;
  }

  return (
    <div className="space-y-6 p-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Placement & Recruitment Drives</h1>
        <p className="text-sm text-muted-foreground">Active openings available for your academic program</p>
      </div>

      {success && (
        <div className="flex items-center gap-2 rounded-lg bg-green-500/10 p-3 text-sm text-green-500 font-medium border border-green-500/20">
          <CheckCircle2 className="h-5 w-5" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive font-medium border border-destructive/20">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid gap-6">
        {openings.map((job) => {
          const isApplied = appliedJobIds.includes(job.id);
          return (
            <div key={job.id} className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:shadow-md transition-shadow">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary font-bold">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.company.name} &bull; {job.company.industry}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground">
                  <span className="flex items-center gap-1 bg-secondary px-2.5 py-1 rounded-md">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span className="flex items-center gap-1 bg-secondary px-2.5 py-1 rounded-md text-primary">
                    <BadgeDollarSign className="h-3.5 w-3.5" />
                    {job.packageLpa} LPA
                  </span>
                  <span className="bg-primary/10 text-primary px-2.5 py-1 rounded-md">
                    {job.employmentType}
                  </span>
                </div>

                <div className="text-sm text-muted-foreground/90 leading-relaxed max-w-2xl pt-2">
                  <h5 className="font-semibold text-foreground text-xs uppercase mb-1">Job Description & Requirements:</h5>
                  <p>{job.description}</p>
                  {job.requirements && (
                    <p className="mt-1 font-mono text-xs text-muted-foreground bg-secondary/30 p-2 rounded">
                      Req: {job.requirements}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 w-full md:w-auto">
                {isApplied ? (
                  <div className="flex items-center justify-center gap-1.5 rounded-lg bg-green-500/10 px-4 py-2.5 text-sm font-bold text-green-500 border border-green-500/20">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Applied</span>
                  </div>
                ) : (
                  <button
                    onClick={() => handleApply(job.id)}
                    disabled={actionId === job.id}
                    className="flex w-full md:w-auto items-center justify-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary/95 transition-all shadow-md shadow-primary/10 disabled:opacity-50"
                  >
                    {actionId === job.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      'Apply Now'
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
