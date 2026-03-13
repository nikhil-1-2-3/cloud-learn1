const fs = require('fs');
const path = require('path');

const pagesDir = './src/pages';
const componentsDir = './src/components';

// Read all page files
const pageFiles = fs.readdirSync(pagesDir).filter(f => f.endsWith('.tsx'));

pageFiles.forEach(file => {
  const filePath = path.join(pagesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Add .tsx to component imports
  content = content.replace(/from ['"](\.\.\/)+components\/([^'\.]+)['"]/g, "from '$1components/$2.tsx'");
  content = content.replace(/from ['"](\.\.\/)+contexts\/([^'\.]+)['"]/g, "from '$1contexts/$2.tsx'");
  content = content.replace(/from ['"](\.\.\/)+data\/([^'\.]+)['"]/g, "from '$1data/$2.tsx'");
  content = content.replace(/from ['"](\.\.\/)+utils\/([^'\.]+)['"]/g, "from '$1utils/$2.tsx'");
  
  fs.writeFileSync(filePath, content);
  console.log(`Updated ${file}`);
});

console.log('Done!');
