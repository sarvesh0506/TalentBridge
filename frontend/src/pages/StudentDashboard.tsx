import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Calendar, 
  Sparkles, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Application {
  id: number;
  jobOpening: {
    title: string;
    company: { name: string; logoUrl: string };
    packageLpa: number;
  };
  status: string;
  atsMatchPercentage: number;
}

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [apps, setApps] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get('/api/v1/jobs/applications');
        setApps(res.data);
      } catch (err) {
        console.error('Failed to load applications', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8 p-6">
      {/* Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-purple-700 p-8 text-white shadow-lg">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            AI Placement Assistant Active
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">
            Hi, {user?.username || 'Candidate'}!
          </h1>
          <p className="max-w-xl text-sm text-purple-100">
            Your readiness score is looking strong. You have applied to {apps.length} positions. Track your interviews and practice coding tests below.
          </p>
        </div>
      </div>

      {/* Grid panels */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Placement Readiness */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            AI Placement Readiness
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-foreground">82%</span>
            <span className="text-sm font-semibold text-green-500 font-mono">+4% this week</span>
          </div>
          <div className="mt-4 h-2 w-full rounded-full bg-secondary overflow-hidden">
            <div className="h-full bg-primary rounded-full" style={{ width: '82%' }} />
          </div>
          <p className="mt-3.5 text-xs text-muted-foreground">
            Top profile metrics: Java, Spring Boot. Resume score is 85/100.
          </p>
        </div>

        {/* Applications Stats */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            Application Funnel
          </h3>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-secondary/40 rounded-lg p-2.5">
              <span className="text-xl font-extrabold text-foreground block">
                {apps.length}
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                Applied
              </span>
            </div>
            <div className="bg-primary/5 rounded-lg p-2.5">
              <span className="text-xl font-extrabold text-primary block">
                {apps.filter(a => a.status === 'SHORTLISTED').length}
              </span>
              <span className="text-[10px] font-semibold text-primary uppercase">
                Shortlist
              </span>
            </div>
            <div className="bg-green-500/5 rounded-lg p-2.5">
              <span className="text-xl font-extrabold text-green-500 block">
                {apps.filter(a => a.status === 'SELECTED').length}
              </span>
              <span className="text-[10px] font-semibold text-green-500 uppercase">
                Offers
              </span>
            </div>
          </div>
        </div>

        {/* Upcoming events */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Next Interview Schedule
          </h3>
          <div className="flex items-start gap-3 rounded-lg bg-secondary/30 p-3">
            <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-foreground">Google Technical Round 1</p>
              <p className="text-xs text-muted-foreground">August 5, 2026 at 10:00 AM</p>
              <span className="inline-block mt-2 rounded bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                Google Meet Room A
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Applications list */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-bold text-foreground">Active Job Applications</h2>
          <button 
            onClick={() => navigate('/student/drives')} 
            className="flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            <span>Browse Jobs</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {loading ? (
          <div className="p-12 text-center text-muted-foreground">Loading applications...</div>
        ) : apps.length === 0 ? (
          <div className="p-12 text-center text-muted-foreground">
            You haven't applied to any job opening yet. Browse active placement drives.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {apps.map((app) => (
              <div key={app.id} className="flex items-center justify-between px-6 py-4 hover:bg-secondary/10 transition-colors">
                <div className="space-y-1">
                  <h4 className="font-bold text-foreground">{app.jobOpening.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {app.jobOpening.company.name} &bull; Package: {app.jobOpening.packageLpa} LPA
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs font-mono font-bold text-primary">
                      ATS Match: {app.atsMatchPercentage}%
                    </span>
                  </div>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    app.status === 'SELECTED' 
                      ? 'bg-green-500/10 text-green-500' 
                      : app.status === 'REJECTED'
                      ? 'bg-destructive/10 text-destructive'
                      : 'bg-primary/10 text-primary'
                  }`}>
                    {app.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
