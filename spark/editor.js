(()=>{
 const item=id=>document.getElementById(id),code=item('code-input'),out=item('output'),status=item('file-status');
 let name='Untitled.html',dirty=false,timer;
 function preview(){out.srcdoc=code.value;status.textContent=name+(dirty?' · Unsaved changes':'')}
 function replace(){return !dirty||window.confirm('Discard your unsaved changes?')}
 async function open(file){
   if(!file||!replace())return;
   try{code.value=await file.text();name=file.name;dirty=false;preview()}
   catch{status.textContent='This file could not be opened.'}
 }
 code.oninput=()=>{dirty=true;clearTimeout(timer);timer=setTimeout(preview,260)};
 item('new-file').onclick=()=>{if(replace()){name='Untitled.html';code.value='';dirty=false;preview();code.focus()}};
 item('open-file').onclick=()=>item('pick-file').click();
 item('pick-file').onchange=e=>{open(e.target.files[0]);e.target.value=''};
 item('open-folder').onclick=()=>item('pick-folder').click();
 item('pick-folder').onchange=e=>{
   const entries=item('folder-list');entries.replaceChildren();entries.hidden=false;
   for(const file of e.target.files){
     if(!/\.(html?|css|js|txt)$/i.test(file.name))continue;
     const b=document.createElement('button');b.type='button';b.textContent=file.webkitRelativePath||file.name;b.onclick=()=>open(file);entries.append(b)
   }
   if(!entries.children.length)entries.textContent='No HTML, CSS, JS or text files in this folder.';
   e.target.value='';
 };
 item('save-file').onclick=()=>{
   const filename=prompt('Download a copy as',name);if(!filename?.trim())return;
   const url=URL.createObjectURL(new Blob([code.value],{type:'text/plain;charset=utf-8'}));
   const a=document.createElement('a');a.href=url;a.download=filename.trim();a.click();
   setTimeout(()=>URL.revokeObjectURL(url),1500);name=a.download;dirty=false;status.textContent=name;
 };
 item('change-editor').onclick=e=>{e.currentTarget.textContent=code.classList.toggle('light')?'Dark editor':'Light editor'};
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
})();
