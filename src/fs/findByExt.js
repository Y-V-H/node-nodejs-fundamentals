import { readdirSync, statSync } from 'fs';
import { join, extname, relative } from 'path';
import { argv } from 'node:process';

function walkDir(dir) {
  const results = [];
  const files = readdirSync(dir);
  
  for (const file of files) {
    const fullPath = join(dir, file);
    const stats = statSync(fullPath);
    
    if (stats.isDirectory()) {
      const subFiles = walkDir(fullPath);
      results.push(...subFiles);
    } else {
      results.push(fullPath);
    }
  }

  return results;
}

const findByExt = async () => {
  // Write your code here
  // Recursively find all files with specific extension
  // Parse --ext CLI argument (default: .txt)
  let ext = 'txt';
  const workspacePath = '../workspace';

  argv.forEach((element, index) => {
    if(index === 0 || index === 1) return null;

    if(element === '--ext') {
      ext = argv[index+1];
    }
  });

  try{
    const allPaths = walkDir(workspacePath);
    const normalizedData = allPaths
      .filter(path => extname(path) === `.${ext}`)
      .map(path => relative(workspacePath, path)) 
      .sort();

      normalizedData.forEach(path => console.log(path));
  } catch(err) {
    console.error(err);
    throw new Error('FS operation failed');
  }
};

await findByExt();
