// UTC seconds everywhere. Shanghai uses UTC+8 throughout the year.
export const offset=8*3600, day=86400
export const latitude=31.221, longitude=121.545
export const weatherUrl='https://api.open-meteo.com/v1/forecast?latitude=31.221&longitude=121.545&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FShanghai&forecast_days=2&timeformat=unixtime&wind_speed_unit=ms'
const clip=(v:number)=>Math.min(1,Math.max(0,v))
function smooth(v:number){const x=clip(v);return x*x*(3-2*x)}
export const midnight=(now:number)=>Math.floor((now+offset)/day)*day-offset
export function clockCN(now:number){
 const v=new Date((now+offset)*1000)
 return v.toISOString().slice(11,16)
}
type Sun={date:number,rise:number,set:number}
type Weather={observed:number,temp:number,code:number,cloud:number,rain:number,wind:number}
export type RecordSet={days:Sun[],weather:Weather,fetched:number}
const within=(n:any,a:number,b:number)=>Number.isFinite(n)&&n>=a&&n<=b
export function parseData(raw:any,now:number):RecordSet{
 const c=raw?.current,d=raw?.daily
 if(raw?.timezone!=='Asia/Shanghai'||raw?.utc_offset_seconds!==offset||!c||!Array.isArray(d?.time)||!Array.isArray(d.sunrise)||!Array.isArray(d.sunset))throw Error('Incorrect time zone or daylight table')
 if(!within(c.time,now-3600,now+300)||!within(c.temperature_2m,-60,65)||!Number.isInteger(c.weather_code)||!within(c.weather_code,0,99)||!within(c.cloud_cover,0,100)||!within(c.precipitation,0,500)||!within(c.wind_speed_10m,0,120))throw Error('Missing or outdated current weather')
 if(raw.current_units?.wind_speed_10m!=='m/s'||raw.current_units?.precipitation!=='mm'||raw.current_units?.temperature_2m!=='°C')throw Error('Unexpected weather units')
 const days=d.time.slice(0,2).map((date,i)=>({date,rise:d.sunrise[i],set:d.sunset[i]}))
 if(!days.length||days.some((s,i)=>s.date!==midnight(now)+i*day||!within(s.rise,s.date+4*3600,s.date+8*3600)||!within(s.set,s.date+16*3600,s.date+20*3600)))throw Error('Unexpected sunrise/sunset')
 return {fetched:now,days,weather:{observed:c.time,temp:c.temperature_2m,code:c.weather_code,cloud:c.cloud_cover,rain:c.precipitation,wind:c.wind_speed_10m}}
}
// Low-cost solar approximation for Pudong if no ephemeris is available at startup.
export function solar(now:number):Sun{
 const date=midnight(now),year=new Date((date+offset)*1000).getUTCFullYear()
 const yearStart=Date.UTC(year,0,1)/1000
 const r=Math.PI/180,a=2*Math.PI*(date+offset-yearStart)/(Date.UTC(year+1,0,1)/1000-yearStart)
 const {sin,cos,tan,acos}=Math
 const eq=229.18*(.000075+.001868*cos(a)-.032077*sin(a)-.014615*cos(2*a)-.040849*sin(2*a))
 const dec=.006918-.399912*cos(a)+.070257*sin(a)-.006758*cos(2*a)+.000907*sin(2*a)-.002697*cos(3*a)+.00148*sin(3*a)
 const half=acos(cos(90.833*r)/(cos(latitude*r)*cos(dec))-tan(latitude*r)*tan(dec))/r*240
 const noon=date+offset+(720-4*longitude-eq)*60
 return {date,rise:Math.round(noon-half),set:Math.round(noon+half)}
}
export function weatherName(c:number){
 if(c===0)return '晴'
 if(c===1)return '少云'
 if(c===2)return '多云'
 if(c===3)return '阴'
 if(c===45||c===48)return '雾'
 if(c>=95)return '雷雨'
 if(c===85||c===86)return '阵雪'
 if(c>=80&&c<=82)return '阵雨'
 if(c>=71&&c<=77)return '雪'
 if([56,57,66,67].includes(c))return '冻雨'
 if(c>=51&&c<=55)return '毛毛雨'
 if(c===61||c===63||c===65)return c===61?'小雨':c===63?'中雨':'大雨'
 return '天气变化中'
}
export function sceneSky(now:number,data:RecordSet|null,failed=false){
 const info=data?.days.find(s=>s.date===midnight(now))
 const {rise,set}=info||solar(now)
 // The ambient blue hour extends past the sun's visible arc. Transitions are continuous.
 const morning=now<(rise+set)/2
 const minutes=(morning?now-rise:set-now)/60
 const night=1-smooth((minutes+38)/48),sun=smooth((minutes+5)/70)
 const twilight=(1-night)*(1-sun),daylight=(1-night)*sun
 const mix=[daylight,morning?0:twilight,night,morning?twilight:0]
 const height=clip(Math.sin(Math.PI*clip((now-rise)/(set-rise))))
 const x=clip((now-rise)/(set-rise))
 const age=data?now-data.weather.observed:Infinity
 const w=data&&age>=-300&&age<=7200?data.weather:null
 const status=!w?'offline':failed||age>2100||now-data.fetched>1500?'cached':'fresh'
 const code=w?.code??-1
 const snow=(code>=71&&code<=77)||code===85||code===86
 const wet=(code>=51&&code<=67)||(code>=80&&code<=82)||code>=95
 const rain=w?clip(Math.sqrt(w.rain/1.65)+(wet?.19:snow?.1:0)):0
 const cloud=w?clip(w.cloud/100):0
 const wind=w?clip(w.wind/12):0
 const fog=code===45||code===48?1:snow?.47:0
 const name=w?weatherName(code):null
 const stage=night>.56?'夜间':twilight>.32?(morning?'晨曦':'暮色'):'白天'
 return {now,location:'上海 · 浦东',zone:'Asia/Shanghai',rise,set,estimated:!info,mix,stage,height,x,
  status,weather:w?{...w,name}:null,cloud,wind,rain,fog,
  rest:clip(night+.27*twilight+.11*cloud+.065*rain)}
}
