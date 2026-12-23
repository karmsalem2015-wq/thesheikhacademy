type Point=[number,number];
type Shape=Record<string,unknown>;
const value=(k:unknown)=>({a:0,k});
const green=[.02,.19,.14,1], ivory=[1,.97,.8,1], bronze=[.62,.31,.065,1], mint=[.13,.44,.32,1];

function keys(...frames:number[][]) {
  return {a:1,k:frames.map((s,i)=>({t:Math.round(i*80/(frames.length-1)),s,i:{x:[.36],y:[1]},o:{x:[.64],y:[0]}}))};
}
function path(closed:boolean,...v:Point[]){
  return {ty:"sh",ks:value({v,i:v.map(()=>[0,0]),o:v.map(()=>[0,0]),c:closed})};
}
const line=(...p:Point[])=>path(false,...p);
const polygon=(...p:Point[])=>path(true,...p);
const oval=(x:number,y:number,w:number,h=w)=>({ty:"el",d:1,p:value([x,y]),s:value([w,h])});
const rect=(x:number,y:number,w:number,h:number,r:number)=>({ty:"rc",p:value([x,y]),s:value([w,h]),r:value(r)});
const stroke=(width:number,c=ivory)=>({ty:"st",lc:2,lj:2,c:value(c),o:value(100),w:value(width)});
const fill=(c:number[])=>({ty:"fl",c:value(c),o:value(100),r:1});
function gold(start:Point=[12,10],end:Point=[57,64]){
  return {ty:"gf",o:value(100),t:1,r:1,s:value(start),e:value(end),g:{p:5,k:value([
    0,.94,.61,.14, .24,1,.94,.67, .49,1,.77,.3, .74,.84,.47,.07, 1,1,.87,.45
  ])}};
}
function layer(shapes:Shape[],pivot:Point=[36,36],r:Shape=value(0),s:Shape=value([100,100,100])){
  return {ty:4,ip:0,op:114,st:0,sr:1,ddd:0,ks:{a:value([...pivot,0]),p:value([...pivot,0]),r,s,o:value(100)},shapes};
}
function cap(){
  return [
    layer([oval(36,26,7,4),fill(green)]),
    layer([line([36,26],[59,33]),stroke(2,green)]),
    layer([oval(59,46,5),polygon([59,46],[62,56],[56,56]),gold([56,44],[62,53])],[59,33],keys([0],[-14],[14],[-7],[3],[0])),
    layer([line([59,33],[59,46]),stroke(2)],[59,33],keys([0],[-14],[14],[-7],[3],[0])),
    layer([polygon([3,26],[36,11],[69,26],[36,41]),stroke(1.1),gold([9,15],[62,35])]),
    layer([polygon([3,26],[36,41],[69,26],[69,30],[36,45],[3,30]),fill(bronze)]),
    layer([line([16,49],[27,55],[36,56],[45,55],[54,49]),stroke(1.6)]),
    layer([polygon([15,39],[36,48],[55,39],[55,52],[45,58],[36,60],[26,58],[15,52]),gold([15,40],[53,53])])
  ];
}
function screen(){
  return [
    layer([polygon([31,22],[31,40],[46,31]),gold([31,22],[44,41])],[37,31],value(0),keys([100,100,100],[123,123,100],[96,96,100],[109,109,100],[100,100,100])),
    layer([rect(36,31,48,29,3),fill(green)]),
    layer([rect(36,33,58,42,6),stroke(1.2),gold()]),
    layer([rect(36,59,29,4,2),rect(36,55,11,9,1),gold([21,58],[51,61])]),
  ];
}
function schedule(){
  return [
    layer([oval(50,49,4),fill(green)]),
    layer([line([50,49],[50,39]),stroke(2.6,green)],[50,49],keys([0],[180],[360])),
    layer([line([50,49],[56,52]),stroke(3,green)],[50,49],keys([0],[30])),
    layer([oval(50,49,32),stroke(2.5,green),gold([39,37],[60,62])]),
    layer([rect(20,15,5,14,2.5),rect(45,15,5,14,2.5),stroke(1.6,green),fill(ivory)]),
    layer([rect(22,34,6,5,1),rect(33,34,6,5,1),rect(22,44,6,5,1),fill(ivory)]),
    layer([rect(32,39,42,28,3),fill(green)]),
    layer([rect(32,35,51,45,7),gold()]),
  ];
}
function globe(){
  return [
    layer([polygon([56,5],[58,13],[66,15],[58,17],[56,25],[54,17],[46,15],[54,13]),stroke(1.5,green),fill(ivory)],[56,15],keys([0],[45],[90]),keys([95,95,100],[120,120,100],[95,95,100])),
    layer([oval(35,36,24,48),stroke(2.5,green)],[35,36],value(0),keys([100,100,100],[18,100,100],[100,100,100])),
    layer([line([10,36],[60,36]),line([15,21],[27,24],[43,24],[55,21]),line([15,51],[27,48],[43,48],[55,51]),stroke(2.6,green)]),
    layer([oval(35,36,49),gold()]),
    layer([oval(35,36,58),stroke(1.5,ivory),fill(mint)])
  ];
}
export function iconData(index:number){
  const layers=[cap,screen,schedule,globe][index]();
  return {v:"5.12.2",fr:30,ip:0,op:114,w:72,h:72,assets:[],layers:layers.map((layer,i)=>({...layer,ind:i+1}))};
}
