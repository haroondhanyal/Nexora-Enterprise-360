// Load the contracts owned by each local Nexora app while exposing stable API module IDs.
const fs = require('node:fs');
const path = require('node:path');
const APPS_ROOT = path.resolve(__dirname, '..', 'apps');
const contracts = {};
for (const app of fs.readdirSync(APPS_ROOT, { withFileTypes: true }).filter(item => item.isDirectory())) {
  const modulesRoot = path.join(APPS_ROOT, app.name, 'modules');
  if (!fs.existsSync(modulesRoot)) continue;
  for (const module of fs.readdirSync(modulesRoot, { withFileTypes: true }).filter(item => item.isDirectory())) {
    const contract = require(path.join(modulesRoot, module.name, 'api.js'));
    if (contracts[contract.name]) throw new Error(`Duplicate API module contract: ${contract.name}`);
    contracts[contract.name] = contract;
  }
}
module.exports = contracts;
