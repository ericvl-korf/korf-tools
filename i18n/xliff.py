#!/usr/bin/env python3
"""XLIFF 1.2 export and import for the Korf apps (use with any CAT tool).

  python3 i18n/xliff.py export [nl]     writes i18n/xliff/Korf-Log.en-nl.xlf and Korf-Lab.en-nl.xlf
  python3 i18n/xliff.py import [nl [folder]]   reads the two (edited) files back into i18n/locales/nl.json

After an import run  node i18n/build.js  to embed the translations in the apps.
Placeholders such as {team_name} and ICU plurals such as {n, plural, one {# shot} other {# shots}} stay in the text:
keep every {placeholder} (and the English words one / other / select / plural) and translate only the text around them.
"""
import json,os,sys,re,datetime
from xml.sax.saxutils import escape
import xml.etree.ElementTree as ET
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APPS={'log':'Korf Log','lab':'Korf Lab'}
NS='urn:oasis:names:tc:xliff:document:1.2'
def load(p):return json.load(open(os.path.join(ROOT,p),encoding='utf-8'))
def fname(app,lang):return os.path.join(ROOT,'i18n','xliff','Korf-%s.en-%s.xlf'%(APPS[app].split()[1],lang))
def phs(s):return sorted(set(re.findall(r'\{([A-Za-z_][A-Za-z0-9_]*)',s)))
def export(lang):
    msgs=load('i18n/messages.json');tr=load('i18n/locales/%s.json'%lang);os.makedirs(os.path.join(ROOT,'i18n','xliff'),exist_ok=True)
    for app,title in APPS.items():
        rows=[m for m in msgs if app in m['apps']]
        out=['<?xml version="1.0" encoding="UTF-8"?>','<xliff version="1.2" xmlns="%s">'%NS,
         '  <file original="%s.html" source-language="en" target-language="%s" datatype="html" tool-id="korf-i18n" date="%s">'%(title,lang,datetime.date.today().isoformat()),
         '    <header><tool tool-id="korf-i18n" tool-name="i18n/xliff.py"/></header>','    <body>']
        for n,m in enumerate(rows,1):
            k=m['key'];t=tr.get(k);st=m.get('lines',{}).get(app,[])
            notes=[]
            p=phs(m['message'])
            if p:notes.append('Keep these placeholders unchanged: '+', '.join('{%s}'%x for x in p)+('. ICU plural/select: keep the keywords plural, select, one, other, and translate only the text inside the braces.' if re.search(r'\b(plural|select)\b',m['message']) else '.'))
            if len(m['apps'])>1:notes.append('Also used in %s (a change here changes it there).'%APPS['lab' if app=='log' else 'log'])
            if st:notes.append('Found in %s.html, line %s.'%(title,', '.join(str(x) for x in st[:3])))
            out.append('      <trans-unit id="%d" resname="%s" xml:space="preserve">'%(n,escape(k,{'"':'&quot;'})))
            out.append('        <source xml:lang="en">%s</source>'%escape(m['message']))
            if t is not None:out.append('        <target xml:lang="%s" state="%s">%s</target>'%(lang,'translated' if t!=m['message'] else 'needs-review-translation',escape(t)))
            else:out.append('        <target xml:lang="%s" state="new"></target>'%lang)
            for x in notes:out.append('        <note from="developer">%s</note>'%escape(x))
            out.append('      </trans-unit>')
        out+=['    </body>','  </file>','</xliff>','']
        open(fname(app,lang),'w',encoding='utf-8').write('\n'.join(out));print(fname(app,lang),len(rows),'units')
def imp(lang,src=None):
    """src: folder holding the two edited files (default i18n/xliff). A unit whose resname was dropped by the CAT tool is found by its id in the exported file, then by its source text."""
    path=os.path.join(ROOT,'i18n','locales','%s.json'%lang);tr=load('i18n/locales/%s.json'%lang);new={};changed=0;conf=[];lost=[]
    bymsg={m['message']:m['key'] for m in load('i18n/messages.json')}
    for app in APPS:
        f=fname(app,lang)
        if not os.path.exists(f):print('missing',f);continue
        ids={u.get('id'):u.get('resname') for u in ET.parse(f).getroot().iter('{%s}trans-unit'%NS)}
        g=os.path.join(src,os.path.basename(f)) if src else f
        for u in ET.parse(g).getroot().iter('{%s}trans-unit'%NS):
            sr=u.find('{%s}source'%NS);k=u.get('resname') or ids.get(u.get('id')) or bymsg.get(sr.text if sr is not None else None)
            tg=u.find('{%s}target'%NS);v=(tg.text or '') if tg is not None else ''
            if not k:lost.append(u.get('id'));continue
            if not v.strip():continue
            if k in new and new[k]!=v:conf.append(k)
            new[k]=v
    for k,v in new.items():
        if tr.get(k)!=v:changed+=1;tr[k]=v
    for k in conf:print('CONFLICT (different in the two files; the Korf Lab file won):',k[:70])
    for i in lost:print('could not match unit id',i)
    json.dump(tr,open(path,'w',encoding='utf-8'),indent=1,ensure_ascii=False);print('updated',changed,'translations in',path)
if __name__=='__main__':
    a=sys.argv[1:] or ['']
    {'export':export,'import':imp}.get(a[0],lambda *x:print(__doc__))(*(a[1:3] if len(a)>1 else ['nl']))
