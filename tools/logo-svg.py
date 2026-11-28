import io, sys
DEST = sys.argv[1]
# --- symbol: osově souměrný kolem osy AX; modrá část a F mají stejnou výšku TOP..BOT ---
AX, G, TOP, BOT = 263, 6, 56, 244          # osa (= střed nápisu), mezera k ose, horní/dolní hrana
OUT, INN = 152, 64                         # vzdálenost vnější/vnitřní horní hrany od osy
K = (OUT - 19) / (BOT - TOP)               # společný sklon všech šikmých hran
f = lambda v: round(v, 2)
yk = TOP + (INN - G) / K                   # kde vnitřní šikmá hrana potká svislou u osy
P = lambda pts: "M" + "L".join("%g %g" % (f(x), f(y)) for x, y in pts) + "Z"
# modrá (levá) polovina
N = dict(A=(AX-OUT,TOP),B=(AX-INN,TOP),C=(AX-G,yk),D=(AX-G,BOT),E=(AX-19,BOT),T1=(AX-103,TOP),
 L1=(AX-124,98),L2=(AX-101,129),L3=(AX-73,170),L4=(AX-48,206),R1=(AX-35,99),V1=(AX-G,178),V2=(AX-G,212),
 I1=(AX-98,78),I2=(AX-77,100),I3=(AX-55,135),I4=(AX-28,140),I5=(AX-37,175),I6=(AX-23,205),I7=(AX-31,228))
TRI = "A T1 I1|A I1 L1|T1 B I1|B R1 I2|B I2 I1|I1 I2 L1|L1 I2 L2|I2 R1 I3|I2 I3 L2|R1 C I4|R1 I4 I3|L2 I3 L3|I3 I4 I5|I3 I5 L3|I4 C V1|I4 V1 I5|L3 I5 L4|I5 V1 I6|I5 I6 L4|V1 V2 I6|L4 I6 I7|I6 V2 I7|L4 I7 E|I7 V2 D|I7 D E"
outline = {frozenset(p) for p in [("A","T1"),("T1","B"),("B","R1"),("R1","C"),("C","V1"),("V1","V2"),("V2","D"),("D","E"),("E","L4"),("L4","L3"),("L3","L2"),("L2","L1"),("L1","A")]}
# uzly na hranách přesně na hranu
lx = lambda y: AX-OUT + K*(y-TOP)          # levá vnější hrana
for n in ("L1","L2","L3","L4"): N[n] = (lx(N[n][1]), N[n][1])
N["R1"] = (AX-INN + K*(99-TOP), 99)
edges = set()
for t in TRI.split("|"):
    a,b,c = t.split()
    for e in ((a,b),(b,c),(a,c)):
        if frozenset(e) not in outline: edges.add(frozenset(e))
mesh = " ".join("M%g %gL%g %g" % (f(N[a][0]),f(N[a][1]),f(N[b][0]),f(N[b][1])) for a,b in (sorted(e) for e in edges))
blue = P([N["A"], N["B"], N["C"], N["D"], N["E"]])
# bílé F = zrcadlo modré obrysové plochy s výřezy
R = lambda y: AX + OUT - K*(y-TOP)         # vnější pravá hrana (zrcadlo lx)
A2 = lambda y: AX + INN + 30 - K*(y-TOP)   # pravá hrana horního šikmého tahu
L2_ = lambda y: AX + INN + 45 - K*(y-TOP)  # levá hrana prostřední příčky a spodního tahu
yA = TOP + (INN + 30 - G) / K; yC = TOP + (INN + 45 - G) / K
F = [P([(AX+INN,TOP),(AX+OUT,TOP),(R(82),82),(A2(82),82),(AX+G,yA),(AX+G,yk)]),
     P([(L2_(92),92),(R(92),92),(R(118),118),(L2_(118),118)]),
     P([(L2_(131),131),(R(131),131),(AX+19,BOT),(AX+G,BOT),(AX+G,yC)])]
