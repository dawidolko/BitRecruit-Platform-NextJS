# Cuts Mona Sans to Latin and Polish letters and to the two axes the site uses.
import io,os,sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
src,out=sys.argv[1:3]
u=list(range(0x20,0x7f))+[0xa0,0xa7,0xa9,0xab,0xb0,0xb7,0xbb,0xd7,0xe9,0xf3,0xd3,0xc9,0xfc,0xf6,0xe4,0xb1]+[0x104,0x105,0x106,0x107,0x118,0x119,0x141,0x142,0x143,0x144,0x15a,0x15b,0x179,0x17a,0x17b,0x17c,0x152,0x153]+list(range(0x2010,0x2028))+[0x202f,0x2032,0x2039,0x203a,0x20ac,0x2122,0x2190,0x2192,0x2212,0x2264,0x2265]
f=TTFont(src);f=instancer.instantiateVariableFont(f,{'wght':(400,400,800),'wdth':(100,100,118)})
b=io.BytesIO();f.save(b);b.seek(0);f=TTFont(b)
o=subset.Options();o.layout_features=['kern','liga','mark','ccmp','locl','calt','tnum','case'];o.hinting=False;o.notdef_outline=True;o.name_IDs=['*']
s=subset.Subsetter(o);s.populate(unicodes=u);s.subset(f)
# "Mona" is a reserved font name, so the cut file carries another one.
for n in f['name'].names:
    if n.nameID in (1,3,4,6,16,25): n.string=n.toUnicode().replace('Mona Sans','BitRecruit Sans').replace('MonaSans','BitRecruitSans')
f.flavor='woff2';f.save(out);print(os.path.getsize(out))
