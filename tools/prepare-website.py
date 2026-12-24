"""Add the static brand and SEO metadata to a complete HTTP documentation build."""

import html
import json
from pathlib import Path
import re
import shutil
import sys
from urllib.parse import quote, unquote, urlsplit
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
CONFIG = json.loads((ROOT / 'config/deploy.json').read_text(encoding='utf8'))
SITE = CONFIG['publicBaseUrl']
NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
ET.register_namespace('', NS)


def read_json(file):
    return json.loads(file.read_text(encoding='utf8'))


def public_url(output, file, directory=False):
    relative = file.relative_to(output).as_posix()
    if directory:
        relative = relative.removesuffix('index.html')
    return SITE + '/' + quote(relative, safe='/-._~')


def esc(value):
    return html.escape(value, quote=True)


def html_page(file):
    head, separator, body = file.read_text(encoding='utf8').partition('</head>')
    if not separator:
        raise ValueError(f'Missing head: {file}')
    return head, body


def head_tag(head, pattern, value):
    if re.search(pattern, head, re.I):
        return re.sub(pattern, lambda _: value, head, count=1, flags=re.I)
    return head + value


def has_noindex(head):
    tag = re.search(r'<meta\b[^>]*\bname=["\']robots["\'][^>]*>', head, re.I)
    return bool(tag and re.search(r'\bnoindex\b', tag.group(0), re.I))


def static_header(head, body, language, kind):
    english = language == 'en'
    home = '/en/' if english else '/'
    label = 'LayaAir home' if english else 'LayaAir 首页'
    brand = (
        '<div class="docs-site-nav" data-docs-static-header>'
        f'<a class="docs-site-brand" href="{home}" aria-label="{label}" data-astro-reload>'
        '<img src="/assets/logo-light.png?v=2" alt="LayaAir" width="678" height="300"></a>'
        '</div>'
    )
    head += (
        '<link rel="stylesheet" href="/docs/website-header.css" data-astro-transition-persist="docs-website-header">'
        '<link rel="stylesheet" href="/assets/docs-site-shell.css" data-docs-site-shell-style data-astro-transition-persist="docs-site-shell">'
        '<link rel="stylesheet" href="/assets/page-navigation.css">'
    )
    body = re.sub(r'(<body\b[^>]*\bclass=")', r'\1has-site-nav ', body, count=1)
    if kind == 'guide':
        head = head.replace('<html', '<html data-docs-site-shell', 1)
        anchor = r'<div class="document-header">'
    else:
        anchor = r'<body\b[^>]*>'
        # Close the expanded API directory before the first mobile paint.
        body = re.sub(
            r'(<details class="api-navigation" open><summary>[^<]*</summary>)',
            r'\1<script>if(matchMedia("(max-width: 820px)").matches)document.currentScript.parentElement.open=false;</script>',
            body, count=1,
        )
    body, count = re.subn(anchor, lambda match: match.group() + brand, body, count=1)
    if count != 1:
        raise ValueError(f'Missing {kind} page header')
    return head, body


def write_page(output, file, page, language, kind, canonical=None, description='', counterpart=None):
    head, body = static_header(*page, language, kind)
    if canonical:
        head = head_tag(head, r'<link\b[^>]*\brel=["\']canonical["\'][^>]*>',
                        f'<link rel="canonical" href="{esc(canonical)}">')
        head = head_tag(head, r'<meta\b[^>]*\bproperty=["\']og:url["\'][^>]*>',
                        f'<meta property="og:url" content="{esc(canonical)}">')
        head = re.sub(r'<link\b(?=[^>]*\brel=["\']alternate["\'])(?=[^>]*\bhreflang=)[^>]*>', '', head, flags=re.I)
        if counterpart:
            other = 'zh' if language == 'en' else 'en'
            hrefs = {language: canonical, other: public_url(output, counterpart, kind == 'guide')}
            hrefs['x-default'] = hrefs['zh']
            for lang, url in hrefs.items():
                hreflang = 'zh-CN' if lang == 'zh' else lang
                head += f'<link rel="alternate" hreflang="{hreflang}" href="{esc(url)}">'
        for attribute in ('name="description"', 'property="og:description"'):
            if not re.search(r'<meta\b[^>]*' + attribute, head, re.I):
                head += f'<meta {attribute} content="{esc(description)}">'
    file.write_text(head + '</head>' + body, encoding='utf8')


