import {icon} from '../art.js';
import {href} from '../core/navigation.js';
export const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const link=(label,page,id,cls='primary',symbol='right')=>'<a class="'+cls+'" href="'+href(page,id)+'">'+esc(label)+(symbol?icon(symbol):'')+'</a>';
export const action=(label,actionName,cls='primary',symbol='right',id='')=>'<button type="button" class="'+cls+'" data-action="'+actionName+'"'+(id?' data-id="'+id+'"':'')+'>'+esc(label)+(symbol?icon(symbol):'')+'</button>';
export const meter=(percent,label)=>'<div class="meter" role="progressbar" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+percent+'"><span style="width:'+percent+'%"></span></div>';
export const brand=()=>'<a href="#/welcome" class="brand" aria-label="AprendeInvest Global, início"><span class="brand-mark">'+icon('leaf')+'</span><span>aprende<span class="brand-green">invest.</span><small>G L O B A L</small></span></a>';
export const title=(eyebrow,heading,description='')=>'<div class="page-title"><div class="eyebrow">'+esc(eyebrow)+'</div><h1>'+esc(heading)+'</h1>'+(description?'<p>'+esc(description)+'</p>':'')+'</div>';
