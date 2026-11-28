"""Shared helpers for the Computer Science Unit 2 banks (Paper 2): pseudocode blocks, trace tables worked out
by running the algorithm in Python, truth tables from logic expressions, logic-circuit and flowchart
figures, and the Books table used in SQL questions."""
import itertools, re
from bank import scene


def code(*lines):
    return "```\n" + "\n".join(lines) + "\n```"


def numbered(*lines):
    return "```numbered\n" + "\n".join(lines) + "\n```"


def model(points, *lines):
    """Model answer for a code question: mark points (one per line), then an example program."""
    return "\n".join(points) + "\n" + code(*lines)


class Tracer:
    """Builds a trace table the way it is written by hand: a value goes in the current row unless that
    column is already filled there, then a new row starts. Call t.rows() for the answer (plus a spare row)."""

    def __init__(self, *cols):
        self.cols = list(cols)
        self.table = []
        self.row = None

    def put(self, col, val):
        c = self.cols.index(col)
        if self.row is None or self.row[c] != "":
            self.row = [""] * len(self.cols)
            self.table.append(self.row)
        self.row[c] = fmt(val)

    def set(self, **kv):
        for k, v in kv.items(): self.put(k, v)

    def out(self, val):
        self.put("OUTPUT", val)

    def rows(self, spare=1):
        return [list(r) for r in self.table] + [[""] * len(self.cols) for _ in range(spare)]


def fmt(v):
    if isinstance(v, bool): return "TRUE" if v else "FALSE"
    if isinstance(v, float) and v.is_integer(): return str(int(v))
    return str(v)


# ---------- logic ----------
OPS = {"AND": lambda a, b: a and b, "OR": lambda a, b: a or b, "NAND": lambda a, b: not (a and b),
       "NOR": lambda a, b: not (a or b), "XOR": lambda a, b: a != b}


def evaluate(expr, env):
    """Evaluates a Cambridge logic expression (NOT, AND, OR, NAND, NOR, XOR, brackets) for inputs env."""
    toks = re.findall(r"[A-Z]+|\(|\)", expr.replace("X =", "").replace("X=", ""))
    pos = [0]

    def peek(): return toks[pos[0]] if pos[0] < len(toks) else None

    def atom():
        t = peek(); pos[0] += 1
        if t == "NOT": return not atom()
        if t == "(":
            v = orx(); pos[0] += 1; return v
        return env[t]

    def level(ops, nxt):
        def f():
            v = nxt()
            while peek() in ops:
                op = peek(); pos[0] += 1; v = OPS[op](v, nxt())
            return v
        return f
    andx = level(("AND", "NAND"), atom)
    xorx = level(("XOR",), andx)
    orx = level(("OR", "NOR"), xorx)
    v = orx()
    assert pos[0] == len(toks), expr
    return bool(v)


def truth(expr, inputs="ABC", working=()):
    """Rows of a truth table: inputs, any working columns (sub-expressions), then X."""
    rows = []
    for bits in itertools.product([0, 1], repeat=len(inputs)):
        env = dict(zip(inputs, map(bool, bits)))
        rows.append([str(b) for b in bits] + [str(int(evaluate(w, env))) for w in working] + [str(int(evaluate(expr, env)))])
    return rows


def ones(expr, inputs="ABC"):
    return sum(1 for r in truth(expr, inputs) if r[-1] == "1")


GW, GH = 40, 30


def pins(t, x, y):
    if t == "NOT": return [(x, y + GH / 2)], (x + GW, y + GH / 2)
    off = {"OR": 0.1, "NOR": 0.1, "XOR": 0.08}.get(t, 0)
    return [(x + GW * off, y + GH * 0.27), (x + GW * off, y + GH * 0.73)], (x + GW, y + GH / 2)


def circuit(alt, gates, w=240, h=None, out="X"):
    """A logic circuit figure. gates: (type, x, y, [sources]) where a source is an input letter or the
    index of an earlier gate. Inputs are labelled on the left; the last gate drives the output."""
    items, outs = [], []
    for t, x, y, srcs in gates:
        ins, o = pins(t, x, y)
        for (px, py), s in zip(ins, srcs):
            if isinstance(s, int):
                ox, oy = outs[s]
                mx = round((ox + px) / 2, 1)
                items.append({"poly": [(ox, oy), (mx, oy), (mx, py), (px, py)]})
            else:
                items.append({"line": [18, py, px, py]})
                items.append({"text": s, "at": [8, py + 4], "anchor": "middle"})
        outs.append(o)
    for t, x, y, _ in gates: items.append({"gate": t, "at": [x, y]})
    ox, oy = outs[-1]
    items.append({"line": [ox, oy, w - 16, oy]})
    items.append({"text": out, "at": [w - 8, oy + 4], "anchor": "middle"})
    hh = h or max(y for _, _, y, _ in gates) + GH + 10
    return {"alt": alt, "panels": [{"type": "scene", "w": w, "h": hh, "items": items}]}


