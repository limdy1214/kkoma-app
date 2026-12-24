import re
U=['','일','이','삼','사','오','육','칠','팔','구'];N1=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'];N10=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔']
def sino(n):
    if n==0:return '영'
    r=''
    if n>=100:r+=(U[n//100] if n//100>1 else '')+'백';n%=100
    if n>=10:r+=(U[n//10] if n//10>1 else '')+'십';n%=10
    return r+U[n]
def cnt(n):
    if n==0:return '영'
    r='' if n<100 else sino(n//100*100);n%=100
    x=N10[n//10]+N1[n%10]
    for a,b in(('하나','한'),('둘','두'),('셋','세'),('넷','네'),('스물','스무')):
        if x.endswith(a):x=x[:-len(a)]+b
    return r+x
def ko(t):
    t=re.sub(r'[ㄱ-ㅎㅏ-ㅣ]\(([가-힣]+)\)',r'\1',t)
    t=re.sub(r'(\d+)(개|번|장|마리|시)(?!월)',lambda m:cnt(int(m[1]))+' '+m[2],t)
    t=re.sub(r'\d+',lambda m:sino(int(m[0])),t)
    t=re.sub(r'\((.*?)\)',r', \1',t).replace('·',',').replace('“','').replace('”','')
    t=re.sub(r'\s+',' ',t).strip()
    if not re.search(r'[.!?~]$',t):t+='.'
    return t
if __name__=='__main__':
    import json;C=json.load(open(__file__.rsplit('/',1)[0]+'/corpus.json'));L=[x for x in C if re.search(r'[^가-힣 ,.!?~]',x['t'])]
    print(len(C),len(L));bad=[x['t'] for x in C if re.search(r'[^가-힣 ,.!?~]',ko(x['t']))];print('남은 기호',bad[:30])
    for x in L[::max(1,len(L)//25)]:print(x['t'],'=>',ko(x['t']))
