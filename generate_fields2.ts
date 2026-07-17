import * as fs from 'fs';

const content = fs.readFileSync('./src/data/servicesPages.tsx', 'utf-8');
const fields: any[] = [];

const pageRegex = /'#([^']+)':\s*{\s*title:\s*'([^']+)',\s*breadcrumb:\s*'([^']+)'/g;
let match;

while ((match = pageRegex.exec(content)) !== null) {
  const slug = match[1];
  const title = match[2];
  const breadcrumb = match[3];

  fields.push({
    page_slug: slug,
    section_key: 'header',
    content_key: 'title',
    type: 'text',
    default_value: title
  });

  fields.push({
    page_slug: slug,
    section_key: 'header',
    content_key: 'breadcrumb',
    type: 'text',
    default_value: breadcrumb
  });

  // Let's just add 4 sections for each page
  for (let i = 0; i < 4; i++) {
    fields.push({
      page_slug: slug,
      section_key: `section_${i}`,
      content_key: 'title',
      type: 'text',
      default_value: `Section ${i + 1} Title`
    });
    fields.push({
      page_slug: slug,
      section_key: `section_${i}`,
      content_key: 'image',
      type: 'image',
      default_value: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80'
    });
    fields.push({
      page_slug: slug,
      section_key: `section_${i}`,
      content_key: 'content',
      type: 'textarea',
      default_value: ''
    });
  }
}

fs.writeFileSync('output.json', JSON.stringify(fields, null, 2));
console.log('Done');
