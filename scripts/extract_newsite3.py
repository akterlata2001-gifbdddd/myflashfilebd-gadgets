import re, os, sys

pages = {
    "about": "/home/z/my-project/newsite3_pages/about.html",
    "contact": "/home/z/my-project/newsite3_pages/contact.html",
    "privacy": "/home/z/my-project/newsite3_pages/privacy-policy.html",
    "terms": "/home/z/my-project/newsite3_pages/terms-conditions.html",
    "dmca": "/home/z/my-project/newsite3_pages/dmca-policy.html",
    "disclaimer": "/home/z/my-project/newsite3_pages/disclaimer.html",
}

def clean_text(text):
    text = text.replace('&nbsp;', ' ').replace('&amp;', '&').replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"').replace('&#039;', "'").replace('&#39;', "'").replace('&rsquo;', "'").replace('&lsquo;', "'").replace('&ldquo;', '"').replace('&rdquo;', '"').replace('&mdash;', '—').replace('&ndash;', '–').replace('&hellip;', '...').replace('&#160;', '').replace('&#8211;', '–').replace('&#8212;', '—').replace('&#8216;', "'").replace('&#8217;', "'").replace('&#8220;', '"').replace('&#8221;', '"').replace('&#2547;', '৳')
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'\n[ \t]+', '\n', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def html_to_text(html):
    text = re.sub(r'<script[^>]*>.*?</script>', '', html, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'<style[^>]*>.*?</style>', '', text, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'<!--[\s\S]*?-->', '', text)
    text = re.sub(r'<h1[^>]*>(.*?)</h1>', r'\n\n# \1\n', text, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'<h2[^>]*>(.*?)</h2>', r'\n\n## \1\n', text, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'<h3[^>]*>(.*?)</h3>', r'\n\n### \1\n', text, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'<h4[^>]*>(.*?)</h4>', r'\n\n#### \1\n', text, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'</p>', '\n\n', text, flags=re.IGNORECASE)
    text = re.sub(r'<br\s*/?>', '\n', text, flags=re.IGNORECASE)
    text = re.sub(r'</li>', '\n', text, flags=re.IGNORECASE)
    text = re.sub(r'<li[^>]*>', '- ', text, flags=re.IGNORECASE)
    text = re.sub(r'<a[^>]*>(.*?)</a>', r'\1', text, flags=re.DOTALL|re.IGNORECASE)
    text = re.sub(r'<[^>]+>', ' ', text)
    return clean_text(text)

# For each page, find content area between header and footer
target = sys.argv[1] if len(sys.argv) > 1 else None

for name, path in pages.items():
    if target and name != target:
        continue
    if not os.path.exists(path):
        continue
    with open(path) as f:
        html = f.read()
    print(f"\n{'='*70}")
    print(f"=== {name.upper()} ===")

    # Try entry-content first
    content_m = re.search(r'<div[^>]*class="[^"]*(?:entry-content|page-content|content-area)[^"]*"[^>]*>([\s\S]*?)(?:</div>\s*<!--|<footer|</main|</article)', html, re.IGNORECASE)
    if not content_m:
        content_m = re.search(r'<article[^>]*>([\s\S]*?)</article>', html, re.IGNORECASE)
    if not content_m:
        content_m = re.search(r'<main[^>]*>([\s\S]*?)</main>', html, re.IGNORECASE)
    if not content_m:
        content_m = re.search(r'</header>([\s\S]*?)<footer', html, re.IGNORECASE)

    if content_m:
        text = html_to_text(content_m.group(1))
        print(f"--- CONTENT ({len(text)} chars) ---")
        print(text[:9000])
        with open(f"/home/z/my-project/clean3_{name}.txt", 'w') as f:
            f.write(text)
    else:
        print("Could not extract content")
