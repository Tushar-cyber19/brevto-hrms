'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { EmailLog } from '@/types';
import { Search, RotateCw } from 'lucide-react';

export default function EmailLogsPage() {
  const [emailLogs, setEmailLogs] = useState<EmailLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');

  useEffect(() => {
    loadEmailLogs();
  }, []);

  async function loadEmailLogs() {
    try {
      const supabase = createClient();

      let query = supabase.from('email_logs').select('*');

      if (filterStatus) {
        query = query.eq('status', filterStatus);
      }

      const { data: logsData } = await query.order('created_at', {
        ascending: false,
      });

      setEmailLogs(logsData || []);
    } catch (error) {
      console.error('Error loading email logs:', error);
    } finally {
      setLoading(false);
    }
  }

  async function resendEmail(logId: string) {
    try {
      const supabase = createClient();

      const { error } = await supabase
        .from('email_logs')
        .update({
          status: 'PENDING',
          error_message: null,
          sent_date: null,
        })
        .eq('id', logId);

      if (error) throw error;

      loadEmailLogs();
    } catch (error) {
      console.error('Error resending email:', error);
    }
  }

  const filteredLogs = emailLogs.filter((log) => {
    const matchesSearch =
      log.recipient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.subject.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    SENT: 'bg-green-100 text-green-800',
    FAILED: 'bg-red-100 text-red-800',
  };

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Email Logs" />

      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search by recipient, subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border rounded-md"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  loadEmailLogs();
                }}
                className="border rounded-md px-3 py-2"
              >
                <option value="">All Statuses</option>
                <option value="PENDING">Pending</option>
                <option value="SENT">Sent</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-white rounded-lg shadow border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-slate-50">
              <th className="text-left p-4">Recipient</th>
              <th className="text-left p-4">Subject</th>
              <th className="text-left p-4">Type</th>
              <th className="text-left p-4">Status</th>
              <th className="text-left p-4">Sent Date</th>
              <th className="text-left p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.map((log) => (
              <tr key={log.id} className="border-b hover:bg-gray-50">
                <td className="p-4">{log.recipient}</td>
                <td className="p-4">{log.subject}</td>
                <td className="p-4 text-sm">{log.type}</td>
                <td className="p-4">
                  <Badge className={statusColors[log.status]}>
                    {log.status}
                  </Badge>
                </td>
                <td className="p-4">
                  {log.sent_date
                    ? new Date(log.sent_date).toLocaleDateString()
                    : '-'}
                </td>
                <td className="p-4 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => resendEmail(log.id)}
                  >
                    <RotateCw size={14} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredLogs.length === 0 && (
          <div className="p-8 text-center text-gray-500">
            No email logs found.
          </div>
        )}
      </div>
    </PageContainer>
  );
}
