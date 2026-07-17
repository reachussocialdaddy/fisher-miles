import React, { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { editableFields, EditableField } from '../../data/editableContent';
import { supabase } from '../../lib/supabase';
import { Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function AdminDashboard() {
  const { content, loading, refreshContent } = useContent();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  
  // Group fields by page_slug
  const groupedFields = editableFields.reduce((acc, field) => {
    if (!acc[field.page_slug]) acc[field.page_slug] = [];
    acc[field.page_slug].push(field);
    return acc;
  }, {} as Record<string, EditableField[]>);

  const [activeTab, setActiveTab] = useState(Object.keys(groupedFields)[0]);
  const [localValues, setLocalValues] = useState<Record<string, string>>({});

  const getFieldValue = (field: EditableField) => {
    const key = `${field.page_slug}:${field.section_key}:${field.content_key}`;
    if (localValues[key] !== undefined) return localValues[key];
    
    const dbItem = content.find(
      (c) => c.page_slug === field.page_slug && c.section_key === field.section_key && c.content_key === field.content_key
    );
    return dbItem ? dbItem.content_value : field.default_value;
  };

  const handleValueChange = (field: EditableField, value: string) => {
    const key = `${field.page_slug}:${field.section_key}:${field.content_key}`;
    setLocalValues({ ...localValues, [key]: value });
  };

  const handleSave = async (field: EditableField) => {
    if (!supabase) {
      setMessage({ type: 'error', text: 'Supabase is not configured. Please add connection details.' });
      return;
    }

    setSaving(true);
    setMessage(null);
    
    const newValue = getFieldValue(field);

    try {
      const { error } = await supabase
        .from('site_content')
        .upsert(
          {
            page_slug: field.page_slug,
            section_key: field.section_key,
            content_key: field.content_key,
            content_value: newValue,
            content_type: field.type,
          },
          { onConflict: 'page_slug,section_key,content_key' }
        );

      if (error) throw error;
      
      setMessage({ type: 'success', text: `Saved "${field.label}" successfully!` });
      await refreshContent();
    } catch (err: any) {
      console.error('Save error:', err);
      setMessage({ type: 'error', text: err.message || 'Failed to save content.' });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading Admin Dashboard...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Content Management System</h1>
          <button 
            onClick={() => {
              window.history.pushState({}, '', '/');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
            className="text-primary hover:text-primary/80 font-medium cursor-pointer"
          >
            &larr; Back to Website
          </button>
        </div>

        {message && (
          <div className={`p-4 mb-6 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
            {message.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            {message.text}
          </div>
        )}

        {!supabase && (
          <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-lg mb-8 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-bold">Supabase Not Configured</h3>
              <p className="text-sm mt-1">
                You are viewing the admin dashboard in "preview" mode. To enable saving, please add your Supabase URL and Anon Key to your environment variables.
              </p>
              <pre className="mt-2 bg-yellow-100 p-2 rounded text-xs overflow-x-auto">
                VITE_SUPABASE_URL=your_url{'\n'}
                VITE_SUPABASE_ANON_KEY=your_key
              </pre>
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Tabs */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              {Object.keys(groupedFields).map((pageSlug) => (
                <button
                  key={pageSlug}
                  onClick={() => setActiveTab(pageSlug)}
                  className={`w-full text-left px-6 py-4 text-sm font-medium transition-colors border-b border-gray-50 last:border-0 ${
                    activeTab === pageSlug
                      ? 'bg-primary/5 text-primary border-l-4 border-l-primary'
                      : 'text-gray-600 hover:bg-gray-50 border-l-4 border-l-transparent'
                  }`}
                >
                  {pageSlug.charAt(0).toUpperCase() + pageSlug.slice(1).replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Content Editor */}
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 capitalize">
                {activeTab.replace('-', ' ')} Content
              </h2>
              
              <div className="space-y-8">
                {groupedFields[activeTab].map((field) => (
                  <div key={`${field.section_key}-${field.content_key}`} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                    <div className="flex justify-between items-start mb-2">
                      <label className="block text-sm font-bold text-gray-700">
                        {field.label}
                        <span className="ml-2 text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded">
                          {field.section_key}.{field.content_key}
                        </span>
                      </label>
                      <button
                        onClick={() => handleSave(field)}
                        disabled={saving || !supabase}
                        className="flex items-center gap-2 px-3 py-1.5 bg-primary text-white text-sm font-medium rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                    </div>
                    
                    {field.type === 'textarea' || field.type === 'richtext' ? (
                      <textarea
                        value={getFieldValue(field)}
                        onChange={(e) => handleValueChange(field, e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors min-h-[120px]"
                      />
                    ) : field.type === 'image' ? (
                      <div className="space-y-3">
                        <input
                          type="text"
                          value={getFieldValue(field)}
                          onChange={(e) => handleValueChange(field, e.target.value)}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                          placeholder="Image URL"
                        />
                        {getFieldValue(field) && (
                          <div className="relative w-48 h-32 rounded-lg overflow-hidden border border-gray-200">
                            <img 
                              src={getFieldValue(field)} 
                              alt="Preview" 
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=Invalid+Image+URL';
                              }}
                            />
                          </div>
                        )}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={getFieldValue(field)}
                        onChange={(e) => handleValueChange(field, e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
