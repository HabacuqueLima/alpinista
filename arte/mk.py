s=open('base.html').read()
i=s.index('<script>')+8; base=s[i:s.index('// ---- figura')]
base=base.replace("const W=390,H=700,K=3,w=W*K,h=H*K,","const K=2;let W,H,w,h;const ").replace("let sd=5;","const med=(a,b)=>{W=a;H=b;w=a*K;h=b*K};let sd=5;")
base=base[:base.index('const borda=')]+base[base.index('const facet='):]
base=base.replace("+y/H*.07-.045","-.045+.065*((y+1560)/1560)")
forma=s[s.index('const forma='):s.index('const px=')]; px=s[s.index('const px='):s.index('const serra=')]
open('bake.html','w').write('<!DOCTYPE html><meta charset="utf-8"><script>\n'+base+forma+px+open('bake.js').read()+'</script>')
