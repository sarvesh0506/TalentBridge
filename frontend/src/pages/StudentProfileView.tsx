import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { User, Save, Upload, FileText, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

interface ProfileData {
  rollNumber: string;
  cgpa: number;
  tenthPercentage: number;
  twelfthPercentage: number;
  activeBacklogs: number;
  historyOfBacklogs: number;
  gender: string;
  address: string;
  skillsCsv: string;
  resumeUrl: string;
}

export const StudentProfileView: React.FC = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const fetchProfile = async () => {
    try {
      const res = await axios.get('/api/v1/students/profile');
      setProfile(res.data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch profile details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const res = await axios.put('/api/v1/students/profile', profile);
      setProfile(res.data);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError('Failed to save profile changes');
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = async () => {
    if (!file) return;
    setUploading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await axios.post('/api/v1/students/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess('Resume uploaded successfully! System is running AI parsing...');
      
      // Auto re-fetch profile after a small delay to get parsed skills from backend
      setTimeout(() => {
        fetchProfile();
      }, 3000);
    } catch (err) {
      setError('Failed to upload resume file');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-muted-foreground">Loading profile...</div>;
  }

  return (
    <div className="space-y-8 p-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Academic Profile</h1>
          <p className="text-sm text-muted-foreground">Update your CGPA, backlogs, and resume uploads</p>
        </div>
      </div>

      {success && (
        <div className="flex items-center gap-2 rounded-lg bg-green-500/10 p-3 text-sm text-green-500 font-medium border border-green-500/20">
          <CheckCircle className="h-5 w-5" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive font-medium border border-destructive/20">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      {profile && (
        <div className="grid gap-6 md:grid-cols-3">
          {/* Main Info edit */}
          <div className="md:col-span-2 rounded-xl border border-border bg-card p-6 shadow-sm">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                    Roll Number
                  </label>
                  <input
                    type="text"
                    value={profile.rollNumber}
                    disabled
                    className="w-full rounded-lg border border-input bg-secondary/50 py-2.5 px-3 text-sm text-muted-foreground focus:outline-none cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                    CGPA
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={profile.cgpa}
                    onChange={(e) => setProfile({ ...profile, cgpa: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                    10th Percentage
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={profile.tenthPercentage}
                    onChange={(e) => setProfile({ ...profile, tenthPercentage: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                    12th Percentage
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={profile.twelfthPercentage}
                    onChange={(e) => setProfile({ ...profile, twelfthPercentage: parseFloat(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                    Active Backlogs
                  </label>
                  <input
                    type="number"
                    value={profile.activeBacklogs}
                    onChange={(e) => setProfile({ ...profile, activeBacklogs: parseInt(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                    History of Backlogs
                  </label>
                  <input
                    type="number"
                    value={profile.historyOfBacklogs}
                    onChange={(e) => setProfile({ ...profile, historyOfBacklogs: parseInt(e.target.value) || 0 })}
                    className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                  Skills (Comma Separated)
                </label>
                <input
                  type="text"
                  value={profile.skillsCsv || ''}
                  onChange={(e) => setProfile({ ...profile, skillsCsv: e.target.value })}
                  placeholder="Java, React, SQL..."
                  className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground/80 uppercase block mb-1">
                  Address
                </label>
                <textarea
                  value={profile.address || ''}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  rows={3}
                  className="w-full rounded-lg border border-input bg-background py-2.5 px-3 text-sm text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary/95 transition-all disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>Save Profile Changes</span>
              </button>
            </form>
          </div>

          {/* Resume Upload Column */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary mb-4">
                <FileText className="h-5 w-5" />
                <h3 className="font-bold text-foreground">Resume Repository</h3>
              </div>
              <p className="text-xs text-muted-foreground mb-4">
                Upload your resume in PDF format. TalentBridge AI will analyze, score, and auto-extract tags.
              </p>

              {profile.resumeUrl ? (
                <div className="rounded-lg bg-secondary/40 p-3 mb-6 flex items-center justify-between border border-border">
                  <div className="truncate pr-2">
                    <span className="text-xs font-bold text-foreground block truncate">
                      Primary Resume
                    </span>
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-primary hover:underline truncate block"
                    >
                      View uploaded resume
                    </a>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                </div>
              ) : (
                <div className="rounded-lg border-2 border-dashed border-border p-6 text-center text-xs text-muted-foreground mb-6">
                  No resume uploaded.
                </div>
              )}
            </div>

            <div className="space-y-3">
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-xs text-muted-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-primary/10 file:text-primary file:cursor-pointer"
              />
              <button
                onClick={handleFileUpload}
                disabled={uploading || !file}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2 text-sm font-semibold text-white hover:bg-primary/95 transition-all disabled:opacity-50"
              >
                <Upload className="h-4 w-4" />
                <span>Upload PDF Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
