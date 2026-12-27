// Renders the pack scenes to transparent WebP files in public/images. Needs Google Chrome.
const { spawn } = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function render(name, port, clip) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'pack-'));
  const proc = spawn(chrome, ['--headless', '--hide-scrollbars', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
  let tab;
  for (let i = 0; i < 60 && !tab; i++) { try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch { await wait(250); } }
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
  let id = 0; const pending = {}; ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) pending[m.id](m.result); };
  const cmd = (method, params = {}) => new Promise((r) => { pending[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  await cmd('Emulation.setDeviceMetricsOverride', { width: 1600, height: 1100, deviceScaleFactor: 1.25, mobile: false });
  await cmd('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await cmd('Page.navigate', { url: 'file:///' + path.join(__dirname, 'index.html').replace(/\\/g, '/') + '#' + name });
  await wait(2500);
  const { data } = await cmd('Page.captureScreenshot', { format: 'webp', quality: 90, clip: { ...clip, scale: 1 } });
  fs.writeFileSync(path.join(__dirname, `../../public/images/${name}-pack.webp`), Buffer.from(data, 'base64'));
  await cmd('Browser.close'); 
}
setTimeout(() => { console.error('Timed out'); process.exit(1); }, 45000);
Promise.all([render('aciwatt-sp', 9391, { x: 180, y: 50, width: 1290, height: 1020 }), render('cloxoderm-4x', 9392, { x: 160, y: 160, width: 1320, height: 770 })]).then(() => process.exit(0));
