'use strict';
const KEY='campusgrade_students_v1';
const $=id=>document.getElementById(id);
function load(){try{let v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(s=>s&&typeof s.roll==='string'&&typeof s.name==='string'&&['maths','python','dbms'].every(k=>Number.isInteger(s[k])&&s[k]>=0&&s[k]<=100)):[];}catch{return [];}}
let students=load(),editing=null;
function save(){localStorage.setItem(KEY,JSON.stringify(students));}
function calculate(s){const total=s.maths+s.python+s.dbms,pct=total/3,pass=[s.maths,s.python,s.dbms].every(x=>x>=40);const grade=!pass?'F':pct>=90?'A+':pct>=80?'A':pct>=70?'B':pct>=60?'C':'D';return {total,pct,pass,grade};}
function element(tag,text,className=''){const e=document.createElement(tag);e.textContent=text;e.className=className;return e;}
function render(){
  $('studentCount').textContent=students.length;
  const results=students.map(calculate);
  $('classAverage').textContent=students.length?(results.reduce((a,v)=>a+v.pct,0)/students.length).toFixed(1)+'%':'0%';
  $('passCount').textContent=results.filter(r=>r.pass).length;
  $('topperName').textContent=students.length?students.reduce((best,s)=>calculate(s).pct>calculate(best).pct?s:best,students[0]).name:'—';
  const query=$('search').value.trim().toLowerCase();
  const filtered=students.filter(s=>s.name.toLowerCase().includes(query)||s.roll.toLowerCase().includes(query));
  $('rows').replaceChildren();$('empty').hidden=filtered.length!==0;
  filtered.forEach(s=>{
    const r=calculate(s),tr=document.createElement('tr');
    [s.roll,s.name,String(r.total),r.pct.toFixed(1)+'%',r.grade].forEach(v=>tr.append(element('td',v)));
    const status=document.createElement('td');status.append(element('span',r.pass?'PASS':'FAIL','badge '+(r.pass?'pass':'fail')));tr.append(status);
    const action=document.createElement('td'),controls=element('div','','actions');
    const edit=element('button','Edit','secondary');edit.type='button';edit.addEventListener('click',()=>editStudent(s.roll));
    const del=element('button','Delete','delete');del.type='button';del.addEventListener('click',()=>{if(confirm('Delete '+s.name+'?')){students=students.filter(v=>v.roll!==s.roll);save();if(editing===s.roll)resetForm();render();}});
    controls.append(edit,del);action.append(controls);tr.append(action);$('rows').append(tr);
  });
}
function resetForm(){$('studentForm').reset();editing=null;$('formTitle').textContent='Add student';$('saveBtn').textContent='Add student';$('cancelBtn').hidden=true;$('roll').readOnly=false;$('message').textContent='';}
function editStudent(roll){const s=students.find(x=>x.roll===roll);if(!s)return;editing=roll;['roll','name','maths','python','dbms'].forEach(k=>$(k).value=s[k]);$('roll').readOnly=true;$('formTitle').textContent='Edit student';$('saveBtn').textContent='Save changes';$('cancelBtn').hidden=false;$('message').textContent='';$('name').focus();}
$('studentForm').addEventListener('submit',e=>{
  e.preventDefault();const roll=$('roll').value.trim(),name=$('name').value.trim(),marks=['maths','python','dbms'].map(k=>Number($(k).value));
  if(!roll||!name||marks.some(m=>!Number.isInteger(m)||m<0||m>100)){$('message').textContent='Please provide a name, roll number and marks from 0 to 100.';return;}
  if(!editing&&students.some(s=>s.roll.toLowerCase()===roll.toLowerCase())){$('message').textContent='This roll number already exists.';return;}
  const student={roll,name,maths:marks[0],python:marks[1],dbms:marks[2]};
  if(editing){const idx=students.findIndex(s=>s.roll===editing);if(idx<0)return;students[idx]=student;}else students.unshift(student);
  save();resetForm();render();
});
$('cancelBtn').addEventListener('click',resetForm);
$('search').addEventListener('input',render);
function csvCell(value){return '"'+String(value).replace(/^[=+@\-\t\r]/,'\'$&').replace(/"/g,'""')+'"';}
$('exportBtn').addEventListener('click',()=>{
  const lines=[['Roll','Name','Maths','Python','DBMS','Total','Percentage','Grade','Status'],...students.map(s=>{const r=calculate(s);return[s.roll,s.name,s.maths,s.python,s.dbms,r.total,r.pct.toFixed(2),r.grade,r.pass?'PASS':'FAIL'];})];
  const csv=lines.map(row=>row.map(csvCell).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='student-results.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
render();
