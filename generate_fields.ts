import { servicesPagesData } from './src/data/servicesPages.tsx';

const fields: any[] = [];

Object.entries(servicesPagesData).forEach(([slug, data]) => {
  const pageSlug = slug.replace('#', '');
  
  fields.push({
    page_slug: pageSlug,
    section_key: 'header',
    content_key: 'title',
    type: 'text',
    default_value: data.title
  });
  
  fields.push({
    page_slug: pageSlug,
    section_key: 'header',
    content_key: 'breadcrumb',
    type: 'text',
    default_value: data.breadcrumb
  });

  data.sections.forEach((section, index) => {
    if (section.title) {
      fields.push({
        page_slug: pageSlug,
        section_key: `section_${index}`,
        content_key: 'title',
        type: 'text',
        default_value: section.title
      });
    }
    if (section.image) {
      fields.push({
        page_slug: pageSlug,
        section_key: `section_${index}`,
        content_key: 'image',
        type: 'image',
        default_value: section.image
      });
    }
    // We can't serialize JSX, so we'll just leave it empty.
  });
});

console.log(JSON.stringify(fields, null, 2));
