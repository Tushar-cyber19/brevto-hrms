'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageContainer from '@/components/layout/page-container';
import PageHeader from '@/components/layout/page-header';
import { Template } from '@/types';
import { toast } from 'sonner';

export default function EmailTemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [editing, setEditing] = useState(false);
  const [content, setContent] = useState('');
  const [subject, setSubject] = useState('');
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
        .eq('type', 'EMAIL')
        .order('created_at', { ascending: false });

      setTemplates(templatesData || []);
      if (templatesData && templatesData.length > 0) {
        setSelectedTemplate(templatesData[0]);
        setContent(templatesData[0].content);
      }
    } catch (error) {
      console.error('Error loading templates:', error);
      toast.error('Failed to load templates');
    } finally {
      setLoading(false);
    }
  }

  async function saveTemplate() {
    if (!selectedTemplate) return;

    try {
      const supabase = createClient();

      const { error } = await supabase
        .from('templates')
        .update({
          content,
          updated_at: new Date().toISOString(),
        })
        .eq('id', selectedTemplate.id);

      if (error) throw error;

      setSelectedTemplate({ ...selectedTemplate, content });
      setEditing(false);
      toast.success('Template saved successfully');
    } catch (error) {
      console.error('Error saving template:', error);
      toast.error('Failed to save template');
    }
  }

  async function activateTemplate(templateId: string) {
    try {
      const supabase = createClient();

      // Deactivate all other templates
      await supabase
        .from('templates')
        .update({ is_active: false })
        .eq('type', 'EMAIL');

      // Activate selected template
      const { error } = await supabase
        .from('templates')
        .update({ is_active: true })
        .eq('id', templateId);

      if (error) throw error;

      loadTemplates();
      toast.success('Template activated');
    } catch (error) {
      console.error('Error activating template:', error);
      toast.error('Failed to activate template');
    }
  }

  if (loading) return <div>Loading...</div>;

  return (
    <PageContainer>
      <PageHeader
        title="Email Templates"
        backLink="/templates"
      />

      <div className="grid grid-cols-4 gap-6">
        {/* Template List */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Templates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className={`p-3 rounded-lg cursor-pointer transition ${
                    selectedTemplate?.id === template.id
                      ? 'bg-blue-100 border-2 border-blue-500'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  onClick={() => {
                    setSelectedTemplate(template);
                    setContent(template.content);
                    setEditing(false);
                  }}
                >
                  <h4 className="font-semibold text-sm">{template.name}</h4>
                  <p className="text-xs text-gray-600">v{template.version}</p>
                  {template.is_active && (
                    <Badge className="mt-1 text-xs bg-green-100 text-green-800">
                      Active
                    </Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Template Editor */}
        {selectedTemplate && (
          <div className="col-span-3">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">
                      {selectedTemplate.name}
                    </h2>
                    <p className="text-sm text-gray-600">
                      Version {selectedTemplate.version}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {!editing ? (
                      <>
                        <Button
                          onClick={() => setEditing(true)}
                          variant="outline"
                        >
                          Edit
                        </Button>
                        {!selectedTemplate.is_active && (
                          <Button
                            onClick={() =>
                              activateTemplate(selectedTemplate.id)
                            }
                          >
                            Activate
                          </Button>
                        )}
                      </>
                    ) : (
                      <>
                        <Button onClick={saveTemplate}>Save</Button>
                        <Button
                          onClick={() => {
                            setEditing(false);
                            setContent(selectedTemplate.content);
                          }}
                          variant="outline"
                        >
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {editing ? (
                  <>
                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg text-sm"
                        placeholder="Email subject..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-2">
                        Content
                      </label>
                      <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full h-80 p-3 border rounded-lg font-mono text-sm"
                        placeholder="Enter HTML email content..."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-xs text-gray-600 font-semibold mb-1">
                        Subject:
                      </p>
                      <p className="text-sm">{subject || selectedTemplate.name}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg max-h-96 overflow-y-auto text-sm whitespace-pre-wrap">
                      {content}
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Placeholder Reference */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-sm">Available Placeholders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <code className="bg-gray-100 px-2 py-1 rounded">
                      {'{{recipient_name}}'}
                    </code>
                  </div>
                  <div>
                    <code className="bg-gray-100 px-2 py-1 rounded">
                      {'{{recipient_email}}'}
                    </code>
                  </div>
                  <div>
                    <code className="bg-gray-100 px-2 py-1 rounded">
                      {'{{document_type}}'}
                    </code>
                  </div>
                  <div>
                    <code className="bg-gray-100 px-2 py-1 rounded">
                      {'{{document_link}}'}
                    </code>
                  </div>
                  <div>
                    <code className="bg-gray-100 px-2 py-1 rounded">
                      {'{{company_name}}'}
                    </code>
                  </div>
                  <div>
                    <code className="bg-gray-100 px-2 py-1 rounded">
                      {'{{sent_date}}'}
                    </code>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