def element(name):
    return f'{{{NS}}}{name}'


def sitemap_guides(output, base):
    file = base / 'sitemap-0.xml'
    tree = ET.parse(file)
    pages = {}
    for row in tree.getroot():
        loc = row.find(element('loc'))
        relative = unquote(urlsplit(loc.text).path).lstrip('/')
        page = output / relative
        if page.is_dir():
            page /= 'index.html'
        pages[page.relative_to(base).as_posix()] = (page, row, loc, html_page(page))
    return file, tree, pages


def keep_example_entry(base, language):
    entry = base / 'examples/index.html'
    if entry.exists():
        return
    url = '/en/demo/' if language == 'en' else '/demo/'
    label = 'Examples' if language == 'en' else '示例'
    entry.parent.mkdir(parents=True, exist_ok=True)
    entry.write_text(
        '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex">'
        f'<link rel="canonical" href="{SITE}{url}">'
        f'<script>location.replace({json.dumps(url)}+location.search+location.hash);</script>'
        f'<meta http-equiv="refresh" content="0;url={url}"><a href="{url}">{label}</a>',
        encoding='utf8',
    )


def prepare(output, versions):
    shutil.copyfile(ROOT / 'src/styles/website-header.css', output / 'docs/website-header.css')
    api_sitemap = ET.Element(element('urlset'))
    for version in versions:
        bases = {
            'zh': output / 'docs' if version == '3.4' else output / 'docs' / version,
            'en': output / 'docs/en' / version,
        }
        guides = {lang: sitemap_guides(output, base) for lang, base in bases.items()}
        api = {lang: {row['url']: row for row in read_json(base / 'api-index.json')} for lang, base in bases.items()}
        for lang, base in bases.items():
            other = 'zh' if lang == 'en' else 'en'
            sitemap, tree, pages = guides[lang]
            guide_index = {row['url']: row for row in read_json(base / 'guides-index.json')}
            for relative, (file, row, loc, page) in pages.items():
                if has_noindex(page[0]):
                    write_page(output, file, page, lang, 'guide')
                    tree.getroot().remove(row)
                    continue
                loc.text = public_url(output, file, directory=True)
                alternate = guides[other][2].get(relative)
                counterpart = alternate[0] if alternate and not has_noindex(alternate[3][0]) else None
                record = guide_index.get(relative, {})
                description = record.get('summary') or record.get('title') or f'LayaAir {version}'
                write_page(output, file, page, lang, 'guide', loc.text, description, counterpart)
            tree.write(sitemap, encoding='utf-8', xml_declaration=True)

            for relative, row in api[lang].items():
                file = base / relative
                canonical = public_url(output, file)
                counterpart = bases[other] / relative if relative in api[other] else None
                write_page(output, file, html_page(file), lang, 'api', canonical,
                           row.get('summary') or row['title'], counterpart)
                ET.SubElement(ET.SubElement(api_sitemap, element('url')), element('loc')).text = canonical

            entry = base / 'api/index.html'
            page = html_page(entry)
            title = html.unescape(re.search(r'<title>(.*?) · ', page[0]).group(1))
            symbol = next(row for row in api[lang].values() if row['title'] == title)
            write_page(output, entry, page, lang, 'api', public_url(output, base / symbol['url']),
                       symbol.get('summary') or title)
            if version.startswith('3.'):
                keep_example_entry(base, lang)
        print(f'{version}: prepared website pages and API sitemap', flush=True)
    ET.ElementTree(api_sitemap).write(output / 'docs/sitemap-api.xml', encoding='utf-8', xml_declaration=True)
    (output / 'docs/deployment-origin.json').write_text(
        json.dumps({'bucket': CONFIG['bucket'], 'prefix': CONFIG['prefix']}) + '\n', encoding='utf8',
    )


if __name__ == '__main__':
    prepare(Path(sys.argv[1]).resolve(), sys.argv[2:])
