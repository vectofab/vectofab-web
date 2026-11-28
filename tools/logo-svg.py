import io, sys
OUT = sys.argv[1]
# --- symbol: modrá síť (MKP), oranžové „vřeteno“, bílé F ---
N = dict(A=(109,56),B=(197,56),C=(256,139),D=(256,244),E=(242,244),T1=(160,56),
 L1=(139,98),L2=(162,129),L3=(190,170),L4=(215,206),R1=(228,99),V1=(256,178),V2=(256,212),
 I1=(165,78),I2=(186,100),I3=(208,135),I4=(235,140),I5=(226,175),I6=(240,205),I7=(232,228))
TRI = "A T1 I1|A I1 L1|T1 B I1|B R1 I2|B I2 I1|I1 I2 L1|L1 I2 L2|I2 R1 I3|I2 I3 L2|R1 C I4|R1 I4 I3|L2 I3 L3|I3 I4 I5|I3 I5 L3|I4 C V1|I4 V1 I5|L3 I5 L4|I5 V1 I6|I5 I6 L4|V1 V2 I6|L4 I6 I7|I6 V2 I7|L4 I7 E|I7 V2 D|I7 D E"
outline = {frozenset(p) for p in [("A","T1"),("T1","B"),("B","R1"),("R1","C"),("C","V1"),("V1","V2"),("V2","D"),("D","E"),("E","L4"),("L4","L3"),("L3","L2"),("L2","L1"),("L1","A")]}
edges = set()
for t in TRI.split("|"):
    a,b,c = t.split()
    for e in ((a,b),(b,c),(a,c)):
        if frozenset(e) not in outline: edges.add(frozenset(e))
mesh = " ".join("M%g %gL%g %g" % (*N[a], *N[b]) for a,b in (sorted(e) for e in edges))
blue = "M109 56H197L256 139V244H242Z"
F = ["M325 56H414L397 82H336L268 182V137Z", "M344 92H388L370 118H326Z", "M317 131H360L279 242H268V201Z"]
spindle = "M260.5 37Q265 150 260.5 270Q256 150 260.5 37Z"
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
def symbol(light):
    white = "#1B1E23" if light else "#F4F5F7"
    return f'''<g class="vf-symbol">
  <path d="{blue}" fill="url(#vfFill)"/>
  <path d="{mesh}" fill="none" stroke="url(#vfEdge)" stroke-width="1.4" stroke-linecap="round"/>
  <path d="{blue}" fill="none" stroke="url(#vfEdge)" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="{spindle}" fill="url(#vfBlade)"/>
  <path d="{' '.join(F)}" fill="{white}"/>
</g>'''
def word(light):
    white = "#1B1E23" if light else "#F4F5F7"
    return f'''<g class="vf-wordmark">
  <path d="{' '.join(W.values())}" fill="{white}" fill-rule="evenodd"/>
  <path d="{' '.join(WO.values())}" fill="#E8802A" fill-rule="evenodd"/>
</g>'''
files = {
 "vectofab-logo.svg": svg("28 30 468 298", 468, 298, symbol(0)+"\n"+word(0), "VectoFab"),
 "vectofab-logo-light.svg": svg("28 30 468 298", 468, 298, symbol(1)+"\n"+word(1), "VectoFab"),
 "vectofab-symbol.svg": svg("104 32 316 242", 316, 242, symbol(0), "VectoFab"),
 "vectofab-wordmark.svg": svg("32 280 460 44", 460, 44, word(0), "VectoFab"),
}
for n, s in files.items():
    io.open(OUT + "/" + n, "w", encoding="utf-8", newline="\n").write(s)
    print(n, len(s))
