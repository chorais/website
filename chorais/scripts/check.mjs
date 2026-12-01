import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {siteRoot, read, digest, commission} from './model.mjs';

const reportFile = path.join(siteRoot, 'validation-manifest.json');
const report = {
  project: 'Chorais', validator: commission, status: 'Running',
  scope: 'Generated content preservation, local Markdown/HTML routes, status controls and reproducibility',
  publication_approval: 'None', authority_approval: 'None',
  browser_checks: 'Not executed by this command',
  limitations: ['No disclosure authorisation', 'No independent reader study or full RC/accessibility certification']
};
const save = () => fs.writeFileSync(reportFile, JSON.stringify(report, null, 2) + '\n');
save();
try {
  for (const script of ['generate.mjs', 'build.mjs']) {
    execFileSync(process.execPath, [`scripts/${script}`], {cwd: siteRoot, stdio: 'inherit'});
  }
  const results = execFileSync(process.execPath,
    ['--test', '--test-reporter=tap', 'scripts/site.test.mjs'], {cwd: siteRoot, encoding: 'utf8'});
  process.stdout.write(results);
  const manifest = JSON.parse(read(path.join(siteRoot, 'generation-manifest.json')));
  const targets = results.match(/Checked (\d+) Markdown targets and (\d+) portable HTML targets/);
  report.status = 'Passed';
  report.validated_at = new Date().toISOString();
  report.generation_manifest_sha256 = digest(read(path.join(siteRoot, 'generation-manifest.json')));
  report.build_manifest_sha256 = digest(read(path.join(siteRoot, 'dist/build-manifest.json')));
  report.unchanged_inputs = Object.keys(manifest.inputs).length;
  report.pages = manifest.pages.length;
  report.tests_passed = Number(results.match(/# pass (\d+)/)[1]);
  report.markdown_targets_checked = Number(targets[1]);
  report.html_targets_checked = Number(targets[2]);
  report.errors = 0;
  save();
} catch (error) {
  report.status = 'Failed';
  report.error = error.message;
  if (error.stdout) process.stdout.write(error.stdout);
  if (error.stderr) process.stderr.write(error.stderr);
  save();
  throw error;
}