def gate_fig(t, alt=None):
    """One gate on its own, inputs A (and B), output X."""
    return circuit(alt or f"A logic gate symbol with input{'s A and B' if t != 'NOT' else ' A'} and output X.", [(t, 60, 8, ["A"] if t == "NOT" else ["A", "B"])], w=140, h=46)


def flow(alt, nodes, edges, w=220, h=300):
    """A flowchart figure. nodes: (kind, cx, cy, w, h, text). edges: points (x, y) along a flow line,
    optionally ending with a label such as "Yes"; the last segment gets an arrow head."""
    items = []
    for e in edges:
        label = e[-1] if isinstance(e[-1], str) else None
        pts = list(e[:-1] if label else e)
        for a, b in zip(pts, pts[1:-1]): items.append({"line": [a[0], a[1], b[0], b[1]], "thin": True})
        a, b = pts[-2], pts[-1]
        items.append({"line": [a[0], a[1], b[0], b[1]], "arrow": True, "thin": True})
        if label:
            (lx, ly), (nx, ny) = pts[0], pts[1]
            # Beside a line going down; above a line going across.
            at = [lx + 4, ly + 12] if abs(ny - ly) > abs(nx - lx) else [lx + (4 if nx > lx else -4), ly - 4]
            items.append({"text": label, "at": at, "small": True, **({"anchor": "end"} if nx < lx else {})})
    for kind, cx, cy, bw, bh, text in nodes:
        items.append({"box": kind, "at": [cx, cy], "w": bw, "h": bh, "text": text})
    return {"alt": alt, "panels": [{"type": "scene", "w": w, "h": h, "items": items}]}


# ---------- SQL ----------
BOOKS_COLS = ["BookID", "Title", "Author", "Year", "Price", "OnLoan"]
BOOKS = [
    ("B001", "The Hobbit", "Tolkien", 1937, 8.99, True),
    ("B002", "Wonder", "Palacio", 2012, 6.50, False),
    ("B003", "Holes", "Sachar", 1998, 5.99, True),
    ("B004", "Matilda", "Dahl", 1988, 4.99, False),
    ("B005", "The BFG", "Dahl", 1982, 5.49, True),
    ("B006", "Coraline", "Gaiman", 2002, 6.99, False),
]


def books_table(rows=BOOKS, cols=BOOKS_COLS):
    def cell(v):
        if isinstance(v, bool): return "TRUE" if v else "FALSE"
        if isinstance(v, float): return f"{v:.2f}"
        return str(v)
    head = "| " + " | ".join(cols) + " |\n|" + "---|" * len(cols)
    return head + "\n" + "\n".join("| " + " | ".join(cell(v) for v in r) + " |" for r in rows)


def select(fields, where=lambda r: True, order=None, desc=False, rows=BOOKS):
    """The result rows of a query on Books, as strings."""
    idx = {c: i for i, c in enumerate(BOOKS_COLS)}
    got = [r for r in rows if where(dict(zip(BOOKS_COLS, r)))]
    if order: got = sorted(got, key=lambda r: r[idx[order]], reverse=desc)

    def cell(v):
        if isinstance(v, bool): return "TRUE" if v else "FALSE"
        if isinstance(v, float): return f"{v:.2f}"
        return str(v)
    return [[cell(r[idx[f]]) for f in fields] for r in got]


def alts(*xs):
    """Accepted spellings of a short SQL or code answer: spaces around operators optional, either quote."""
    out = []
    for x in xs:
        for v in (x, re.sub(r"\s*(<=|>=|<>|=|<|>)\s*", r"\1", x), re.sub(r"\s*(<=|>=|<>|=|<|>)\s*", r" \1 ", x)):
            for q in (v, v.replace("'", '"'), v.replace('"', "'")):
                for t in (q, q.rstrip(";"), q.rstrip(";") + ";"):
                    if t not in out: out.append(t)
    return out
