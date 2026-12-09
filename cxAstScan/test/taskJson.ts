import * as assert from 'assert';
import * as fs from 'fs';
import * as path from 'path';

describe('task.json runtime handlers', function () {
    const taskJson = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'task.json'), 'utf8'));

    // Node20_1 must stay declared so agents without Node 24 keep running the task.
    const targets: Array<[string, string]> = [['execution', './dist/index.js'], ['postjobexecution', './dist/cleanup.js']];

    targets.forEach(([block, target]) => {
        ['Node24', 'Node20_1'].forEach((handler) => {
            it(`${block} declares ${handler} with target ${target}`, function () {
                assert.ok(taskJson[block] && taskJson[block][handler], `${block}.${handler} is missing`);
                assert.strictEqual(taskJson[block][handler].target, target);
            });
        });
    });
});
