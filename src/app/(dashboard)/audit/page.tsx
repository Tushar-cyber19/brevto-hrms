'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { Search, Download } from 'lucide-react';

interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  entity: string;
  entity_id: string;
  previous_value?: Record<string, any>;
  new_value?: Record<string, any>;
  created_at: string;
}

export default function AuditLogsPage() {
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('');

  useEffect(() => {
    loadAuditLogs();
  }, []);

  async function loadAuditLogs() {
    try {
      const supabase = createClient();

      let query = supabase.from('audit_logs').select('*');

      if (filterAction) {
        query = query.eq('action', filterAction);
      }

      if (dateFilter) {
        const startDate = new Date(dateFilter);
        const endDate = new Date(dateFilter);
        endDate.setDate(endDate.getDate() + 1);

        query = query.gte('created_at', startDate.toISOString());
        query = query.lt('created_at', endDate.toISOString());
      }

      const { data: logsData } = await query.order('created_at', {
        ascending: false,
      });

      setAuditLogs(logsData || []);
    } catch (error) {
      console.error('Error loading audit logs:', error);
    } finally {
      setLoading(false);
    }
  }

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.user_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entity.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  async function exportLogs() {
    const csv = [
      ['Date', 'User', 'Action', 'Entity', 'Entity ID', 'Previous Value', 'New Value'],
      ...filteredLogs.map((log) => [
        new Date(log.created_at).toLocaleString(),
        log.user_id,
        log.action,
        log.entity,
        log.entity_id,
        JSON.stringify(log.previous_value || {}),
        JSON.stringify(log.new_value || {}),
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `audit-logs-${new Date().toISOString()}.csv`;
    a.click();
  }

  const actionColors: Record<string, string> = {
    CREATE: 'bg-green-100 text-green-800',
    UPDATE: 'bg-blue-100 text-blue-800',
    DELETE: 'bg-red-100 text-red-800',
    VIEW: 'bg-gray-100 text-gray-800',
  };

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Audit Logs" />

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end flex-wrap">
            <div className="flex-1 min-w-64">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by user, action, entity..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Action</label>
              <select
                value={filterAction}
                onChange={(e) => {
                  setFilterAction(e.target.value);
                  loadAuditLogs();
                }}
                className="border rounded-md px-3 py-2"
              >
                <option value="">All Actions</option>
                <option value="CREATE">Create</option>
                <option value="UPDATE">Update</option>
                <option value="DELETE">Delete</option>
                <option value="VIEW">View</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium block mb-2">Date</label>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => {
                  setDateFilter(e.target.value);
                  loadAuditLogs();
                }}
                className="border rounded-md px-3 py-2"
              />
            </div>

            <Button onClick={exportLogs} variant="outline">
              <Download size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="text-left p-4">Date</th>
              <th className="text-left p-4">User</th>
              <th className="text-left p-4">Action</th>
              <th className="text-left p-4">Entity</th>
              <th className="text-left p-4">Entity ID</th>
              <th className="text-left p-4">Changes</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id} className="border-b hover:bg-gray-50 text-sm">
                <td className="p-4">
                  {new Date(log.created_at).toLocaleString()}
                </td>
                <td className="p-4">{log.user_id}</td>
                <td className="p-4">
                  <Badge className={actionColors[log.action] || ''}>
                    {log.action}
                  </Badge>
                </td>
                <td className="p-4 font-semibold">{log.entity}</td>
                <td className="p-4 font-mono text-xs">{log.entity_id}</td>
                <td className="p-4">
                  {log.action === 'UPDATE' && (
                    <details className="cursor-pointer">
                      <summary className="text-blue-600 hover:text-blue-800">
                        View changes
                      </summary>
                      <div className="mt-2 p-2 bg-gray-50 rounded text-xs font-mono">
                        <div>
                          <strong>Previous:</strong>
                          <pre>{JSON.stringify(log.previous_value, null, 2)}</pre>
                        </div>
                        <div>
                          <strong>New:</strong>
                          <pre>{JSON.stringify(log.new_value, null, 2)}</pre>
                        </div>
                      </div>
                    </details>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLogs.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No audit logs found.
          </div>
        )}
      </div>
    </PageContainer>
  );
}
