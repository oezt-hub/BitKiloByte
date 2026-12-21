module.exports = `(()=>{ const st={}; window.API={ LMSInitialize:()=> 'true', LMSFinish:()=> 'true', LMSCommit:()=>'true',
  LMSGetValue:k=> (k in st ? st[k] : (k==='cmi.core.student_name' ? 'Muster, Lea' : k==='cmi.core.student_id' ? '3' : k==='cmi.core.lesson_status' ? 'not attempted' : '')),
  LMSSetValue:(k,v)=>{ st[k]=String(v); return 'true'}, LMSGetLastError:()=> '0', LMSGetErrorString:()=> '', LMSGetDiagnostic:()=> '' };
 window.__st=st; })();`;
