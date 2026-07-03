import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Code2, Clock, CheckCircle, AlertCircle, Play, ChevronRight, Award } from 'lucide-react';

interface CodingTest {
  id: number;
  title: string;
  description: string;
  durationMinutes: number;
  passingScore: number;
}

interface Submission {
  id: number;
  codingTest: { title: string };
  score: number;
  evaluationStatus: string;
  submittedAt: string;
}

export const StudentTests: React.FC = () => {
  const [tests, setTests] = useState<CodingTest[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTest, setSelectedTest] = useState<CodingTest | null>(null);
  const [code, setCode] = useState('');
  const [testScore, setTestScore] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');

  const loadData = async () => {
    try {
      const testsRes = await axios.get('/api/v1/tests');
      const subsRes = await axios.get('/api/v1/tests/submissions');
      setTests(testsRes.data);
      setSubmissions(subsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleStart = (test: CodingTest) => {
    setSelectedTest(test);
    setCode(`public class Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n        System.out.println("Hello, TalentBridge!");\n    }\n}`);
    setTestScore(null);
    setSuccess('');
  };

  const handleSubmit = async () => {
    if (!selectedTest) return;
    setSubmitting(true);

    // Mock evaluation score generator
    const calculatedScore = Math.floor(Math.random() * 40) + 61; // Generates 61 to 100

    try {
      await axios.post(`/api/v1/tests/${selectedTest.id}/submit`, {
        score: calculatedScore,
        code: code
      });

      setTestScore(calculatedScore);
      setSuccess(`Test completed! Your evaluation score: ${calculatedScore} / 100`);
      loadData(); // Reload submissions list
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-muted-foreground">Loading coding assessment panel...</div>;
  }

  return (
    <div className="space-y-8 p-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Coding Test Assessment</h1>
        <p className="text-sm text-muted-foreground">Online coding assessments and mock placements</p>
      </div>

      {selectedTest ? (
        /* Test Workspace */
        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1 rounded-xl border border-border bg-card p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-foreground">{selectedTest.title}</h3>
            <p className="text-xs text-muted-foreground">{selectedTest.description}</p>
            
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
              <Clock className="h-4 w-4 text-primary" />
              <span>Duration: {selectedTest.durationMinutes} Minutes</span>
            </div>

            {testScore !== null ? (
              <div className="rounded-lg bg-green-500/10 p-4 border border-green-500/20 text-center space-y-2">
                <Award className="h-8 w-8 text-green-500 mx-auto" />
                <h4 className="font-bold text-foreground">Result Sheet</h4>
                <p className="text-2xl font-black text-green-500">{testScore} / 100</p>
                <button
                  onClick={() => setSelectedTest(null)}
                  className="w-full rounded bg-primary text-white py-1.5 text-xs font-semibold"
                >
                  Back to List
                </button>
              </div>
            ) : (
              <div className="space-y-2 pt-4">
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 rounded bg-primary text-white py-2 text-sm font-semibold hover:bg-primary/95 disabled:opacity-50"
                >
                  {submitting ? 'Evaluating Output...' : 'Submit Assessment'}
                </button>
                <button
                  onClick={() => setSelectedTest(null)}
                  className="w-full text-muted-foreground text-xs hover:underline"
                >
                  Cancel and exit
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-2 rounded-xl border border-border bg-card overflow-hidden shadow-sm flex flex-col h-[400px]">
            <div className="bg-secondary/40 border-b border-border px-4 py-2 flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground">Solution.java (Compiler Console)</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full flex-1 p-4 font-mono text-xs bg-slate-950 text-slate-100 focus:outline-none resize-none"
              disabled={testScore !== null}
            />
          </div>
        </div>
      ) : (
        /* Standard listings */
        <div className="grid gap-6 md:grid-cols-3 items-start">
          {/* Active tests */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="font-bold text-lg text-foreground">Active Assessments</h3>
            <div className="grid gap-4">
              {tests.map((test) => (
                <div key={test.id} className="rounded-xl border border-border bg-card p-5 shadow-sm flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Code2 className="h-5 w-5 text-primary" />
                      <h4 className="font-bold text-foreground">{test.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{test.description}</p>
                    <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground pt-1">
                      <span>DURATION: {test.durationMinutes} MIN</span>
                      <span>PASSING SCORE: {test.passingScore}%</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleStart(test)}
                    className="flex items-center gap-1.5 rounded-lg bg-primary/10 px-4 py-2 text-xs font-bold text-primary hover:bg-primary/25 transition-colors"
                  >
                    <span>Start</span>
                    <Play className="h-3.5 w-3.5 fill-primary" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Submission logs */}
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-foreground">History Submissions</h3>
            <div className="space-y-3">
              {submissions.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between border-b border-border pb-2.5 last:border-0 last:pb-0">
                  <div>
                    <h5 className="text-xs font-bold text-foreground truncate max-w-[150px]">
                      {sub.codingTest.title}
                    </h5>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(sub.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-primary block">
                      Score: {sub.score}
                    </span>
                    <span className="text-[9px] font-semibold text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">
                      {sub.evaluationStatus}
                    </span>
                  </div>
                </div>
              ))}
              {submissions.length === 0 && (
                <p className="text-xs text-muted-foreground text-center">No submissions recorded yet.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