# verze pro 3D tisk: tryska jako plný obdélník (šířka BW, mezera k F/modré = G - BW/2)
BW = 6
PGAP = 6                                   # viditelná mezera tryska ↔ modrá / F v tiskové verzi
SHIFT_F = PGAP - (G - BW/2)                # F se odsune doprava
SHIFT_B = SHIFT_F + 1.3                    # modrá doleva (+ polovina obrysu 2.6)
nozzle = "M%g 36H%g V264H%gZ" % (AX - BW/2, AX + BW/2, AX - BW/2)
spindle = "M%g 36Q%g 150 %g 264Q%g 150 %g 36Z" % (AX, AX+4.5, AX, AX-4.5, AX)
# --- wordmark ---
W = {
 "V": "M38 284H50L66 309L82 284H94L72 320H60Z",
 "E": "M108 284H149V291H117V298H143V305H117V313H150V320H108Z",
 "C": "M174 284H204V291H178Q176 291 176 293V311Q176 313 178 313H205V320H174Q167 320 167 313V291Q167 284 174 284Z",
 "T": "M219 284H260V291H243V320H235V291H219Z",
 "O": "M279 284H308Q315 284 315 291V313Q315 320 308 320H279Q272 320 272 313V291Q272 284 279 284ZM283 291Q281 291 281 293V311Q281 313 283 313H304Q306 313 306 311V293Q306 291 304 291Z",
}
WO = {
 "F": "M332 284H372V291H341V298H367V305H341V320H332Z",
 "A": "M377 320L399 284H410L429 320H419L415 313H390L386 320ZM404.5 293L397 305H412Z",
 "B": "M442 284H474Q484 284 484 292V294Q484 298 480 300Q488 302 488 309V312Q488 320 478 320H442ZM451 291V297H473Q475 297 475 295V293Q475 291 473 291ZM451 305V313H477Q479 313 479 311V307Q479 305 477 305Z",
}
def svg(vb, w, h, body, title):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{w}" height="{h}" role="img" aria-labelledby="t">
<title id="t">{title}</title>
<defs>
  <linearGradient id="vfEdge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#66CDEF"/><stop offset="1" stop-color="#3A8EE6"/></linearGradient>
  <linearGradient id="vfFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#285A6C"/><stop offset="1" stop-color="#24597C"/></linearGradient>
  <linearGradient id="vfBlade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8802A" stop-opacity=".2"/><stop offset=".12" stop-color="#E8802A"/><stop offset=".88" stop-color="#E8802A"/><stop offset="1" stop-color="#E8802A" stop-opacity=".2"/></linearGradient>
</defs>
{body}
</svg>
'''
def symbol(light, printv=False):
    white = "#1B1E23" if light else "#F4F5F7"
    tb = f' transform="translate({-SHIFT_B:g} 0)"' if printv else ''
    tf = f' transform="translate({SHIFT_F:g} 0)"' if printv else ''
    return f'''<g class="vf-symbol">
  <g{tb}>
  <path d="{blue}" fill="url(#vfFill)"/>
  <path d="{mesh}" fill="none" stroke="url(#vfEdge)" stroke-width="1.4" stroke-linecap="round"/>
  <path d="{blue}" fill="none" stroke="url(#vfEdge)" stroke-width="2.6" stroke-linejoin="round"/>
  </g>
  <path d="{nozzle if printv else spindle}" fill="{'#E8802A' if printv else 'url(#vfBlade)'}"/>
  <path d="{' '.join(F)}" fill="{white}"{tf}/>
</g>'''
def word(light):
    white = "#1B1E23" if light else "#F4F5F7"
    return f'''<g class="vf-wordmark">
  <path d="{' '.join(W.values())}" fill="{white}" fill-rule="evenodd"/>
  <path d="{' '.join(WO.values())}" fill="#E8802A" fill-rule="evenodd"/>
</g>'''
files = {
 "vectofab-logo.svg": svg("28 30 470 298", 470, 298, symbol(0)+"\n"+word(0), "VectoFab"),
 "vectofab-logo-light.svg": svg("28 30 470 298", 470, 298, symbol(1)+"\n"+word(1), "VectoFab"),
 "vectofab-symbol.svg": svg("105 30 316 240", 316, 242, symbol(0), "VectoFab"),
 "vectofab-logo-3dtisk.svg": svg("28 30 470 298", 470, 298, symbol(0, True)+"\n"+word(0), "VectoFab – verze pro 3D tisk"),
 "vectofab-symbol-3dtisk.svg": svg("105 30 316 240", 316, 242, symbol(0, True), "VectoFab – verze pro 3D tisk"),
 "vectofab-wordmark.svg": svg("32 280 460 44", 460, 44, word(0), "VectoFab"),
}
for n, s in files.items():
    io.open(DEST + "/" + n, "w", encoding="utf-8", newline="\n").write(s)
    print(n, len(s))
