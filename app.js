const $=id=>document.getElementById(id);
$("year").textContent=new Date().getFullYear();
const modal=$("loginModal"),dashboard=$("dashboard");
let phone="",range="daily";
function openLogin(){modal.hidden=false;$("loginError").textContent="";$("phoneStep").hidden=false;$("otpStep").hidden=true;setTimeout(()=>$("phone").focus(),50)}
function closeLogin(){modal.hidden=true}
["openLogin","heroLogin","promoLogin"].forEach(id=>$(id).addEventListener("click",openLogin));
$("closeLogin").addEventListener("click",closeLogin);
modal.addEventListener("click",e=>{if(e.target===modal)closeLogin()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLogin()});
$("sendOtp").addEventListener("click",()=>{
  const n=$("phone").value.replace(/\D/g,"");
  if(!/^[6-9]\d{9}$/.test(n)){ $("loginError").textContent="Please enter a valid 10-digit Indian mobile number.";return}
  phone=n;$("phonePreview").textContent="+91 "+n;$("phoneStep").hidden=true;$("otpStep").hidden=false;$("loginError").textContent="";$("otp").focus();
});
$("backPhone").addEventListener("click",()=>{$("otpStep").hidden=true;$("phoneStep").hidden=false;$("loginError").textContent=""});
$("verifyOtp").addEventListener("click",()=>{
  if($("otp").value.trim()!=="123456"){$("loginError").textContent="Incorrect demo OTP. Please use 123456.";return}
  closeLogin();dashboard.hidden=false;document.querySelector("main").hidden=true;document.querySelector("footer").hidden=true;
  $("clientName").textContent="Client";window.scrollTo({top:0,behavior:"smooth"});renderReport(range);
});
$("logout").addEventListener("click",()=>{dashboard.hidden=true;document.querySelector("main").hidden=false;document.querySelector("footer").hidden=false;window.scrollTo({top:0,behavior:"smooth"})});
const sample={
 daily:{reach:"1,240",lead:"38",call:"21",visit:"462",reachGrowth:"12.4%",leadGrowth:"8.2%",callGrowth:"6.1%",visitGrowth:"15.8%",bars:[35,48,43,61,56,74,92]},
 weekly:{reach:"8,640",lead:"246",call:"138",visit:"2,980",reachGrowth:"16.2%",leadGrowth:"11.7%",callGrowth:"9.4%",visitGrowth:"18.3%",bars:[45,52,61,58,73,81,96]},
 monthly:{reach:"24,800",lead:"1,026",call:"584",visit:"10,420",reachGrowth:"18.6%",leadGrowth:"14.2%",callGrowth:"10.8%",visitGrowth:"21.5%",bars:[40,47,55,63,72,86,100]}
};
function renderReport(r){
 range=r;const d=sample[r];
 ["reach","lead","call","visit"].forEach(k=>$(k+"Val").textContent=d[k]);
 ["reach","lead","call","visit"].forEach(k=>$(k+"Growth").textContent=d[k+"Growth"]);
 document.querySelectorAll("[data-range]").forEach(b=>b.classList.toggle("active",b.dataset.range===r));
 $("reportDate").textContent=r==="daily"?"Today · sample report":r==="weekly"?"Last 7 days · sample report":"This month · sample report";
 $("chartBars").innerHTML=d.bars.map((v,i)=>`<div class="bar-group"><div class="bar" style="height:${Math.max(8,v-15)}%"></div><div class="bar orange" style="height:${Math.max(5,v/3)}%"></div></div>`).join("");
}
document.querySelectorAll("[data-range]").forEach(b=>b.addEventListener("click",()=>renderReport(b.dataset.range)));
renderReport("daily");

/*
PRODUCTION INTEGRATION NOTES:
1) Replace the demo OTP handler with a backend endpoint that sends/verifies SMS OTP
   (e.g. Firebase Phone Auth or your chosen SMS provider). Never trust client-only OTP.
2) After verification, backend should issue a secure session and return client identity.
3) Backend reads Google Sheets using service-account credentials stored server-side.
   Recommended sheet columns: client_phone, date, reach, enquiries, calls, profile_visits,
   google_maps_pct, whatsapp_pct, website_pct.
4) API example: GET /api/client/report?period=daily
   Backend must derive the client phone from the authenticated session, not a phone
   number supplied by the browser. Return only rows belonging to that client.
5) Do not publish a private client sheet as CSV or put Google API credentials in this JS.
*/
