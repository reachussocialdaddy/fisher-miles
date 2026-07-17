import React from 'react';
import { useContent } from '../context/ContentContext';

export default function SpayAndNeuterPage() {
  const { getContent } = useContent();

  const title = getContent('spay-and-neuter', 'hero', 'title');
  const breadcrumb = getContent('spay-and-neuter', 'hero', 'breadcrumb');
  const image = getContent('spay-and-neuter', 'content', 'image');
  const body = getContent('spay-and-neuter', 'content', 'body');
  const ctaTitle = getContent('spay-and-neuter', 'cta', 'title');
  const ctaButtonText = getContent('spay-and-neuter', 'cta', 'button_text');

  return (
    <div className="bg-white min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 uppercase mb-2">{title}</h1>
        <div className="text-sm text-gray-500 mb-8">
          <a href="#" className="hover:text-primary">Home</a> » <a href="#" className="hover:text-primary">All Services</a> » {breadcrumb}
        </div>

        <div className="mb-8">
          <img 
            src={image} 
            alt="Dog with cone" 
            className="w-full max-w-2xl object-cover rounded-sm"
          />
        </div>

        <div 
          className="space-y-6 text-gray-600 leading-relaxed max-w-4xl"
          dangerouslySetInnerHTML={{ __html: body }}
        />
      </div>

      {/* CTA Section */}
      <div className="bg-primary py-12 relative mt-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[16px] border-t-white"></div>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-8">
          <h2 className="text-3xl font-bold text-white uppercase tracking-wider text-center">{ctaTitle}</h2>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-appointment-popup'))}
            className="border border-white text-white px-8 py-3 uppercase tracking-wider text-sm font-bold hover:bg-white hover:text-primary transition-colors"
          >
            {ctaButtonText}
          </button>
        </div>
      </div>
    </div>
  );
}
