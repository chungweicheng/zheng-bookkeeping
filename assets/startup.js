'use strict';
(()=>{
const $=id=>document.getElementById(id), R=Math.round, money=n=>R(n).toLocaleString('zh-TW')+' 元';
const questions=[
 ['預計由幾位出資人共同創業？','出資與管理方式影響適合的組織架構。',['一人出資','兩人以上共同出資','尚未決定']],
 ['預計投入多少創業資金？','評估初期營運規模及資金需求。',['未滿 20 萬元','20 萬至未滿 100 萬元','100 萬元以上','還在估算']],
 ['主要客戶會是哪一類？','交易對象可能有不同的合約、發票或供應商資格要求。',['一般消費者','公司或企業客戶','兩者皆有／尚不確定']],
 ['經營活動是否涉及較高的合約、借貸或賠償風險？','考量個人財產與企業責任的區隔。',['風險較低','風險較高','尚不確定']],
 ['未來是否考慮引進投資人、增加股東或擴大規模？','了解未來資金與股權安排。',['短期內沒有','有此規劃','尚未確定']],
 ['主要營運方式為何？','依業態提示後續登記與稅務注意事項。',['接案或專業服務','零售、餐飲或實體店面','網路銷售／電商','其他業態']],
 ['目前最重視哪一項？','組織選擇不只比較稅負。',['設立及日常管理簡單','責任區隔與長期發展','先比較兩種型態的稅負']]
];
if($('setupApp')){
 const screen=$('setupScreen'); let step=-1, answers=[];
 function render(){
 if(step<0){screen.innerHTML='<div class="eyebrow">STARTUP ASSESSMENT</div><h2>找出適合您的創業組織型態</h2><p>透過幾個關於資金、出資人、客戶及發展規劃的問題，取得設立方向、稅務提醒及下一步準備建議。</p><div class="startup-actions"><button class="btn primary" id="setupStart">開始專屬評估</button></div>'; $('setupStart').onclick=()=>{step=0;render()};return;}
 if(step===questions.length){const [owners,capital,clients,risk,invest,biz,priority]=answers;const score=(owners===1?1:0)+(capital===2?1:0)+(clients===1?1:0)+(risk===1?3:0)+(invest===1?3:0)+(priority===1?2:0);const undecided=owners===2||risk===2||invest===2;const company=score>=3;const name=company?'有限公司':owners===1?'合夥行號':'獨資行號';const reason=company?'較重視責任區隔、資金安排或長期擴張，可優先比較有限公司。':'較偏向簡單營運與較少管理程序，可先了解行號設立方式。';const business=['確認契約、收入憑證及所得性質。','先確認店面地址用途、行業許可與發票規定。','確認網路銷售稅籍登記及平台憑證。','確認營業項目、許可與適用申報方式。'][biz];screen.innerHTML=`<div class="setup-result"><div class="result-head"><div class="eyebrow">ASSESSMENT RESULT</div><h2>${undecided?'建議優先比較：':''}${name}</h2><p>${reason}</p></div><h3>您的設立藍圖</h3><ul><li>出資安排：${questions[0][2][owners]}</li><li>資金規模：${questions[1][2][capital]}</li><li>交易對象：${questions[2][2][clients]}</li><li>營運模式：${questions[5][2][biz]}</li></ul><h3>組織型態重點</h3><p>${company?'有限公司股東原則上以出資額為限負責，但個人保證或法定例外仍可能產生責任。設立時須委由會計師辦理資本額查核，並建立公司治理及帳務程序。':'獨資及合夥行號一般由出資人負擔無限責任，設立相對簡便；合夥應先釐清出資、權利義務及退夥安排。'}</p><h3>稅務提醒</h3><p>${company?'公司須申報營利事業所得稅，股利分配時個人另計綜合所得稅；未分配盈餘另有相關規定。':'獨資或合夥行號營利所得一般歸入出資人的綜合所得稅；仍須依規定辦理營業稅及相關申報。'}${business}</p><h3>下一步</h3><p>確認名稱、營業項目、地址及資金規劃，並比較預估所得稅及登記流程。${undecided?'目前部分關鍵資訊未確定，建議補足資料後再決定。':''}</p><div class="startup-actions"><a class="btn primary" href="tool-tax.html">比較稅負</a><a class="btn outline" href="tool-flow.html">查看設立流程</a><button class="btn outline" id="setupAgain">重新評估</button></div></div>`;$('setupAgain').onclick=()=>{step=-1;answers=[];render()};return;}
 const [q,hint,options]=questions[step];screen.innerHTML=`<div class="eyebrow">QUESTION ${String(step+1).padStart(2,'0')} / ${questions.length}</div><div class="startup-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="${step+1}"><div style="width:${(step+1)/questions.length*100}%"></div></div><h2>${q}</h2><p>${hint}</p><div class="startup-choices">${options.map((o,i)=>`<button type="button" data-answer="${i}" aria-pressed="${answers[step]===i}">${o}</button>`).join('')}</div><div class="startup-actions"><button class="btn outline" id="setupBack">上一步</button><button class="btn primary" id="setupNext" ${answers[step]===undefined?'disabled':''}>${step===questions.length-1?'查看評估結果':'下一步'}</button></div>`;
 screen.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{answers[step]=+b.dataset.answer;render();screen.querySelector(`[data-answer="${answers[step]}"]`).focus()}); $('setupBack').onclick=()=>{step--;render()};$('setupNext').onclick=()=>{if(answers[step]!==undefined){step++;render()}};
 }render();
}
const labels=['核定營利所得','營利事業所得稅','稅後盈餘／股利分配','個人免稅與扣除額','適用綜所稅率','累進差額','個人綜合所得稅','股利可抵減稅額','年度總稅負'];
function taxCalc(revenue,rate,married,dependents){
 const profit=R(revenue*rate/100), people=1+(married?1:0)+dependents, exemptions=97000*people+131000*(married?2:1), deduction=Math.max(exemptions,213000*people);
 const calc=income=>{const net=Math.max(0,income-deduction);const [pct,diff]=net<=590000?[5,0]:net<=1330000?[12,41300]:net<=2660000?[20,147700]:net<=4980000?[30,413700]:[40,911700];return {pct,diff,tax:R(net*pct/100-diff)}};
 const corp=profit<=120000?0:R(Math.min(profit*.2,(profit-120000)*.5)),dividend=profit-corp,a=calc(profit),b=calc(dividend),credit=Math.min(80000,R(dividend*.085));return {profit,deduction,corp,dividend,a,b,credit,soleTotal:a.tax,companyTotal:corp+b.tax-credit};
}
if($('startupTax')){
 const rows=$('taxRows'),summary=$('taxSummary'),form=$('startupTax');
 const table=values=>rows.innerHTML=labels.map((label,i)=>`<tr${i===8?' class="tax-total"':''}><td>${label}</td><td>${values[i][0]}</td><td>${values[i][1]}</td></tr>`).join('');
 const clear=()=>{table(labels.map((_,i)=>i===8?['0 元','0 元']:['—','—']));summary.textContent='請輸入資料後開始比較。'};clear();form.addEventListener('reset',clear);
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const x=taxCalc(+$('annualRevenue').value,+$('profitRate').value,$('marital').value==='married',+$('dependents').value);const {profit,deduction,corp,dividend,a,b,credit,soleTotal,companyTotal}=x;table([[money(profit),money(profit)],['無',money(corp)],[money(profit),money(dividend)],[money(deduction),money(deduction)],[a.pct+'%',b.pct+'%'],[money(a.diff),money(b.diff)],[money(a.tax),money(b.tax)],['不適用','− '+money(credit)],[money(soleTotal),money(companyTotal)]]);summary.textContent=soleTotal===companyTotal?'依本次假設，兩種組織估計總稅負相同。':`依本次假設，${soleTotal<companyTotal?'行號':'公司'}估計年度總稅負較少 ${money(Math.abs(soleTotal-companyTotal))}。組織選擇仍須考量責任、管理成本與實際分配政策。`;});
}
const flowData={company:[
 ['名稱及營業項目預查','約 2 個工作日','準備候選公司名稱及所營事業項目，向主管機關申請預查。',['先查名稱是否重複','確認營業項目與特殊許可','留意核准名稱保留期限']],
 ['銀行開立籌備戶','約 1 個工作日','持名稱預查核准資料及負責人證件，向銀行申請公司籌備處帳戶。',['各銀行要求不同，事前詢問','準備印章及身分證明','銀行審查可能延長時間']],
 ['繳入資本額','約 1 個工作日','各股東依約定出資繳足資本，保留匯款及帳戶交易資料。',['保留出資來源及存款證明','確認股東出資比例','避免不實或循環資金']],
 ['設立文件及資本額查核','約 1–2 個工作日','整理章程、股東及負責人資料、地址文件，並委由會計師查核資本額。',['本所不辦理簽證；資本額查核由會計師負責','確認地址使用權及土地建物用途','依公司型態準備必要決議文件']],
 ['公司登記與取得統編','約 3–5 個工作日','將設立文件送交主管機關，審核通過後取得公司登記及統一編號。',['確認管轄登記機關','補件可能延長審查','公司登記不等於已完成稅籍登記']],
 ['辦理稅籍及發票','約 3–5 個工作日','依營業情形辦理稅籍登記及確認發票使用、申報方式。',['國稅局可能要求補件或訪查','確認發票領用或電子發票程序','符合規定後開始營業']],
 ['銀行籌備戶轉正式戶','約 1 個工作日','備妥登記核准及銀行要求文件，辦理正式公司帳戶。',['事前確認銀行所需資料','完成後建立公私帳務區隔']],
 ['其他後續事項','依需求安排','按經營型態完成相關登記、投保及帳務管理。',['聘僱員工時依法辦理投保及勞退','進出口業務視需要辦理廠商登記','網路銷售資訊、許可及定期申報']]
],sole:[
 ['商業名稱及營業項目預查','約 1–3 個工作日','向主管機關申請商業名稱及營業項目預查。',['準備候選名稱','確認營業項目及是否須取得許可']],
 ['確認地址與出資資料','約 1–2 個工作日','確認營業地址使用權、出資方式及資本額。',['準備租約或地址使用證明','依資本額及規定準備資本證明','合夥應準備合夥契約']],
 ['商業設立登記與統編','約 3–5 個工作日','向商業所在地主管機關送件，取得登記核准及統一編號。',['準備負責人身分證明及設立文件','特殊業別須另確認許可','行號一般不需公司式會計師資本額查核']],
 ['稅籍登記及發票使用','約 3–5 個工作日','由國稅局確認營業稅課徵方式及是否使用統一發票。',['營業地址或實際經營可能須核實','小規模營業人適用方式依核定','發票及帳務管理依核定辦理']],
 ['銀行帳戶與收付款','依銀行作業','依營運需求及銀行規定開設商業往來帳戶。',['確認銀行開戶文件','建議分開個人及營業收支']],
 ['其他後續事項','依需求安排','依業態辦理投保、許可、進出口或網路銷售相關登記。',['定期整理憑證並依規定申報','聘僱人員依法辦理投保與勞退','定期確認登記事項是否有異動']]
]};
if($('flowApp')){let kind='company',active=0;const app=$('flowApp');const draw=()=>{const items=flowData[kind];$('flowSteps').innerHTML=items.map(([name,time],i)=>`<button class="flow-step" data-step="${i}" type="button" aria-pressed="${i===active}"><b>${i+1}</b><span>${name}<small>${time}</small></span></button>`).join('');const [name,time,desc,tips]=items[active];$('flowDetail').innerHTML=`<div class="eyebrow">STEP ${String(active+1).padStart(2,'0')} / ${items.length}</div><h3>${name}</h3><p>預估時間：${time}</p><h4>辦理內容</h4><p>${desc}</p><h4>文件與注意事項</h4><ul>${tips.map(t=>`<li>${t}</li>`).join('')}</ul>`;app.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{active=+b.dataset.step;draw();app.querySelector(`[data-step="${active}"]`).focus()})};app.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>{kind=b.dataset.kind;active=0;app.querySelectorAll('[data-kind]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()});draw()}
})();
