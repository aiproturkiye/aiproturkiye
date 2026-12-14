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

/* Şifre yenileme bağlantısından gelen kişiye "Yeni şifre belirle" penceresini her sayfada göster */
(function(){
  window.sifreBelirle = function(recovery){
    if(document.getElementById('sifRec')) return;
    const ov=document.createElement('div'); ov.id='sifRec';
    ov.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(8,10,24,.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Montserrat,system-ui,sans-serif';
    ov.innerHTML='<form style="background:#fff;color:#22252b;max-width:420px;width:100%;border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 60px rgba(0,0,0,.4)"><h2 style="margin:0;font-size:22px">Yeni şifre belirle</h2><p style="margin:0;color:#5b6270;font-size:14px">'+(recovery?'Bağlantı doğrulandı. Yeni şifreni yaz, Kaydet\'e bas.':'Yeni şifreni yaz.')+'</p><div style="position:relative"><input id="srP" type="password" minlength="8" required autocomplete="new-password" placeholder="Yeni şifre (en az 8 karakter)" style="width:100%;box-sizing:border-box;padding:13px 70px 13px 14px;border:2px solid #d5d9e0;border-radius:12px;font-size:16px"><button type="button" id="srG" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;font-weight:700;color:#3d6cf0;padding:8px;cursor:pointer">Göster</button></div><button type="submit" style="border:0;border-radius:12px;padding:13px;font-weight:800;font-size:16px;background:#1f9d6b;color:#fff;cursor:pointer">Kaydet</button><p id="srM" style="margin:0;font-size:14px;color:#5b6270"></p></form>';
    document.body.appendChild(ov);
    const g=ov.querySelector('#srG'), i=ov.querySelector('#srP'), m=ov.querySelector('#srM');
    g.onclick=()=>{ const a=i.type==='password'; i.type=a?'text':'password'; g.textContent=a?'Gizle':'Göster'; };
    ov.querySelector('form').onsubmit=async e=>{ e.preventDefault(); if(i.value.length<8){ m.textContent='Şifre en az 8 karakter olmalı.'; return; } m.textContent='Kaydediliyor...';
      const {error}=await sb.auth.updateUser({password:i.value});
      if(error){ m.style.color='#b3261e'; m.textContent=hata(error); return; }
      m.style.color='#1f7a52'; m.textContent='Şifren değişti. Yönlendiriliyorsun...';
      setTimeout(()=>{ try{ history.replaceState(null,'',location.pathname+location.search); }catch(_){} location.href=(/yonetici|yonetim/.test(location.pathname)?'panel.html#y_ozet':'panel.html'); },900); };
  };
  try{ sb.auth.onAuthStateChange((ev)=>{ if(ev==='PASSWORD_RECOVERY') setTimeout(()=>window.sifreBelirle(true),60); }); }catch(_){}
  try{ if(/type=recovery/.test(location.hash)) setTimeout(()=>window.sifreBelirle(true),1200); }catch(_){}
})();
