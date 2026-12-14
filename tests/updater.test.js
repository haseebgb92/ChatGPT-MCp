const test=require('node:test');
const assert=require('node:assert/strict');
const {compareVersions}=require('../src/updater');
test('stable version supersedes RC and numeric RC ordering is correct',()=>{
 assert.equal(compareVersions('0.2.19','0.2.19-rc.1'),1);
 assert.equal(compareVersions('0.2.18-rc.1','0.2.19'),-1);
 assert.equal(compareVersions('0.2.19-rc.10','0.2.19-rc.2'),1);
 assert.equal(compareVersions('v0.2.19','0.2.19'),0);
 assert.equal(compareVersions('0.2.19-rc.1','0.2.19'),-1);
});
