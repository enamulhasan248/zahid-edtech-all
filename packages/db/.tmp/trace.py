"""Update requirements-trace.md rows: python trace.py <file> ID=status=test ..."""
import sys

path, *updates = sys.argv[1:]
lines = open(path, encoding='utf-8').read().split('\n')
todo = {u.split('=', 2)[0]: u.split('=', 2)[1:] for u in updates}
for i, line in enumerate(lines):
    cells = line.split('|')
    if len(cells) < 7:
        continue
    rid = cells[1].strip().split(' ')[0]
    if rid in todo:
        status, test = todo.pop(rid)
        cells[2] = f' {status} '
        cells[-3] = f' {test} '
        lines[i] = '|'.join(cells)
if todo:
    sys.exit(f'rows not found: {list(todo)}')
open(path, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))
