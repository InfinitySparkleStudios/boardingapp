/* ISS Boarding App – shared settings and helpers (client app + boarder back office) */
window.APP = {
  supabase: { url: "https://pcqesuofckmwmvvgyyjz.supabase.co", key: "sb_publishable_Z-zonupMLtf3vQHUvnDgnQ_0fnOQn3U" },
  name: "ISS Boarding App",
  maker: "Infinity Sparkle Studios",
  support: "https://wa.me/27790400809"
};
/* Country → currency, dialling code, locale, time zone, weight unit (ISO 3166 / ISO 4217 / E.164 / BCP 47 / IANA) */
window.COUNTRIES = [
 ["ZA","South Africa","ZAR","27","en-ZA","Africa/Johannesburg","kg"],["NA","Namibia","NAD","264","en-NA","Africa/Windhoek","kg"],
 ["BW","Botswana","BWP","267","en-BW","Africa/Gaborone","kg"],["ZW","Zimbabwe","USD","263","en-ZW","Africa/Harare","kg"],
 ["ZM","Zambia","ZMW","260","en-ZM","Africa/Lusaka","kg"],["MZ","Mozambique","MZN","258","pt-MZ","Africa/Maputo","kg"],
 ["KE","Kenya","KES","254","en-KE","Africa/Nairobi","kg"],["NG","Nigeria","NGN","234","en-NG","Africa/Lagos","kg"],
 ["MU","Mauritius","MUR","230","en-MU","Indian/Mauritius","kg"],["EG","Egypt","EGP","20","en-EG","Africa/Cairo","kg"],
 ["GB","United Kingdom","GBP","44","en-GB","Europe/London","kg"],["IE","Ireland","EUR","353","en-IE","Europe/Dublin","kg"],
 ["DE","Germany","EUR","49","de-DE","Europe/Berlin","kg"],["AT","Austria","EUR","43","de-AT","Europe/Vienna","kg"],
 ["CH","Switzerland","CHF","41","de-CH","Europe/Zurich","kg"],["FR","France","EUR","33","fr-FR","Europe/Paris","kg"],
 ["BE","Belgium","EUR","32","nl-BE","Europe/Brussels","kg"],["NL","Netherlands","EUR","31","nl-NL","Europe/Amsterdam","kg"],
 ["LU","Luxembourg","EUR","352","fr-LU","Europe/Luxembourg","kg"],["ES","Spain","EUR","34","es-ES","Europe/Madrid","kg"],
 ["PT","Portugal","EUR","351","pt-PT","Europe/Lisbon","kg"],["IT","Italy","EUR","39","it-IT","Europe/Rome","kg"],
 ["GR","Greece","EUR","30","el-GR","Europe/Athens","kg"],["CY","Cyprus","EUR","357","en-CY","Asia/Nicosia","kg"],
 ["MT","Malta","EUR","356","en-MT","Europe/Malta","kg"],["SE","Sweden","SEK","46","sv-SE","Europe/Stockholm","kg"],
 ["NO","Norway","NOK","47","nb-NO","Europe/Oslo","kg"],["DK","Denmark","DKK","45","da-DK","Europe/Copenhagen","kg"],
 ["FI","Finland","EUR","358","fi-FI","Europe/Helsinki","kg"],["PL","Poland","PLN","48","pl-PL","Europe/Warsaw","kg"],
 ["CZ","Czechia","CZK","420","cs-CZ","Europe/Prague","kg"],["HU","Hungary","HUF","36","hu-HU","Europe/Budapest","kg"],
 ["RO","Romania","RON","40","ro-RO","Europe/Bucharest","kg"],["HR","Croatia","EUR","385","hr-HR","Europe/Zagreb","kg"],
 ["US","United States","USD","1","en-US","America/New_York","lb"],["CA","Canada","CAD","1","en-CA","America/Toronto","kg"],
 ["MX","Mexico","MXN","52","es-MX","America/Mexico_City","kg"],["BR","Brazil","BRL","55","pt-BR","America/Sao_Paulo","kg"],
 ["AR","Argentina","ARS","54","es-AR","America/Argentina/Buenos_Aires","kg"],["CL","Chile","CLP","56","es-CL","America/Santiago","kg"],
 ["AU","Australia","AUD","61","en-AU","Australia/Sydney","kg"],["NZ","New Zealand","NZD","64","en-NZ","Pacific/Auckland","kg"],
 ["AE","United Arab Emirates","AED","971","en-AE","Asia/Dubai","kg"],["SA","Saudi Arabia","SAR","966","en-SA","Asia/Riyadh","kg"],
 ["IL","Israel","ILS","972","en-IL","Asia/Jerusalem","kg"],["IN","India","INR","91","en-IN","Asia/Kolkata","kg"],
 ["SG","Singapore","SGD","65","en-SG","Asia/Singapore","kg"],["MY","Malaysia","MYR","60","en-MY","Asia/Kuala_Lumpur","kg"],
 ["HK","Hong Kong","HKD","852","zh-HK","Asia/Hong_Kong","kg"],["CN","China","CNY","86","zh-CN","Asia/Shanghai","kg"],
 ["TW","Taiwan","TWD","886","zh-TW","Asia/Taipei","kg"],["JP","Japan","JPY","81","ja-JP","Asia/Tokyo","kg"],
 ["KR","South Korea","KRW","82","ko-KR","Asia/Seoul","kg"],["TH","Thailand","THB","66","th-TH","Asia/Bangkok","kg"],
 ["PH","Philippines","PHP","63","en-PH","Asia/Manila","kg"],["ID","Indonesia","IDR","62","id-ID","Asia/Jakarta","kg"]
].map(r=>({code:r[0],name:r[1],currency:r[2],dial:r[3],locale:r[4],tz:r[5],unit:r[6]}));

window.money = (n, cur, loc) => { try { return new Intl.NumberFormat(loc||undefined,{style:"currency",currency:cur||"ZAR"}).format(Number(n)||0); } catch(e){ return (cur||"")+" "+(Number(n)||0).toFixed(2); } };
window.fmtDate = (s, loc, opt) => { if(!s) return ""; const d=new Date(String(s).slice(0,10)+"T00:00:00Z"); return isNaN(d)?String(s):d.toLocaleDateString(loc||undefined,Object.assign({day:"numeric",month:"short",year:"numeric",timeZone:"UTC"},opt||{})); };
window.esc = t => String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.waDigits = (p, dial) => { let s=String(p||"").trim(), d=s.replace(/\D/g,""); if(!d) return ""; if(/^(\+|00)/.test(s)) return d.replace(/^00/,""); if(d.startsWith("0")&&dial) return dial+d.slice(1); return d; };
window.applyColors = (brand, accent) => {
  const r=document.documentElement.style;
  if(/^#[0-9a-f]{6}$/i.test(brand||"")) { r.setProperty("--brand",brand); }
  if(/^#[0-9a-f]{6}$/i.test(accent||"")) { r.setProperty("--honey",accent); }
};
