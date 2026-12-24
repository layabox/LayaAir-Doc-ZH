import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { resolveDocFile } from './integration.mjs';
import { flatImageLocation } from '../tools/lib/doc-images.mjs';
import { editionImagePath, imageUsedElsewhere, countImageReferences } from '../tools/lib/edition-images.mjs';
import { editionRoot, parseEditionPath, publishReference } from '../tools/lib/published-routes.mjs';

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'laya-doc-editor-'));
  const area = path.join(root, 'IDE', 'uiEditor', 'Area2D');
  const ik = path.join(root, 'IDE', 'Component', '3DAnimation', 'ChainsIK');
  fs.mkdirSync(area, { recursive: true });
  fs.mkdirSync(ik, { recursive: true });
  fs.writeFileSync(path.join(area, 'index.mdx'), '---\nslug: "ide/uieditor/area2d"\n---\n');
  fs.writeFileSync(path.join(ik, 'index.md'), '---\nslug: "ide/component/3danimation/chainsik"\n---\n');
  return root;
}

test('部署前缀不会被误认为文档目录', (t) => {
  const docsDir = fixture();
  t.after(() => fs.rmSync(docsDir, { recursive: true, force: true }));

  assert.equal(
    resolveDocFile(docsDir, '/3.x/doc/ide/uieditor/area2d/', '/3.x/doc'),
    path.join(docsDir, 'IDE', 'uiEditor', 'Area2D', 'index.mdx'),
  );
  assert.equal(
    resolveDocFile(docsDir, '/3.x/doc/ide/component/3danimation/chainsik/', '/3.x/doc/'),
    path.join(docsDir, 'IDE', 'Component', '3DAnimation', 'ChainsIK', 'index.md'),
  );
});

test('无部署前缀时仍能定位文档', (t) => {
  const docsDir = fixture();
  t.after(() => fs.rmSync(docsDir, { recursive: true, force: true }));

  assert.equal(
    resolveDocFile(docsDir, '/ide/uieditor/area2d/', '/'),
    path.join(docsDir, 'IDE', 'uiEditor', 'Area2D', 'index.mdx'),
  );
});

test('跨版本图片地址直接解析到资源目录', () => {
  assert.equal(editionImagePath('/zh/3.0/2d/img/a%20b.png?x=1'), 'zh/3.0/2d/img/a b.png');
  assert.equal(editionImagePath('/docs/en/2.x/2d/img/figure.png'), 'en/2.x/2d/img/figure.png');
  assert.equal(editionImagePath('/zh/2.x/2d/img/a%20b.png'), 'zh/2.x/2d/img/a b.png');
  assert.equal(editionImagePath('/en/3.4/%2e%2e/secret.png'), null);
  assert.equal(editionImagePath('/en/3.4/page/index.html'), null);
});

test('共享图片由其他版本或当前文档多处引用时需要另存', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'laya-shared-image-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const canonical = path.join(root, 'zh/3.0/2d/dom/index.md');
  const other = path.join(root, 'en/3.4/2d/dom/index.md');
  const url = '/zh/3.0/2d/dom/img/1.png';
  for (const file of [canonical, other]) fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(canonical, '![](./img/1.png)');
  fs.writeFileSync(other, '![](/en/3.4/2d/dom/img/1.png)');
  assert.equal(imageUsedElsewhere(root, canonical, url, '![](./img/1.png)'), false);
  assert.equal(imageUsedElsewhere(root, canonical, url, '![](./img/1.png)\n![](./img/1.png)'), true);
  fs.writeFileSync(other, '<img src="/zh/3.0/2d/dom/img/1.png">');
  assert.equal(imageUsedElsewhere(root, canonical, url, '![](./img/1.png)'), true);
});

test('教程、API 与资源共用官网版本根路径', () => {
  assert.equal(editionRoot('zh', '1.x'), '/docs/1.x');
  assert.equal(editionRoot('zh', '2.x'), '/docs/2.x');
  assert.equal(editionRoot('zh', '3.4'), '/docs');
  assert.deepEqual(parseEditionPath('/docs/en/2.x/roadmap/'), {language: 'en', version: '2.x', relative: 'roadmap/'});
  assert.deepEqual(parseEditionPath('/docs/en/1.x/api/Sprite.html'), {language: 'en', version: '1.x', relative: 'api/Sprite.html'});
  assert.equal(editionImagePath('/docs/1.x/layaair-ts/example.png'), 'zh/1.x/layaair-ts/example.png');
  assert.equal(publishReference('/zh/1.x/layaair-ts/example.png', '/docs/en/1.x'), '/docs/1.x/layaair-ts/example.png');
  assert.equal(publishReference('/zh/3.4/2d/img/a.png', '/docs/en/2.x'), '/docs/2d/img/a.png');
  assert.equal(publishReference('/roadmap/beginner/', '/docs/en/3.4'), '/docs/en/3.4/roadmap/beginner/');
  assert.equal(publishReference('/en/download/2.4.0/', '/docs/en/2.x'), '/en/download/2.4.0/');
  assert.equal(publishReference('/3.x/demo/?category=3D', '/docs/3.4'), '/3.x/demo/?category=3D');
  assert.equal(publishReference('/docs/2.x/layabox-intro/vip-membership/', '/docs/en/2.x'), '/docs/2.x/layabox-intro/vip-membership/');
});


test('新增图片保持一级分类，显式版本路径与发布路径指向同一资源', () => {
  assert.deepEqual(flatImageLocation('IDE/Component/NavMesh/index.md'), {
    category: 'ide', prefix: 'component-navmesh-',
  });
  assert.deepEqual(flatImageLocation('services.md'), { category: 'img', prefix: 'services-' });
  const root = '/docs-source';
  const file = root + '/en/3.4/ide/index.md';
  const image = '/zh/3.4/ide/component-navmesh-1.png';
  const content = `![](${image})\n<img src="/docs/ide/component-navmesh-1.png">`;
  assert.equal(countImageReferences(root, file, content, image), 2);
});
