(function(root){
'use strict';
const finite=n=>typeof n==='number'&&Number.isFinite(n);
const fmt=(n,d=1)=>Number(n.toFixed(d)).toString();
const MAX_PHOTO=2500000;
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const clone=v=>JSON.parse(JSON.stringify(v));
const text=(v,max=10000)=>typeof v==='string'?v.slice(0,max):'';
const validPhoto=x=>typeof x==='string'&&x.length<=MAX_PHOTO&&/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x);
const photos=v=>Array.isArray(v)?v.filter(validPhoto).slice(0,20):[];
function normalize(raw){
 if(!raw||typeof raw!=='object'||!text(raw.title,200).trim())throw Error('Recipe needs a title.');
 const q=raw.quantity||{};
 if(![q.base,q.min,q.max,q.step].every(finite)||q.base<=0||q.min<=0||q.max<q.min||q.step<=0||q.base<q.min||q.base>q.max||q.max>1e7||q.step<.001)throw Error('Invalid quantity range.');
 if(!Array.isArray(raw.ingredients)||!raw.ingredients.length||raw.ingredients.length>200)throw Error('Recipe needs 1–200 ingredients.');
 if(!Array.isArray(raw.steps)||!raw.steps.length||raw.steps.length>100)throw Error('Recipe needs 1–100 steps.');
 const ingredients=raw.ingredients.map(i=>{
 if(!i||!text(i.name,300).trim()||!(finite(i.amount)&&i.amount>=0&&i.amount<=1e7||typeof i.amount==='string'&&i.amount.trim()))throw Error('Invalid ingredient.');
 const row={name:text(i.name,300),amount:finite(i.amount)?i.amount:text(i.amount,300),unit:text(i.unit,40),fixed:i.fixed===true,group:text(i.group,100)};
 if(finite(i.round)&&i.round>0)row.round=i.round;
 if(finite(i.rangeMax)&&i.rangeMax>=i.amount)row.rangeMax=i.rangeMax;
 if(i.variants&&typeof i.variants==='object')row.variants=Object.fromEntries(Object.entries(i.variants).filter(([k,v])=>finite(v)&&v>=0));
 if(i.hideWhen&&typeof i.hideWhen==='object')row.hideWhen=Object.fromEntries(Object.entries(i.hideWhen).filter(([k,v])=>typeof v==='string'));
 return row;
 });
 const steps=raw.steps.map(s=>{const obj=typeof s==='string'?{text:s}:s;if(!obj||!text(obj.text).trim())throw Error('Each step needs instructions.');return {text:text(obj.text),photos:photos(obj.photos)}});
 const options=(Array.isArray(raw.options)?raw.options:[]).slice(0,10).filter(o=>o&&typeof o.id==='string'&&o.choices&&typeof o.choices==='object').map(o=>({id:text(o.id,50),label:text(o.label,100),default:text(o.default,50),choices:Object.fromEntries(Object.entries(o.choices).filter(([k,v])=>typeof v==='string').map(([k,v])=>[k,text(v,100)])),stepVariants:o.stepVariants&&typeof o.stepVariants==='object'?o.stepVariants:{}}));
 const source=/^https?:\/\//i.test(raw.source||'')?text(raw.source,1000):'';
 return {id:typeof raw.id==='string'&&/^[a-zA-Z0-9_-]{1,100}$/.test(raw.id)?raw.id:uid(),title:text(raw.title,200).trim(),category:text(raw.category,80)||'Other',description:text(raw.description,500),quantity:{base:q.base,min:q.min,max:q.max,step:q.step,unit:text(q.unit,40)||'servings',initial:finite(q.initial)?Math.max(q.min,Math.min(q.max,q.initial)):q.base},ingredients,steps,options,source,original:typeof raw.original==='string'&&/^originals\/[a-z-]+\.html$/.test(raw.original)?raw.original:'',notes:text(raw.notes),personalNotes:text(raw.personalNotes),favourite:raw.favourite===true,cover:photos(raw.cover),ingredientPhotos:photos(raw.ingredientPhotos)};
}
function amount(row,r,n,opts={}){
 if(row.hideWhen&&Object.entries(row.hideWhen).some(([k,v])=>opts[k]===v))return null;
 if(typeof row.amount==='string')return row.amount;
 let a=row.amount;for(const [k,v] of Object.entries(opts)){const key=k+':'+v;if(row.variants&&Object.hasOwn(row.variants,key))a=row.variants[key]}
 const f=row.fixed?1:n/r.quantity.base;let value=a*f;
 if(row.round)value=Math.round(value/row.round)*row.round;
 if(finite(row.rangeMax)){const lo=Math.max(1,Math.round(value)),hi=Math.max(lo,Math.round(row.rangeMax*f));return (lo===hi?String(lo):lo+'–'+hi)+(row.unit?' '+row.unit:'')}
 if(row.unit==='g'&&value>=1000&&/^(Fresh carrots|Potatoes)/.test(row.name))return fmt(value/1000,3)+' kg';
 if(row.unit==='ml'&&value>=1000&&/water/i.test(row.name))return fmt(value/1000,2)+' L';
 return fmt(value,2)+(row.unit?' '+row.unit:'');
}
function stepText(r,i,n,opts){let s=r.steps[i].text;for(const o of r.options){const v=o.stepVariants?.[opts[o.id]]?.[i];if(typeof v==='string')s=v}return s.replaceAll('{wineStock}',String(Math.round(160*n/6)))}
function defaults(r){return Object.fromEntries(r.options.map(o=>[o.id,Object.hasOwn(o.choices,o.default)?o.default:Object.keys(o.choices)[0]]))}
const api={normalize,amount,stepText,defaults,clone,uid,fmt,validPhoto};
if(typeof module!=='undefined')module.exports=api;else root.Engine=api;
})(globalThis);
