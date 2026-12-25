import { build } from 'esbuild';
import { cp, mkdir } from 'node:fs/promises';

await mkdir('dist', {recursive:true});
for (const file of ['projects/travel/index.html','projects/portfolio/index.html','projects/business/index.html','index.html','style.css','projects/weather/index.html',
  'projects/weather/cities.json','projects/expenses/index.html']) {
  await cp(file, 'dist/' + file);
}
await build({
  entryPoints: ['projects/portfolio/app.js','projects/travel/app.js','projects/business/app.js','projects/weather/app.js','projects/expenses/app.jsx'],
  outdir: 'dist/projects', outbase:'projects', bundle:true, minify:true,
  jsx:'automatic', define:{'process.env.NODE_ENV':'"production"'}
});
