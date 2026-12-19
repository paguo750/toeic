/* ぱぐおとTOEIC 共通（コイン・ストリーク・今日のミッション） */
window.PugToeic = (function(){
  var K = {coin:'toeic_coin', streak:'toeic_streak', last:'toeic_last_day',
           mission:'toeic_mission', learned:'toeic_learned', starred:'toeic_starred',
           best:'toeic_best_band', history:'toeic_mock_history'};
  function get(k, d){ try{ var v = localStorage.getItem(k); return v===null? d : JSON.parse(v); }catch(e){ return d; } }
  function set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
  function today(){ var d=new Date(); return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate(); }
  function touchDay(){
    var t=today(), last=get(K.last,''), streak=get(K.streak,0);
    if(last!==t){
      var y=new Date(); y.setDate(y.getDate()-1);
      var ys=y.getFullYear()+'-'+(y.getMonth()+1)+'-'+y.getDate();
      streak = (last===ys)? streak+1 : 1;
      set(K.streak, streak); set(K.last, t);
      set(K.mission, {day:t, flips:0, learned:0, drill:0, done:false});
    }
    return streak;
  }
  function mission(){ touchDay(); return get(K.mission,{day:today(),flips:0,learned:0,drill:0,done:false}); }
  function bumpMission(field){
    var m=mission(); m[field]=(m[field]||0)+1;
    if(!m.done && m.flips>=10 && m.learned>=5){ m.done=true; addCoin(10,'今日のミッション達成'); }
    set(K.mission,m); return m;
  }
  function coin(){ return get(K.coin,0); }
  var toastTimer=null;
  function toast(msg){
    var el=document.getElementById('pug-toast');
    if(!el){ el=document.createElement('div'); el.id='pug-toast';
      el.style.cssText='position:fixed;left:50%;bottom:160px;transform:translateX(-50%);background:#8e1414;color:#fff;font-weight:800;border-radius:999px;padding:10px 20px;z-index:200;box-shadow:0 6px 20px rgba(0,0,0,.3);font-size:.95rem;max-width:92vw;text-align:center';
      document.body.appendChild(el); }
    el.textContent=msg; el.style.opacity='1';
    clearTimeout(toastTimer); toastTimer=setTimeout(function(){ el.style.opacity='0'; },2200);
    refreshCoin();
  }
  function addCoin(n, why){
    var c=coin()+n; set(K.coin,c);
    if(n>0) toast('🪙 +'+n+'コイン'+(why?'（'+why+'）':'')+'　合計 '+c);
    refreshCoin(); return c;
  }
  function spendCoin(n){
    if(coin()<n) return false;
    set(K.coin, coin()-n); refreshCoin(); return true;
  }
  function refreshCoin(){
    var els=document.querySelectorAll('[data-coin]'), c=coin();
    for(var i=0;i<els.length;i++) els[i].textContent=c;
    var st=document.querySelectorAll('[data-streak]');
    for(var j=0;j<st.length;j++) st[j].textContent=get(K.streak,0);
  }
  function learnedSet(){ return get(K.learned,{}); }
  function setLearned(uid, v){ var s=learnedSet(); if(v) s[uid]=1; else delete s[uid]; set(K.learned,s); }
  function starredSet(){ return get(K.starred,{}); }
  function setStarred(uid, v){ var s=starredSet(); if(v) s[uid]=1; else delete s[uid]; set(K.starred,s); }
  document.addEventListener('DOMContentLoaded', function(){ touchDay(); refreshCoin(); });
  return {get:get,set:set,coin:coin,addCoin:addCoin,spendCoin:spendCoin,toast:toast,
          touchDay:touchDay,mission:mission,bumpMission:bumpMission,refreshCoin:refreshCoin,
          learnedSet:learnedSet,setLearned:setLearned,starredSet:starredSet,setStarred:setStarred,
          keys:K};
})();
