import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
const block=source.split('/* MATH-START */')[1].split('/* MATH-END */')[0];
const ctx=vm.createContext({Date,Math});
vm.runInContext(block+';globalThis.api={timeParts,decimalTime,solarPosition,orientation,shadowVector,hourBearing,decimalCalendar}',ctx);
const {timeParts,decimalTime,solarPosition,orientation,shadowVector,hourBearing,decimalCalendar}=ctx.api;
function near(a,b,t=0.001){assert.ok(Math.abs(a-b)<t,`${a} vs ${b}`);}
assert.equal(decimalTime(0),'00:00:00');assert.equal(decimalTime(12),'05:00:00');assert.equal(decimalTime(18),'07:50:00');assert.equal(decimalTime(23.99999),'09:99:99');
const midday=timeParts(new Date(2026,11,10,12));near(midday.hour,12);near(midday.day,.5);near(midday.remainingDay,43200);
const rollover=timeParts(new Date(2026,11,10,23,59,59,900));assert.ok(rollover.day>.9999);near(rollover.remainingDay,.1);
const winter=solarPosition(new Date('2026-12-21T12:00:00Z'),47.3769,0);
near(winter.alt,19.2,.6);near(winter.az,180,2);near(winter.solarHour,12,.1);
const summer=solarPosition(new Date('2026-06-21T12:00:00Z'),47.3769,0);
near(summer.alt,66.1,.6);near(summer.az,180,2);
const south=solarPosition(new Date('2026-12-21T12:00:00Z'),-35,0);near(south.alt,78.4,.6);assert.ok(south.az<5||south.az>355,'sun north at southern summer noon');
assert.equal(orientation(47).pole,0);assert.equal(orientation(47).equator,180);assert.equal(orientation(-35).pole,180);assert.equal(orientation(-35).equator,0);assert.equal(orientation(0).vertical,true);
const n=shadowVector(47,30,180),s=shadowVector(-35,30,0);assert.ok(n.north>0&&s.north<0);near(n.east,0);near(s.east,0);
assert.equal(shadowVector(47,-3,180),null);
assert.equal(hourBearing(47,12),0);assert.equal(hourBearing(-35,12),180);assert.ok(hourBearing(47,9)>270);assert.ok(hourBearing(-35,9)>180);
for(const lat of [-90,-35,0,47,90])for(const lon of [-180,0,180]){const x=solarPosition(new Date('2026-12-21T00:00:00Z'),lat,lon);assert.ok(Number.isFinite(x.alt)&&x.alt>=-90&&x.alt<=90&&x.az>=0&&x.az<360);}
for(const lat of [-35,47])for(const hour of [6,9,12,15,18]){
  const sun=solarPosition(new Date(Date.UTC(2026,2,20,hour)),lat,0);if(sun.alt>0){const sh=shadowVector(lat,sun.alt,sun.az);const actual=(Math.atan2(sh.east,sh.north)*180/Math.PI+360)%360;const expected=hourBearing(lat,sun.solarHour);near(((actual-expected+540)%360)-180,0,.0001);}
}
const c1=decimalCalendar(new Date(2026,11,11,22,57));assert.deepEqual([c1.year,c1.month,c1.week,c1.day,c1.extra],[2026,10,4,5,0]);
const c2=decimalCalendar(new Date(2026,11,21,0,0));assert.deepEqual([c2.year,c2.month,c2.week,c2.day,c2.dayOfYear],[2027,1,1,1,1]);
const c3=decimalCalendar(new Date(2026,11,20,23,59));assert.deepEqual([c3.year,c3.extra,c3.extraTotal],[2026,5,5]);
const c4=decimalCalendar(new Date(2028,11,20,12));assert.deepEqual([c4.extra,c4.extraTotal,c4.length],[6,6,366]);
const c5=decimalCalendar(new Date(2027,5,1));assert.deepEqual([c5.month,c5.week,c5.day],[5,3,1]);
console.log('OK: Dezimalkalender, Dezimalzeit, Tageswechsel, Sommer/Winter-Sonnenstand, Nord/Süd, Schatten/solare Stundenlinien, Pole');
