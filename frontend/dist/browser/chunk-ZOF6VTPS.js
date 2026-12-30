var a=`${Array.from({length:24},(r,t)=>{let o=t*Math.PI/12,n=t%2?20:23;return`${t?"L":"M"}${(24+n*Math.cos(o)).toFixed(1)} ${(24+n*Math.sin(o)).toFixed(1)}`}).join("")}Z`;export{a};
