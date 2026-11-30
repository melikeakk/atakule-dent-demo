// Her sabah çalışır (vercel.json → crons). Meta'da onaylı şablonlar gerekir.
//  REMINDER_TEMPLATE : yarınki randevular için hatırlatma      ({{1}} ad, {{2}} saat, {{3}} tedavi)
//  FOLLOWUP_TEMPLATE : dün tedavi olanlara takip + yorum linki ({{1}} ad, {{2}} tedavi, {{3}} Google yorum linki)
//  RECALL_TEMPLATE   : 6 ay önce kontrol/temizlik olanlara geri çağrı ({{1}} ad)
const google = require("../lib/google");
const wa = require("../lib/wa");
const S = require("../lib/slots");
const { CLINIC, TREATMENTS } = require("../lib/config");

const day = (offset) => S.ymd(new Date(S.nowIst().getTime() + offset * 864e5));
const firstName = (p) => (p.hasta_adi || "").split(" ")[0] || "Merhaba";
const recallNames = new Set(Object.values(TREATMENTS).filter((t) => t.recall).map((t) => t.name));

async function run(templateEnv, dateStr, filter, params) {
  const name = process.env[templateEnv];
  if (!name) return { atlandi: `${templateEnv} tanımlı değil` };
  const events = (await google.botEventsOn(dateStr)).filter((e) => e.extendedProperties?.private?.wa_id && filter(e));
  let sent = 0;
  for (const e of events) {
    if (await wa.template(e.extendedProperties.private.wa_id, name, params(e, e.extendedProperties.private))) sent++;
  }
  return { tarih: dateStr, randevu: events.length, gonderilen: sent };
}

module.exports = async (req, res) => {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).send("Yetkisiz");
  }
  const out = {};
  out.hatirlatma = await run("REMINDER_TEMPLATE", day(1), () => true,
    (e, p) => [firstName(p), (e.start?.dateTime || "").slice(11, 16), p.tedavi_adi || "diş"]);
  out.takip = await run("FOLLOWUP_TEMPLATE", day(-1), () => true,
    (e, p) => [firstName(p), p.tedavi_adi || "tedavi", CLINIC.reviewUrl || CLINIC.website]);
  out.kontrol = await run("RECALL_TEMPLATE", day(-182), (e) => recallNames.has(e.extendedProperties.private.tedavi_adi),
    (e, p) => [firstName(p)]);
  return res.status(200).json(out);
};
