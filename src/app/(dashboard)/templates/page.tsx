'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import Link from 'next/link';
import { Template } from '@/types';
import { Edit2, Copy, Check } from 'lucide-react';

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTemplates();
  }, []);

  async function loadTemplates() {
    try {
      const supabase = createClient();

      const { data: templatesData } = await supabase
        .from('templates')
        .select('*')
        .order('created_at', { ascending: false });

      setTemplates(templatesData || []);
    } catch (error) {
      console.error('Error loading templates:', error);
    } finally {
      setLoading(false);
    }
  }

  const typeGroups = {
    OFFER_LETTER: {
      label: 'Offer Letter Templates',
      icon: '📄',
    },
    AGREEMENT: {
      label: 'Agreement Templates',
      icon: '📋',
    },
    CERTIFICATE: {
      label: 'Certificate Templates',
      icon: '🎖️',
    },
    EMAIL: {
      label: 'Email Templates',
      icon: '✉️',
    },
  };

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader title="Templates" />

      <div className="grid grid-cols-1 gap-6">
        {Object.entries(typeGroups).map(([type, info]) => {
          const groupTemplates = templates.filter((t) => t.type === type);

          return (
            <Card key={type}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold flex items-center gap-2">
                      <span>{info.icon}</span>
                      {info.label}
                    </h3>
                  </div>
                  <Link
                    href={
                      type === 'OFFER_LETTER'
                        ? '/templates/offers'
                        : type === 'AGREEMENT'
                          ? '/templates/agreements'
                          : type === 'EMAIL'
                            ? '/templates/emails'
                            : '/templates/certificates'
                    }
                  >
                    <Button>Manage</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {groupTemplates.length > 0 ? (
                    groupTemplates.map((template) => (
                      <div
                        key={template.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <h4 className="font-semibold">{template.name}</h4>
                          <p className="text-sm text-gray-600">
                            Version {template.version} •{' '}
                            {template.is_active ? 'Active' : 'Inactive'}
                          </p>
                        </div>
                        <div className="flex gap-2 items-center">
                          {template.is_active && (
                            <Badge className="bg-green-100 text-green-800">
                              <Check size={14} className="mr-1" />
                              Active
                            </Badge>
                          )}
                          <Button size="sm" variant="outline">
                            <Edit2 size={16} />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Copy size={16} />
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-sm">No templates found</p>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </PageContainer>
  );
}
