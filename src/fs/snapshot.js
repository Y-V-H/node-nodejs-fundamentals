import { readdirSync, statSync, readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { resolve, dirname, join, relative } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const snapshot = async () => {
  // Write your code here
  // Recursively scan workspace directory
  // Write snapshot.json with:
  // - rootPath: absolute path to workspace
  // - entries: flat array of relative paths and metadata

  const entries = [];

  const walk = (dir, rootPath) => {
    const files = readdirSync(dir);

    for (const file of files) {
      const fullPath = join(dir, file);
      const stats = statSync(fullPath);

      const relPath = relative(rootPath, fullPath);

      if (stats.isDirectory()) {
        entries.push({
          path: relPath,
          type: 'directory'
        });

        walk(fullPath, rootPath);

      } else {
        const content = readFileSync(fullPath);

        entries.push({
          path: relPath,
          type: 'file',
          size: stats.size,
          content: content.toString('base64'),
        });
      }
    }
  };

  try {
    const workspacePath = resolve('../workspace');

    walk(workspacePath, workspacePath);

    const result = {
      rootPath: workspacePath,
      entries: entries
    };

    writeFileSync(
      join(__dirname, 'snapshot.json'),
      JSON.stringify(result, null, 2)
    );

  } catch (err) {
    console.error(err); 
    throw new Error('FS operation failed');
  }
};

await snapshot();
