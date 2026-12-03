/* Archive only an explicitly supplied new own-character Mixamo FBX.
 * No Downloads polling, browser state, credentials or old-motion fallback.
 */
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');

async function main() {
  const args = {};
  for (let i = 2; i < process.argv.length; i += 2) {
    const key = process.argv[i];
    if (!['--id', '--role', '--file', '--candidate', '--filename', '--batch', '--native-dir', '--source-upload', '--mixamo-name', '--in-place', '--fps'].includes(key) || process.argv[i + 1] === undefined) throw Error('Expected --id qiaofeng|duanyu --role idle|walk|jab|hook|elbow|combo_source|high_kick --file NEW.fbx [--candidate slug] [--filename high_kick.fbx] [--native-dir mixamo-obj-v2 --source-upload STATIC.zip] [--mixamo-name name] [--in-place yes|no|unknown] [--fps 30]');
    args[key.slice(2)] = process.argv[i + 1];
  }
  if (!['qiaofeng', 'duanyu'].includes(args.id) || !['idle', 'walk', 'jab', 'hook', 'elbow', 'combo_source', 'high_kick'].includes(args.role) || !args.file) throw Error('Explicit character, role and new downloaded FBX path required');
  if (args['native-dir'] && args.batch && args['native-dir'] !== args.batch) throw Error('--native-dir and --batch conflict');
  args.batch = args['native-dir'] || args.batch;
  if (args.candidate && !/^[a-z0-9_-]+$/.test(args.candidate)) throw Error('Candidate slug: lowercase English letters, digits, _ and - only');
  if (args.filename && !/^[a-z0-9_-]+\.fbx$/.test(args.filename)) throw Error('Explicit destination filename must be a lowercase FBX basename');
  if (args.batch && !/^mixamo(?:-[a-z0-9_-]+)?$/.test(args.batch)) throw Error('Invalid own-character Mixamo batch');
  if (args['in-place'] && !['yes', 'no', 'unknown'].includes(args['in-place'])) throw Error('--in-place yes|no|unknown');
  if (args.fps && (!Number.isFinite(Number(args.fps)) || Number(args.fps) <= 0)) throw Error('Invalid declared FPS');
  const root = path.resolve(__dirname, '../..');
  const characterDir = path.join(root, 'assets/models/source/toon-b', args.id);
  const dir = path.join(characterDir, args.batch || 'mixamo');
  execFileSync('git', ['check-ignore', path.join(dir, 'intake.json')], { cwd: root, stdio: 'pipe' });
  const source = path.resolve(args.file), bytes = await fs.readFile(source), stat = await fs.stat(source);
  if (path.extname(source).toLowerCase() !== '.fbx' || bytes.length < 1024 || (!bytes.subarray(0, 23).toString().startsWith('Kaydara FBX Binary') && !bytes.subarray(0, 4096).toString().includes('FBXHeaderExtension'))) throw Error('Not a complete recognizable FBX');
  const sourceSHA256 = sha(bytes), upload = args['source-upload'] ? path.resolve(args['source-upload']) : path.join(characterDir, 'upload.fbx');
  if (!upload.startsWith(characterDir + path.sep)) throw Error('Source upload must belong to this exact character directory');
  const uploadSHA256 = sha(await fs.readFile(upload));
  const roleName = args.role.replaceAll('_', '-'), suffix = args.candidate ? '--' + args.candidate : '';
  const archive = path.join(dir, 'downloads', `${roleName}${suffix}--${sourceSHA256.slice(0, 16)}.fbx`);
  const canonical = path.join(dir, args.filename || `${roleName}${suffix}-with-skin.fbx`);
  await fs.mkdir(path.dirname(archive), { recursive: true });
  try { await fs.writeFile(archive, bytes, { flag: 'wx' }); } catch (e) { if (e.code !== 'EEXIST' || sha(await fs.readFile(archive)) !== sourceSHA256) throw e; }
  let existingSHA256 = null;
  try { existingSHA256 = sha(await fs.readFile(canonical)); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  const blocked = existingSHA256 && existingSHA256 !== sourceSHA256;
  if (!existingSHA256) await fs.writeFile(canonical, bytes, { flag: 'wx' });
  const ledgerPath = path.join(dir, 'intake.json');
  let ledger = { id: args.id, batch: args.batch || 'mixamo', sourceOwnership: 'requires_exact_upload_UI_provenance_and_mesh_bind_validation', entries: [] };
  try { ledger = JSON.parse(await fs.readFile(ledgerPath, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  if (ledger.id !== args.id) throw Error('Character intake ledger mismatch');
  const entry = { role: args.role, candidate: args.candidate || null, originalFilename: path.basename(source), downloadPath: source, downloadMtime: stat.mtime.toISOString(), intakeTime: new Date().toISOString(), sourceSHA256, bytes: bytes.length, sourceUploadPath: upload, expectedStaticUploadSHA256: uploadSHA256, archive, canonical: blocked ? null : canonical, existingCanonicalSHA256: blocked ? existingSHA256 : null, declaredMixamoName: args['mixamo-name'] || null, declaredInPlace: args['in-place'] || 'unknown', declaredFPS: args.fps ? Number(args.fps) : null, skinStatus: 'unverified_until_Blender_audit', sourceUnchanged: sha(await fs.readFile(source)) === sourceSHA256, status: blocked ? 'archived_canonical_conflict_not_overwritten' : 'archived_awaiting_mesh_bind_audit' };
  if (!ledger.entries.some(e => e.sourceSHA256 === sourceSHA256 && e.role === args.role && e.candidate === entry.candidate)) ledger.entries.push(entry);
  await fs.writeFile(ledgerPath, JSON.stringify(ledger, null, 2) + '\n');
  console.log(JSON.stringify(entry, null, 2));
  if (blocked) throw Error('A different canonical clip exists. New download safely archived; choose an explicit --candidate, do not overwrite the old clip.');
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
