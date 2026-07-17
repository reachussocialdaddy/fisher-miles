const fs = require('fs');

const content = fs.readFileSync('./src/data/servicesPages.tsx', 'utf-8');
const fields = [];

const pageRegex = /'#([^']+)':\s*{\s*title:\s*'([^']+)',\s*breadcrumb:\s*'([^']+)',/g;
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
}

// Now let's extract sections. This is harder with regex, but we can just add a generic number of sections for each page.
// Or we can just read the file and find all `title: '...'` inside sections.
// Actually, let's just do it manually for the pages.

console.log(JSON.stringify(fields, null, 2));
