import { readFile, writeFile, mkdir } from 'node:fs/promises';

const template = await readFile('worker/template.js', 'utf8');
const image = async (name) => (await readFile(`assets/${name}`)).toString('base64');
const output = template
  .replace('__TRADITIONAL__', await image('traditional.jpg'))
  .replace('__MODERN__', await image('modern.jpg'))
  .replace('__BACK__', await image('back.jpg'));
await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await writeFile('dist/server/index.js', output);
await writeFile('dist/.openai/hosting.json', await readFile('.openai/hosting.json'));
