import{n as e}from"./pii.D9ba4XAi.js";document.querySelectorAll(`[data-prompt]`).forEach(t=>{let n=t.querySelector(`[data-filler]`),r=n.querySelector(`[data-out]`),i=n.querySelector(`[data-gate]`),a=n.querySelector(`[data-confirm]`),o=n.querySelector(`[data-copy]`),s=n.querySelector(`[data-download]`),c=n.querySelector(`[data-status]`),l=JSON.parse(t.querySelector(`[data-meta]`).textContent),u=l.template,d=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),f=()=>Object.fromEntries([...n.querySelectorAll(`[name]`)].map(e=>[e.name,e.value.trim()])),p=()=>u.replace(/\{\{([a-z_]+)\}\}/g,(e,t)=>f()[t]||`[${t}]`),m=!1;function h(){let t=p();r.value=t;let n=l.required.filter(e=>!f()[e]),c=e(t,a.checked);m=c.allowed&&n.length===0;let u=c.findings.length?`<ul>${c.findings.map(e=>`<li>${d(e.label)}: “${d(e.match)}”${e.blocking?` – <strong>phải xóa</strong>`:``}</li>`).join(``)}</ul>`:``;n.length?i.innerHTML=`<p class="note">Còn thiếu biến bắt buộc: ${n.join(`, `)}.</p>`:i.innerHTML=`<div class="${c.allowed?`ok-box`:`warn`}"><p><strong>${c.allowed?`Có thể sao chép.`:`Chưa sao chép được.`}</strong> ${d(c.reason)}</p>${u}</div>`,o.setAttribute(`aria-disabled`,String(!m)),s.setAttribute(`aria-disabled`,String(!m))}n.addEventListener(`input`,h),a.addEventListener(`change`,h),n.addEventListener(`reset`,()=>setTimeout(h)),n.querySelector(`[data-fill-example]`).addEventListener(`click`,()=>{n.querySelectorAll(`[name]`).forEach(e=>{e.value=e.dataset.example??``}),h()}),o.addEventListener(`click`,async()=>{if(!m)c.textContent=`Chưa sao chép: xử lý các mục được nêu ở trên trước.`;else try{await navigator.clipboard.writeText(r.value),c.textContent=`Đã sao chép câu lệnh. Dán vào công cụ AI được trường cho phép.`}catch{r.select(),c.textContent=`Trình duyệt chặn sao chép tự động. Câu lệnh đã được chọn, bấm Ctrl+C (Cmd+C).`}}),s.addEventListener(`click`,()=>{if(!m){c.textContent=`Chưa tải được: xử lý các mục được nêu ở trên trước.`;return}let e=`# ${l.title}

Mã: ${l.id} · phiên bản ${l.version}

## Câu lệnh

\`\`\`text
${r.value}
\`\`\`

## Kiểm chứng kết quả

${l.verify.map(e=>`- ${e}`).join(`
`)}

## Rào chắn

${l.safeguards.map(e=>`- ${e}`).join(`
`)}
`,t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([e],{type:`text/markdown;charset=utf-8`})),t.download=`${l.id}.md`,document.body.append(t),t.click(),t.remove(),c.textContent=`Đã tải ${l.id}.md.`}),h()});