// The long example exposes a grid overflow that is invisible on a 16-day trip.
const assert = require("node:assert/strict");

async function inspect(width, lang) {
  const q = s => document.querySelector(s);
  const check = (ok, message) => { if (!ok) throw Error(width+" "+lang+" "+message); };
  const go = tab => switchTab(tab,null,{skipSave:true,skipScroll:true});
  const paint = () => new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
  setLanguage(lang);
  go("budget");
  await paint();
  check(innerWidth === width,"unexpected viewport "+innerWidth);
  const page = document.documentElement, chart = q(".chart-scroll");
  check(page.scrollWidth <= page.clientWidth, "document overflow");
  if (width < 400) check(chart.scrollWidth > chart.clientWidth, "chart should scroll independently");
  for (const [day, total] of [[2,138000],[22,188059]]) {
    q('[data-action="inspect-day"][data-day-num="'+day+'"]').click();
    const text = q("#dayBreakdown").textContent;
    check(text.includes(fmtJpy(total)) && text.includes(fmtJpy(132000)), "incorrect day breakdown "+day);
  }
  const select = q("#chartCategory");
  select.value = "stay";
  select.dispatchEvent(new Event("change",{bubbles:true}));
  check(document.querySelectorAll(".day-chart rect").length===22, "category isolation");
  check(document.activeElement===q("#chartCategory"), "chart filter lost focus");
  q("#chartCategory").value = "total";
  q("#chartCategory").dispatchEvent(new Event("change",{bubbles:true}));
  go("gourmet");
  await paint();
  const badges = [...document.querySelectorAll(".tabelog-badge")];
  check(badges.length>0,"missing ratings");
  for (const badge of badges) {
    const button = badge.previousElementSibling;
    check(button.matches("button") && button.getBoundingClientRect().right <= badge.getBoundingClientRect().left,
      "rating overlaps selection");
  }
  if (width < 400) {
    go("itinerary");
    openScheduleDayDetail(1);
    openPlanDetailModal(0,curData().days[0].timeSlots[0].id);
    q('[data-action="plan-edit"]').click();
    await paint();
    const panel = q("#planDetailModalContent");
    panel.scrollTop = panel.scrollHeight;
    const close = q(".plan-modal-close").getBoundingClientRect();
    check(panel.scrollWidth<=panel.clientWidth && close.top>=0 && close.bottom<=innerHeight,"plan editor bounds");
    q(".plan-modal-close").click();
    closeScheduleDayDetail();
  }
  go("overview");
  return true;
}

module.exports = async function checkLayout(page) {
  for (const width of [320,390,1440]) {
    const size = {width,height:844};
    page.enableDeviceEmulation({screenPosition:"desktop",screenSize:size,viewSize:size,deviceScaleFactor:1,scale:1});
    for (const lang of ["ja","en"]) {
      assert.equal(await page.executeJavaScript("("+inspect.toString()+")("+width+",'"+lang+"')"),true);
    }
  }
  page.disableDeviceEmulation();
};
