/* Network Lab 코스 목록 (왼쪽 배너) · 진행 기록은 이 브라우저(localStorage)에만 저장돼요 */
(function(){
  const COURSE=[
    {id:'c',name:'개념',tint:'sand',page:'iptime-dhcp-gateway.html',items:[
      ['c-terms','00','기본 용어','#terms'],['c-dhcp','01','DHCP로 IP 받기','#dhcp'],['c-out','02','게이트웨이로 외부 연결','#out'],
      ['c-ext','03','공유기 추가','#ext'],['c-pf','04','포트 포워딩','#pf']]},
    {id:'l',name:'실습',tint:'sky',page:'iptime-lab.html',items:[
      ['l-cfg','01','내 객실 확인','#/cfg/1'],['l-renew','02','체크아웃 → 체크인','#/renew/1'],['l-dns','03','114에 물어보기','#/dns/1'],['l-trace','04','바깥 길 따라가기','#/trace/1']]},
  ];
  const KEY='nl-progress';
  const load=()=>{ try{ return new Set(JSON.parse(localStorage.getItem(KEY)||'[]')); }catch(e){ return new Set(); } };
  const save=s=>{ try{ localStorage.setItem(KEY,JSON.stringify([...s])); }catch(e){} };
  const here=location.pathname.split('/').pop()||'index.html';
  const ICON={folder:'<svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>',
    doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/></svg>',
    ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'};
  let CUR=null;
  function render(cur){
    if(cur) CUR=cur; const el=document.getElementById('course'); if(!el) return;
    const done=load(), total=COURSE.reduce((a,g)=>a+g.items.length,0), n=COURSE.reduce((a,g)=>a+g.items.filter(i=>done.has(i[0])).length,0);
    el.innerHTML=`<div class="cs-h"><span class="cs-t"><svg viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.2h8.8A1.5 1.5 0 0 1 21 8.7v9.8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>코스</span><span class="cs-n">레슨 ${total}개</span></div>
      <div class="cs-list">${COURSE.map(g=>{ const k=g.items.filter(i=>done.has(i[0])).length, open=g.items.some(i=>i[0]===CUR)||!CUR;
        return `<details class="cs-g" data-tint="${g.tint}" ${open?'open':''}><summary><span class="cs-f">${ICON.folder}</span><b>${g.id==='c'?'01':'02'}. ${g.name}</b><span class="cs-k">${k}/${g.items.length}</span></summary>
        <ul>${g.items.map(([id,num,t,h])=>`<li><a class="cs-i${id===CUR?' on':''}${done.has(id)?' done':''}" href="${here===g.page?'':g.page}${h}"><span class="cs-d">${done.has(id)?ICON.ok:ICON.doc}</span><span class="cs-x"><i>${num}</i>${t}</span></a></li>`).join('')}</ul></details>`; }).join('')}</div>
      <a class="cs-foot" href="./"><span>진행</span><span class="cs-bar"><i style="width:${Math.round(n/total*100)}%"></i></span><b>${n} / ${total}</b><span class="cs-arr">›</span></a>`;
    el.querySelectorAll('.cs-i').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('cs-open')));
  }
  function done(id){ const s=load(); if(!s.has(id)){ s.add(id); save(s); render(); } }
  window.NLCourse={render,done};
  document.addEventListener('click',e=>{ const b=e.target.closest('.cs-toggle'); if(b){ document.body.classList.toggle('cs-open'); } else if(document.body.classList.contains('cs-open')&&!e.target.closest('#course')) document.body.classList.remove('cs-open'); });
})();
