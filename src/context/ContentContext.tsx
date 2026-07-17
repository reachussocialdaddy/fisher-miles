import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export type SiteContent = {
  id: string;
  page_slug: string;
  section_key: string;
  content_key: string;
  content_value: string;
  content_type: string;
};

type ContentContextType = {
  content: SiteContent[];
  loading: boolean;
  getContent: (page: string, section: string, key: string, fallback: string) => string;
  refreshContent: () => Promise<void>;
};

const ContentContext = createContext<ContentContextType>({
  content: [],
  loading: true,
  getContent: (_, __, ___, fallback) => fallback,
  refreshContent: async () => {},
});

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchContent = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    // Set a timeout to ensure loading doesn't hang forever
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 5000);

    try {
      const { data, error } = await supabase.from('site_content').select('*');
      if (error) throw error;
      if (data) setContent(data);
    } catch (err) {
      console.error('Error fetching content:', err);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const getContent = (page: string, section: string, key: string, fallback: string) => {
    const item = content.find(
      (c) => c.page_slug === page && c.section_key === section && c.content_key === key
    );
    return item ? item.content_value : fallback;
  };

  return (
    <ContentContext.Provider value={{ content, loading, getContent, refreshContent: fetchContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
