"""Rebuild the evidence index. Python 3.10+, standard library only."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import argparse,json,hashlib,urllib.request,re,tarfile,tempfile,shutil

M='0364b3e06d1c3b91010358658966a9ae79491f15'
G='9924a353b78b2920c20fdf585ae0e302d6206451'
roots={'RH':('openai/math',M,'lean/OAI/NumberTheory/ExtendedRiemannHypothesis/'),
'BSD':('openai/math',M,'lean/OAI/NumberTheory/BirchSwinnertonDyer/BSD/'),
'Shtukas':('constantterm/gln',G,'Motives/AbelianVarieties/')}
# The first line is the declaration, followed by the supporting interval and generic search terms.
cases=[
('RH','Clock/Upgrade/Finish',130,130,137,'Finset.univ.filter simpa'),
('BSD','P5/Direct',40,33,46,'map_sub HasSum'),
('Shtukas','Shtukas/Shtuka/HorizontalShift',162,180,193,'measure_biUnion_finset_le Finset.sum_le_card_nsmul'),
('RH','Comparison/CriticalLine',22,29,37,'exists_gt filter_upwards'),
('BSD','P6/Interpolation/Circle/RoseCalibration',31,41,48,'tendsto_nhds_unique_of_eventuallyEq filter_upwards'),
('Shtukas','Model/Main',14,14,21,'∀ᵐ .and'),
('RH','DigitSum/UnboundedGain',22,30,41,'eventually_all Nat.le_induction'),
('BSD','P7/SignChoice',26,26,33,'add_sub_cancel_right linarith'),
('Shtukas','Shtukas/Shtuka/RepresentationHasShtuka',17,24,42,'AlgEquiv.ofInjective Submodule.map_span')]
def fetch(url):
    with urllib.request.urlopen(url,timeout=60) as f:return f.read()
def source(case):
    family,name,d,a,b,keys=case
    repo,sha,root=roots[family]
    path=root+name+'.lean'
    raw=fetch(f'https://raw.githubusercontent.com/{repo}/{sha}/{path}')
    lines=raw.decode().splitlines()
    label=re.search(r'(?:lemma|theorem) (\S+)',lines[d-1])[1]
    snippet='\n'.join(lines[a-1:b])
    assert len(lines)>=b and all(k in snippet for k in keys.split())
    assert not re.search(r'\b(sorry|admit)\b',snippet)
    return dict(family=family,path=path,repo=repo,sha=sha,start=a,end=b,decl=d,label=label,
        url=f'https://github.com/{repo}/blob/{sha}/{path}#L{a}-L{b}',code=snippet,
        digest=hashlib.sha256(raw).hexdigest(),keys=keys.split(),hits=0,samples=[])
def baseline(folder):
    if folder:
        for p in sorted(folder.rglob('*.lean')):yield 'Mathlib/'+str(p.relative_to(folder)),p.read_text()
    else:
        with tempfile.TemporaryFile() as buf:
            with urllib.request.urlopen('https://codeload.github.com/leanprover-community/mathlib4/tar.gz/refs/tags/v4.19.0') as f:shutil.copyfileobj(f,buf)
            buf.seek(0)
            with tarfile.open(fileobj=buf,mode='r:gz') as t:
                for m in t:
                    if m.isfile() and '/Mathlib/' in m.name and m.name.endswith('.lean'):
                        yield m.name.split('/',1)[1],t.extractfile(m).read().decode()
def scan(items,folder):
    count=0
    for path,body in baseline(folder):
        count+=1
        for it in items:
            x,y=it['keys']
            if x not in body or y not in body:continue
            lines=body.splitlines()
            for i,line in enumerate(lines):
                if x in line and any(y in l for l in lines[max(0,i-19):i+20]):
                    it['hits']+=1
                    it['samples'].append(f'https://github.com/leanprover-community/mathlib4/blob/v4.19.0/{path}#L{i+1}')
                    break
    assert count>0
    for it in items:it['samples']=sorted(it['samples'])[:3]
    return count
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--mathlib',type=Path,help='Path to the Mathlib directory in v4.19.0')
    args=p.parse_args()
    with ThreadPoolExecutor(5) as pool:items=list(pool.map(source,cases))
    count=scan(items,args.mathlib)
    print(count,[(i['label'],i['hits']) for i in items])
    Path('evidence.js').write_text('const corpus = '+json.dumps(dict(count=count,items=items),ensure_ascii=False,indent=2)+';\n')
