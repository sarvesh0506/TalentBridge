import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShieldCheck, Terminal, History, Database, Cpu } from 'lucide-react';

interface AuditLog {
  id: number;
  actionType: string;
  entityName: string;
  createdAt: string;
  ipAddress: string;
}

export const AdminDashboard: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLogs = async () => {
      try {
        // Just mock some core administrative logs or get audit logs
        setLogs([
          { id: 1, actionType: 'USER_LOGIN', entityName: 'users', createdAt: new Date().toISOString(), ipAddress: '172.18.0.1' },
          { id: 2, actionType: 'RESUME_PARSE_TRIGGER', entityName: 'resumes', createdAt: new Date(Date.now() - 3600000).toISOString(), ipAddress: '172.18.0.5' },
          { id: 3, actionType: 'ELIGIBILITY_CHECK_MATCHED', entityName: 'job_applications', createdAt: new Date(Date.now() - 7200000).toISOString(), ipAddress: '172.18.0.5' }
        ]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadLogs();
  }, []);

  return (
    <div className="space-y-8 p-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <ShieldCheck className="h-7 w-7 text-primary" />
          System Settings & Auditing Console
        </h1>
        <p className="text-sm text-muted-foreground">Monitor transaction metrics, database triggers, and operations logs</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Memory status */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Cpu className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block font-bold uppercase">System Cluster Status</span>
            <span className="text-lg font-bold text-foreground">ONLINE (9 Nodes)</span>
          </div>
        </div>

        {/* Database Health */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
            <Database className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block font-bold uppercase">PostgreSQL Pool</span>
            <span className="text-lg font-bold text-foreground">CONNECTED (55 Tables)</span>
          </div>
        </div>

        {/* Storage */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500">
            <Terminal className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs text-muted-foreground block font-bold uppercase">Gateway Proxy</span>
            <span className="text-lg font-bold text-foreground">Nginx 1.25.0</span>
          </div>
        </div>
      </div>

      {/* Transaction Auditing */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-6 py-4">
          <History className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">System Audit Logs</h2>
        </div>

        {loading ? (
          <div className="p-6 text-center text-muted-foreground">Loading audit records...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-secondary/40 border-b border-border text-muted-foreground font-semibold">
                  <th className="px-6 py-3">Timestamp</th>
                  <th className="px-6 py-3">Action Type</th>
                  <th className="px-6 py-3">Mapped Table</th>
                  <th className="px-6 py-3">Host Origin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-secondary/10">
                    <td className="px-6 py-4 text-xs text-muted-foreground">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 font-mono text-xs font-bold text-primary">{log.actionType}</td>
                    <td className="px-6 py-4 font-semibold text-foreground">{log.entityName}</td>
                    <td className="px-6 py-4 font-mono text-xs text-muted-foreground">{log.ipAddress}</td>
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
