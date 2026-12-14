(function(){
  const C = window.AIPRO;
  window.sb = supabase.createClient(C.SUPABASE_URL, C.SUPABASE_KEY, {auth:{persistSession:true,autoRefreshToken:true}});
  window.$ = (s,r=document)=>r.querySelector(s);
  window.$$ = (s,r=document)=>[...r.querySelectorAll(s)];
  window.esc = s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.MON=['','Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
  window.fmtTL = n=>Number(n).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' ₺';
  window.fmtDate = d=>{ if(!d) return '-'; const x=new Date(d); return isNaN(x)?'-':x.toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}); };
  window.fmtDT = d=>{ if(!d) return '-'; const x=new Date(d); return isNaN(x)?'-':x.toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}); };
  window.toast = t=>{ const e=document.createElement('div'); e.className='toast'; e.textContent=t; document.body.appendChild(e); setTimeout(()=>e.remove(),2600); };
  window.hata = e=>{ const m=(e&&e.message)||String(e); if(/duplicate key/i.test(m)) return 'Bekleyen bir başvurun zaten var.'; if(/row-level security|permission denied|yetkisiz/i.test(m)) return 'Hesabın henüz tam açılmamış olabilir. AI Pro onay verdiyse çıkış yapıp tekrar giriş yap. Yine olmazsa bize yaz, hemen açarız.'; if(/Invalid login/i.test(m)) return 'E-posta ya da şifre hatalı.'; if(/already registered|User already/i.test(m)) return 'Bu e-posta ile zaten bir hesap var. Giriş yapmayı dene.'; if(/Password should be/i.test(m)) return 'Şifre en az 8 karakter olmalı.'; if(/Email not confirmed/i.test(m)) return 'E-postanı henüz doğrulamadın. Gelen kutundaki bağlantıya tıkla.'; if(/rate limit/i.test(m)) return 'Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene.'; return 'Bir sorun oldu: '+m; };
  window.pwToggle = root=>{ $$('.pw',root).forEach(w=>{ const i=$('input',w), b=$('button',w); b.onclick=()=>{ const g=i.type==='password'; i.type=g?'text':'password'; b.textContent=g?'Gizle':'Göster'; }; }); };
  window.getSession = async()=>{ const {data}=await sb.auth.getSession(); return data.session; };
  window.getProfile = async(uid)=>{ const {data,error}=await sb.from('profiles').select('*').eq('id',uid).single(); if(error) throw error; return data; };
  window.hedef = async()=>{ try{ const s=await getSession(); if(!s) return 'giris.html'; const p=await getProfile(s.user.id); return 'panel.html'; }catch(e){ return 'panel.html'; } };
  window.cikis = async()=>{ await sb.auth.signOut(); location.href='giris.html'; };
  window.ayarlar = async()=>{ const {data}=await sb.from('ayarlar').select('anahtar,deger'); const o={}; (data||[]).forEach(r=>o[r.anahtar]=r.deger); return o; };
})();
