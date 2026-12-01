# Wraps tools/pages/*.html bodies (first line = <title>) in the shared head/foot → site root.
import pathlib
root=pathlib.Path(__file__).resolve().parent.parent;t=root/'tools'
head=(t/'head.txt').read_text();foot=(t/'foot.txt').read_text()
for p in sorted((t/'pages').glob('*.html')):
    title,body=p.read_text().split('\n',1)
    (root/p.name).write_text(head.replace('__TITLE__',title.strip())+body+foot);print(p.name)
