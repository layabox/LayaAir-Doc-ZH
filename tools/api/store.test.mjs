import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { loadVersion, localizedSnapshot, publishVersion, pruneStore, withUpdateLock } from './store.mjs';

test('shared API data is reused, updated, and collected across independent versions', () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'laya-api-store-test-'));
  const root = path.join(temp, 'api');
  const data = path.join(temp, 'data');
  const writeJson = (file, value) => fs.writeFileSync(file, JSON.stringify(value));

  function publish(version, entries) {
    fs.mkdirSync(path.join(data, 'symbols'), { recursive: true });
    const index = [];
    for (const [slug, summary] of entries) {
      const item = { slug, name: 'Laya.' + slug, shortName: slug, kind: '类', summary, letter: slug[0], memberCount: 0, deprecated: false, keywords: '' };
      index.push(item);
      const { letter, memberCount, keywords, ...value } = item;
      writeJson(path.join(data, 'symbols', slug + '.json'), { ...value, sections: [] });
    }
    writeJson(path.join(data, 'meta.json'), { symbolCount:index.length, memberCount: 0 });
    writeJson(path.join(data, 'index.json'), index);
    return publishVersion(root, version, data);
  }

  try {
    withUpdateLock(root, () => {
      assert.throws(() => withUpdateLock(root, () => {}), /Another API update/);
      const first = publish('3.0', [['Sprite', 'first'], ['Node', 'node']]);
      const second = publish('3.1', [['Sprite', 'first'], ['Texture', 'texture']]);
      assert.equal(first.Sprite, second.Sprite);
      assert.deepEqual(Object.keys(first),['Sprite','Node']);
      assert.match(first.Sprite, /^[a-f0-9]{12}$/);
      assert.ok(!fs.existsSync(path.join(root, 'licenses')));
      assert.deepEqual(pruneStore(root), { references: 4, unique: 3 });
      assert.deepEqual(publish('3.1', [['Sprite', 'first'], ['Texture', 'texture']]), second);
      const updated = publish('3.1', [['Sprite', 'updated']]);
      assert.notEqual(updated.Sprite, first.Sprite);
      assert.deepEqual(pruneStore(root), { references: 3, unique: 3 });
      assert.ok(fs.existsSync(path.join(root, 'symbols', 'Sprite-' + first.Sprite + '.json')));
      assert.ok(!fs.existsSync(path.join(root, 'symbols', 'Texture-' + second.Texture + '.json')));
      assert.equal(loadVersion(root, '3.0').index[0].summary, 'first');
      assert.equal(loadVersion(root, '3.1').index[0].summary, 'updated');
      publish('3.0', [['Sprite', 'updated']]);
      assert.deepEqual(pruneStore(root), { references: 2, unique: 1 });
      assert.ok(!fs.existsSync(path.join(root, 'symbols', 'Sprite-' + first.Sprite + '.json')));
      assert.ok(!fs.existsSync(path.join(root, 'symbols', 'Node-' + first.Node + '.json')));
      const archived = publish('2.x', [['Sprite', 'legacy']]);
      const firstEdition = publish('1.x', [['Sprite', 'original']]);
      assert.deepEqual(pruneStore(root), { references: 4, unique: 3 });
      publish('3.0', [['Sprite', 'another update']]);
      assert.deepEqual(pruneStore(root), { references: 4, unique: 4 });
      assert.deepEqual(loadVersion(root, '1.x').manifest, firstEdition);
      assert.equal(loadVersion(root, '1.x').index[0].summary, 'original');
      assert.deepEqual(loadVersion(root, '2.x').manifest, archived);
      assert.equal(loadVersion(root, '2.x').index[0].summary, 'legacy');
      publish('3.0', [['Sprite', 'updated']]);
      pruneStore(root);
      const shared = path.join(root, 'symbols', 'Sprite-' + updated.Sprite + '.json');
      fs.appendFileSync(shared, ' ');
      assert.throws(() => loadVersion(root, '3.0'), /Invalid API symbol hash/);
      assert.throws(() => publish('3.0', [['Sprite', 'updated']]), /Conflicting shared API file/);
    });
    assert.ok(!fs.existsSync(path.join(root, '.update-lock')));
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});

test('English annotations reuse matching newer declarations and keep changed signatures distinct', () => {
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'laya-api-localized-test-'));
  const root=path.join(temp,'api');
  try {
    function fixture(directory, signature, summary) {
      const data=path.join(temp,directory);
      fs.mkdirSync(path.join(data,'symbols'),{recursive:true});
      const symbol={slug:'Sprite',name:'Laya.Sprite',shortName:'Sprite',kind:'类',summary,signature,meta:[],deprecated:false,sections:[]};
      fs.writeFileSync(path.join(data,'symbols','Sprite.json'),JSON.stringify(symbol));
      fs.writeFileSync(path.join(data,'index.json'),JSON.stringify([{slug:'Sprite',name:symbol.name,shortName:symbol.shortName,kind:'类',summary,letter:'S',memberCount:0,deprecated:false,keywords:''}]));
      fs.writeFileSync(path.join(data,'meta.json'),JSON.stringify({symbolCount:1,memberCount:0}));
      return data;
    }
    const zh=fixture('zh','class Sprite','显示对象');
    const en=fixture('en','class Sprite','Display object');
    publishVersion(root,'3.4',zh,en);
    publishVersion(root,'3.3',zh,zh);
    const raw=loadVersion(root,'3.3').symbols[0];
    assert.equal(raw.summary,'显示对象');
    assert.equal(raw['summary-en'],'Display object');
    assert.ok(!Object.hasOwn(raw,'english'));
    const localized=localizedSnapshot(loadVersion(root,'3.3'),'en');
    assert.equal(localized.symbols[0].summary,'Display object');
    assert.equal(localizedSnapshot(loadVersion(root,'3.3'),'zh').symbols[0].summary,'显示对象');
    const changed=fixture('changed','class Sprite extends Node','显示对象');
    publishVersion(root,'3.2',changed,changed);
    assert.equal(localizedSnapshot(loadVersion(root,'3.2'),'en').symbols[0].summary,'显示对象');
    assert.ok(!Object.hasOwn(loadVersion(root,'3.2').symbols[0],'summary-en'));
  } finally {fs.rmSync(temp,{recursive:true,force:true});}
});
