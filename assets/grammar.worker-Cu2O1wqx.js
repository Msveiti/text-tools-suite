var ml=Object.defineProperty,_l=Object.defineProperties;var bl=Object.getOwnPropertyDescriptors;var Co=Object.getOwnPropertySymbols;var yl=Object.prototype.hasOwnProperty,wl=Object.prototype.propertyIsEnumerable;var No=e=>{throw TypeError(e)};var nr=(e,n,t)=>n in e?ml(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t,To=(e,n)=>{for(var t in n||(n={}))yl.call(n,t)&&nr(e,t,n[t]);if(Co)for(var t of Co(n))wl.call(n,t)&&nr(e,t,n[t]);return e},So=(e,n)=>_l(e,bl(n));var nn=(e,n,t)=>nr(e,typeof n!="symbol"?n+"":n,t),Eo=(e,n,t)=>n.has(e)||No("Cannot "+t);var je=(e,n,t)=>(Eo(e,n,"read from private field"),t?t.call(e):n.get(e)),tr=(e,n,t)=>n.has(e)?No("Cannot add the same private member more than once"):n instanceof WeakSet?n.add(e):n.set(e,t),zn=(e,n,t,r)=>(Eo(e,n,"write to private field"),r?r.call(e,t):n.set(e,t),t);var b=(e,n,t)=>new Promise((r,o)=>{var a=l=>{try{s(t.next(l))}catch(u){o(u)}},i=l=>{try{s(t.throw(l))}catch(u){o(u)}},s=l=>l.done?r(l.value):Promise.resolve(l.value).then(a,i);s((t=t.apply(e,n)).next())});var Io=Object.defineProperty,os=(e,n)=>{let t={};for(var r in e)Io(t,r,{get:e[r],enumerable:!0});return Io(t,Symbol.toStringTag,{value:"Module"}),t},vl=os({Dialect:()=>Mt,Language:()=>Mn,Lint:()=>hn,Linter:()=>Sr,OrganizedGroup:()=>Wt,Span:()=>Rt,Suggestion:()=>et,SuggestionKind:()=>is,default:()=>cs,get_default_lint_config:()=>Al,get_default_lint_config_as_json:()=>kl,initSync:()=>El,setup:()=>Pl,to_title_case:()=>jl}),Mt=Object.freeze({American:0,0:"American",British:1,1:"British",Australian:2,2:"Australian",Canadian:3,3:"Canadian",Indian:4,4:"Indian"}),Mn=Object.freeze({Plain:0,0:"Plain",Markdown:1,1:"Markdown",Typst:2,2:"Typst"}),hn=class It{static __wrap(n){const t=Object.create(It.prototype);return t.__wbg_ptr=n,Oo.register(t,t.__wbg_ptr,t),t}static __unwrap(n){return n instanceof It?n.__destroy_into_raw():0}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Oo.unregister(this),n}free(){const n=this.__destroy_into_raw();d.__wbg_lint_free(n,0)}static from_json(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=d.lint_from_json(t,C);if(r[2])throw xe(r[1]);return It.__wrap(r[0])}get_problem_text(){let n,t;try{const r=d.lint_get_problem_text(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}lint_kind(){let n,t;try{const r=d.lint_lint_kind(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}lint_kind_pretty(){let n,t;try{const r=d.lint_lint_kind_pretty(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}message(){let n,t;try{const r=d.lint_message(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}message_html(){let n,t;try{const r=d.lint_message_html(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}span(){const n=d.lint_span(this.__wbg_ptr);return Rt.__wrap(n)}suggestion_count(){return d.lint_suggestion_count(this.__wbg_ptr)>>>0}suggestions(){const n=d.lint_suggestions(this.__wbg_ptr);var t=Kn(n[0],n[1]);return d.__wbindgen_free(n[0],n[1]*4,4),t}to_json(){let n,t;try{const r=d.lint_to_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(hn.prototype[Symbol.dispose]=hn.prototype.free);var Sr=class Er{static __wrap(n){const t=Object.create(Er.prototype);return t.__wbg_ptr=n,Do.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Do.unregister(this),n}free(){const n=this.__destroy_into_raw();d.__wbg_linter_free(n,0)}apply_suggestion(n,t,r){let o,a;try{const l=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),u=C;rr(t,hn),rr(r,et);const c=d.linter_apply_suggestion(this.__wbg_ptr,l,u,t.__wbg_ptr,r.__wbg_ptr);var i=c[0],s=c[1];if(c[3])throw i=0,s=0,xe(c[2]);return o=i,a=s,$(i,s)}finally{d.__wbindgen_free(o,a,1)}}clear_ignored_lints(){d.linter_clear_ignored_lints(this.__wbg_ptr)}clear_words(){d.linter_clear_words(this.__wbg_ptr)}context_hash(n,t){const r=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),o=C;rr(t,hn);const a=d.linter_context_hash(this.__wbg_ptr,r,o,t.__wbg_ptr);return BigInt.asUintN(64,a)}export_ignored_lints(){let n,t;try{const r=d.linter_export_ignored_lints(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}export_words(){const n=d.linter_export_words(this.__wbg_ptr);var t=Kn(n[0],n[1]);return d.__wbindgen_free(n[0],n[1]*4,4),t}generate_stats_file(){let n,t;try{const r=d.linter_generate_stats_file(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}get_dialect(){return d.linter_get_dialect(this.__wbg_ptr)}get_lint_config_as_json(){let n,t;try{const r=d.linter_get_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}get_lint_config_as_object(){return d.linter_get_lint_config_as_object(this.__wbg_ptr)}get_lint_descriptions_as_json(){let n,t;try{const r=d.linter_get_lint_descriptions_as_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}get_lint_descriptions_as_object(){return d.linter_get_lint_descriptions_as_object(this.__wbg_ptr)}get_lint_descriptions_html_as_json(){let n,t;try{const r=d.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}get_lint_descriptions_html_as_object(){return d.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr)}get_structured_lint_config_as_json(){let n,t;try{const r=d.linter_get_structured_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}get_structured_lint_config_as_object(){return d.linter_get_structured_lint_config_as_object(this.__wbg_ptr)}ignore_hashes(n){const t=xl(n,d.__wbindgen_malloc),r=C;d.linter_ignore_hashes(this.__wbg_ptr,t,r)}ignore_lints(n,t){const r=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),o=C,a=Dr(t,d.__wbindgen_malloc),i=C;d.linter_ignore_lints(this.__wbg_ptr,r,o,a,i)}import_ignored_lints(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=C,o=d.linter_import_ignored_lints(this.__wbg_ptr,t,r);if(o[1])throw xe(o[0])}import_stats_file(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=C,o=d.linter_import_stats_file(this.__wbg_ptr,t,r);if(o[1])throw xe(o[0])}import_weirpack(n){const t=Cl(n,d.__wbindgen_malloc),r=C,o=d.linter_import_weirpack(this.__wbg_ptr,t,r);if(o[2])throw xe(o[1]);return xe(o[0])}import_words(n){const t=Dr(n,d.__wbindgen_malloc),r=C;d.linter_import_words(this.__wbg_ptr,t,r)}is_likely_english(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=C;return d.linter_is_likely_english(this.__wbg_ptr,t,r)!==0}isolate_english(n){let t,r;try{const o=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),a=C,i=d.linter_isolate_english(this.__wbg_ptr,o,a);return t=i[0],r=i[1],$(i[0],i[1])}finally{d.__wbindgen_free(t,r,1)}}lint(n,t,r,o,a,i){const s=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),l=C;var u=Ne(o)?0:V(o,d.__wbindgen_malloc,d.__wbindgen_realloc),c=C;const f=d.linter_lint(this.__wbg_ptr,s,l,t,r,u,c,a,i);var p=Kn(f[0],f[1]);return d.__wbindgen_free(f[0],f[1]*4,4),p}static new(n){const t=d.linter_new(n);return Er.__wrap(t)}organized_lints(n,t,r,o,a,i){const s=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),l=C;var u=Ne(o)?0:V(o,d.__wbindgen_malloc,d.__wbindgen_realloc),c=C;const f=d.linter_organized_lints(this.__wbg_ptr,s,l,t,r,u,c,a,i);var p=Kn(f[0],f[1]);return d.__wbindgen_free(f[0],f[1]*4,4),p}set_lint_config_from_json(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=C,o=d.linter_set_lint_config_from_json(this.__wbg_ptr,t,r);if(o[1])throw xe(o[0])}set_lint_config_from_object(n){const t=d.linter_set_lint_config_from_object(this.__wbg_ptr,n);if(t[1])throw xe(t[0])}summarize_stats(n,t){return d.linter_summarize_stats(this.__wbg_ptr,!Ne(n),Ne(n)?BigInt(0):n,!Ne(t),Ne(t)?BigInt(0):t)}};Symbol.dispose&&(Sr.prototype[Symbol.dispose]=Sr.prototype.free);var Wt=class as{static __wrap(n){const t=Object.create(as.prototype);return t.__wbg_ptr=n,Fo.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Fo.unregister(this),n}free(){const n=this.__destroy_into_raw();d.__wbg_organizedgroup_free(n,0)}get group(){let n,t;try{const r=d.__wbg_get_organizedgroup_group(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}get lints(){const n=d.__wbg_get_organizedgroup_lints(this.__wbg_ptr);var t=Kn(n[0],n[1]);return d.__wbindgen_free(n[0],n[1]*4,4),t}set group(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=C;d.__wbg_set_organizedgroup_group(this.__wbg_ptr,t,r)}set lints(n){const t=Dr(n,d.__wbindgen_malloc),r=C;d.__wbg_set_organizedgroup_lints(this.__wbg_ptr,t,r)}};Symbol.dispose&&(Wt.prototype[Symbol.dispose]=Wt.prototype.free);var Rt=class Ot{static __wrap(n){const t=Object.create(Ot.prototype);return t.__wbg_ptr=n,zo.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,zo.unregister(this),n}free(){const n=this.__destroy_into_raw();d.__wbg_span_free(n,0)}get end(){return d.__wbg_get_span_end(this.__wbg_ptr)>>>0}get start(){return d.__wbg_get_span_start(this.__wbg_ptr)>>>0}set end(n){d.__wbg_set_span_end(this.__wbg_ptr,n)}set start(n){d.__wbg_set_span_start(this.__wbg_ptr,n)}static from_json(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=d.span_from_json(t,C);if(r[2])throw xe(r[1]);return Ot.__wrap(r[0])}is_empty(){return d.span_is_empty(this.__wbg_ptr)!==0}len(){return d.span_len(this.__wbg_ptr)>>>0}static new(n,t){const r=d.span_new(n,t);return Ot.__wrap(r)}to_json(){let n,t;try{const r=d.span_to_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(Rt.prototype[Symbol.dispose]=Rt.prototype.free);var et=class Ir{static __wrap(n){const t=Object.create(Ir.prototype);return t.__wbg_ptr=n,Go.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Go.unregister(this),n}free(){const n=this.__destroy_into_raw();d.__wbg_suggestion_free(n,0)}static from_json(n){const t=V(n,d.__wbindgen_malloc,d.__wbindgen_realloc),r=d.suggestion_from_json(t,C);if(r[2])throw xe(r[1]);return Ir.__wrap(r[0])}get_replacement_text(){let n,t;try{const r=d.suggestion_get_replacement_text(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}kind(){return d.suggestion_kind(this.__wbg_ptr)}to_json(){let n,t;try{const r=d.suggestion_to_json(this.__wbg_ptr);return n=r[0],t=r[1],$(r[0],r[1])}finally{d.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(et.prototype[Symbol.dispose]=et.prototype.free);var is=Object.freeze({Replace:0,0:"Replace",Remove:1,1:"Remove",InsertAfter:2,2:"InsertAfter"});function Al(){return d.get_default_lint_config()}function kl(){let e,n;try{const t=d.get_default_lint_config_as_json();return e=t[0],n=t[1],$(t[0],t[1])}finally{d.__wbindgen_free(e,n,1)}}function Pl(){d.setup()}function jl(e){let n,t;try{const r=V(e,d.__wbindgen_malloc,d.__wbindgen_realloc),o=d.to_title_case(r,C);return n=o[0],t=o[1],$(o[0],o[1])}finally{d.__wbindgen_free(n,t,1)}}function ss(){return{__proto__:null,"./harper_wasm_slim_bg.js":{__proto__:null,__wbg_Error_30c8987f7c2ed4e2:function(e,n){return Error($(e,n))},__wbg_String_8564e559799eccda:function(e,n){const t=V(String(n),d.__wbindgen_malloc,d.__wbindgen_realloc),r=C;fe().setInt32(e+4,r,!0),fe().setInt32(e+0,t,!0)},__wbg___wbindgen_boolean_get_5b446f51afd21013:function(e){const n=e,t=typeof n=="boolean"?n:void 0;return Ne(t)?16777215:t?1:0},__wbg___wbindgen_debug_string_4687d8d8c2017d52:function(e,n){const t=V(Or(n),d.__wbindgen_malloc,d.__wbindgen_realloc),r=C;fe().setInt32(e+4,r,!0),fe().setInt32(e+0,t,!0)},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(e){return typeof e=="function"},__wbg___wbindgen_is_object_3c45d4f2dde4e749:function(e){const n=e;return typeof n=="object"&&n!==null},__wbg___wbindgen_is_string_90b56bc79aad6f6c:function(e){return typeof e=="string"},__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461:function(e,n){return e==n},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(e,n){const t=n,r=typeof t=="number"?t:void 0;fe().setFloat64(e+8,Ne(r)?0:r,!0),fe().setInt32(e+0,!Ne(r),!0)},__wbg___wbindgen_string_get_0380ccaa2f57f0d9:function(e,n){const t=n,r=typeof t=="string"?t:void 0;var o=Ne(r)?0:V(r,d.__wbindgen_malloc,d.__wbindgen_realloc),a=C;fe().setInt32(e+4,a,!0),fe().setInt32(e+0,o,!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(e,n){throw new Error($(e,n))},__wbg_call_6137034ef55c9d0f:function(){return yn(function(e,n){return e.call(n)},arguments)},__wbg_done_b41a1d26cdb37fb6:function(e){return e.done},__wbg_entries_fb6397112b1de25f:function(e){return Object.entries(e)},__wbg_error_757e9472f8410341:function(e,n){let t,r;try{t=e,r=n,console.error($(e,n))}finally{d.__wbindgen_free(t,r,1)}},__wbg_getRandomValues_973dabfb0ad1769f:function(){return yn(function(e,n){globalThis.crypto.getRandomValues(or(e,n))},arguments)},__wbg_getRandomValues_a608c4436c19407a:function(){return yn(function(e,n){globalThis.crypto.getRandomValues(or(e,n))},arguments)},__wbg_getTime_f5a55efff2585d5d:function(e){return e.getTime()},__wbg_get_658f6698067d9515:function(){return yn(function(e,n){return Reflect.get(e,n)},arguments)},__wbg_get_6c896e0571ddae51:function(e,n){return e[n>>>0]},__wbg_get_unchecked_288889d017702237:function(e,n){return e[n>>>0]},__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8:function(e){let n;try{n=e instanceof ArrayBuffer}catch(t){n=!1}return n},__wbg_instanceof_Uint8Array_828cef2aaacafc31:function(e){let n;try{n=e instanceof Uint8Array}catch(t){n=!1}return n},__wbg_iterator_e3c31c892080e444:function(){return Symbol.iterator},__wbg_length_7f3c00c40364105e:function(e){return e.length},__wbg_length_d4bdea10311bd9cf:function(e){return e.length},__wbg_lint_new:function(e){return hn.__wrap(e)},__wbg_lint_unwrap:function(e){return hn.__unwrap(e)},__wbg_log_1f8cbb01c83d06c2:function(e,n,t,r,o,a,i,s){let l,u;try{l=e,u=n,console.log($(e,n),$(t,r),$(o,a),$(i,s))}finally{d.__wbindgen_free(l,u,1)}},__wbg_log_a54ca6b45e09078a:function(e,n){let t,r;try{t=e,r=n,console.log($(e,n))}finally{d.__wbindgen_free(t,r,1)}},__wbg_mark_6b7f03786f5e4d61:function(e,n){performance.mark($(e,n))},__wbg_measure_0e21b33a1c6e3a29:function(){return yn(function(e,n,t,r){let o,a,i,s;try{o=e,a=n,i=t,s=r,performance.measure($(e,n),$(t,r))}finally{d.__wbindgen_free(o,a,1),d.__wbindgen_free(i,s,1)}},arguments)},__wbg_new_0_72d020f0c63443d4:function(){return new Date},__wbg_new_1dbf7428bba60a42:function(e){return new Uint8Array(e)},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_28744009d011f847:function(){return new Map},__wbg_new_617a8cdb8bb1130e:function(){return new Object},__wbg_new_ee2291f50781bf1d:function(){return new Array},__wbg_next_33784799010f1bbe:function(e){return e.next},__wbg_next_f4aac29c42af995c:function(){return yn(function(e){return e.next()},arguments)},__wbg_organizedgroup_new:function(e){return Wt.__wrap(e)},__wbg_prototypesetcall_bc27214492979395:function(e,n,t){Uint8Array.prototype.set.call(or(e,n),t)},__wbg_set_6ae97e73113c4f0b:function(e,n,t){return e.set(n,t)},__wbg_set_6be42768c690e380:function(e,n,t){e[n]=t},__wbg_set_bea140a88be9b277:function(e,n,t){e[n>>>0]=t},__wbg_stack_3b0d974bbf31e44f:function(e,n){const t=n.stack,r=V(t,d.__wbindgen_malloc,d.__wbindgen_realloc),o=C;fe().setInt32(e+4,o,!0),fe().setInt32(e+0,r,!0)},__wbg_suggestion_new:function(e){return et.__wrap(e)},__wbg_value_f3c585ee8f5ba40c:function(e){return e.value},__wbindgen_generic_0000000000000001:function(e){return e},__wbindgen_generic_0000000000000002:function(e,n){return $(e,n)},__wbindgen_init_externref_table:function(){const e=d.__wbindgen_externrefs,n=e.grow(4);e.set(0,void 0),e.set(n+0,void 0),e.set(n+1,null),e.set(n+2,!0),e.set(n+3,!1)}}}}var Oo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>d.__wbg_lint_free(e,1)),Do=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>d.__wbg_linter_free(e,1)),Fo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>d.__wbg_organizedgroup_free(e,1)),zo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>d.__wbg_span_free(e,1)),Go=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>d.__wbg_suggestion_free(e,1));function ls(e){const n=d.__externref_table_alloc();return d.__wbindgen_externrefs.set(n,e),n}function rr(e,n){if(!(e instanceof n))throw new Error(`expected instance of ${n.name}`)}function Or(e){const n=typeof e;if(n=="number"||n=="boolean"||e==null)return`${e}`;if(n=="string")return`"${e}"`;if(n=="symbol"){const o=e.description;return o==null?"Symbol":`Symbol(${o})`}if(n=="function"){const o=e.name;return typeof o=="string"&&o.length>0?`Function(${o})`:"Function"}if(Array.isArray(e)){const o=e.length;let a="[";o>0&&(a+=Or(e[0]));for(let i=1;i<o;i++)a+=", "+Or(e[i]);return a+="]",a}const t=/\[object ([^\]]+)\]/.exec(toString.call(e));let r;if(t&&t.length>1)r=t[1];else return toString.call(e);if(r=="Object")try{return"Object("+JSON.stringify(e)+")"}catch(o){return"Object"}return e instanceof Error?`${e.name}: ${e.message}
${e.stack}`:r}function Kn(e,n){e=e>>>0;const t=fe(),r=[];for(let o=e;o<e+4*n;o+=4)r.push(d.__wbindgen_externrefs.get(t.getUint32(o,!0)));return d.__externref_drop_slice(e,n),r}function or(e,n){return e=e>>>0,En().subarray(e/1,e/1+n)}var Wn=null;function $l(){return(Wn===null||Wn.byteLength===0)&&(Wn=new BigUint64Array(d.memory.buffer)),Wn}var sn=null;function fe(){return(sn===null||sn.buffer.detached===!0||sn.buffer.detached===void 0&&sn.buffer!==d.memory.buffer)&&(sn=new DataView(d.memory.buffer)),sn}function $(e,n){return Tl(e>>>0,n)}var Rn=null;function En(){return(Rn===null||Rn.byteLength===0)&&(Rn=new Uint8Array(d.memory.buffer)),Rn}function yn(e,n){try{return e.apply(this,n)}catch(t){const r=ls(t);d.__wbindgen_exn_store(r)}}function Ne(e){return e==null}function xl(e,n){const t=n(e.length*8,8)>>>0;return $l().set(e,t/8),C=e.length,t}function Cl(e,n){const t=n(e.length*1,1)>>>0;return En().set(e,t/1),C=e.length,t}function Dr(e,n){const t=n(e.length*4,4)>>>0;for(let r=0;r<e.length;r++){const o=ls(e[r]);fe().setUint32(t+4*r,o,!0)}return C=e.length,t}function V(e,n,t){if(t===void 0){const s=qn.encode(e),l=n(s.length,1)>>>0;return En().subarray(l,l+s.length).set(s),C=s.length,l}let r=e.length,o=n(r,1)>>>0;const a=En();let i=0;for(;i<r;i++){const s=e.charCodeAt(i);if(s>127)break;a[o+i]=s}if(i!==r){i!==0&&(e=e.slice(i)),o=t(o,r,r=i+e.length*3,1)>>>0;const s=En().subarray(o+i,o+r),l=qn.encodeInto(e,s);i+=l.written,o=t(o,r,i,1)>>>0}return C=i,o}function xe(e){const n=d.__wbindgen_externrefs.get(e);return d.__externref_table_dealloc(e),n}var Dt=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Dt.decode();var Nl=2146435072,ar=0;function Tl(e,n){return ar+=n,ar>=Nl&&(Dt=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Dt.decode(),ar=n),Dt.decode(En().subarray(e,e+n))}var qn=new TextEncoder;"encodeInto"in qn||(qn.encodeInto=function(e,n){const t=qn.encode(e);return n.set(t),{read:e.length,written:t.length}});var C=0,d;function us(e,n){return d=e.exports,Wn=null,sn=null,Rn=null,d.__wbindgen_start(),d}function Sl(e,n){return b(this,null,function*(){if(typeof Response=="function"&&e instanceof Response){if(!e.ok)throw new Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return yield WebAssembly.instantiateStreaming(e,n)}catch(o){if(t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",o);else throw o}const r=yield e.arrayBuffer();return yield WebAssembly.instantiate(r,n)}else{const r=yield WebAssembly.instantiate(e,n);return r instanceof WebAssembly.Instance?{instance:r,module:e}:r}function t(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}})}function El(e){if(d!==void 0)return d;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module:e}=e:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const n=ss();return e instanceof WebAssembly.Module||(e=new WebAssembly.Module(e)),us(new WebAssembly.Instance(e,n))}function cs(e){return b(this,null,function*(){if(d!==void 0)return d;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL);const n=ss();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:r}=yield Sl(yield e,n);return us(t)})}var Il=os({Dialect:()=>Ol,Language:()=>Dl,Lint:()=>pn,Linter:()=>Fr,OrganizedGroup:()=>Ut,Span:()=>Jt,Suggestion:()=>nt,SuggestionKind:()=>Fl,default:()=>Kl,get_default_lint_config:()=>zl,get_default_lint_config_as_json:()=>Gl,initSync:()=>Jl,setup:()=>Ll,to_title_case:()=>Hl}),Ol=Object.freeze({American:0,0:"American",British:1,1:"British",Australian:2,2:"Australian",Canadian:3,3:"Canadian",Indian:4,4:"Indian"}),Dl=Object.freeze({Plain:0,0:"Plain",Markdown:1,1:"Markdown",Typst:2,2:"Typst"}),pn=class Ft{static __wrap(n){const t=Object.create(Ft.prototype);return t.__wbg_ptr=n,Lo.register(t,t.__wbg_ptr,t),t}static __unwrap(n){return n instanceof Ft?n.__destroy_into_raw():0}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Lo.unregister(this),n}free(){const n=this.__destroy_into_raw();g.__wbg_lint_free(n,0)}static from_json(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=g.lint_from_json(t,N);if(r[2])throw Ce(r[1]);return Ft.__wrap(r[0])}get_problem_text(){let n,t;try{const r=g.lint_get_problem_text(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}lint_kind(){let n,t;try{const r=g.lint_lint_kind(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}lint_kind_pretty(){let n,t;try{const r=g.lint_lint_kind_pretty(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}message(){let n,t;try{const r=g.lint_message(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}message_html(){let n,t;try{const r=g.lint_message_html(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}span(){const n=g.lint_span(this.__wbg_ptr);return Jt.__wrap(n)}suggestion_count(){return g.lint_suggestion_count(this.__wbg_ptr)>>>0}suggestions(){const n=g.lint_suggestions(this.__wbg_ptr);var t=Qn(n[0],n[1]);return g.__wbindgen_free(n[0],n[1]*4,4),t}to_json(){let n,t;try{const r=g.lint_to_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(pn.prototype[Symbol.dispose]=pn.prototype.free);var Fr=class zr{static __wrap(n){const t=Object.create(zr.prototype);return t.__wbg_ptr=n,Ho.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Ho.unregister(this),n}free(){const n=this.__destroy_into_raw();g.__wbg_linter_free(n,0)}apply_suggestion(n,t,r){let o,a;try{const l=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),u=N;ir(t,pn),ir(r,nt);const c=g.linter_apply_suggestion(this.__wbg_ptr,l,u,t.__wbg_ptr,r.__wbg_ptr);var i=c[0],s=c[1];if(c[3])throw i=0,s=0,Ce(c[2]);return o=i,a=s,x(i,s)}finally{g.__wbindgen_free(o,a,1)}}clear_ignored_lints(){g.linter_clear_ignored_lints(this.__wbg_ptr)}clear_words(){g.linter_clear_words(this.__wbg_ptr)}context_hash(n,t){const r=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),o=N;ir(t,pn);const a=g.linter_context_hash(this.__wbg_ptr,r,o,t.__wbg_ptr);return BigInt.asUintN(64,a)}export_ignored_lints(){let n,t;try{const r=g.linter_export_ignored_lints(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}export_words(){const n=g.linter_export_words(this.__wbg_ptr);var t=Qn(n[0],n[1]);return g.__wbindgen_free(n[0],n[1]*4,4),t}generate_stats_file(){let n,t;try{const r=g.linter_generate_stats_file(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}get_dialect(){return g.linter_get_dialect(this.__wbg_ptr)}get_lint_config_as_json(){let n,t;try{const r=g.linter_get_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}get_lint_config_as_object(){return g.linter_get_lint_config_as_object(this.__wbg_ptr)}get_lint_descriptions_as_json(){let n,t;try{const r=g.linter_get_lint_descriptions_as_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}get_lint_descriptions_as_object(){return g.linter_get_lint_descriptions_as_object(this.__wbg_ptr)}get_lint_descriptions_html_as_json(){let n,t;try{const r=g.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}get_lint_descriptions_html_as_object(){return g.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr)}get_structured_lint_config_as_json(){let n,t;try{const r=g.linter_get_structured_lint_config_as_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}get_structured_lint_config_as_object(){return g.linter_get_structured_lint_config_as_object(this.__wbg_ptr)}ignore_hashes(n){const t=Bl(n,g.__wbindgen_malloc),r=N;g.linter_ignore_hashes(this.__wbg_ptr,t,r)}ignore_lints(n,t){const r=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),o=N,a=Hr(t,g.__wbindgen_malloc),i=N;g.linter_ignore_lints(this.__wbg_ptr,r,o,a,i)}import_ignored_lints(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=N,o=g.linter_import_ignored_lints(this.__wbg_ptr,t,r);if(o[1])throw Ce(o[0])}import_stats_file(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=N,o=g.linter_import_stats_file(this.__wbg_ptr,t,r);if(o[1])throw Ce(o[0])}import_weirpack(n){const t=Ml(n,g.__wbindgen_malloc),r=N,o=g.linter_import_weirpack(this.__wbg_ptr,t,r);if(o[2])throw Ce(o[1]);return Ce(o[0])}import_words(n){const t=Hr(n,g.__wbindgen_malloc),r=N;g.linter_import_words(this.__wbg_ptr,t,r)}is_likely_english(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=N;return g.linter_is_likely_english(this.__wbg_ptr,t,r)!==0}isolate_english(n){let t,r;try{const o=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),a=N,i=g.linter_isolate_english(this.__wbg_ptr,o,a);return t=i[0],r=i[1],x(i[0],i[1])}finally{g.__wbindgen_free(t,r,1)}}lint(n,t,r,o,a,i){const s=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),l=N;var u=Te(o)?0:B(o,g.__wbindgen_malloc,g.__wbindgen_realloc),c=N;const f=g.linter_lint(this.__wbg_ptr,s,l,t,r,u,c,a,i);var p=Qn(f[0],f[1]);return g.__wbindgen_free(f[0],f[1]*4,4),p}static new(n){const t=g.linter_new(n);return zr.__wrap(t)}organized_lints(n,t,r,o,a,i){const s=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),l=N;var u=Te(o)?0:B(o,g.__wbindgen_malloc,g.__wbindgen_realloc),c=N;const f=g.linter_organized_lints(this.__wbg_ptr,s,l,t,r,u,c,a,i);var p=Qn(f[0],f[1]);return g.__wbindgen_free(f[0],f[1]*4,4),p}set_lint_config_from_json(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=N,o=g.linter_set_lint_config_from_json(this.__wbg_ptr,t,r);if(o[1])throw Ce(o[0])}set_lint_config_from_object(n){const t=g.linter_set_lint_config_from_object(this.__wbg_ptr,n);if(t[1])throw Ce(t[0])}summarize_stats(n,t){return g.linter_summarize_stats(this.__wbg_ptr,!Te(n),Te(n)?BigInt(0):n,!Te(t),Te(t)?BigInt(0):t)}};Symbol.dispose&&(Fr.prototype[Symbol.dispose]=Fr.prototype.free);var Ut=class ds{static __wrap(n){const t=Object.create(ds.prototype);return t.__wbg_ptr=n,Vo.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Vo.unregister(this),n}free(){const n=this.__destroy_into_raw();g.__wbg_organizedgroup_free(n,0)}get group(){let n,t;try{const r=g.__wbg_get_organizedgroup_group(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}get lints(){const n=g.__wbg_get_organizedgroup_lints(this.__wbg_ptr);var t=Qn(n[0],n[1]);return g.__wbindgen_free(n[0],n[1]*4,4),t}set group(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=N;g.__wbg_set_organizedgroup_group(this.__wbg_ptr,t,r)}set lints(n){const t=Hr(n,g.__wbindgen_malloc),r=N;g.__wbg_set_organizedgroup_lints(this.__wbg_ptr,t,r)}};Symbol.dispose&&(Ut.prototype[Symbol.dispose]=Ut.prototype.free);var Jt=class zt{static __wrap(n){const t=Object.create(zt.prototype);return t.__wbg_ptr=n,Bo.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Bo.unregister(this),n}free(){const n=this.__destroy_into_raw();g.__wbg_span_free(n,0)}get end(){return g.__wbg_get_span_end(this.__wbg_ptr)>>>0}get start(){return g.__wbg_get_span_start(this.__wbg_ptr)>>>0}set end(n){g.__wbg_set_span_end(this.__wbg_ptr,n)}set start(n){g.__wbg_set_span_start(this.__wbg_ptr,n)}static from_json(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=g.span_from_json(t,N);if(r[2])throw Ce(r[1]);return zt.__wrap(r[0])}is_empty(){return g.span_is_empty(this.__wbg_ptr)!==0}len(){return g.span_len(this.__wbg_ptr)>>>0}static new(n,t){const r=g.span_new(n,t);return zt.__wrap(r)}to_json(){let n,t;try{const r=g.span_to_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(Jt.prototype[Symbol.dispose]=Jt.prototype.free);var nt=class Gr{static __wrap(n){const t=Object.create(Gr.prototype);return t.__wbg_ptr=n,Mo.register(t,t.__wbg_ptr,t),t}__destroy_into_raw(){const n=this.__wbg_ptr;return this.__wbg_ptr=0,Mo.unregister(this),n}free(){const n=this.__destroy_into_raw();g.__wbg_suggestion_free(n,0)}static from_json(n){const t=B(n,g.__wbindgen_malloc,g.__wbindgen_realloc),r=g.suggestion_from_json(t,N);if(r[2])throw Ce(r[1]);return Gr.__wrap(r[0])}get_replacement_text(){let n,t;try{const r=g.suggestion_get_replacement_text(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}kind(){return g.suggestion_kind(this.__wbg_ptr)}to_json(){let n,t;try{const r=g.suggestion_to_json(this.__wbg_ptr);return n=r[0],t=r[1],x(r[0],r[1])}finally{g.__wbindgen_free(n,t,1)}}};Symbol.dispose&&(nt.prototype[Symbol.dispose]=nt.prototype.free);var Fl=Object.freeze({Replace:0,0:"Replace",Remove:1,1:"Remove",InsertAfter:2,2:"InsertAfter"});function zl(){return g.get_default_lint_config()}function Gl(){let e,n;try{const t=g.get_default_lint_config_as_json();return e=t[0],n=t[1],x(t[0],t[1])}finally{g.__wbindgen_free(e,n,1)}}function Ll(){g.setup()}function Hl(e){let n,t;try{const r=B(e,g.__wbindgen_malloc,g.__wbindgen_realloc),o=g.to_title_case(r,N);return n=o[0],t=o[1],x(o[0],o[1])}finally{g.__wbindgen_free(n,t,1)}}function gs(){return{__proto__:null,"./harper_wasm_bg.js":{__proto__:null,__wbg_Error_30c8987f7c2ed4e2:function(e,n){return Error(x(e,n))},__wbg_String_8564e559799eccda:function(e,n){const t=B(String(n),g.__wbindgen_malloc,g.__wbindgen_realloc),r=N;he().setInt32(e+4,r,!0),he().setInt32(e+0,t,!0)},__wbg___wbindgen_boolean_get_5b446f51afd21013:function(e){const n=e,t=typeof n=="boolean"?n:void 0;return Te(t)?16777215:t?1:0},__wbg___wbindgen_debug_string_4687d8d8c2017d52:function(e,n){const t=B(Lr(n),g.__wbindgen_malloc,g.__wbindgen_realloc),r=N;he().setInt32(e+4,r,!0),he().setInt32(e+0,t,!0)},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(e){return typeof e=="function"},__wbg___wbindgen_is_object_3c45d4f2dde4e749:function(e){const n=e;return typeof n=="object"&&n!==null},__wbg___wbindgen_is_string_90b56bc79aad6f6c:function(e){return typeof e=="string"},__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461:function(e,n){return e==n},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(e,n){const t=n,r=typeof t=="number"?t:void 0;he().setFloat64(e+8,Te(r)?0:r,!0),he().setInt32(e+0,!Te(r),!0)},__wbg___wbindgen_string_get_0380ccaa2f57f0d9:function(e,n){const t=n,r=typeof t=="string"?t:void 0;var o=Te(r)?0:B(r,g.__wbindgen_malloc,g.__wbindgen_realloc),a=N;he().setInt32(e+4,a,!0),he().setInt32(e+0,o,!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(e,n){throw new Error(x(e,n))},__wbg_call_6137034ef55c9d0f:function(){return wn(function(e,n){return e.call(n)},arguments)},__wbg_done_b41a1d26cdb37fb6:function(e){return e.done},__wbg_entries_fb6397112b1de25f:function(e){return Object.entries(e)},__wbg_error_757e9472f8410341:function(e,n){let t,r;try{t=e,r=n,console.error(x(e,n))}finally{g.__wbindgen_free(t,r,1)}},__wbg_getRandomValues_973dabfb0ad1769f:function(){return wn(function(e,n){globalThis.crypto.getRandomValues(sr(e,n))},arguments)},__wbg_getRandomValues_a608c4436c19407a:function(){return wn(function(e,n){globalThis.crypto.getRandomValues(sr(e,n))},arguments)},__wbg_getTime_f5a55efff2585d5d:function(e){return e.getTime()},__wbg_get_658f6698067d9515:function(){return wn(function(e,n){return Reflect.get(e,n)},arguments)},__wbg_get_6c896e0571ddae51:function(e,n){return e[n>>>0]},__wbg_get_unchecked_288889d017702237:function(e,n){return e[n>>>0]},__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8:function(e){let n;try{n=e instanceof ArrayBuffer}catch(t){n=!1}return n},__wbg_instanceof_Uint8Array_828cef2aaacafc31:function(e){let n;try{n=e instanceof Uint8Array}catch(t){n=!1}return n},__wbg_iterator_e3c31c892080e444:function(){return Symbol.iterator},__wbg_length_7f3c00c40364105e:function(e){return e.length},__wbg_length_d4bdea10311bd9cf:function(e){return e.length},__wbg_lint_new:function(e){return pn.__wrap(e)},__wbg_lint_unwrap:function(e){return pn.__unwrap(e)},__wbg_log_1f8cbb01c83d06c2:function(e,n,t,r,o,a,i,s){let l,u;try{l=e,u=n,console.log(x(e,n),x(t,r),x(o,a),x(i,s))}finally{g.__wbindgen_free(l,u,1)}},__wbg_log_a54ca6b45e09078a:function(e,n){let t,r;try{t=e,r=n,console.log(x(e,n))}finally{g.__wbindgen_free(t,r,1)}},__wbg_mark_6b7f03786f5e4d61:function(e,n){performance.mark(x(e,n))},__wbg_measure_0e21b33a1c6e3a29:function(){return wn(function(e,n,t,r){let o,a,i,s;try{o=e,a=n,i=t,s=r,performance.measure(x(e,n),x(t,r))}finally{g.__wbindgen_free(o,a,1),g.__wbindgen_free(i,s,1)}},arguments)},__wbg_new_0_72d020f0c63443d4:function(){return new Date},__wbg_new_1dbf7428bba60a42:function(e){return new Uint8Array(e)},__wbg_new_227d7c05414eb861:function(){return new Error},__wbg_new_28744009d011f847:function(){return new Map},__wbg_new_617a8cdb8bb1130e:function(){return new Object},__wbg_new_ee2291f50781bf1d:function(){return new Array},__wbg_next_33784799010f1bbe:function(e){return e.next},__wbg_next_f4aac29c42af995c:function(){return wn(function(e){return e.next()},arguments)},__wbg_organizedgroup_new:function(e){return Ut.__wrap(e)},__wbg_prototypesetcall_bc27214492979395:function(e,n,t){Uint8Array.prototype.set.call(sr(e,n),t)},__wbg_set_6ae97e73113c4f0b:function(e,n,t){return e.set(n,t)},__wbg_set_6be42768c690e380:function(e,n,t){e[n]=t},__wbg_set_bea140a88be9b277:function(e,n,t){e[n>>>0]=t},__wbg_stack_3b0d974bbf31e44f:function(e,n){const t=n.stack,r=B(t,g.__wbindgen_malloc,g.__wbindgen_realloc),o=N;he().setInt32(e+4,o,!0),he().setInt32(e+0,r,!0)},__wbg_suggestion_new:function(e){return nt.__wrap(e)},__wbg_value_f3c585ee8f5ba40c:function(e){return e.value},__wbindgen_generic_0000000000000001:function(e){return e},__wbindgen_generic_0000000000000002:function(e,n){return x(e,n)},__wbindgen_init_externref_table:function(){const e=g.__wbindgen_externrefs,n=e.grow(4);e.set(0,void 0),e.set(n+0,void 0),e.set(n+1,null),e.set(n+2,!0),e.set(n+3,!1)}}}}var Lo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>g.__wbg_lint_free(e,1)),Ho=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>g.__wbg_linter_free(e,1)),Vo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>g.__wbg_organizedgroup_free(e,1)),Bo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>g.__wbg_span_free(e,1)),Mo=typeof FinalizationRegistry=="undefined"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(e=>g.__wbg_suggestion_free(e,1));function fs(e){const n=g.__externref_table_alloc();return g.__wbindgen_externrefs.set(n,e),n}function ir(e,n){if(!(e instanceof n))throw new Error(`expected instance of ${n.name}`)}function Lr(e){const n=typeof e;if(n=="number"||n=="boolean"||e==null)return`${e}`;if(n=="string")return`"${e}"`;if(n=="symbol"){const o=e.description;return o==null?"Symbol":`Symbol(${o})`}if(n=="function"){const o=e.name;return typeof o=="string"&&o.length>0?`Function(${o})`:"Function"}if(Array.isArray(e)){const o=e.length;let a="[";o>0&&(a+=Lr(e[0]));for(let i=1;i<o;i++)a+=", "+Lr(e[i]);return a+="]",a}const t=/\[object ([^\]]+)\]/.exec(toString.call(e));let r;if(t&&t.length>1)r=t[1];else return toString.call(e);if(r=="Object")try{return"Object("+JSON.stringify(e)+")"}catch(o){return"Object"}return e instanceof Error?`${e.name}: ${e.message}
${e.stack}`:r}function Qn(e,n){e=e>>>0;const t=he(),r=[];for(let o=e;o<e+4*n;o+=4)r.push(g.__wbindgen_externrefs.get(t.getUint32(o,!0)));return g.__externref_drop_slice(e,n),r}function sr(e,n){return e=e>>>0,In().subarray(e/1,e/1+n)}var Un=null;function Vl(){return(Un===null||Un.byteLength===0)&&(Un=new BigUint64Array(g.memory.buffer)),Un}var ln=null;function he(){return(ln===null||ln.buffer.detached===!0||ln.buffer.detached===void 0&&ln.buffer!==g.memory.buffer)&&(ln=new DataView(g.memory.buffer)),ln}function x(e,n){return Rl(e>>>0,n)}var Jn=null;function In(){return(Jn===null||Jn.byteLength===0)&&(Jn=new Uint8Array(g.memory.buffer)),Jn}function wn(e,n){try{return e.apply(this,n)}catch(t){const r=fs(t);g.__wbindgen_exn_store(r)}}function Te(e){return e==null}function Bl(e,n){const t=n(e.length*8,8)>>>0;return Vl().set(e,t/8),N=e.length,t}function Ml(e,n){const t=n(e.length*1,1)>>>0;return In().set(e,t/1),N=e.length,t}function Hr(e,n){const t=n(e.length*4,4)>>>0;for(let r=0;r<e.length;r++){const o=fs(e[r]);he().setUint32(t+4*r,o,!0)}return N=e.length,t}function B(e,n,t){if(t===void 0){const s=Zn.encode(e),l=n(s.length,1)>>>0;return In().subarray(l,l+s.length).set(s),N=s.length,l}let r=e.length,o=n(r,1)>>>0;const a=In();let i=0;for(;i<r;i++){const s=e.charCodeAt(i);if(s>127)break;a[o+i]=s}if(i!==r){i!==0&&(e=e.slice(i)),o=t(o,r,r=i+e.length*3,1)>>>0;const s=In().subarray(o+i,o+r),l=Zn.encodeInto(e,s);i+=l.written,o=t(o,r,i,1)>>>0}return N=i,o}function Ce(e){const n=g.__wbindgen_externrefs.get(e);return g.__externref_table_dealloc(e),n}var Gt=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Gt.decode();var Wl=2146435072,lr=0;function Rl(e,n){return lr+=n,lr>=Wl&&(Gt=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Gt.decode(),lr=n),Gt.decode(In().subarray(e,e+n))}var Zn=new TextEncoder;"encodeInto"in Zn||(Zn.encodeInto=function(e,n){const t=Zn.encode(e);return n.set(t),{read:e.length,written:t.length}});var N=0,g;function hs(e,n){return g=e.exports,Un=null,ln=null,Jn=null,g.__wbindgen_start(),g}function Ul(e,n){return b(this,null,function*(){if(typeof Response=="function"&&e instanceof Response){if(!e.ok)throw new Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return yield WebAssembly.instantiateStreaming(e,n)}catch(o){if(t(e.type)&&e.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",o);else throw o}const r=yield e.arrayBuffer();return yield WebAssembly.instantiate(r,n)}else{const r=yield WebAssembly.instantiate(e,n);return r instanceof WebAssembly.Instance?{instance:r,module:e}:r}function t(r){switch(r){case"basic":case"cors":case"default":return!0}return!1}})}function Jl(e){if(g!==void 0)return g;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module:e}=e:console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));const n=gs();return e instanceof WebAssembly.Module||(e=new WebAssembly.Module(e)),hs(new WebAssembly.Instance(e,n))}function Kl(e){return b(this,null,function*(){if(g!==void 0)return g;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),e===void 0&&(e=new URL);const n=gs();(typeof e=="string"||typeof Request=="function"&&e instanceof Request||typeof URL=="function"&&e instanceof URL)&&(e=fetch(e));const{instance:t,module:r}=yield Ul(yield e,n);return hs(t)})}var fn,Be,Ye,co=(Ye=class extends Promise{constructor(t){super(r=>{r()});tr(this,fn);tr(this,Be);zn(this,fn,t)}static from(t){return new Ye(r=>{r(t())})}static resolve(t){return new Ye(r=>{r(t)})}static reject(t){return new Ye((r,o)=>{o(t)})}then(t,r){var o;return(o=je(this,Be))!=null||zn(this,Be,new Promise(je(this,fn))),je(this,Be).then(t,r)}catch(t){var r;return(r=je(this,Be))!=null||zn(this,Be,new Promise(je(this,fn))),je(this,Be).catch(t)}finally(t){var r;return(r=je(this,Be))!=null||zn(this,Be,new Promise(je(this,fn))),je(this,Be).finally(t)}},fn=new WeakMap,Be=new WeakMap,Ye),ql=(e,n,t,r)=>{if(t==="length"||t==="prototype"||t==="arguments"||t==="caller")return;const o=Object.getOwnPropertyDescriptor(e,t),a=Object.getOwnPropertyDescriptor(n,t);!Ql(o,a)&&r||Object.defineProperty(e,t,a)},Ql=function(e,n){return e===void 0||e.configurable||e.writable===n.writable&&e.enumerable===n.enumerable&&e.configurable===n.configurable&&(e.writable||e.value===n.value)},Zl=(e,n)=>{const t=Object.getPrototypeOf(n);t!==Object.getPrototypeOf(e)&&Object.setPrototypeOf(e,t)},Xl=(e,n)=>`/* Wrapped ${e}*/
${n}`,Yl=Object.getOwnPropertyDescriptor(Function.prototype,"toString"),eu=Object.getOwnPropertyDescriptor(Function.prototype.toString,"name"),nu=(e,n,t)=>{const r=t===""?"":`with ${t.trim()}() `,o=Xl.bind(null,r,n.toString());Object.defineProperty(o,"name",eu),Object.defineProperty(e,"toString",So(To({},Yl),{value:o}))};function tu(e,n,{ignoreNonConfigurable:t=!1}={}){const{name:r}=e;for(const o of Reflect.ownKeys(n))ql(e,n,o,t);return Zl(e,n),nu(e,n,r),e}var ru=new WeakMap;function Wo(e,{cacheKey:n=([r])=>r,cache:t=new Map}={}){const r=new Map,o=function(...a){const i=n(a);if(r.has(i))return r.get(i);const s=b(this,null,function*(){try{if(t&&(yield t.has(i)))return yield t.get(i);const l=yield e.apply(this,a);try{return l}finally{t&&(yield t.set(i,l))}}finally{r.delete(i)}});return r.set(i,s),s};return tu(o,e,{ignoreNonConfigurable:!0}),ru.set(o,t),o}function ou(e){return e.includes("harper_wasm_slim")?"slim":"full"}function au(e){return e==="slim"?vl:Il}function iu(e,n){return n==="slim"?e:e.includes("harper_wasm_bg.wasm")?e.replace("harper_wasm_bg.wasm","harper_wasm_slim_bg.wasm"):null}function Ro(e){return typeof process!="undefined"&&e.startsWith("file://")?import("./__vite-browser-external-9wXp6ZBx.js").then(n=>new Promise((t,r)=>{n.readFile(new URL(e).pathname,(o,a)=>{o&&r(o),t(a)})})):e}function Uo(e,n){return b(this,null,function*(){const t=au(n),r=iu(e,n);if(r!=null)try{yield cs({module_or_path:Ro(r)})}catch(o){if(n==="slim")throw o}return yield t.default({module_or_path:Ro(e)}),t})}var su={full:Wo(e=>Uo(e,"full")),slim:Wo(e=>Uo(e,"slim"))};function ps(e,n){return su[n](e)}function lu(e,n){return go.create(e,n)}var go=class{constructor(){nn(this,"url","");nn(this,"glueFlavor","full");nn(this,"inner",null)}static create(e,n){const t=new uu;return t.url=e,t.glueFlavor=n!=null?n:ou(typeof e=="string"?e:e.href),t.inner=co.from(()=>ps(typeof t.url=="string"?t.url:t.url.href,t.glueFlavor)),t}getDefaultLintConfigAsJSON(){return b(this,null,function*(){return(yield this.inner).get_default_lint_config_as_json()})}getDefaultLintConfig(){return b(this,null,function*(){return(yield this.inner).get_default_lint_config()})}toTitleCase(e){return b(this,null,function*(){return(yield this.inner).to_title_case(e)})}setup(){return b(this,null,function*(){(yield this.inner).setup()})}},uu=class extends go{createLinter(e){return b(this,null,function*(){return(yield this.getBinaryModule()).Linter.new(e!=null?e:Mt.American)})}getBinaryModule(){return b(this,null,function*(){return yield co.from(()=>ps(typeof this.url=="string"?this.url:this.url.href,this.glueFlavor))})}};function cu(e){switch(e){case"plaintext":return Mn.Plain;case"typst":return Mn.Typst;case"markdown":case void 0:return Mn.Markdown;default:return console.warn(`Unknown Harper language '${String(e)}'; using markdown.`),Mn.Markdown}}function Jo(e,n){var t,r,o;return[e,cu(n==null?void 0:n.language),(t=n==null?void 0:n.forceAllHeadings)!=null?t:!1,n==null?void 0:n.regex_mask,(r=n==null?void 0:n.dedup)!=null?r:!0,(o=n==null?void 0:n.isolateEnglish)!=null?o:!1]}var du=class{constructor(e){nn(this,"binary");nn(this,"inner");nn(this,"disposed",!1);this.binary=e.binary,this.binary.setup(),this.inner=this.createInner(e.dialect)}createInner(e){return co.from(()=>b(this,null,function*(){return yield this.binary.setup(),this.binary.createLinter(e)}))}setup(){return b(this,null,function*(){yield this.lint("",{language:"plaintext"});const e=yield this.exportIgnoredLints();yield this.importIgnoredLints(e)})}lint(e,n){return b(this,null,function*(){return(yield this.inner).lint(...Jo(e,n))})}organizedLints(e,n){return b(this,null,function*(){const t=(yield this.inner).organized_lints(...Jo(e,n)),r={};for(const o of t)r[o.group]=o.lints,o.free();return r})}applySuggestion(e,n,t){return b(this,null,function*(){return(yield this.inner).apply_suggestion(e,n,t)})}isLikelyEnglish(e){return b(this,null,function*(){return(yield this.inner).is_likely_english(e)})}isolateEnglish(e){return b(this,null,function*(){return(yield this.inner).isolate_english(e)})}getLintConfig(){return b(this,null,function*(){return(yield this.inner).get_lint_config_as_object()})}getDefaultLintConfigAsJSON(){return b(this,null,function*(){return yield this.binary.getDefaultLintConfigAsJSON()})}getDefaultLintConfig(){return b(this,null,function*(){return yield this.binary.getDefaultLintConfig()})}getStructuredLintConfig(){return b(this,null,function*(){return(yield this.inner).get_structured_lint_config_as_object()})}getStructuredLintConfigJSON(){return b(this,null,function*(){return(yield this.inner).get_structured_lint_config_as_json()})}setLintConfig(e){return b(this,null,function*(){(yield this.inner).set_lint_config_from_object(e)})}getLintConfigAsJSON(){return b(this,null,function*(){return(yield this.inner).get_lint_config_as_json()})}setLintConfigWithJSON(e){return b(this,null,function*(){(yield this.inner).set_lint_config_from_json(e)})}toTitleCase(e){return b(this,null,function*(){return yield this.binary.toTitleCase(e)})}getLintDescriptions(){return b(this,null,function*(){return(yield this.inner).get_lint_descriptions_as_object()})}getLintDescriptionsAsJSON(){return b(this,null,function*(){return(yield this.inner).get_lint_descriptions_as_json()})}getLintDescriptionsHTML(){return b(this,null,function*(){return(yield this.inner).get_lint_descriptions_html_as_object()})}getLintDescriptionsHTMLAsJSON(){return b(this,null,function*(){return(yield this.inner).get_lint_descriptions_html_as_json()})}ignoreLint(e,n){return b(this,null,function*(){return yield this.ignoreLints(e,[n])})}ignoreLints(e,n){return b(this,null,function*(){(yield this.inner).ignore_lints(e,n)})}ignoreLintHash(e){return b(this,null,function*(){(yield this.inner).ignore_hashes(new BigUint64Array([e]))})}exportIgnoredLints(){return b(this,null,function*(){return(yield this.inner).export_ignored_lints()})}importIgnoredLints(e){return b(this,null,function*(){(yield this.inner).import_ignored_lints(e)})}contextHash(e,n){return b(this,null,function*(){return(yield this.inner).context_hash(e,n)})}clearIgnoredLints(){return b(this,null,function*(){(yield this.inner).clear_ignored_lints()})}clearWords(){return b(this,null,function*(){return(yield this.inner).clear_words()})}importWords(e){return b(this,null,function*(){return(yield this.inner).import_words(e)})}exportWords(){return b(this,null,function*(){return(yield this.inner).export_words()})}getDialect(){return b(this,null,function*(){return(yield this.inner).get_dialect()})}setDialect(e){return b(this,null,function*(){const n=yield this.inner;return n.get_dialect()!==e&&(n.free(),this.inner=this.createInner(e)),Promise.resolve()})}summarizeStats(e,n){return b(this,null,function*(){return(yield this.inner).summarize_stats(e,n)})}generateStatsFile(){return b(this,null,function*(){return(yield this.inner).generate_stats_file()})}importStatsFile(e){return b(this,null,function*(){return(yield this.inner).import_stats_file(e)})}loadWeirpackFromBlob(e){return b(this,null,function*(){const n=new Uint8Array(yield e.arrayBuffer());return this.loadWeirpackFromBytes(n)})}loadWeirpackFromBytes(e){return b(this,null,function*(){const n=yield this.inner,t=e instanceof Uint8Array?e:Uint8Array.from(e);return n.import_weirpack(t)})}dispose(){return b(this,null,function*(){this.disposed||(this.disposed=!0,(yield this.inner).free())})}},gu=`// \\0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
// ../../harper-wasm/pkg/harper_wasm_slim.js
var harper_wasm_slim_exports = /* @__PURE__ */ __exportAll({
	Dialect: () => Dialect$1,
	Language: () => Language$1,
	Lint: () => Lint$1,
	Linter: () => Linter$1,
	OrganizedGroup: () => OrganizedGroup$1,
	Span: () => Span$1,
	Suggestion: () => Suggestion$1,
	SuggestionKind: () => SuggestionKind$1,
	default: () => __wbg_init$1,
	get_default_lint_config: () => get_default_lint_config$1,
	get_default_lint_config_as_json: () => get_default_lint_config_as_json$1,
	initSync: () => initSync$1,
	setup: () => setup$1,
	to_title_case: () => to_title_case$1
});
/**
* Specifies an English Dialect, often used for linting.
* @enum {0 | 1 | 2 | 3 | 4}
*/
const Dialect$1 = Object.freeze({
	American: 0,
	"0": "American",
	British: 1,
	"1": "British",
	Australian: 2,
	"2": "Australian",
	Canadian: 3,
	"3": "Canadian",
	Indian: 4,
	"4": "Indian"
});
/**
* @enum {0 | 1 | 2}
*/
const Language$1 = Object.freeze({
	Plain: 0,
	"0": "Plain",
	Markdown: 1,
	"1": "Markdown",
	Typst: 2,
	"2": "Typst"
});
/**
* An error found in provided text.
*
* May include zero or more suggestions that may fix the problematic text.
*/
var Lint$1 = class Lint$1 {
	static __wrap(ptr) {
		const obj = Object.create(Lint$1.prototype);
		obj.__wbg_ptr = ptr;
		LintFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	static __unwrap(jsValue) {
		if (!(jsValue instanceof Lint$1)) return 0;
		return jsValue.__destroy_into_raw();
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LintFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_lint_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Lint}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.lint_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return Lint$1.__wrap(ret[0]);
	}
	/**
	* Get the content of the source material pointed to by [\`Self::span\`]
	* @returns {string}
	*/
	get_problem_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_get_problem_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_lint_kind(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind_pretty() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_lint_kind_pretty(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error.
	* @returns {string}
	*/
	message() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_message(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error as HTML.
	* @returns {string}
	*/
	message_html() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_message_html(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the location of the problematic text.
	* @returns {Span}
	*/
	span() {
		const ret = wasm$1.lint_span(this.__wbg_ptr);
		return Span$1.__wrap(ret);
	}
	/**
	* Equivalent to calling \`.length\` on the result of \`suggestions()\`.
	* @returns {number}
	*/
	suggestion_count() {
		return wasm$1.lint_suggestion_count(this.__wbg_ptr) >>> 0;
	}
	/**
	* Get an array of any suggestions that may resolve the issue.
	* @returns {Suggestion[]}
	*/
	suggestions() {
		const ret = wasm$1.lint_suggestions(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.lint_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Lint$1.prototype[Symbol.dispose] = Lint$1.prototype.free;
var Linter$1 = class Linter$1 {
	static __wrap(ptr) {
		const obj = Object.create(Linter$1.prototype);
		obj.__wbg_ptr = ptr;
		LinterFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LinterFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_linter_free(ptr, 0);
	}
	/**
	* Apply a suggestion from a given lint.
	* This action will be logged to the Linter's statistics.
	* @param {string} source_text
	* @param {Lint} lint
	* @param {Suggestion} suggestion
	* @returns {string}
	*/
	apply_suggestion(source_text, lint, suggestion) {
		let deferred3_0;
		let deferred3_1;
		try {
			const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN$1;
			_assertClass$1(lint, Lint$1);
			_assertClass$1(suggestion, Suggestion$1);
			const ret = wasm$1.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);
			var ptr2 = ret[0];
			var len2 = ret[1];
			if (ret[3]) {
				ptr2 = 0;
				len2 = 0;
				throw takeFromExternrefTable0$1(ret[2]);
			}
			deferred3_0 = ptr2;
			deferred3_1 = len2;
			return getStringFromWasm0$1(ptr2, len2);
		} finally {
			wasm$1.__wbindgen_free(deferred3_0, deferred3_1, 1);
		}
	}
	clear_ignored_lints() {
		wasm$1.linter_clear_ignored_lints(this.__wbg_ptr);
	}
	/**
	* Clear the user dictionary.
	*/
	clear_words() {
		wasm$1.linter_clear_words(this.__wbg_ptr);
	}
	/**
	* Compute the context hash of a given lint.
	* @param {string} source_text
	* @param {Lint} lint
	* @returns {bigint}
	*/
	context_hash(source_text, lint) {
		const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		_assertClass$1(lint, Lint$1);
		const ret = wasm$1.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);
		return BigInt.asUintN(64, ret);
	}
	/**
	* Export the linter's ignored lints as a privacy-respecting JSON list of hashes.
	* @returns {string}
	*/
	export_ignored_lints() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_export_ignored_lints(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Export words from the dictionary.
	* Note: this will only return words previously added by [\`Self::import_words\`].
	* @returns {string[]}
	*/
	export_words() {
		const ret = wasm$1.linter_export_words(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	generate_stats_file() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_generate_stats_file(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the dialect this struct was constructed for.
	* @returns {Dialect}
	*/
	get_dialect() {
		return wasm$1.linter_get_dialect(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_lint_config_as_object() {
		return wasm$1.linter_get_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {string}
	*/
	get_lint_descriptions_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_lint_descriptions_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {any}
	*/
	get_lint_descriptions_as_object() {
		return wasm$1.linter_get_lint_descriptions_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {string}
	*/
	get_lint_descriptions_html_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {any}
	*/
	get_lint_descriptions_html_as_object() {
		return wasm$1.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_structured_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.linter_get_structured_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_structured_lint_config_as_object() {
		return wasm$1.linter_get_structured_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Add a specific context hash to the ignored lints list.
	* @param {BigUint64Array} hashes
	*/
	ignore_hashes(hashes) {
		const ptr0 = passArray64ToWasm0$1(hashes, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {string} source_text
	* @param {Lint[]} lints
	*/
	ignore_lints(source_text, lints) {
		const ptr0 = passStringToWasm0$1(source_text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ptr1 = passArrayJsValueToWasm0$1(lints, wasm$1.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN$1;
		wasm$1.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);
	}
	/**
	* Import into the linter's ignored lints from a privacy-respecting JSON list of hashes.
	* @param {string} json
	*/
	import_ignored_lints(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* @param {string} file
	*/
	import_stats_file(file) {
		const ptr0 = passStringToWasm0$1(file, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* Load a Weirpack from raw bytes, merging its rules into the current linter.
	* Returns test failures if any are found, and does not import in that case.
	* @param {Uint8Array} bytes
	* @returns {any}
	*/
	import_weirpack(bytes) {
		const ptr0 = passArray8ToWasm0$1(bytes, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* Import words into the dictionary.
	* @param {string[]} additional_words
	*/
	import_words(additional_words) {
		const ptr0 = passArrayJsValueToWasm0$1(additional_words, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.linter_import_words(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* Helper method to quickly check if a plain string is likely intended to be English
	* @param {string} text
	* @returns {boolean}
	*/
	is_likely_english(text) {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		return wasm$1.linter_is_likely_english(this.__wbg_ptr, ptr0, len0) !== 0;
	}
	/**
	* Helper method to remove non-English text from a plain English document.
	* @param {string} text
	* @returns {string}
	*/
	isolate_english(text) {
		let deferred2_0;
		let deferred2_1;
		try {
			const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN$1;
			const ret = wasm$1.linter_isolate_english(this.__wbg_ptr, ptr0, len0);
			deferred2_0 = ret[0];
			deferred2_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);
		}
	}
	/**
	* Perform the configured linting on the provided text.
	*
	* If the provided regex mask cannot be parsed, this method will return an empty array.
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {Lint[]}
	*/
	lint(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* Construct a new \`Linter\`.
	* Note that this can mean constructing the curated dictionary, which is the most expensive operation
	* in Harper.
	* @param {Dialect} dialect
	* @returns {Linter}
	*/
	static new(dialect) {
		const ret = wasm$1.linter_new(dialect);
		return Linter$1.__wrap(ret);
	}
	/**
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {OrganizedGroup[]}
	*/
	organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		var ptr1 = isLikeNone$1(regex_mask) ? 0 : passStringToWasm0$1(regex_mask, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* @param {string} json
	*/
	set_lint_config_from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* @param {any} object
	*/
	set_lint_config_from_object(object) {
		const ret = wasm$1.linter_set_lint_config_from_object(this.__wbg_ptr, object);
		if (ret[1]) throw takeFromExternrefTable0$1(ret[0]);
	}
	/**
	* @param {bigint | null} [start_time]
	* @param {bigint | null} [end_time]
	* @returns {any}
	*/
	summarize_stats(start_time, end_time) {
		return wasm$1.linter_summarize_stats(this.__wbg_ptr, !isLikeNone$1(start_time), isLikeNone$1(start_time) ? BigInt(0) : start_time, !isLikeNone$1(end_time), isLikeNone$1(end_time) ? BigInt(0) : end_time);
	}
};
if (Symbol.dispose) Linter$1.prototype[Symbol.dispose] = Linter$1.prototype.free;
/**
* Used exclusively for [\`Linter::organized_lints\`]
*/
var OrganizedGroup$1 = class OrganizedGroup$1 {
	static __wrap(ptr) {
		const obj = Object.create(OrganizedGroup$1.prototype);
		obj.__wbg_ptr = ptr;
		OrganizedGroupFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		OrganizedGroupFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_organizedgroup_free(ptr, 0);
	}
	/**
	* @returns {string}
	*/
	get group() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.__wbg_get_organizedgroup_group(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {Lint[]}
	*/
	get lints() {
		const ret = wasm$1.__wbg_get_organizedgroup_lints(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0$1(ret[0], ret[1]);
		wasm$1.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @param {string} arg0
	*/
	set group(arg0) {
		const ptr0 = passStringToWasm0$1(arg0, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {Lint[]} arg0
	*/
	set lints(arg0) {
		const ptr0 = passArrayJsValueToWasm0$1(arg0, wasm$1.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN$1;
		wasm$1.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);
	}
};
if (Symbol.dispose) OrganizedGroup$1.prototype[Symbol.dispose] = OrganizedGroup$1.prototype.free;
/**
* A struct that represents two character indices in a string: a start and an end.
*/
var Span$1 = class Span$1 {
	static __wrap(ptr) {
		const obj = Object.create(Span$1.prototype);
		obj.__wbg_ptr = ptr;
		SpanFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SpanFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_span_free(ptr, 0);
	}
	/**
	* @returns {number}
	*/
	get end() {
		return wasm$1.__wbg_get_span_end(this.__wbg_ptr) >>> 0;
	}
	/**
	* @returns {number}
	*/
	get start() {
		return wasm$1.__wbg_get_span_start(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} arg0
	*/
	set end(arg0) {
		wasm$1.__wbg_set_span_end(this.__wbg_ptr, arg0);
	}
	/**
	* @param {number} arg0
	*/
	set start(arg0) {
		wasm$1.__wbg_set_span_start(this.__wbg_ptr, arg0);
	}
	/**
	* @param {string} json
	* @returns {Span}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.span_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return Span$1.__wrap(ret[0]);
	}
	/**
	* @returns {boolean}
	*/
	is_empty() {
		return wasm$1.span_is_empty(this.__wbg_ptr) !== 0;
	}
	/**
	* @returns {number}
	*/
	len() {
		return wasm$1.span_len(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} start
	* @param {number} end
	* @returns {Span}
	*/
	static new(start, end) {
		const ret = wasm$1.span_new(start, end);
		return Span$1.__wrap(ret);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.span_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Span$1.prototype[Symbol.dispose] = Span$1.prototype.free;
/**
* A suggestion to fix a Lint.
*/
var Suggestion$1 = class Suggestion$1 {
	static __wrap(ptr) {
		const obj = Object.create(Suggestion$1.prototype);
		obj.__wbg_ptr = ptr;
		SuggestionFinalization$1.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SuggestionFinalization$1.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm$1.__wbg_suggestion_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Suggestion}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0$1(json, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.suggestion_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0$1(ret[1]);
		return Suggestion$1.__wrap(ret[0]);
	}
	/**
	* Get the text that is going to replace the problematic section.
	* If [\`Self::kind\`] is \`SuggestionKind::Remove\`, this will return an empty
	* string.
	* @returns {string}
	*/
	get_replacement_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.suggestion_get_replacement_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {SuggestionKind}
	*/
	kind() {
		return wasm$1.suggestion_kind(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm$1.suggestion_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0$1(ret[0], ret[1]);
		} finally {
			wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Suggestion$1.prototype[Symbol.dispose] = Suggestion$1.prototype.free;
/**
* Tags the variant of suggestion.
* @enum {0 | 1 | 2}
*/
const SuggestionKind$1 = Object.freeze({
	/**
	* Replace the problematic text.
	*/
	Replace: 0,
	"0": "Replace",
	/**
	* Remove the problematic text.
	*/
	Remove: 1,
	"1": "Remove",
	/**
	* Insert additional text after the error.
	*/
	InsertAfter: 2,
	"2": "InsertAfter"
});
/**
* @returns {any}
*/
function get_default_lint_config$1() {
	return wasm$1.get_default_lint_config();
}
/**
* @returns {string}
*/
function get_default_lint_config_as_json$1() {
	let deferred1_0;
	let deferred1_1;
	try {
		const ret = wasm$1.get_default_lint_config_as_json();
		deferred1_0 = ret[0];
		deferred1_1 = ret[1];
		return getStringFromWasm0$1(ret[0], ret[1]);
	} finally {
		wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
	}
}
/**
* Set up the WebAssembly module's logging.
*/
function setup$1() {
	wasm$1.setup();
}
/**
* @param {string} text
* @returns {string}
*/
function to_title_case$1(text) {
	let deferred2_0;
	let deferred2_1;
	try {
		const ptr0 = passStringToWasm0$1(text, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN$1;
		const ret = wasm$1.to_title_case(ptr0, len0);
		deferred2_0 = ret[0];
		deferred2_1 = ret[1];
		return getStringFromWasm0$1(ret[0], ret[1]);
	} finally {
		wasm$1.__wbindgen_free(deferred2_0, deferred2_1, 1);
	}
}
function __wbg_get_imports$1() {
	return {
		__proto__: null,
		"./harper_wasm_slim_bg.js": {
			__proto__: null,
			__wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
				return Error(getStringFromWasm0$1(arg0, arg1));
			},
			__wbg_String_8564e559799eccda: function(arg0, arg1) {
				const ptr1 = passStringToWasm0$1(String(arg1), wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
				const v = arg0;
				const ret = typeof v === "boolean" ? v : void 0;
				return isLikeNone$1(ret) ? 16777215 : ret ? 1 : 0;
			},
			__wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
				const ptr1 = passStringToWasm0$1(debugString$1(arg1), wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
				return typeof arg0 === "function";
			},
			__wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
				const val = arg0;
				return typeof val === "object" && val !== null;
			},
			__wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
				return typeof arg0 === "string";
			},
			__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {
				return arg0 == arg1;
			},
			__wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "number" ? obj : void 0;
				getDataViewMemory0$1().setFloat64(arg0 + 8, isLikeNone$1(ret) ? 0 : ret, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, !isLikeNone$1(ret), true);
			},
			__wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "string" ? obj : void 0;
				var ptr1 = isLikeNone$1(ret) ? 0 : passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				var len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
				throw new Error(getStringFromWasm0$1(arg0, arg1));
			},
			__wbg_call_6137034ef55c9d0f: function() {
				return handleError$1(function(arg0, arg1) {
					return arg0.call(arg1);
				}, arguments);
			},
			__wbg_done_b41a1d26cdb37fb6: function(arg0) {
				return arg0.done;
			},
			__wbg_entries_fb6397112b1de25f: function(arg0) {
				return Object.entries(arg0);
			},
			__wbg_error_757e9472f8410341: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.error(getStringFromWasm0$1(arg0, arg1));
				} finally {
					wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_getRandomValues_973dabfb0ad1769f: function() {
				return handleError$1(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));
				}, arguments);
			},
			__wbg_getRandomValues_a608c4436c19407a: function() {
				return handleError$1(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0$1(arg0, arg1));
				}, arguments);
			},
			__wbg_getTime_f5a55efff2585d5d: function(arg0) {
				return arg0.getTime();
			},
			__wbg_get_658f6698067d9515: function() {
				return handleError$1(function(arg0, arg1) {
					return Reflect.get(arg0, arg1);
				}, arguments);
			},
			__wbg_get_6c896e0571ddae51: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
				let result;
				try {
					result = arg0 instanceof ArrayBuffer;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
				let result;
				try {
					result = arg0 instanceof Uint8Array;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_iterator_e3c31c892080e444: function() {
				return Symbol.iterator;
			},
			__wbg_length_7f3c00c40364105e: function(arg0) {
				return arg0.length;
			},
			__wbg_length_d4bdea10311bd9cf: function(arg0) {
				return arg0.length;
			},
			__wbg_lint_new: function(arg0) {
				return Lint$1.__wrap(arg0);
			},
			__wbg_lint_unwrap: function(arg0) {
				return Lint$1.__unwrap(arg0);
			},
			__wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3), getStringFromWasm0$1(arg4, arg5), getStringFromWasm0$1(arg6, arg7));
				} finally {
					wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_log_a54ca6b45e09078a: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0$1(arg0, arg1));
				} finally {
					wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {
				performance.mark(getStringFromWasm0$1(arg0, arg1));
			},
			__wbg_measure_0e21b33a1c6e3a29: function() {
				return handleError$1(function(arg0, arg1, arg2, arg3) {
					let deferred0_0;
					let deferred0_1;
					let deferred1_0;
					let deferred1_1;
					try {
						deferred0_0 = arg0;
						deferred0_1 = arg1;
						deferred1_0 = arg2;
						deferred1_1 = arg3;
						performance.measure(getStringFromWasm0$1(arg0, arg1), getStringFromWasm0$1(arg2, arg3));
					} finally {
						wasm$1.__wbindgen_free(deferred0_0, deferred0_1, 1);
						wasm$1.__wbindgen_free(deferred1_0, deferred1_1, 1);
					}
				}, arguments);
			},
			__wbg_new_0_72d020f0c63443d4: function() {
				return /* @__PURE__ */ new Date();
			},
			__wbg_new_1dbf7428bba60a42: function(arg0) {
				return new Uint8Array(arg0);
			},
			__wbg_new_227d7c05414eb861: function() {
				return /* @__PURE__ */ new Error();
			},
			__wbg_new_28744009d011f847: function() {
				return /* @__PURE__ */ new Map();
			},
			__wbg_new_617a8cdb8bb1130e: function() {
				return /* @__PURE__ */ new Object();
			},
			__wbg_new_ee2291f50781bf1d: function() {
				return new Array();
			},
			__wbg_next_33784799010f1bbe: function(arg0) {
				return arg0.next;
			},
			__wbg_next_f4aac29c42af995c: function() {
				return handleError$1(function(arg0) {
					return arg0.next();
				}, arguments);
			},
			__wbg_organizedgroup_new: function(arg0) {
				return OrganizedGroup$1.__wrap(arg0);
			},
			__wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
				Uint8Array.prototype.set.call(getArrayU8FromWasm0$1(arg0, arg1), arg2);
			},
			__wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {
				return arg0.set(arg1, arg2);
			},
			__wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
				arg0[arg1] = arg2;
			},
			__wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {
				arg0[arg1 >>> 0] = arg2;
			},
			__wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
				const ret = arg1.stack;
				const ptr1 = passStringToWasm0$1(ret, wasm$1.__wbindgen_malloc, wasm$1.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN$1;
				getDataViewMemory0$1().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0$1().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg_suggestion_new: function(arg0) {
				return Suggestion$1.__wrap(arg0);
			},
			__wbg_value_f3c585ee8f5ba40c: function(arg0) {
				return arg0.value;
			},
			__wbindgen_generic_0000000000000001: function(arg0) {
				return arg0;
			},
			__wbindgen_generic_0000000000000002: function(arg0, arg1) {
				return getStringFromWasm0$1(arg0, arg1);
			},
			__wbindgen_init_externref_table: function() {
				const table = wasm$1.__wbindgen_externrefs;
				const offset = table.grow(4);
				table.set(0, void 0);
				table.set(offset + 0, void 0);
				table.set(offset + 1, null);
				table.set(offset + 2, true);
				table.set(offset + 3, false);
			}
		}
	};
}
const LintFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_lint_free(ptr, 1));
const LinterFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_linter_free(ptr, 1));
const OrganizedGroupFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_organizedgroup_free(ptr, 1));
const SpanFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_span_free(ptr, 1));
const SuggestionFinalization$1 = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm$1.__wbg_suggestion_free(ptr, 1));
function addToExternrefTable0$1(obj) {
	const idx = wasm$1.__externref_table_alloc();
	wasm$1.__wbindgen_externrefs.set(idx, obj);
	return idx;
}
function _assertClass$1(instance, klass) {
	if (!(instance instanceof klass)) throw new Error(\`expected instance of \${klass.name}\`);
}
function debugString$1(val) {
	const type = typeof val;
	if (type == "number" || type == "boolean" || val == null) return \`\${val}\`;
	if (type == "string") return \`"\${val}"\`;
	if (type == "symbol") {
		const description = val.description;
		if (description == null) return "Symbol";
		else return \`Symbol(\${description})\`;
	}
	if (type == "function") {
		const name = val.name;
		if (typeof name == "string" && name.length > 0) return \`Function(\${name})\`;
		else return "Function";
	}
	if (Array.isArray(val)) {
		const length = val.length;
		let debug = "[";
		if (length > 0) debug += debugString$1(val[0]);
		for (let i = 1; i < length; i++) debug += ", " + debugString$1(val[i]);
		debug += "]";
		return debug;
	}
	const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));
	let className;
	if (builtInMatches && builtInMatches.length > 1) className = builtInMatches[1];
	else return toString.call(val);
	if (className == "Object") try {
		return "Object(" + JSON.stringify(val) + ")";
	} catch (_) {
		return "Object";
	}
	if (val instanceof Error) return \`\${val.name}: \${val.message}\\n\${val.stack}\`;
	return className;
}
function getArrayJsValueFromWasm0$1(ptr, len) {
	ptr = ptr >>> 0;
	const mem = getDataViewMemory0$1();
	const result = [];
	for (let i = ptr; i < ptr + 4 * len; i += 4) result.push(wasm$1.__wbindgen_externrefs.get(mem.getUint32(i, true)));
	wasm$1.__externref_drop_slice(ptr, len);
	return result;
}
function getArrayU8FromWasm0$1(ptr, len) {
	ptr = ptr >>> 0;
	return getUint8ArrayMemory0$1().subarray(ptr / 1, ptr / 1 + len);
}
let cachedBigUint64ArrayMemory0$1 = null;
function getBigUint64ArrayMemory0$1() {
	if (cachedBigUint64ArrayMemory0$1 === null || cachedBigUint64ArrayMemory0$1.byteLength === 0) cachedBigUint64ArrayMemory0$1 = new BigUint64Array(wasm$1.memory.buffer);
	return cachedBigUint64ArrayMemory0$1;
}
let cachedDataViewMemory0$1 = null;
function getDataViewMemory0$1() {
	if (cachedDataViewMemory0$1 === null || cachedDataViewMemory0$1.buffer.detached === true || cachedDataViewMemory0$1.buffer.detached === void 0 && cachedDataViewMemory0$1.buffer !== wasm$1.memory.buffer) cachedDataViewMemory0$1 = new DataView(wasm$1.memory.buffer);
	return cachedDataViewMemory0$1;
}
function getStringFromWasm0$1(ptr, len) {
	return decodeText$1(ptr >>> 0, len);
}
let cachedUint8ArrayMemory0$1 = null;
function getUint8ArrayMemory0$1() {
	if (cachedUint8ArrayMemory0$1 === null || cachedUint8ArrayMemory0$1.byteLength === 0) cachedUint8ArrayMemory0$1 = new Uint8Array(wasm$1.memory.buffer);
	return cachedUint8ArrayMemory0$1;
}
function handleError$1(f, args) {
	try {
		return f.apply(this, args);
	} catch (e) {
		const idx = addToExternrefTable0$1(e);
		wasm$1.__wbindgen_exn_store(idx);
	}
}
function isLikeNone$1(x) {
	return x === void 0 || x === null;
}
function passArray64ToWasm0$1(arg, malloc) {
	const ptr = malloc(arg.length * 8, 8) >>> 0;
	getBigUint64ArrayMemory0$1().set(arg, ptr / 8);
	WASM_VECTOR_LEN$1 = arg.length;
	return ptr;
}
function passArray8ToWasm0$1(arg, malloc) {
	const ptr = malloc(arg.length * 1, 1) >>> 0;
	getUint8ArrayMemory0$1().set(arg, ptr / 1);
	WASM_VECTOR_LEN$1 = arg.length;
	return ptr;
}
function passArrayJsValueToWasm0$1(array, malloc) {
	const ptr = malloc(array.length * 4, 4) >>> 0;
	for (let i = 0; i < array.length; i++) {
		const add = addToExternrefTable0$1(array[i]);
		getDataViewMemory0$1().setUint32(ptr + 4 * i, add, true);
	}
	WASM_VECTOR_LEN$1 = array.length;
	return ptr;
}
function passStringToWasm0$1(arg, malloc, realloc) {
	if (realloc === void 0) {
		const buf = cachedTextEncoder$1.encode(arg);
		const ptr = malloc(buf.length, 1) >>> 0;
		getUint8ArrayMemory0$1().subarray(ptr, ptr + buf.length).set(buf);
		WASM_VECTOR_LEN$1 = buf.length;
		return ptr;
	}
	let len = arg.length;
	let ptr = malloc(len, 1) >>> 0;
	const mem = getUint8ArrayMemory0$1();
	let offset = 0;
	for (; offset < len; offset++) {
		const code = arg.charCodeAt(offset);
		if (code > 127) break;
		mem[ptr + offset] = code;
	}
	if (offset !== len) {
		if (offset !== 0) arg = arg.slice(offset);
		ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
		const view = getUint8ArrayMemory0$1().subarray(ptr + offset, ptr + len);
		const ret = cachedTextEncoder$1.encodeInto(arg, view);
		offset += ret.written;
		ptr = realloc(ptr, len, offset, 1) >>> 0;
	}
	WASM_VECTOR_LEN$1 = offset;
	return ptr;
}
function takeFromExternrefTable0$1(idx) {
	const value = wasm$1.__wbindgen_externrefs.get(idx);
	wasm$1.__externref_table_dealloc(idx);
	return value;
}
let cachedTextDecoder$1 = new TextDecoder("utf-8", {
	ignoreBOM: true,
	fatal: true
});
cachedTextDecoder$1.decode();
const MAX_SAFARI_DECODE_BYTES$1 = 2146435072;
let numBytesDecoded$1 = 0;
function decodeText$1(ptr, len) {
	numBytesDecoded$1 += len;
	if (numBytesDecoded$1 >= MAX_SAFARI_DECODE_BYTES$1) {
		cachedTextDecoder$1 = new TextDecoder("utf-8", {
			ignoreBOM: true,
			fatal: true
		});
		cachedTextDecoder$1.decode();
		numBytesDecoded$1 = len;
	}
	return cachedTextDecoder$1.decode(getUint8ArrayMemory0$1().subarray(ptr, ptr + len));
}
const cachedTextEncoder$1 = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder$1)) cachedTextEncoder$1.encodeInto = function(arg, view) {
	const buf = cachedTextEncoder$1.encode(arg);
	view.set(buf);
	return {
		read: arg.length,
		written: buf.length
	};
};
let WASM_VECTOR_LEN$1 = 0;
let wasm$1;
function __wbg_finalize_init$1(instance, module) {
	wasm$1 = instance.exports;
	cachedBigUint64ArrayMemory0$1 = null;
	cachedDataViewMemory0$1 = null;
	cachedUint8ArrayMemory0$1 = null;
	wasm$1.__wbindgen_start();
	return wasm$1;
}
async function __wbg_load$1(module, imports) {
	if (typeof Response === "function" && module instanceof Response) {
		if (!module.ok) throw new Error(\`failed to fetch Wasm: \${module.status} \${module.statusText} fetching '\${module.url}'\`);
		if (typeof WebAssembly.instantiateStreaming === "function") try {
			return await WebAssembly.instantiateStreaming(module, imports);
		} catch (e) {
			if (expectedResponseType(module.type) && module.headers.get("Content-Type") !== "application/wasm") console.warn("\`WebAssembly.instantiateStreaming\` failed because your server does not serve Wasm with \`application/wasm\` MIME type. Falling back to \`WebAssembly.instantiate\` which is slower. Original error:\\n", e);
			else throw e;
		}
		const bytes = await module.arrayBuffer();
		return await WebAssembly.instantiate(bytes, imports);
	} else {
		const instance = await WebAssembly.instantiate(module, imports);
		if (instance instanceof WebAssembly.Instance) return {
			instance,
			module
		};
		else return instance;
	}
	function expectedResponseType(type) {
		switch (type) {
			case "basic":
			case "cors":
			case "default": return true;
		}
		return false;
	}
}
function initSync$1(module) {
	if (wasm$1 !== void 0) return wasm$1;
	if (module !== void 0) {
		if (Object.getPrototypeOf(module) === Object.prototype) ({module} = module);
		else console.warn("using deprecated parameters for \`initSync()\`; pass a single object instead");
	}
	const imports = __wbg_get_imports$1();
	if (!(module instanceof WebAssembly.Module)) module = new WebAssembly.Module(module);
	return __wbg_finalize_init$1(new WebAssembly.Instance(module, imports), module);
}
async function __wbg_init$1(module_or_path) {
	if (wasm$1 !== void 0) return wasm$1;
	if (module_or_path !== void 0) {
		if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({module_or_path} = module_or_path);
		else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
	}
	if (module_or_path === void 0) module_or_path = new URL();
	const imports = __wbg_get_imports$1();
	if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
	const { instance, module } = await __wbg_load$1(await module_or_path, imports);
	return __wbg_finalize_init$1(instance, module);
}
// ../../harper-wasm/pkg/harper_wasm.js
var harper_wasm_exports = /* @__PURE__ */ __exportAll({
	Dialect: () => Dialect,
	Language: () => Language,
	Lint: () => Lint,
	Linter: () => Linter,
	OrganizedGroup: () => OrganizedGroup,
	Span: () => Span,
	Suggestion: () => Suggestion,
	SuggestionKind: () => SuggestionKind,
	default: () => __wbg_init,
	get_default_lint_config: () => get_default_lint_config,
	get_default_lint_config_as_json: () => get_default_lint_config_as_json,
	initSync: () => initSync,
	setup: () => setup,
	to_title_case: () => to_title_case
});
/**
* Specifies an English Dialect, often used for linting.
* @enum {0 | 1 | 2 | 3 | 4}
*/
const Dialect = Object.freeze({
	American: 0,
	"0": "American",
	British: 1,
	"1": "British",
	Australian: 2,
	"2": "Australian",
	Canadian: 3,
	"3": "Canadian",
	Indian: 4,
	"4": "Indian"
});
/**
* @enum {0 | 1 | 2}
*/
const Language = Object.freeze({
	Plain: 0,
	"0": "Plain",
	Markdown: 1,
	"1": "Markdown",
	Typst: 2,
	"2": "Typst"
});
/**
* An error found in provided text.
*
* May include zero or more suggestions that may fix the problematic text.
*/
var Lint = class Lint {
	static __wrap(ptr) {
		const obj = Object.create(Lint.prototype);
		obj.__wbg_ptr = ptr;
		LintFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	static __unwrap(jsValue) {
		if (!(jsValue instanceof Lint)) return 0;
		return jsValue.__destroy_into_raw();
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LintFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_lint_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Lint}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.lint_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return Lint.__wrap(ret[0]);
	}
	/**
	* Get the content of the source material pointed to by [\`Self::span\`]
	* @returns {string}
	*/
	get_problem_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_get_problem_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_lint_kind(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a string representing the general category of the lint.
	* @returns {string}
	*/
	lint_kind_pretty() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_lint_kind_pretty(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error.
	* @returns {string}
	*/
	message() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_message(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a description of the error as HTML.
	* @returns {string}
	*/
	message_html() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_message_html(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the location of the problematic text.
	* @returns {Span}
	*/
	span() {
		const ret = wasm.lint_span(this.__wbg_ptr);
		return Span.__wrap(ret);
	}
	/**
	* Equivalent to calling \`.length\` on the result of \`suggestions()\`.
	* @returns {number}
	*/
	suggestion_count() {
		return wasm.lint_suggestion_count(this.__wbg_ptr) >>> 0;
	}
	/**
	* Get an array of any suggestions that may resolve the issue.
	* @returns {Suggestion[]}
	*/
	suggestions() {
		const ret = wasm.lint_suggestions(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.lint_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Lint.prototype[Symbol.dispose] = Lint.prototype.free;
var Linter = class Linter {
	static __wrap(ptr) {
		const obj = Object.create(Linter.prototype);
		obj.__wbg_ptr = ptr;
		LinterFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		LinterFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_linter_free(ptr, 0);
	}
	/**
	* Apply a suggestion from a given lint.
	* This action will be logged to the Linter's statistics.
	* @param {string} source_text
	* @param {Lint} lint
	* @param {Suggestion} suggestion
	* @returns {string}
	*/
	apply_suggestion(source_text, lint, suggestion) {
		let deferred3_0;
		let deferred3_1;
		try {
			const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN;
			_assertClass(lint, Lint);
			_assertClass(suggestion, Suggestion);
			const ret = wasm.linter_apply_suggestion(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr, suggestion.__wbg_ptr);
			var ptr2 = ret[0];
			var len2 = ret[1];
			if (ret[3]) {
				ptr2 = 0;
				len2 = 0;
				throw takeFromExternrefTable0(ret[2]);
			}
			deferred3_0 = ptr2;
			deferred3_1 = len2;
			return getStringFromWasm0(ptr2, len2);
		} finally {
			wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
		}
	}
	clear_ignored_lints() {
		wasm.linter_clear_ignored_lints(this.__wbg_ptr);
	}
	/**
	* Clear the user dictionary.
	*/
	clear_words() {
		wasm.linter_clear_words(this.__wbg_ptr);
	}
	/**
	* Compute the context hash of a given lint.
	* @param {string} source_text
	* @param {Lint} lint
	* @returns {bigint}
	*/
	context_hash(source_text, lint) {
		const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		_assertClass(lint, Lint);
		const ret = wasm.linter_context_hash(this.__wbg_ptr, ptr0, len0, lint.__wbg_ptr);
		return BigInt.asUintN(64, ret);
	}
	/**
	* Export the linter's ignored lints as a privacy-respecting JSON list of hashes.
	* @returns {string}
	*/
	export_ignored_lints() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_export_ignored_lints(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Export words from the dictionary.
	* Note: this will only return words previously added by [\`Self::import_words\`].
	* @returns {string[]}
	*/
	export_words() {
		const ret = wasm.linter_export_words(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @returns {string}
	*/
	generate_stats_file() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_generate_stats_file(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get the dialect this struct was constructed for.
	* @returns {Dialect}
	*/
	get_dialect() {
		return wasm.linter_get_dialect(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_lint_config_as_object() {
		return wasm.linter_get_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {string}
	*/
	get_lint_descriptions_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_lint_descriptions_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as Markdown.
	* @returns {any}
	*/
	get_lint_descriptions_as_object() {
		return wasm.linter_get_lint_descriptions_as_object(this.__wbg_ptr);
	}
	/**
	* Get a JSON map containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {string}
	*/
	get_lint_descriptions_html_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_lint_descriptions_html_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* Get a Record containing the descriptions of all the linting rules, formatted as HTML.
	* @returns {any}
	*/
	get_lint_descriptions_html_as_object() {
		return wasm.linter_get_lint_descriptions_html_as_object(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	get_structured_lint_config_as_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.linter_get_structured_lint_config_as_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {any}
	*/
	get_structured_lint_config_as_object() {
		return wasm.linter_get_structured_lint_config_as_object(this.__wbg_ptr);
	}
	/**
	* Add a specific context hash to the ignored lints list.
	* @param {BigUint64Array} hashes
	*/
	ignore_hashes(hashes) {
		const ptr0 = passArray64ToWasm0(hashes, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.linter_ignore_hashes(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {string} source_text
	* @param {Lint[]} lints
	*/
	ignore_lints(source_text, lints) {
		const ptr0 = passStringToWasm0(source_text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ptr1 = passArrayJsValueToWasm0(lints, wasm.__wbindgen_malloc);
		const len1 = WASM_VECTOR_LEN;
		wasm.linter_ignore_lints(this.__wbg_ptr, ptr0, len0, ptr1, len1);
	}
	/**
	* Import into the linter's ignored lints from a privacy-respecting JSON list of hashes.
	* @param {string} json
	*/
	import_ignored_lints(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_import_ignored_lints(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {string} file
	*/
	import_stats_file(file) {
		const ptr0 = passStringToWasm0(file, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_import_stats_file(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* Load a Weirpack from raw bytes, merging its rules into the current linter.
	* Returns test failures if any are found, and does not import in that case.
	* @param {Uint8Array} bytes
	* @returns {any}
	*/
	import_weirpack(bytes) {
		const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_import_weirpack(this.__wbg_ptr, ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return takeFromExternrefTable0(ret[0]);
	}
	/**
	* Import words into the dictionary.
	* @param {string[]} additional_words
	*/
	import_words(additional_words) {
		const ptr0 = passArrayJsValueToWasm0(additional_words, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.linter_import_words(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* Helper method to quickly check if a plain string is likely intended to be English
	* @param {string} text
	* @returns {boolean}
	*/
	is_likely_english(text) {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		return wasm.linter_is_likely_english(this.__wbg_ptr, ptr0, len0) !== 0;
	}
	/**
	* Helper method to remove non-English text from a plain English document.
	* @param {string} text
	* @returns {string}
	*/
	isolate_english(text) {
		let deferred2_0;
		let deferred2_1;
		try {
			const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
			const len0 = WASM_VECTOR_LEN;
			const ret = wasm.linter_isolate_english(this.__wbg_ptr, ptr0, len0);
			deferred2_0 = ret[0];
			deferred2_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
		}
	}
	/**
	* Perform the configured linting on the provided text.
	*
	* If the provided regex mask cannot be parsed, this method will return an empty array.
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {Lint[]}
	*/
	lint(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.linter_lint(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* Construct a new \`Linter\`.
	* Note that this can mean constructing the curated dictionary, which is the most expensive operation
	* in Harper.
	* @param {Dialect} dialect
	* @returns {Linter}
	*/
	static new(dialect) {
		const ret = wasm.linter_new(dialect);
		return Linter.__wrap(ret);
	}
	/**
	* @param {string} text
	* @param {Language} language
	* @param {boolean} all_headings
	* @param {string | null | undefined} regex_mask
	* @param {boolean} dedup
	* @param {boolean} isolate_english
	* @returns {OrganizedGroup[]}
	*/
	organized_lints(text, language, all_headings, regex_mask, dedup, isolate_english) {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		var ptr1 = isLikeNone(regex_mask) ? 0 : passStringToWasm0(regex_mask, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		var len1 = WASM_VECTOR_LEN;
		const ret = wasm.linter_organized_lints(this.__wbg_ptr, ptr0, len0, language, all_headings, ptr1, len1, dedup, isolate_english);
		var v3 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v3;
	}
	/**
	* @param {string} json
	*/
	set_lint_config_from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.linter_set_lint_config_from_json(this.__wbg_ptr, ptr0, len0);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {any} object
	*/
	set_lint_config_from_object(object) {
		const ret = wasm.linter_set_lint_config_from_object(this.__wbg_ptr, object);
		if (ret[1]) throw takeFromExternrefTable0(ret[0]);
	}
	/**
	* @param {bigint | null} [start_time]
	* @param {bigint | null} [end_time]
	* @returns {any}
	*/
	summarize_stats(start_time, end_time) {
		return wasm.linter_summarize_stats(this.__wbg_ptr, !isLikeNone(start_time), isLikeNone(start_time) ? BigInt(0) : start_time, !isLikeNone(end_time), isLikeNone(end_time) ? BigInt(0) : end_time);
	}
};
if (Symbol.dispose) Linter.prototype[Symbol.dispose] = Linter.prototype.free;
/**
* Used exclusively for [\`Linter::organized_lints\`]
*/
var OrganizedGroup = class OrganizedGroup {
	static __wrap(ptr) {
		const obj = Object.create(OrganizedGroup.prototype);
		obj.__wbg_ptr = ptr;
		OrganizedGroupFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		OrganizedGroupFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_organizedgroup_free(ptr, 0);
	}
	/**
	* @returns {string}
	*/
	get group() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.__wbg_get_organizedgroup_group(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {Lint[]}
	*/
	get lints() {
		const ret = wasm.__wbg_get_organizedgroup_lints(this.__wbg_ptr);
		var v1 = getArrayJsValueFromWasm0(ret[0], ret[1]);
		wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
		return v1;
	}
	/**
	* @param {string} arg0
	*/
	set group(arg0) {
		const ptr0 = passStringToWasm0(arg0, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.__wbg_set_organizedgroup_group(this.__wbg_ptr, ptr0, len0);
	}
	/**
	* @param {Lint[]} arg0
	*/
	set lints(arg0) {
		const ptr0 = passArrayJsValueToWasm0(arg0, wasm.__wbindgen_malloc);
		const len0 = WASM_VECTOR_LEN;
		wasm.__wbg_set_organizedgroup_lints(this.__wbg_ptr, ptr0, len0);
	}
};
if (Symbol.dispose) OrganizedGroup.prototype[Symbol.dispose] = OrganizedGroup.prototype.free;
/**
* A struct that represents two character indices in a string: a start and an end.
*/
var Span = class Span {
	static __wrap(ptr) {
		const obj = Object.create(Span.prototype);
		obj.__wbg_ptr = ptr;
		SpanFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SpanFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_span_free(ptr, 0);
	}
	/**
	* @returns {number}
	*/
	get end() {
		return wasm.__wbg_get_span_end(this.__wbg_ptr) >>> 0;
	}
	/**
	* @returns {number}
	*/
	get start() {
		return wasm.__wbg_get_span_start(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} arg0
	*/
	set end(arg0) {
		wasm.__wbg_set_span_end(this.__wbg_ptr, arg0);
	}
	/**
	* @param {number} arg0
	*/
	set start(arg0) {
		wasm.__wbg_set_span_start(this.__wbg_ptr, arg0);
	}
	/**
	* @param {string} json
	* @returns {Span}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.span_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return Span.__wrap(ret[0]);
	}
	/**
	* @returns {boolean}
	*/
	is_empty() {
		return wasm.span_is_empty(this.__wbg_ptr) !== 0;
	}
	/**
	* @returns {number}
	*/
	len() {
		return wasm.span_len(this.__wbg_ptr) >>> 0;
	}
	/**
	* @param {number} start
	* @param {number} end
	* @returns {Span}
	*/
	static new(start, end) {
		const ret = wasm.span_new(start, end);
		return Span.__wrap(ret);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.span_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Span.prototype[Symbol.dispose] = Span.prototype.free;
/**
* A suggestion to fix a Lint.
*/
var Suggestion = class Suggestion {
	static __wrap(ptr) {
		const obj = Object.create(Suggestion.prototype);
		obj.__wbg_ptr = ptr;
		SuggestionFinalization.register(obj, obj.__wbg_ptr, obj);
		return obj;
	}
	__destroy_into_raw() {
		const ptr = this.__wbg_ptr;
		this.__wbg_ptr = 0;
		SuggestionFinalization.unregister(this);
		return ptr;
	}
	free() {
		const ptr = this.__destroy_into_raw();
		wasm.__wbg_suggestion_free(ptr, 0);
	}
	/**
	* @param {string} json
	* @returns {Suggestion}
	*/
	static from_json(json) {
		const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.suggestion_from_json(ptr0, len0);
		if (ret[2]) throw takeFromExternrefTable0(ret[1]);
		return Suggestion.__wrap(ret[0]);
	}
	/**
	* Get the text that is going to replace the problematic section.
	* If [\`Self::kind\`] is \`SuggestionKind::Remove\`, this will return an empty
	* string.
	* @returns {string}
	*/
	get_replacement_text() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.suggestion_get_replacement_text(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
	/**
	* @returns {SuggestionKind}
	*/
	kind() {
		return wasm.suggestion_kind(this.__wbg_ptr);
	}
	/**
	* @returns {string}
	*/
	to_json() {
		let deferred1_0;
		let deferred1_1;
		try {
			const ret = wasm.suggestion_to_json(this.__wbg_ptr);
			deferred1_0 = ret[0];
			deferred1_1 = ret[1];
			return getStringFromWasm0(ret[0], ret[1]);
		} finally {
			wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
		}
	}
};
if (Symbol.dispose) Suggestion.prototype[Symbol.dispose] = Suggestion.prototype.free;
/**
* Tags the variant of suggestion.
* @enum {0 | 1 | 2}
*/
const SuggestionKind = Object.freeze({
	/**
	* Replace the problematic text.
	*/
	Replace: 0,
	"0": "Replace",
	/**
	* Remove the problematic text.
	*/
	Remove: 1,
	"1": "Remove",
	/**
	* Insert additional text after the error.
	*/
	InsertAfter: 2,
	"2": "InsertAfter"
});
/**
* @returns {any}
*/
function get_default_lint_config() {
	return wasm.get_default_lint_config();
}
/**
* @returns {string}
*/
function get_default_lint_config_as_json() {
	let deferred1_0;
	let deferred1_1;
	try {
		const ret = wasm.get_default_lint_config_as_json();
		deferred1_0 = ret[0];
		deferred1_1 = ret[1];
		return getStringFromWasm0(ret[0], ret[1]);
	} finally {
		wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
	}
}
/**
* Set up the WebAssembly module's logging.
*/
function setup() {
	wasm.setup();
}
/**
* @param {string} text
* @returns {string}
*/
function to_title_case(text) {
	let deferred2_0;
	let deferred2_1;
	try {
		const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
		const len0 = WASM_VECTOR_LEN;
		const ret = wasm.to_title_case(ptr0, len0);
		deferred2_0 = ret[0];
		deferred2_1 = ret[1];
		return getStringFromWasm0(ret[0], ret[1]);
	} finally {
		wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
	}
}
function __wbg_get_imports() {
	return {
		__proto__: null,
		"./harper_wasm_bg.js": {
			__proto__: null,
			__wbg_Error_30c8987f7c2ed4e2: function(arg0, arg1) {
				return Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_String_8564e559799eccda: function(arg0, arg1) {
				const ptr1 = passStringToWasm0(String(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
				const v = arg0;
				const ret = typeof v === "boolean" ? v : void 0;
				return isLikeNone(ret) ? 16777215 : ret ? 1 : 0;
			},
			__wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
				const ptr1 = passStringToWasm0(debugString(arg1), wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
				return typeof arg0 === "function";
			},
			__wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
				const val = arg0;
				return typeof val === "object" && val !== null;
			},
			__wbg___wbindgen_is_string_90b56bc79aad6f6c: function(arg0) {
				return typeof arg0 === "string";
			},
			__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(arg0, arg1) {
				return arg0 == arg1;
			},
			__wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "number" ? obj : void 0;
				getDataViewMemory0().setFloat64(arg0 + 8, isLikeNone(ret) ? 0 : ret, true);
				getDataViewMemory0().setInt32(arg0 + 0, !isLikeNone(ret), true);
			},
			__wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
				const obj = arg1;
				const ret = typeof obj === "string" ? obj : void 0;
				var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				var len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
				throw new Error(getStringFromWasm0(arg0, arg1));
			},
			__wbg_call_6137034ef55c9d0f: function() {
				return handleError(function(arg0, arg1) {
					return arg0.call(arg1);
				}, arguments);
			},
			__wbg_done_b41a1d26cdb37fb6: function(arg0) {
				return arg0.done;
			},
			__wbg_entries_fb6397112b1de25f: function(arg0) {
				return Object.entries(arg0);
			},
			__wbg_error_757e9472f8410341: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.error(getStringFromWasm0(arg0, arg1));
				} finally {
					wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_getRandomValues_973dabfb0ad1769f: function() {
				return handleError(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
				}, arguments);
			},
			__wbg_getRandomValues_a608c4436c19407a: function() {
				return handleError(function(arg0, arg1) {
					globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
				}, arguments);
			},
			__wbg_getTime_f5a55efff2585d5d: function(arg0) {
				return arg0.getTime();
			},
			__wbg_get_658f6698067d9515: function() {
				return handleError(function(arg0, arg1) {
					return Reflect.get(arg0, arg1);
				}, arguments);
			},
			__wbg_get_6c896e0571ddae51: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
				return arg0[arg1 >>> 0];
			},
			__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
				let result;
				try {
					result = arg0 instanceof ArrayBuffer;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
				let result;
				try {
					result = arg0 instanceof Uint8Array;
				} catch (_) {
					result = false;
				}
				return result;
			},
			__wbg_iterator_e3c31c892080e444: function() {
				return Symbol.iterator;
			},
			__wbg_length_7f3c00c40364105e: function(arg0) {
				return arg0.length;
			},
			__wbg_length_d4bdea10311bd9cf: function(arg0) {
				return arg0.length;
			},
			__wbg_lint_new: function(arg0) {
				return Lint.__wrap(arg0);
			},
			__wbg_lint_unwrap: function(arg0) {
				return Lint.__unwrap(arg0);
			},
			__wbg_log_1f8cbb01c83d06c2: function(arg0, arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3), getStringFromWasm0(arg4, arg5), getStringFromWasm0(arg6, arg7));
				} finally {
					wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_log_a54ca6b45e09078a: function(arg0, arg1) {
				let deferred0_0;
				let deferred0_1;
				try {
					deferred0_0 = arg0;
					deferred0_1 = arg1;
					console.log(getStringFromWasm0(arg0, arg1));
				} finally {
					wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
				}
			},
			__wbg_mark_6b7f03786f5e4d61: function(arg0, arg1) {
				performance.mark(getStringFromWasm0(arg0, arg1));
			},
			__wbg_measure_0e21b33a1c6e3a29: function() {
				return handleError(function(arg0, arg1, arg2, arg3) {
					let deferred0_0;
					let deferred0_1;
					let deferred1_0;
					let deferred1_1;
					try {
						deferred0_0 = arg0;
						deferred0_1 = arg1;
						deferred1_0 = arg2;
						deferred1_1 = arg3;
						performance.measure(getStringFromWasm0(arg0, arg1), getStringFromWasm0(arg2, arg3));
					} finally {
						wasm.__wbindgen_free(deferred0_0, deferred0_1, 1);
						wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
					}
				}, arguments);
			},
			__wbg_new_0_72d020f0c63443d4: function() {
				return /* @__PURE__ */ new Date();
			},
			__wbg_new_1dbf7428bba60a42: function(arg0) {
				return new Uint8Array(arg0);
			},
			__wbg_new_227d7c05414eb861: function() {
				return /* @__PURE__ */ new Error();
			},
			__wbg_new_28744009d011f847: function() {
				return /* @__PURE__ */ new Map();
			},
			__wbg_new_617a8cdb8bb1130e: function() {
				return /* @__PURE__ */ new Object();
			},
			__wbg_new_ee2291f50781bf1d: function() {
				return new Array();
			},
			__wbg_next_33784799010f1bbe: function(arg0) {
				return arg0.next;
			},
			__wbg_next_f4aac29c42af995c: function() {
				return handleError(function(arg0) {
					return arg0.next();
				}, arguments);
			},
			__wbg_organizedgroup_new: function(arg0) {
				return OrganizedGroup.__wrap(arg0);
			},
			__wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
				Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
			},
			__wbg_set_6ae97e73113c4f0b: function(arg0, arg1, arg2) {
				return arg0.set(arg1, arg2);
			},
			__wbg_set_6be42768c690e380: function(arg0, arg1, arg2) {
				arg0[arg1] = arg2;
			},
			__wbg_set_bea140a88be9b277: function(arg0, arg1, arg2) {
				arg0[arg1 >>> 0] = arg2;
			},
			__wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
				const ret = arg1.stack;
				const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
				const len1 = WASM_VECTOR_LEN;
				getDataViewMemory0().setInt32(arg0 + 4, len1, true);
				getDataViewMemory0().setInt32(arg0 + 0, ptr1, true);
			},
			__wbg_suggestion_new: function(arg0) {
				return Suggestion.__wrap(arg0);
			},
			__wbg_value_f3c585ee8f5ba40c: function(arg0) {
				return arg0.value;
			},
			__wbindgen_generic_0000000000000001: function(arg0) {
				return arg0;
			},
			__wbindgen_generic_0000000000000002: function(arg0, arg1) {
				return getStringFromWasm0(arg0, arg1);
			},
			__wbindgen_init_externref_table: function() {
				const table = wasm.__wbindgen_externrefs;
				const offset = table.grow(4);
				table.set(0, void 0);
				table.set(offset + 0, void 0);
				table.set(offset + 1, null);
				table.set(offset + 2, true);
				table.set(offset + 3, false);
			}
		}
	};
}
const LintFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_lint_free(ptr, 1));
const LinterFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_linter_free(ptr, 1));
const OrganizedGroupFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_organizedgroup_free(ptr, 1));
const SpanFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_span_free(ptr, 1));
const SuggestionFinalization = typeof FinalizationRegistry === "undefined" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((ptr) => wasm.__wbg_suggestion_free(ptr, 1));
function addToExternrefTable0(obj) {
	const idx = wasm.__externref_table_alloc();
	wasm.__wbindgen_externrefs.set(idx, obj);
	return idx;
}
function _assertClass(instance, klass) {
	if (!(instance instanceof klass)) throw new Error(\`expected instance of \${klass.name}\`);
}
function debugString(val) {
	const type = typeof val;
	if (type == "number" || type == "boolean" || val == null) return \`\${val}\`;
	if (type == "string") return \`"\${val}"\`;
	if (type == "symbol") {
		const description = val.description;
		if (description == null) return "Symbol";
		else return \`Symbol(\${description})\`;
	}
	if (type == "function") {
		const name = val.name;
		if (typeof name == "string" && name.length > 0) return \`Function(\${name})\`;
		else return "Function";
	}
	if (Array.isArray(val)) {
		const length = val.length;
		let debug = "[";
		if (length > 0) debug += debugString(val[0]);
		for (let i = 1; i < length; i++) debug += ", " + debugString(val[i]);
		debug += "]";
		return debug;
	}
	const builtInMatches = /\\[object ([^\\]]+)\\]/.exec(toString.call(val));
	let className;
	if (builtInMatches && builtInMatches.length > 1) className = builtInMatches[1];
	else return toString.call(val);
	if (className == "Object") try {
		return "Object(" + JSON.stringify(val) + ")";
	} catch (_) {
		return "Object";
	}
	if (val instanceof Error) return \`\${val.name}: \${val.message}\\n\${val.stack}\`;
	return className;
}
function getArrayJsValueFromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	const mem = getDataViewMemory0();
	const result = [];
	for (let i = ptr; i < ptr + 4 * len; i += 4) result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
	wasm.__externref_drop_slice(ptr, len);
	return result;
}
function getArrayU8FromWasm0(ptr, len) {
	ptr = ptr >>> 0;
	return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}
let cachedBigUint64ArrayMemory0 = null;
function getBigUint64ArrayMemory0() {
	if (cachedBigUint64ArrayMemory0 === null || cachedBigUint64ArrayMemory0.byteLength === 0) cachedBigUint64ArrayMemory0 = new BigUint64Array(wasm.memory.buffer);
	return cachedBigUint64ArrayMemory0;
}
let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
	if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || cachedDataViewMemory0.buffer.detached === void 0 && cachedDataViewMemory0.buffer !== wasm.memory.buffer) cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
	return cachedDataViewMemory0;
}
function getStringFromWasm0(ptr, len) {
	return decodeText(ptr >>> 0, len);
}
let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
	if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
	return cachedUint8ArrayMemory0;
}
function handleError(f, args) {
	try {
		return f.apply(this, args);
	} catch (e) {
		const idx = addToExternrefTable0(e);
		wasm.__wbindgen_exn_store(idx);
	}
}
function isLikeNone(x) {
	return x === void 0 || x === null;
}
function passArray64ToWasm0(arg, malloc) {
	const ptr = malloc(arg.length * 8, 8) >>> 0;
	getBigUint64ArrayMemory0().set(arg, ptr / 8);
	WASM_VECTOR_LEN = arg.length;
	return ptr;
}
function passArray8ToWasm0(arg, malloc) {
	const ptr = malloc(arg.length * 1, 1) >>> 0;
	getUint8ArrayMemory0().set(arg, ptr / 1);
	WASM_VECTOR_LEN = arg.length;
	return ptr;
}
function passArrayJsValueToWasm0(array, malloc) {
	const ptr = malloc(array.length * 4, 4) >>> 0;
	for (let i = 0; i < array.length; i++) {
		const add = addToExternrefTable0(array[i]);
		getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
	}
	WASM_VECTOR_LEN = array.length;
	return ptr;
}
function passStringToWasm0(arg, malloc, realloc) {
	if (realloc === void 0) {
		const buf = cachedTextEncoder.encode(arg);
		const ptr = malloc(buf.length, 1) >>> 0;
		getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
		WASM_VECTOR_LEN = buf.length;
		return ptr;
	}
	let len = arg.length;
	let ptr = malloc(len, 1) >>> 0;
	const mem = getUint8ArrayMemory0();
	let offset = 0;
	for (; offset < len; offset++) {
		const code = arg.charCodeAt(offset);
		if (code > 127) break;
		mem[ptr + offset] = code;
	}
	if (offset !== len) {
		if (offset !== 0) arg = arg.slice(offset);
		ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
		const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
		const ret = cachedTextEncoder.encodeInto(arg, view);
		offset += ret.written;
		ptr = realloc(ptr, len, offset, 1) >>> 0;
	}
	WASM_VECTOR_LEN = offset;
	return ptr;
}
function takeFromExternrefTable0(idx) {
	const value = wasm.__wbindgen_externrefs.get(idx);
	wasm.__externref_table_dealloc(idx);
	return value;
}
let cachedTextDecoder = new TextDecoder("utf-8", {
	ignoreBOM: true,
	fatal: true
});
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
	numBytesDecoded += len;
	if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
		cachedTextDecoder = new TextDecoder("utf-8", {
			ignoreBOM: true,
			fatal: true
		});
		cachedTextDecoder.decode();
		numBytesDecoded = len;
	}
	return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}
const cachedTextEncoder = new TextEncoder();
if (!("encodeInto" in cachedTextEncoder)) cachedTextEncoder.encodeInto = function(arg, view) {
	const buf = cachedTextEncoder.encode(arg);
	view.set(buf);
	return {
		read: arg.length,
		written: buf.length
	};
};
let WASM_VECTOR_LEN = 0;
let wasm;
function __wbg_finalize_init(instance, module) {
	wasm = instance.exports;
	cachedBigUint64ArrayMemory0 = null;
	cachedDataViewMemory0 = null;
	cachedUint8ArrayMemory0 = null;
	wasm.__wbindgen_start();
	return wasm;
}
async function __wbg_load(module, imports) {
	if (typeof Response === "function" && module instanceof Response) {
		if (!module.ok) throw new Error(\`failed to fetch Wasm: \${module.status} \${module.statusText} fetching '\${module.url}'\`);
		if (typeof WebAssembly.instantiateStreaming === "function") try {
			return await WebAssembly.instantiateStreaming(module, imports);
		} catch (e) {
			if (expectedResponseType(module.type) && module.headers.get("Content-Type") !== "application/wasm") console.warn("\`WebAssembly.instantiateStreaming\` failed because your server does not serve Wasm with \`application/wasm\` MIME type. Falling back to \`WebAssembly.instantiate\` which is slower. Original error:\\n", e);
			else throw e;
		}
		const bytes = await module.arrayBuffer();
		return await WebAssembly.instantiate(bytes, imports);
	} else {
		const instance = await WebAssembly.instantiate(module, imports);
		if (instance instanceof WebAssembly.Instance) return {
			instance,
			module
		};
		else return instance;
	}
	function expectedResponseType(type) {
		switch (type) {
			case "basic":
			case "cors":
			case "default": return true;
		}
		return false;
	}
}
function initSync(module) {
	if (wasm !== void 0) return wasm;
	if (module !== void 0) {
		if (Object.getPrototypeOf(module) === Object.prototype) ({module} = module);
		else console.warn("using deprecated parameters for \`initSync()\`; pass a single object instead");
	}
	const imports = __wbg_get_imports();
	if (!(module instanceof WebAssembly.Module)) module = new WebAssembly.Module(module);
	return __wbg_finalize_init(new WebAssembly.Instance(module, imports), module);
}
async function __wbg_init(module_or_path) {
	if (wasm !== void 0) return wasm;
	if (module_or_path !== void 0) {
		if (Object.getPrototypeOf(module_or_path) === Object.prototype) ({module_or_path} = module_or_path);
		else console.warn("using deprecated parameters for the initialization function; pass a single object instead");
	}
	if (module_or_path === void 0) module_or_path = new URL();
	const imports = __wbg_get_imports();
	if (typeof module_or_path === "string" || typeof Request === "function" && module_or_path instanceof Request || typeof URL === "function" && module_or_path instanceof URL) module_or_path = fetch(module_or_path);
	const { instance, module } = await __wbg_load(await module_or_path, imports);
	return __wbg_finalize_init(instance, module);
}
// ../../node_modules/.pnpm/p-lazy@5.0.0/node_modules/p-lazy/index.js
var PLazy = class PLazy extends Promise {
	#executor;
	#promise;
	constructor(executor) {
		super((resolve) => {
			resolve();
		});
		this.#executor = executor;
	}
	static from(function_) {
		return new PLazy((resolve) => {
			resolve(function_());
		});
	}
	static resolve(value) {
		return new PLazy((resolve) => {
			resolve(value);
		});
	}
	static reject(error) {
		return new PLazy((resolve, reject) => {
			reject(error);
		});
	}
	then(onFulfilled, onRejected) {
		this.#promise ??= new Promise(this.#executor);
		return this.#promise.then(onFulfilled, onRejected);
	}
	catch(onRejected) {
		this.#promise ??= new Promise(this.#executor);
		return this.#promise.catch(onRejected);
	}
	finally(onFinally) {
		this.#promise ??= new Promise(this.#executor);
		return this.#promise.finally(onFinally);
	}
};
// ../../node_modules/.pnpm/mimic-fn@4.0.0/node_modules/mimic-fn/index.js
const copyProperty = (to, from, property, ignoreNonConfigurable) => {
	if (property === "length" || property === "prototype") return;
	if (property === "arguments" || property === "caller") return;
	const toDescriptor = Object.getOwnPropertyDescriptor(to, property);
	const fromDescriptor = Object.getOwnPropertyDescriptor(from, property);
	if (!canCopyProperty(toDescriptor, fromDescriptor) && ignoreNonConfigurable) return;
	Object.defineProperty(to, property, fromDescriptor);
};
const canCopyProperty = function(toDescriptor, fromDescriptor) {
	return toDescriptor === void 0 || toDescriptor.configurable || toDescriptor.writable === fromDescriptor.writable && toDescriptor.enumerable === fromDescriptor.enumerable && toDescriptor.configurable === fromDescriptor.configurable && (toDescriptor.writable || toDescriptor.value === fromDescriptor.value);
};
const changePrototype = (to, from) => {
	const fromPrototype = Object.getPrototypeOf(from);
	if (fromPrototype === Object.getPrototypeOf(to)) return;
	Object.setPrototypeOf(to, fromPrototype);
};
const wrappedToString = (withName, fromBody) => \`/* Wrapped \${withName}*/\\n\${fromBody}\`;
const toStringDescriptor = Object.getOwnPropertyDescriptor(Function.prototype, "toString");
const toStringName = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name");
const changeToString = (to, from, name) => {
	const withName = name === "" ? "" : \`with \${name.trim()}() \`;
	const newToString = wrappedToString.bind(null, withName, from.toString());
	Object.defineProperty(newToString, "name", toStringName);
	Object.defineProperty(to, "toString", {
		...toStringDescriptor,
		value: newToString
	});
};
function mimicFunction(to, from, { ignoreNonConfigurable = false } = {}) {
	const { name } = to;
	for (const property of Reflect.ownKeys(from)) copyProperty(to, from, property, ignoreNonConfigurable);
	changePrototype(to, from);
	changeToString(to, from, name);
	return to;
}
// ../../node_modules/.pnpm/p-memoize@7.1.1/node_modules/p-memoize/dist/index.js
const cacheStore = /* @__PURE__ */ new WeakMap();
/**
[Memoize](https://en.wikipedia.org/wiki/Memoization) functions - An optimization used to speed up consecutive function calls by caching the result of calls with identical input.

@param fn - Function to be memoized.

@example
\`\`\`
import {setTimeout as delay} from 'node:timer/promises';
import pMemoize from 'p-memoize';
import got from 'got';

const memoizedGot = pMemoize(got);

await memoizedGot('https://sindresorhus.com');

// This call is cached
await memoizedGot('https://sindresorhus.com');

await delay(2000);

// This call is not cached as the cache has expired
await memoizedGot('https://sindresorhus.com');
\`\`\`
*/
function pMemoize(fn, { cacheKey = ([firstArgument]) => firstArgument, cache = /* @__PURE__ */ new Map() } = {}) {
	const promiseCache = /* @__PURE__ */ new Map();
	const memoized = function(...arguments_) {
		const key = cacheKey(arguments_);
		if (promiseCache.has(key)) return promiseCache.get(key);
		const promise = (async () => {
			try {
				if (cache && await cache.has(key)) return await cache.get(key);
				const result = await fn.apply(this, arguments_);
				try {
					return result;
				} finally {
					if (cache) await cache.set(key, result);
				}
			} finally {
				promiseCache.delete(key);
			}
		})();
		promiseCache.set(key, promise);
		return promise;
	};
	mimicFunction(memoized, fn, { ignoreNonConfigurable: true });
	cacheStore.set(memoized, cache);
	return memoized;
}
// src/BinaryModule.ts
function inferGlueFlavor(binary) {
	return binary.includes("harper_wasm_slim") ? "slim" : "full";
}
function loadGlue(glueFlavor) {
	if (glueFlavor === "slim") return harper_wasm_slim_exports;
	return harper_wasm_exports;
}
function getDefaultGlueBinary(binary, glueFlavor) {
	if (glueFlavor === "slim") return binary;
	if (binary.includes("harper_wasm_bg.wasm")) return binary.replace("harper_wasm_bg.wasm", "harper_wasm_slim_bg.wasm");
	return null;
}
function getInitInput(binary) {
	if (typeof process !== "undefined" && binary.startsWith("file://")) return import(
		/* webpackIgnore: true */
		/* @vite-ignore */
		"fs"
).then((fs) => new Promise((resolve, reject) => {
		fs.readFile(new URL(binary).pathname, (err, data) => {
			if (err) reject(err);
			resolve(data);
		});
	}));
	return binary;
}
async function loadBinaryUncached(binary, glueFlavor) {
	const exports = loadGlue(glueFlavor);
	const defaultGlueBinary = getDefaultGlueBinary(binary, glueFlavor);
	if (defaultGlueBinary != null) try {
		await __wbg_init$1({ module_or_path: getInitInput(defaultGlueBinary) });
	} catch (err) {
		if (glueFlavor === "slim") throw err;
	}
	await exports.default({ module_or_path: getInitInput(binary) });
	return exports;
}
const loadBinaryByFlavor = {
	full: pMemoize((binary) => loadBinaryUncached(binary, "full")),
	slim: pMemoize((binary) => loadBinaryUncached(binary, "slim"))
};
function loadBinary(binary, glueFlavor) {
	return loadBinaryByFlavor[glueFlavor](binary);
}
/** A wrapper around the underlying WebAssembly module that contains Harper's core code. Used to construct a \`Linter\`, as well as access some miscellaneous other functions. */
var BinaryModuleImpl = class {
	url = "";
	glueFlavor = "full";
	inner = null;
	/** Load a binary from a specified URL. This is the only recommended way to construct this type. */
	static create(url, glueFlavor) {
		const module = new SuperBinaryModule();
		module.url = url;
		module.glueFlavor = glueFlavor ?? inferGlueFlavor(typeof url === "string" ? url : url.href);
		module.inner = PLazy.from(() => loadBinary(typeof module.url === "string" ? module.url : module.url.href, module.glueFlavor));
		return module;
	}
	async getDefaultLintConfigAsJSON() {
		return (await this.inner).get_default_lint_config_as_json();
	}
	async getDefaultLintConfig() {
		return (await this.inner).get_default_lint_config();
	}
	async toTitleCase(text) {
		return (await this.inner).to_title_case(text);
	}
	async setup() {
		(await this.inner).setup();
	}
};
var SuperBinaryModule = class extends BinaryModuleImpl {
	async createLinter(dialect) {
		return (await this.getBinaryModule()).Linter.new(dialect ?? Dialect$1.American);
	}
	async getBinaryModule() {
		return await PLazy.from(() => loadBinary(typeof this.url === "string" ? this.url : this.url.href, this.glueFlavor));
	}
};
// src/LocalLinter.ts
function toWasmLanguage(language) {
	switch (language) {
		case "plaintext": return Language$1.Plain;
		case "typst": return Language$1.Typst;
		case "markdown":
		case void 0: return Language$1.Markdown;
		default:
			console.warn(\`Unknown Harper language '\${String(language)}'; using markdown.\`);
			return Language$1.Markdown;
	}
}
function toWasmLintArgs(text, options) {
	return [
		text,
		toWasmLanguage(options?.language),
		options?.forceAllHeadings ?? false,
		options?.regex_mask,
		options?.dedup ?? true,
		options?.isolateEnglish ?? false
	];
}
/** A Linter that runs in the current JavaScript context (meaning it is allowed to block the event loop).
* See the interface definition for more details. */
var LocalLinter = class {
	binary;
	inner;
	disposed = false;
	constructor(init) {
		this.binary = init.binary;
		this.binary.setup();
		this.inner = this.createInner(init.dialect);
	}
	createInner(dialect) {
		return PLazy.from(async () => {
			await this.binary.setup();
			return this.binary.createLinter(dialect);
		});
	}
	async setup() {
		await this.lint("", { language: "plaintext" });
		const exported = await this.exportIgnoredLints();
		await this.importIgnoredLints(exported);
	}
	async lint(text, options) {
		return (await this.inner).lint(...toWasmLintArgs(text, options));
	}
	async organizedLints(text, options) {
		const lintGroups = (await this.inner).organized_lints(...toWasmLintArgs(text, options));
		const output = {};
		for (const group of lintGroups) {
			output[group.group] = group.lints;
			group.free();
		}
		return output;
	}
	async applySuggestion(text, lint, suggestion) {
		return (await this.inner).apply_suggestion(text, lint, suggestion);
	}
	async isLikelyEnglish(text) {
		return (await this.inner).is_likely_english(text);
	}
	async isolateEnglish(text) {
		return (await this.inner).isolate_english(text);
	}
	async getLintConfig() {
		return (await this.inner).get_lint_config_as_object();
	}
	async getDefaultLintConfigAsJSON() {
		return await this.binary.getDefaultLintConfigAsJSON();
	}
	async getDefaultLintConfig() {
		return await this.binary.getDefaultLintConfig();
	}
	async getStructuredLintConfig() {
		return (await this.inner).get_structured_lint_config_as_object();
	}
	async getStructuredLintConfigJSON() {
		return (await this.inner).get_structured_lint_config_as_json();
	}
	async setLintConfig(config) {
		(await this.inner).set_lint_config_from_object(config);
	}
	async getLintConfigAsJSON() {
		return (await this.inner).get_lint_config_as_json();
	}
	async setLintConfigWithJSON(config) {
		(await this.inner).set_lint_config_from_json(config);
	}
	async toTitleCase(text) {
		return await this.binary.toTitleCase(text);
	}
	async getLintDescriptions() {
		return (await this.inner).get_lint_descriptions_as_object();
	}
	async getLintDescriptionsAsJSON() {
		return (await this.inner).get_lint_descriptions_as_json();
	}
	async getLintDescriptionsHTML() {
		return (await this.inner).get_lint_descriptions_html_as_object();
	}
	async getLintDescriptionsHTMLAsJSON() {
		return (await this.inner).get_lint_descriptions_html_as_json();
	}
	async ignoreLint(source, lint) {
		return await this.ignoreLints(source, [lint]);
	}
	async ignoreLints(source, lints) {
		(await this.inner).ignore_lints(source, lints);
	}
	async ignoreLintHash(hash) {
		(await this.inner).ignore_hashes(new BigUint64Array([hash]));
	}
	async exportIgnoredLints() {
		return (await this.inner).export_ignored_lints();
	}
	async importIgnoredLints(json) {
		(await this.inner).import_ignored_lints(json);
	}
	async contextHash(source, lint) {
		return (await this.inner).context_hash(source, lint);
	}
	async clearIgnoredLints() {
		(await this.inner).clear_ignored_lints();
	}
	async clearWords() {
		return (await this.inner).clear_words();
	}
	async importWords(words) {
		return (await this.inner).import_words(words);
	}
	async exportWords() {
		return (await this.inner).export_words();
	}
	async getDialect() {
		return (await this.inner).get_dialect();
	}
	async setDialect(dialect) {
		const inner = await this.inner;
		if (inner.get_dialect() !== dialect) {
			inner.free();
			this.inner = this.createInner(dialect);
		}
		return Promise.resolve();
	}
	async summarizeStats(start, end) {
		return (await this.inner).summarize_stats(start, end);
	}
	async generateStatsFile() {
		return (await this.inner).generate_stats_file();
	}
	async importStatsFile(statsFile) {
		return (await this.inner).import_stats_file(statsFile);
	}
	/**
	* Load a Weirpack from a Blob.
	*
	* Returns \`undefined\` if tests pass and rules are imported, otherwise returns
	* the Weirpack test failures.
	*/
	async loadWeirpackFromBlob(blob) {
		const bytes = new Uint8Array(await blob.arrayBuffer());
		return this.loadWeirpackFromBytes(bytes);
	}
	/**
	* Load a Weirpack from a byte array.
	*
	* Returns \`undefined\` if tests pass and rules are imported, otherwise returns
	* the Weirpack test failures.
	*/
	async loadWeirpackFromBytes(bytes) {
		const inner = await this.inner;
		const data = bytes instanceof Uint8Array ? bytes : Uint8Array.from(bytes);
		return inner.import_weirpack(data);
	}
	async dispose() {
		if (this.disposed) return;
		this.disposed = true;
		(await this.inner).free();
	}
};
// src/utils.ts
function assert(condition, message) {
	if (!condition) throw new Error(message ?? "Assertion failed");
}
// src/Serializer.ts
function isSerializedRequest(v) {
	return typeof v === "object" && v !== null && "procName" in v && "args" in v;
}
/** An internal class that helps the \`WorkerLinter\` shuffle data across a messaging channel. */
var Serializer = class {
	binary;
	constructor(binary) {
		this.binary = binary;
		this.binary.setup();
	}
	async serializeArg(arg) {
		const { Lint, Span, Suggestion } = await this.binary.getBinaryModule();
		if (Array.isArray(arg)) return {
			json: JSON.stringify(await Promise.all(arg.map((a) => this.serializeArg(a)))),
			type: "Array"
		};
		const argType = typeof arg;
		switch (argType) {
			case "string":
			case "number":
			case "boolean":
			case "undefined": return {
				json: JSON.stringify(arg),
				type: argType
			};
			case "bigint": return {
				json: arg.toString(),
				type: argType
			};
		}
		if (arg.to_json !== void 0) {
			const json = arg.to_json();
			let type;
			const constructorName = arg.constructor?.name;
			if (arg instanceof Lint || constructorName === "Lint") type = "Lint";
			else if (arg instanceof Suggestion || constructorName === "Suggestion") type = "Suggestion";
			else if (arg instanceof Span || constructorName === "Span") type = "Span";
			if (type === void 0) throw new Error("Unhandled case: type undefined");
			return {
				json,
				type
			};
		}
		if (argType == "object") return {
			json: JSON.stringify(await Promise.all(Object.entries(arg).map(([key, value]) => this.serializeArg([key, value])))),
			type: "object"
		};
		throw new Error(\`Unhandled case: \${arg}\`);
	}
	async serialize(req) {
		return {
			procName: req.procName,
			args: await Promise.all(req.args.map((arg) => this.serializeArg(arg)))
		};
	}
	async deserializeArg(requestArg) {
		const { Lint, Span, Suggestion } = await this.binary.getBinaryModule();
		switch (requestArg.type) {
			case "bigint": return BigInt(requestArg.json);
			case "undefined": return;
			case "boolean":
			case "number":
			case "string": return JSON.parse(requestArg.json);
			case "Suggestion": return Suggestion.from_json(requestArg.json);
			case "Lint": return Lint.from_json(requestArg.json);
			case "Span": return Span.from_json(requestArg.json);
			case "Array": {
				const parsed = JSON.parse(requestArg.json);
				assert(Array.isArray(parsed));
				return await Promise.all(parsed.map((arg) => this.deserializeArg(arg)));
			}
			case "object": {
				const parsed = JSON.parse(requestArg.json);
				return Object.fromEntries(await Promise.all(parsed.map((val) => this.deserializeArg(val))));
			}
			default: throw new Error(\`Unhandled case: \${requestArg.type}\`);
		}
	}
	async deserialize(request) {
		return {
			procName: request.procName,
			args: await Promise.all(request.args.map((arg) => this.deserializeArg(arg)))
		};
	}
};
// src/WorkerLinter/worker.ts
self.postMessage("ready");
self.onmessage = (e) => {
	const [binaryUrl, dialect, glueFlavor] = e.data;
	if (typeof binaryUrl !== "string") throw new TypeError(\`Expected binary to be a string of url but got \${typeof binaryUrl}.\`);
	if (glueFlavor !== void 0 && glueFlavor !== "full" && glueFlavor !== "slim") throw new TypeError(\`Expected glue flavor to be "full" or "slim" but got \${glueFlavor}.\`);
	const binary = SuperBinaryModule.create(binaryUrl, glueFlavor);
	const serializer = new Serializer(binary);
	const linter = new LocalLinter({
		binary,
		dialect
	});
	async function processRequest(v) {
		const { procName, args } = await serializer.deserialize(v);
		if (procName in linter) {
			const res = await linter[procName](...args);
			postMessage(await serializer.serializeArg(res));
		}
	}
	self.onmessage = (e) => {
		if (isSerializedRequest(e.data)) processRequest(e.data);
	};
};
`;typeof self!="undefined"&&self.Blob&&new Blob(["URL.revokeObjectURL(import.meta.url);",gu],{type:"text/javascript;charset=utf-8"});var it=Uint8Array,ms=Uint16Array,fu=Int32Array,hu=new it([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pu=new it([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_s=function(e,n){for(var t=new ms(31),r=0;r<31;++r)t[r]=n+=1<<e[r-1];for(var o=new fu(t[30]),r=1;r<30;++r)for(var a=t[r];a<t[r+1];++a)o[a]=a-t[r]<<5|r;return{b:t,r:o}},bs=_s(hu,2),mu=bs.b,_u=bs.r;mu[28]=258,_u[258]=28;_s(pu,0);var bu=new ms(32768);for(var z=0;z<32768;++z){var Re=(z&43690)>>1|(z&21845)<<1;Re=(Re&52428)>>2|(Re&13107)<<2,Re=(Re&61680)>>4|(Re&3855)<<4,bu[z]=((Re&65280)>>8|(Re&255)<<8)>>1}var Zt=new it(288);for(var z=0;z<144;++z)Zt[z]=8;for(var z=144;z<256;++z)Zt[z]=9;for(var z=256;z<280;++z)Zt[z]=7;for(var z=280;z<288;++z)Zt[z]=8;var yu=new it(32);for(var z=0;z<32;++z)yu[z]=5;var wu=new it(0),vu=typeof TextDecoder!="undefined"&&new TextDecoder;try{vu.decode(wu,{stream:!0})}catch(e){}var Au=new URL("/assets/harper_wasm_slim_bg-Ul6ANMTB.wasm",import.meta.url).href,ku=go.create(Au,"slim");const Pu={one:{},two:{},three:{},four:{}},ju={one:{},two:{},three:{}},$u={},xu=[];var Vr={methods:Pu,model:ju,compute:$u,hooks:xu};const Cu=e=>Object.prototype.toString.call(e)==="[object Array]",Nu={compute:function(e){const{world:n}=this,t=n.compute;return typeof e=="string"&&t.hasOwnProperty(e)?t[e](this):Cu(e)?e.forEach(r=>{n.compute.hasOwnProperty(r)?t[r](this):console.warn("no compute:",e)}):typeof e=="function"?e(this):console.warn("no compute:",e),this}},Tu=function(e){return this.fullPointer.forEach((t,r)=>{const o=this.update([t]);e(o,r)}),this},Su=function(e,n){const r=this.fullPointer.map((a,i)=>{const s=this.update([a]),l=e(s,i);return l===void 0?this.none():l});if(r.length===0)return n||this.update([]);if(r[0]!==void 0&&(typeof r[0]=="string"||typeof r[0]=="object"&&(r[0]===null||!r[0].isView)))return r;let o=[];return r.forEach(a=>{o=o.concat(a.fullPointer)}),this.toView(o)},Eu=function(e){let n=this.fullPointer;return n=n.filter((r,o)=>{const a=this.update([r]);return e(a,o)}),this.update(n)},Iu=function(e){const t=this.fullPointer.find((r,o)=>{const a=this.update([r]);return e(a,o)});return this.update([t])},Ou=function(e){return this.fullPointer.some((t,r)=>{const o=this.update([t]);return e(o,r)})},Du=function(e=1){let n=this.fullPointer,t=Math.floor(Math.random()*n.length);return t+e>this.length&&(t=this.length-e,t=t<0?0:t),n=n.slice(t,t+e),this.update(n)};var Fu={forEach:Tu,map:Su,filter:Eu,find:Iu,some:Ou,random:Du};const ke={termList:function(){return this.methods.one.termList(this.docs)},terms:function(e){const n=this.match(".");return typeof e=="number"?n.eq(e):n},groups:function(e){if(e||e===0)return this.update(this._groups[e]||[]);const n={};return Object.keys(this._groups).forEach(t=>{n[t]=this.update(this._groups[t])}),n},eq:function(e){let n=this.pointer;return n||(n=this.docs.map((t,r)=>[r])),n[e]?this.update([n[e]]):this.none()},first:function(){return this.eq(0)},last:function(){const e=this.fullPointer.length-1;return this.eq(e)},firstTerms:function(){return this.match("^.")},lastTerms:function(){return this.match(".$")},slice:function(e,n){let t=this.pointer||this.docs.map((r,o)=>[o]);return t=t.slice(e,n),this.update(t)},all:function(){return this.update().toView()},fullSentences:function(){const e=this.fullPointer.map(n=>[n[0]]);return this.update(e).toView()},none:function(){return this.update([])},isDoc:function(e){if(!e||!e.isView)return!1;const n=this.fullPointer,t=e.fullPointer;return!n.length===t.length?!1:n.every((r,o)=>t[o]?r[0]===t[o][0]&&r[1]===t[o][1]&&r[2]===t[o][2]:!1)},wordCount:function(){return this.docs.reduce((e,n)=>(e+=n.filter(t=>t.text!=="").length,e),0)},isFull:function(){const e=this.pointer;if(!e)return!0;if(e.length===0||e[0][0]!==0)return!1;let n=0,t=0;return this.document.forEach(r=>n+=r.length),this.docs.forEach(r=>t+=r.length),n===t},getNth:function(e){return typeof e=="number"?this.eq(e):typeof e=="string"?this.if(e):this}};ke.group=ke.groups;ke.fullSentence=ke.fullSentences;ke.sentence=ke.fullSentences;ke.lastTerm=ke.lastTerms;ke.firstTerm=ke.firstTerms;const Br=Object.assign({},ke,Nu,Fu);Br.get=Br.eq;class Xe{constructor(n,t,r={}){[["document",n],["world",Vr],["_groups",r],["_cache",null],["viewType","View"]].forEach(a=>{Object.defineProperty(this,a[0],{value:a[1],writable:!0})}),this.ptrs=t}get docs(){let n=this.document;return this.ptrs&&(n=Vr.methods.one.getDoc(this.ptrs,this.document)),n}get pointer(){return this.ptrs}get methods(){return this.world.methods}get model(){return this.world.model}get hooks(){return this.world.hooks}get isView(){return!0}get found(){return this.docs.length>0}get length(){return this.docs.length}get fullPointer(){const{docs:n,ptrs:t,document:r}=this;return(t||n.map((a,i)=>[i])).map(a=>{let[i,s,l,u,c]=a;return s=s||0,l=l||(r[i]||[]).length,r[i]&&r[i][s]&&(u=u||r[i][s].id,r[i][l-1]&&(c=c||r[i][l-1].id)),[i,s,l,u,c]})}update(n){const t=new Xe(this.document,n);if(this._cache&&n&&n.length>0){const r=[];n.forEach((o,a)=>{const[i,s,l]=o;o.length===1?r[a]=this._cache[i]:s===0&&this.document[i].length===l&&(r[a]=this._cache[i])}),r.length>0&&(t._cache=r)}return t.world=this.world,t}toView(n){return new Xe(this.document,n||this.pointer)}fromText(n){const{methods:t}=this,r=t.one.tokenize.fromString(n,this.world),o=new Xe(r);return o.world=this.world,o.compute(["normal","freeze","lexicon"]),this.world.compute.preTagger&&o.compute("preTagger"),o.compute("unfreeze"),o}clone(){let n=this.document.slice(0);n=n.map(r=>r.map(o=>(o=Object.assign({},o),o.tags=new Set(o.tags),o)));const t=this.update(this.pointer);return t.document=n,t._cache=this._cache,t}}Object.assign(Xe.prototype,Br);var zu="14.15.0";const Ko=function(e){return e&&typeof e=="object"&&!Array.isArray(e)},Gu=function(e){return Object.prototype.toString.call(e)==="[object Array]"};function ys(e,n){if(Ko(n))for(const t in n)Ko(n[t])?(e[t]||Object.assign(e,{[t]:{}}),ys(e[t],n[t])):Object.assign(e,{[t]:n[t]});return e}function Lu(e,n){for(const t in n)e[t]=e[t]||{},Object.assign(e[t],n[t]);return e}const Hu=function(e,n){const t=e.two.models||{};Object.keys(n).forEach(r=>{n[r].pastTense&&(t.toPast&&(t.toPast.ex[r]=n[r].pastTense),t.fromPast&&(t.fromPast.ex[n[r].pastTense]=r)),n[r].presentTense&&(t.toPresent&&(t.toPresent.ex[r]=n[r].presentTense),t.fromPresent&&(t.fromPresent.ex[n[r].presentTense]=r)),n[r].gerund&&(t.toGerund&&(t.toGerund.ex[r]=n[r].gerund),t.fromGerund&&(t.fromGerund.ex[n[r].gerund]=r)),n[r].comparative&&(t.toComparative&&(t.toComparative.ex[r]=n[r].comparative),t.fromComparative&&(t.fromComparative.ex[n[r].comparative]=r)),n[r].superlative&&(t.toSuperlative&&(t.toSuperlative.ex[r]=n[r].superlative),t.fromSuperlative&&(t.fromSuperlative.ex[n[r].superlative]=r))})},ws=function(e,n,t,r){if(Gu(e)){e.forEach(l=>ws(l,n,t,r));return}const{methods:o,model:a,compute:i,hooks:s}=n;e.methods&&Lu(o,e.methods),e.model&&ys(a,e.model),e.irregulars&&Hu(a,e.irregulars),e.compute&&Object.assign(i,e.compute),s&&(n.hooks=s.concat(e.hooks||[])),e.api&&e.api(t),e.lib&&Object.keys(e.lib).forEach(l=>r[l]=e.lib[l]),e.tags&&r.addTags(e.tags),e.words&&r.addWords(e.words),e.frozen&&r.addWords(e.frozen,!0),e.mutate&&e.mutate(n,r)};var qo={};const Vu=function(e){const n=typeof process=="undefined"||!qo?self.env||{}:qo;return n.DEBUG_TAGS=e==="tagger"||e===!0?!0:"",n.DEBUG_MATCH=e==="match"||e===!0?!0:"",n.DEBUG_CHUNKS=e==="chunker"||e===!0?!0:"",this},Bu=e=>Object.prototype.toString.call(e)==="[object Object]",Mr=function(e){return Object.prototype.toString.call(e)==="[object Array]"},Mu=function(e){return e.map(n=>n.terms.map(t=>(Mr(t.tags)&&(t.tags=new Set(t.tags)),t)))},Wu=function(e){return e.map(n=>n.map(t=>({text:t,normal:t,pre:"",post:" ",tags:new Set})))},vs=function(e,n,t){const{methods:r}=t,o=new n([]);if(o.world=t,typeof e=="number"&&(e=String(e)),!e)return o;if(typeof e=="string"){const a=r.one.tokenize.fromString(e,t);return new n(a)}if(Bu(e)&&e.isView)return new n(e.document,e.ptrs);if(Mr(e)){if(Mr(e[0])){const i=Wu(e);return new n(i)}const a=Mu(e);return new n(a)}return o},Kt=Object.assign({},Vr),A=function(e,n){n&&A.addWords(n);const t=vs(e,Xe,Kt);return e&&t.compute(Kt.hooks),t};Object.defineProperty(A,"_world",{value:Kt,writable:!0});A.tokenize=function(e,n){const{compute:t}=this._world;n&&A.addWords(n);const r=vs(e,Xe,Kt);return t.contractions&&r.compute(["alias","normal","machine","contractions"]),r};A.plugin=function(e){return ws(e,this._world,Xe,this),this};A.extend=A.plugin;A.world=function(){return this._world};A.model=function(){return this._world.model};A.methods=function(){return this._world.methods};A.hooks=function(){return this._world.hooks};A.verbose=Vu;A.version=zu;const Ru=function(e){return e.map(t=>{const r=new Set;return t.forEach(o=>{o.normal!==""&&r.add(o.normal),o.switch&&r.add(`%${o.switch}%`),o.implicit&&r.add(o.implicit),o.machine&&r.add(o.machine),o.root&&r.add(o.root),o.alias&&o.alias.forEach(i=>r.add(i));const a=Array.from(o.tags);for(let i=0;i<a.length;i+=1)r.add("#"+a[i])}),r})};var Uu={one:{cacheDoc:Ru}};const Ju={cache:function(){return this._cache=this.methods.one.cacheDoc(this.document),this},uncache:function(){return this._cache=null,this}},Ku=function(e){Object.assign(e.prototype,Ju)};var qu={cache:function(e){e._cache=e.methods.one.cacheDoc(e.document)}},Qu={api:Ku,compute:qu,methods:Uu},Zu={toLowerCase:function(){return this.termList().forEach(e=>{e.text=e.text.toLowerCase()}),this},toUpperCase:function(){return this.termList().forEach(e=>{e.text=e.text.toUpperCase()}),this},toTitleCase:function(){return this.termList().forEach(e=>{e.text=e.text.replace(/^ *[a-z\u00C0-\u00FF]/,n=>n.toUpperCase())}),this},toCamelCase:function(){return this.docs.forEach(e=>{e.forEach((n,t)=>{t!==0&&(n.text=n.text.replace(/^ *[a-z\u00C0-\u00FF]/,r=>r.toUpperCase())),t!==e.length-1&&(n.post="")})}),this}};const Qo=e=>new RegExp("^\\p{Lu}[\\p{Ll}'’]","u").test(e)||new RegExp("^\\p{Lu}$","u").test(e),Xu=e=>e.replace(new RegExp("^\\p{Ll}","u"),n=>n.toUpperCase()),Yu=e=>e.replace(new RegExp("^\\p{Lu}","u"),n=>n.toLowerCase()),As=(e,n,t)=>{if(t.forEach(r=>r.dirty=!0),e){const r=[n,0].concat(t);Array.prototype.splice.apply(e,r)}return e},Sn=function(e){const n=/ $/,t=/[-–—]/,r=e[e.length-1];r&&!n.test(r.post)&&!t.test(r.post)&&(r.post+=" ")},Zo=(e,n,t)=>{const r=/[-.?!,;:)–—'"]/g,o=e[n-1];if(!o)return;const a=o.post;if(r.test(a)){const i=a.match(r).join(""),s=t[t.length-1];s.post=i+s.post,o.post=o.post.replace(r,"")}},ec=function(e,n,t){const r=e[n];if(n!==0||!Qo(r.text))return;t[0].text=Xu(t[0].text);const o=e[n];o.tags.has("ProperNoun")||o.tags.has("Acronym")||Qo(o.text)&&o.text.length>1&&(o.text=Yu(o.text))},nc=function(e,n,t,r){const[o,a,i]=n;a===0||i===r[o].length?Sn(t):(Sn(t),Sn([e[n[1]]])),ec(e,a,t),As(e,a,t)},tc=function(e,n,t,r){const[o,,a]=n,i=(r[o]||[]).length;a<i?(Zo(e,a,t),Sn(t)):i===a&&(Sn(e),Zo(e,a,t),r[o+1]&&(t[t.length-1].post+=" ")),As(e,n[2],t),n[4]=t[t.length-1].id};let Gn=0;const Xo=e=>(e=e.length<3?"0"+e:e,e.length<3?"0"+e:e),ks=function(e){let[n,t]=e.index||[0,0];Gn+=1,Gn=Gn>46655?0:Gn,n=n>46655?0:n,t=t>1294?0:t;let r=Xo(Gn.toString(36));r+=Xo(n.toString(36));let o=t.toString(36);o=o.length<2?"0"+o:o,r+=o;const a=parseInt(Math.random()*36,10);return r+=a.toString(36),e.normal+"|"+r.toUpperCase()},Yo=function(e){e.has("@hasContraction")&&typeof e.contractions=="function"&&e.grow("@hasContraction").contractions().expand()},ea=e=>Object.prototype.toString.call(e)==="[object Array]",rc=function(e){return e=e.map(n=>(n.id=ks(n),n)),e},oc=function(e,n){const{methods:t}=n;return typeof e=="string"?t.one.tokenize.fromString(e,n)[0]:typeof e=="object"&&e.isView?e.clone().docs[0]||[]:ea(e)?ea(e[0])?e[0]:e:[]},na=function(e,n,t){const{document:r,world:o}=n;n.uncache();const a=n.fullPointer,i=n.fullPointer;n.forEach((l,u)=>{const c=l.fullPointer[0],[f]=c,p=r[f];let w=oc(e,o);w.length!==0&&(w=rc(w),t?(Yo(n.update([c]).firstTerm()),nc(p,c,w,r)):(Yo(n.update([c]).lastTerm()),tc(p,c,w,r)),r[f]&&r[f][c[1]]&&(c[3]=r[f][c[1]].id),i[u]=c,c[2]+=w.length,a[u]=c)});const s=n.toView(a);return n.ptrs=i,s.compute(["id","index","freeze","lexicon"]),s.world.compute.preTagger&&s.compute("preTagger"),s.compute("unfreeze"),s},mn={insertAfter:function(e){return na(e,this,!1)},insertBefore:function(e){return na(e,this,!0)}};mn.append=mn.insertAfter;mn.prepend=mn.insertBefore;mn.insert=mn.insertAfter;const ac=/\$[0-9a-z]+/g,fo={},ic=e=>new RegExp("^\\p{Lu}[\\p{Ll}'’]","u").test(e)||new RegExp("^\\p{Lu}$","u").test(e),sc=e=>e.replace(new RegExp("^\\p{Ll}","u"),n=>n.toUpperCase()),lc=e=>e.replace(new RegExp("^\\p{Lu}","u"),n=>n.toLowerCase()),uc=function(e,n,t){return e.forEach(r=>{const o=n(r);r.replaceWith(o,t)}),e},cc=function(e,n){if(typeof e!="string")return e;const t=n.groups();return e=e.replace(ac,r=>{const o=r.replace(/\$/,"");return t.hasOwnProperty(o)?t[o].text():r}),e};fo.replaceWith=function(e,n={}){let t=this.fullPointer;const r=this;if(this.uncache(),typeof e=="function")return uc(r,e,n);const o=r.docs[0];if(!o)return r;const a=n.possessives&&o[o.length-1].tags.has("Possessive"),i=n.case&&ic(o[0].text);e=cc(e,r);const s=this.update(t);t=t.map(p=>p.slice(0,3));const l=(s.docs[0]||[]).map(p=>Array.from(p.tags)),u=s.docs[0][0].pre,c=s.docs[0][s.docs[0].length-1].post;if(typeof e=="string"&&(e=this.fromText(e).compute("id")),r.insertAfter(e),s.has("@hasContraction")&&r.contractions&&r.grow("@hasContraction+").contractions().expand(),r.delete(s),a){const p=r.docs[0],w=p[p.length-1];w.tags.has("Possessive")||(w.text+="'s",w.normal+="'s",w.tags.add("Possessive"))}if(u&&r.docs[0]&&(r.docs[0][0].pre=u),c&&r.docs[0]){const p=r.docs[0][r.docs[0].length-1];p.post.trim()||(p.post=c)}const f=r.toView(t).compute(["index","freeze","lexicon"]);if(f.world.compute.preTagger&&f.compute("preTagger"),f.compute("unfreeze"),n.tags&&f.terms().forEach((p,w)=>{p.tagSafe(l[w])}),!f.docs[0]||!f.docs[0][0])return f;if(n.case){const p=i?sc:lc;f.docs[0][0].text=p(f.docs[0][0].text)}return f};fo.replace=function(e,n,t){if(e&&!n)return this.replaceWith(e,t);const r=this.match(e);return r.found?(this.soften(),r.replaceWith(n,t)):this};const dc=function(e,n){const t=e.length-1,r=e[t],o=e[t-n];o&&r&&(o.post+=r.post,o.post=o.post.replace(/ +([.?!,;:])/,"$1"),o.post=o.post.replace(/[,;:]+([.?!])/,"$1"))},gc=function(e,n){n.forEach(t=>{const[r,o,a]=t,i=a-o;e[r]&&(a===e[r].length&&a>1&&dc(e[r],i),e[r].splice(o,i))});for(let t=e.length-1;t>=0;t-=1)if(e[t].length===0&&(e.splice(t,1),t===e.length&&e[t-1])){const r=e[t-1],o=r[r.length-1];o&&(o.post=o.post.trimEnd())}return e},fc=function(e,n){return e=e.map(t=>{const[r]=t;return n[r]&&n[r].forEach(o=>{const a=o[2]-o[1];t[1]<=o[1]&&t[2]>=o[2]&&(t[2]-=a)}),t}),e.forEach((t,r)=>{if(t[1]===0&&t[2]==0)for(let o=r+1;o<e.length;o+=1)e[o][0]-=1,e[o][0]<0&&(e[o][0]=0)}),e=e.filter(t=>t[2]-t[1]>0),e=e.map(t=>(t[3]=null,t[4]=null,t)),e},Wr={remove:function(e){const{indexN:n}=this.methods.one.pointer;this.uncache();let t=this.all(),r=this;e&&(t=this,r=this.match(e));const o=!t.ptrs;r.has("@hasContraction")&&r.contractions&&r.grow("@hasContraction").contractions().expand();let a=t.fullPointer;const i=r.fullPointer.reverse(),s=gc(this.document,i),l=n(i);return a=fc(a,l),t.ptrs=a,t.document=s,t.compute("index"),o&&(t.ptrs=void 0),e?t.toView(a):(this.ptrs=[],t.none())}};Wr.delete=Wr.remove;const tt={pre:function(e,n){return e===void 0&&this.found?this.docs[0][0].pre:(this.docs.forEach(t=>{const r=t[0];n===!0?r.pre+=e:r.pre=e}),this)},post:function(e,n){if(e===void 0){const t=this.docs[this.docs.length-1];return t[t.length-1].post}return this.docs.forEach(t=>{const r=t[t.length-1];n===!0?r.post+=e:r.post=e}),this},trim:function(){if(!this.found)return this;const e=this.docs,n=e[0][0];n.pre=n.pre.trimStart();const t=e[e.length-1],r=t[t.length-1];return r.post=r.post.trimEnd(),this},hyphenate:function(){return this.docs.forEach(e=>{e.forEach((n,t)=>{t!==0&&(n.pre=""),e[t+1]&&(n.post="-")})}),this},dehyphenate:function(){const e=/[-–—]/;return this.docs.forEach(n=>{n.forEach(t=>{e.test(t.post)&&(t.post=" ")})}),this},toQuotations:function(e,n){return e=e||'"',n=n||'"',this.docs.forEach(t=>{t[0].pre=e+t[0].pre;const r=t[t.length-1];r.post=n+r.post}),this},toParentheses:function(e,n){return e=e||"(",n=n||")",this.docs.forEach(t=>{t[0].pre=e+t[0].pre;const r=t[t.length-1];r.post=n+r.post}),this}};tt.deHyphenate=tt.dehyphenate;tt.toQuotation=tt.toQuotations;const hc=(e,n)=>e.normal<n.normal?-1:e.normal>n.normal?1:0,pc=(e,n)=>{const t=e.normal.trim().length,r=n.normal.trim().length;return t<r?1:t>r?-1:0},mc=(e,n)=>e.words<n.words?1:e.words>n.words?-1:0,_c=(e,n)=>e[0]<n[0]?1:e[0]>n[0]?-1:e[1]>n[1]?1:-1,bc=function(e){const n={};return e.forEach(t=>{n[t.normal]=n[t.normal]||0,n[t.normal]+=1}),e.sort((t,r)=>{const o=n[t.normal],a=n[r.normal];return o<a?1:o>a?-1:0}),e};var ur={alpha:hc,length:pc,wordCount:mc,sequential:_c,byFreq:bc};const yc=new Set(["index","sequence","seq","sequential","chron","chronological"]),wc=new Set(["freq","frequency","topk","repeats"]),vc=new Set(["alpha","alphabetical"]),Ac=function(e,n){let t=e.fullPointer;return t=t.sort((r,o)=>(r=e.update([r]),o=e.update([o]),n(r,o))),e.ptrs=t,e},kc=function(e){const{docs:n,pointer:t}=this;if(this.uncache(),typeof e=="function")return Ac(this,e);e=e||"alpha";const r=t||n.map((a,i)=>[i]);let o=n.map((a,i)=>({index:i,words:a.length,normal:a.map(s=>s.machine||s.normal||"").join(" "),pointer:r[i]}));return yc.has(e)&&(e="sequential"),vc.has(e)&&(e="alpha"),wc.has(e)?(o=ur.byFreq(o),this.update(o.map(a=>a.pointer))):typeof ur[e]=="function"?(o=o.sort(ur[e]),this.update(o.map(a=>a.pointer))):this},Pc=function(){let e=this.pointer||this.docs.map((n,t)=>[t]);return e=[].concat(e),e=e.reverse(),this._cache&&(this._cache=this._cache.reverse()),this.update(e)},jc=function(){const e=new Set;return this.filter(t=>{const r=t.text("machine");return e.has(r)?!1:(e.add(r),!0)})};var $c={unique:jc,reverse:Pc,sort:kc};const xc=e=>Object.prototype.toString.call(e)==="[object Array]",Ps=function(e,n){if(e.length>0){const t=e[e.length-1],r=t[t.length-1];/ /.test(r.post)===!1&&(r.post+=" ")}return e=e.concat(n),e},Cc=function(e,n){if(e.document===n.document){const r=e.fullPointer.concat(n.fullPointer);return e.toView(r).compute("index")}return n.fullPointer.forEach(r=>{r[0]+=e.document.length}),e.document=Ps(e.document,n.docs),e.all()};var Nc={concat:function(e){if(typeof e=="string"){const n=this.fromText(e);if(!this.found||!this.ptrs)this.document=this.document.concat(n.document);else{const t=this.fullPointer,r=t[t.length-1][0];this.document.splice(r,0,...n.document)}return this.all().compute("index")}if(typeof e=="object"&&e.isView)return Cc(this,e);if(xc(e)){const n=Ps(this.document,e);return this.document=n,this.all()}return this}};const Tc=function(){return this.ptrs=this.fullPointer,this},Sc=function(){let e=this.ptrs;return!e||e.length<1?this:(e=e.map(n=>n.slice(0,3)),this.ptrs=e,this)};var Ec={harden:Tc,soften:Sc};const Ic=Object.assign({},Zu,mn,fo,Wr,tt,$c,Nc,Ec),Oc=function(e){Object.assign(e.prototype,Ic)},Dc={id:function(e){const n=e.docs;for(let t=0;t<n.length;t+=1)for(let r=0;r<n[t].length;r+=1){const o=n[t][r];o.id=o.id||ks(o)}}};var Fc={api:Oc,compute:Dc},zc=[{word:"@",out:["at"]},{word:"arent",out:["are","not"]},{word:"alot",out:["a","lot"]},{word:"brb",out:["be","right","back"]},{word:"cannot",out:["can","not"]},{word:"dun",out:["do","not"]},{word:"can't",out:["can","not"]},{word:"shan't",out:["should","not"]},{word:"won't",out:["will","not"]},{word:"that's",out:["that","is"]},{word:"what's",out:["what","is"]},{word:"let's",out:["let","us"]},{word:"dunno",out:["do","not","know"]},{word:"gonna",out:["going","to"]},{word:"gotta",out:["have","got","to"]},{word:"gimme",out:["give","me"]},{word:"outta",out:["out","of"]},{word:"tryna",out:["trying","to"]},{word:"gtg",out:["got","to","go"]},{word:"im",out:["i","am"]},{word:"imma",out:["I","will"]},{word:"imo",out:["in","my","opinion"]},{word:"irl",out:["in","real","life"]},{word:"ive",out:["i","have"]},{word:"rn",out:["right","now"]},{word:"tbh",out:["to","be","honest"]},{word:"wanna",out:["want","to"]},{word:"c'mere",out:["come","here"]},{word:"c'mon",out:["come","on"]},{word:"shoulda",out:["should","have"]},{word:"coulda",out:["coulda","have"]},{word:"woulda",out:["woulda","have"]},{word:"musta",out:["must","have"]},{word:"tis",out:["it","is"]},{word:"twas",out:["it","was"]},{word:"y'know",out:["you","know"]},{word:"ne'er",out:["never"]},{word:"o'er",out:["over"]},{after:"ll",out:["will"]},{after:"ve",out:["have"]},{after:"re",out:["are"]},{after:"m",out:["am"]},{before:"c",out:["ce"]},{before:"m",out:["me"]},{before:"n",out:["ne"]},{before:"qu",out:["que"]},{before:"s",out:["se"]},{before:"t",out:["tu"]},{word:"shouldnt",out:["should","not"]},{word:"couldnt",out:["could","not"]},{word:"wouldnt",out:["would","not"]},{word:"hasnt",out:["has","not"]},{word:"wasnt",out:["was","not"]},{word:"isnt",out:["is","not"]},{word:"cant",out:["can","not"]},{word:"dont",out:["do","not"]},{word:"wont",out:["will","not"]},{word:"howd",out:["how","did"]},{word:"whatd",out:["what","did"]},{word:"whend",out:["when","did"]},{word:"whered",out:["where","did"]}];const oe=!0;var Gc={st:oe,nd:oe,rd:oe,th:oe,am:oe,pm:oe,max:oe,"°":oe,s:oe,e:oe,er:oe,ère:oe,ème:oe},Lc={one:{contractions:zc,numberSuffixes:Gc}};const cr=function(e,n,t){const[r,o]=n;!t||t.length===0||(t=t.map((a,i)=>(a.implicit=a.text,a.machine=a.text,a.pre="",a.post="",a.text="",a.normal="",a.index=[r,o+i],a)),t[0]&&(t[0].pre=e[r][o].pre,t[t.length-1].post=e[r][o].post,t[0].text=e[r][o].text,t[0].normal=e[r][o].normal),e[r].splice(o,1,...t))},Hc=/'/,Vc=new Set(["what","how","when","where","why"]),Bc=new Set(["be","go","start","think","need"]),Mc=new Set(["been","gone"]),Wc=function(e,n){const t=e[n].normal.split(Hc)[0];if(Vc.has(t))return[t,"did"];if(e[n+1]){if(Mc.has(e[n+1].normal))return[t,"had"];if(Bc.has(e[n+1].normal))return[t,"would"]}return null},Rc=function(e,n){return e[n].normal==="ain't"||e[n].normal==="aint"?null:[e[n].normal.replace(/n't/,""),"not"]},ho=/'/,Uc=/(e|é|aison|sion|tion)$/,Jc=/(age|isme|acle|ege|oire)$/,Kc=(e,n)=>{const t=e[n].normal.split(ho)[1];return t&&t.endsWith("e")?["la",t]:["le",t]},qc=(e,n)=>{const t=e[n].normal.split(ho)[1];return t&&Uc.test(t)&&!Jc.test(t)?["du",t]:t&&t.endsWith("s")?["des",t]:["de",t]},Qc=(e,n)=>["je",e[n].normal.split(ho)[1]];var dr={preJ:Qc,preL:Kc,preD:qc};const Zc=/^([0-9.]{1,4}[a-z]{0,2}) ?[-–—] ?([0-9]{1,4}[a-z]{0,2})$/i,Xc=/^([0-9]{1,2}(:[0-9][0-9])?(am|pm)?) ?[-–—] ?([0-9]{1,2}(:[0-9][0-9])?(am|pm)?)$/i,Yc=/^[0-9]{3}-[0-9]{4}$/,ed=function(e,n){const t=e[n];let r=t.text.match(Zc);return r!==null?t.tags.has("PhoneNumber")===!0||Yc.test(t.text)?null:[r[1],"to",r[2]]:(r=t.text.match(Xc),r!==null?[r[1],"to",r[4]]:null)},nd=/^([+-]?[0-9][.,0-9]*)([a-z°²³µ/]+)$/,td=function(e,n,t){const r=t.model.one.numberSuffixes||{},a=e[n].text.match(nd);if(a!==null){const i=a[2].toLowerCase().trim();return r.hasOwnProperty(i)?null:[a[1],i]}return null},ta=/'/,rd=/^[0-9][^-–—]*[-–—].*?[0-9]/,ra=function(e,n,t,r){const o=n.update();o.document=[e];let a=t+r;t>0&&(t-=1),e[a]&&(a+=1),o.ptrs=[[0,t,a]]},oa={t:(e,n)=>Rc(e,n),d:(e,n)=>Wc(e,n)},aa={j:(e,n)=>dr.preJ(e,n),l:(e,n)=>dr.preL(e,n),d:(e,n)=>dr.preD(e,n)},od=function(e,n,t,r){for(let o=0;o<e.length;o+=1){const a=e[o];if(a.word===n.normal)return a.out;if(r!==null&&r===a.after)return[t].concat(a.out);if(t!==null&&t===a.before&&r&&r.length>2)return a.out.concat(r)}return null},gr=function(e,n){const t=n.fromText(e.join(" "));return t.compute(["id","alias"]),t.docs[0]},ad=function(e,n){for(let t=n+1;t<5&&e[t];t+=1)if(e[t].normal==="been")return["there","has"];return["there","is"]},id=e=>{const{world:n,document:t}=e,{model:r,methods:o}=n,a=r.one.contractions||[];t.forEach((i,s)=>{for(let l=i.length-1;l>=0;l-=1){let u=null,c=null;if(ta.test(i[l].normal)===!0){const p=i[l].normal.split(ta);u=p[0],c=p[1]}let f=od(a,i[l],u,c);if(!f&&oa.hasOwnProperty(c)&&(f=oa[c](i,l,n)),!f&&aa.hasOwnProperty(u)&&(f=aa[u](i,l)),u==="there"&&c==="s"&&(f=ad(i,l)),f){f=gr(f,e),cr(t,[s,l],f),ra(t[s],e,l,f.length);continue}if(rd.test(i[l].normal)){f=ed(i,l),f&&(f=gr(f,e),cr(t,[s,l],f),o.one.setTag(f,"NumberRange",n),f[2]&&f[2].tags.has("Time")&&o.one.setTag([f[0]],"Time",n,null,"time-range"),ra(t[s],e,l,f.length));continue}f=td(i,l,n),f&&(f=gr(f,e),cr(t,[s,l],f),o.one.setTag([f[1]],"Unit",n,null,"contraction-unit"))}})};var sd={contractions:id};const ld={model:Lc,compute:sd,hooks:["contractions"]},ia=function(e){const n=e.world,{model:t,methods:r}=e.world,o=r.one.setTag,{frozenLex:a}=t.one,i=t.one._multiCache||{};e.docs.forEach(s=>{for(let l=0;l<s.length;l+=1){const u=s[l],c=u.machine||u.normal;if(i[c]!==void 0&&s[l+1]){const f=l+i[c]-1;for(let p=f;p>l;p-=1){const w=s.slice(l,p+1),_e=w.map(gt=>gt.machine||gt.normal).join(" ");if(a.hasOwnProperty(_e)===!0){o(w,a[_e],n,!1,"1-frozen-multi-lexicon"),w.forEach(gt=>gt.frozen=!0);continue}}}if(a[c]!==void 0&&a.hasOwnProperty(c)){o([u],a[c],n,!1,"1-freeze-lexicon"),u.frozen=!0;continue}}})},ud=function(e){return e.docs.forEach(n=>{n.forEach(t=>{delete t.frozen})}),e};var cd={frozen:ia,freeze:ia,unfreeze:ud};const sa=e=>"\x1B[34m"+e+"\x1B[0m",la=e=>"\x1B[3m\x1B[2m"+e+"\x1B[0m",ua=function(e){e.docs.forEach(n=>{console.log(sa(`
  ┌─────────`)),n.forEach(t=>{let r=`  ${la("│")}  `;const o=t.implicit||t.text||"-";t.frozen===!0?r+=`${sa(o)} ❄️`:r+=la(o),console.log(r)})})};var dd={compute:cd,mutate:e=>{const n=e.methods.one;n.termMethods.isFrozen=t=>t.frozen===!0,n.debug.freeze=ua,n.debug.frozen=ua},api:function(e){e.prototype.freeze=function(){return this.docs.forEach(n=>{n.forEach(t=>{t.frozen=!0})}),this},e.prototype.unfreeze=function(){this.compute("unfreeze")},e.prototype.isFrozen=function(){return this.match("@isFrozen+")}},hooks:["freeze"]};const gd=function(e,n,t){const{model:r,methods:o}=t,a=o.one.setTag,i=r.one._multiCache||{},{lexicon:s}=r.one||{},l=e[n],u=l.machine||l.normal;if(i[u]!==void 0&&e[n+1]){const c=n+i[u]-1;for(let f=c;f>n;f-=1){const p=e.slice(n,f+1);if(p.length<=1)return!1;const w=p.map(_e=>_e.machine||_e.normal).join(" ");if(s.hasOwnProperty(w)===!0){const _e=s[w];return a(p,_e,t,!1,"1-multi-lexicon"),_e&&_e.length===2&&(_e[0]==="PhrasalVerb"||_e[1]==="PhrasalVerb")&&a([p[1]],"Particle",t,!1,"1-phrasal-particle"),!0}}return!1}return null},ca=/^(under|over|mis|re|un|dis|semi|pre|post)-?/,fd=new Set(["Verb","Infinitive","PastTense","Gerund","PresentTense","Adjective","Participle"]),hd=function(e,n,t){const{model:r,methods:o}=t,a=o.one.setTag,{lexicon:i}=r.one,s=e[n],l=s.machine||s.normal;if(i[l]!==void 0&&i.hasOwnProperty(l))return a([s],i[l],t,!1,"1-lexicon"),!0;if(s.alias){const u=s.alias.find(c=>i.hasOwnProperty(c));if(u)return a([s],i[u],t,!1,"1-lexicon-alias"),!0}if(ca.test(l)===!0){const u=l.replace(ca,"");if(i.hasOwnProperty(u)&&u.length>3&&fd.has(i[u]))return a([s],i[u],t,!1,"1-lexicon-prefix"),!0}return null},pd=function(e){const n=e.world;e.docs.forEach(t=>{for(let r=0;r<t.length;r+=1)if(t[r].tags.size===0){let o=null;o=o||gd(t,r,n),o=o||hd(t,r,n)}})};var md={lexicon:pd};const _d=function(e){const n={},t={};return Object.keys(e).forEach(r=>{const o=e[r];r=r.toLowerCase().trim(),r=r.replace(/'s\b/,"");const a=r.split(/ /);a.length>1&&(t[a[0]]===void 0||a.length>t[a[0]])&&(t[a[0]]=a.length),n[r]=n[r]||o}),delete n[""],delete n[null],delete n[" "],{lex:n,_multi:t}};var bd={one:{expandLexicon:_d}};const yd=function(e,n=!1){const t=this.world(),{methods:r,model:o}=t;if(!e)return;if(Object.keys(e).forEach(s=>{typeof e[s]=="string"&&e[s].startsWith("#")&&(e[s]=e[s].replace(/^#/,""))}),n===!0){const{lex:s,_multi:l}=r.one.expandLexicon(e,t);Object.assign(o.one._multiCache,l),Object.assign(o.one.frozenLex,s);return}if(r.two.expandLexicon){const{lex:s,_multi:l}=r.two.expandLexicon(e,t);Object.assign(o.one.lexicon,s),Object.assign(o.one._multiCache,l)}const{lex:a,_multi:i}=r.one.expandLexicon(e,t);Object.assign(o.one.lexicon,a),Object.assign(o.one._multiCache,i)};var wd={addWords:yd};const vd={one:{lexicon:{},_multiCache:{},frozenLex:{}}};var Ad={model:vd,methods:bd,compute:md,lib:wd,hooks:["lexicon"]};const kd=function(e,n){const{methods:t,model:r}=n;return t.one.tokenize.splitTerms(e,r).map(a=>t.one.tokenize.splitWhitespace(a,r)).map(a=>a.text.toLowerCase())},js=function(e,n){const t=[{}],r=[null],o=[0],a=[];let i=0;e.forEach(function(s){let l=0;const u=kd(s,n);for(let c=0;c<u.length;c++){const f=u[c];t[l]&&t[l].hasOwnProperty(f)?l=t[l][f]:(i++,t[l][f]=i,t[i]={},l=i,r[i]=null)}r[l]=[u.length]});for(const s in t[0])i=t[0][s],o[i]=0,a.push(i);for(;a.length;){const s=a.shift(),l=Object.keys(t[s]);for(let u=0;u<l.length;u+=1){const c=l[u],f=t[s][c];for(a.push(f),i=o[s];i>0&&!t[i].hasOwnProperty(c);)i=o[i];if(t.hasOwnProperty(i)){const p=t[i][c];o[f]=p,r[p]&&(r[f]=r[f]||[],r[f]=r[f].concat(r[p]))}else o[f]=0}}return{goNext:t,endAs:r,failTo:o}},Pd=function(e,n,t){let r=0;const o=[];for(let a=0;a<e.length;a++){const i=e[a][t.form]||e[a].normal;for(;r>0&&(n.goNext[r]===void 0||!n.goNext[r].hasOwnProperty(i));)r=n.failTo[r]||0;if(n.goNext[r].hasOwnProperty(i)&&(r=n.goNext[r][i],n.endAs[r])){const s=n.endAs[r];for(let l=0;l<s.length;l++){const u=s[l],c=e[a-u+1],[f,p]=c.index;o.push([f,p,p+u,c.id])}}}return o},jd=function(e,n){for(let t=0;t<e.length;t+=1)if(n.has(e[t])===!0)return!1;return!0},$d=function(e,n,t){let r=[];t.form=t.form||"normal";const o=e.docs;if(!n.goNext||!n.goNext[0])return console.error("Compromise invalid lookup trie"),e.none();const a=Object.keys(n.goNext[0]);for(let i=0;i<o.length;i++){if(e._cache&&e._cache[i]&&jd(a,e._cache[i])===!0)continue;const s=o[i],l=Pd(s,n,t);l.length>0&&(r=r.concat(l))}return e.update(r)},xd=e=>Object.prototype.toString.call(e)==="[object Object]";function Cd(e){e.prototype.lookup=function(n,t={}){if(!n)return this.none();typeof n=="string"&&(n=[n]);const r=xd(n)?n:js(n,this.world);let o=$d(this,r,t);return o=o.settle(),o}}const fr=(e,n)=>{for(let t=e.length-1;t>=0;t-=1)if(e[t]!==n)return e=e.slice(0,t+1),e;return e},Nd=function(e){return e.goNext=e.goNext.map(n=>{if(Object.keys(n).length!==0)return n}),e.goNext=fr(e.goNext,void 0),e.failTo=fr(e.failTo,0),e.endAs=fr(e.endAs,null),e},Rr={buildTrie:function(e){const n=js(e,this.world());return Nd(n)}};Rr.compile=Rr.buildTrie;var Td={api:Cd,lib:Rr};const da=function(e,n){return n&&e.forEach(t=>{const r=t[0];n[r]&&(t[0]=n[r][0],t[1]+=n[r][1],t[2]+=n[r][1])}),e},$s=function(e,n){let{ptrs:t}=e;const{byGroup:r}=e;return t=da(t,n),Object.keys(r).forEach(o=>{r[o]=da(r[o],n)}),{ptrs:t,byGroup:r}},st=function(e,n,t){const r=t.methods.one;return typeof e=="number"&&(e=String(e)),typeof e=="string"&&(e=r.killUnicode(e,t),e=r.parseMatch(e,n,t)),e},xs=e=>Object.prototype.toString.call(e)==="[object Object]",lt=e=>e&&xs(e)&&e.isView===!0,ut=e=>e&&xs(e)&&e.isNet===!0,Sd=function(e,n,t){const r=this.methods.one;if(lt(e))return this.intersection(e);if(ut(e))return this.sweep(e,{tagger:!1}).view.settle();e=st(e,t,this.world);const o={regs:e,group:n},a=r.match(this.docs,o,this._cache),{ptrs:i,byGroup:s}=$s(a,this.fullPointer),l=this.toView(i);return l._groups=s,l},Ed=function(e,n,t){const r=this.methods.one;if(lt(e))return this.intersection(e).eq(0);if(ut(e))return this.sweep(e,{tagger:!1,matchOne:!0}).view;e=st(e,t,this.world);const o={regs:e,group:n,justOne:!0},a=r.match(this.docs,o,this._cache),{ptrs:i,byGroup:s}=$s(a,this.fullPointer),l=this.toView(i);return l._groups=s,l},Id=function(e,n,t){const r=this.methods.one;if(lt(e))return this.intersection(e).fullPointer.length>0;if(ut(e))return this.sweep(e,{tagger:!1}).view.found;e=st(e,t,this.world);const o={regs:e,group:n,justOne:!0};return r.match(this.docs,o,this._cache).ptrs.length>0},Od=function(e,n,t){const r=this.methods.one;if(lt(e))return this.filter(l=>l.intersection(e).found);if(ut(e)){const l=this.sweep(e,{tagger:!1}).view.settle();return this.if(l)}e=st(e,t,this.world);const o={regs:e,group:n,justOne:!0};let a=this.fullPointer;const i=this._cache||[];a=a.filter((l,u)=>{const c=this.update([l]);return r.match(c.docs,o,i[u]).ptrs.length>0});const s=this.update(a);return this._cache&&(s._cache=a.map(l=>i[l[0]])),s},Dd=function(e,n,t){const{methods:r}=this,o=r.one;if(lt(e))return this.filter(s=>!s.intersection(e).found);if(ut(e)){const s=this.sweep(e,{tagger:!1}).view.settle();return this.ifNo(s)}e=st(e,t,this.world);const a=this._cache||[],i=this.filter((s,l)=>{const u={regs:e,group:n,justOne:!0};return o.match(s.docs,u,a[l]).ptrs.length===0});return this._cache&&(i._cache=i.ptrs.map(s=>a[s[0]])),i};var Fd={matchOne:Ed,match:Sd,has:Id,if:Od,ifNo:Dd};const zd=function(e,n,t){const{indexN:r}=this.methods.one.pointer,o=[],a=r(this.fullPointer);Object.keys(a).forEach(s=>{const l=a[s].sort((u,c)=>u[1]>c[1]?1:-1)[0];l[1]>0&&o.push([l[0],0,l[1]])});const i=this.toView(o);return e?i.match(e,n,t):i},Gd=function(e,n,t){const{indexN:r}=this.methods.one.pointer,o=[],a=r(this.fullPointer),i=this.document;Object.keys(a).forEach(l=>{const u=a[l].sort((p,w)=>p[1]>w[1]?-1:1)[0],[c,,f]=u;f<i[c].length&&o.push([c,f,i[c].length])});const s=this.toView(o);return e?s.match(e,n,t):s},Ld=function(e,n,t){typeof e=="string"&&(e=this.world.methods.one.parseMatch(e,t,this.world)),e[e.length-1].end=!0;const r=this.fullPointer;return this.forEach((o,a)=>{const i=o.before(e,n);if(i.found){const s=i.terms();r[a][1]-=s.length,r[a][3]=s.docs[0][0].id}}),this.update(r)},Hd=function(e,n,t){typeof e=="string"&&(e=this.world.methods.one.parseMatch(e,t,this.world)),e[0].start=!0;const r=this.fullPointer;return this.forEach((o,a)=>{const i=o.after(e,n);if(i.found){const s=i.terms();r[a][2]+=s.length,r[a][4]=null}}),this.update(r)},Vd=function(e,n,t){return this.growRight(e,n,t).growLeft(e,n,t)};var Bd={before:zd,after:Gd,growLeft:Ld,growRight:Hd,grow:Vd};const Cs=function(e,n){return[e[0],e[1],n[2]]},Md=function(e){return Object.prototype.toString.call(e)==="[object Array]"},po=(e,n,t)=>typeof e=="string"||Md(e)?n.match(e,t):e||n.none(),mo=function(e,n){const[t,r,o]=e;return n.document[t]&&n.document[t][r]&&(e[3]=e[3]||n.document[t][r].id,n.document[t][o-1]&&(e[4]=e[4]||n.document[t][o-1].id)),e},On={};On.splitOn=function(e,n){const{splitAll:t}=this.methods.one.pointer,r=po(e,this,n).fullPointer,o=t(this.fullPointer,r);let a=[];return o.forEach(i=>{a.push(i.passthrough),a.push(i.before),a.push(i.match),a.push(i.after)}),a=a.filter(i=>i),a=a.map(i=>mo(i,this)),this.update(a)};On.splitBefore=function(e,n){const{splitAll:t}=this.methods.one.pointer,r=po(e,this,n).fullPointer,o=t(this.fullPointer,r);for(let i=0;i<o.length;i+=1)!o[i].after&&o[i+1]&&o[i+1].before&&o[i].match&&o[i].match[0]===o[i+1].before[0]&&(o[i].after=o[i+1].before,delete o[i+1].before);let a=[];return o.forEach(i=>{a.push(i.passthrough),a.push(i.before),i.match&&i.after?a.push(Cs(i.match,i.after)):a.push(i.match)}),a=a.filter(i=>i),a=a.map(i=>mo(i,this)),this.update(a)};On.splitAfter=function(e,n){const{splitAll:t}=this.methods.one.pointer,r=po(e,this,n).fullPointer,o=t(this.fullPointer,r);let a=[];return o.forEach(i=>{a.push(i.passthrough),i.before&&i.match?a.push(Cs(i.before,i.match)):(a.push(i.before),a.push(i.match)),a.push(i.after)}),a=a.filter(i=>i),a=a.map(i=>mo(i,this)),this.update(a)};On.split=On.splitAfter;const Wd=function(e,n){return!e||!n||e[0]!==n[0]?!1:e[2]===n[1]},ga=function(e,n,t){const r=e.world,o=r.methods.one.parseMatch;n=n||".$",t=t||"^.";const a=o(n,{},r),i=o(t,{},r);a[a.length-1].end=!0,i[0].start=!0;const s=e.fullPointer,l=[s[0]];for(let u=1;u<s.length;u+=1){const c=l[l.length-1],f=s[u],p=e.update([c]),w=e.update([f]);Wd(c,f)&&p.has(a)&&w.has(i)?l[l.length-1]=[c[0],c[1],f[2],c[3],f[4]]:l.push(f)}return e.update(l)},Rd={joinIf:function(e,n){return ga(this,e,n)},join:function(){return ga(this)}},Pe=Object.assign({},Fd,Bd,On,Rd);Pe.lookBehind=Pe.before;Pe.lookBefore=Pe.before;Pe.lookAhead=Pe.after;Pe.lookAfter=Pe.after;Pe.notIf=Pe.ifNo;const Ud=function(e){Object.assign(e.prototype,Pe)},Jd=/(?:^|\s)([![^]*(?:<[^<]*>)?\/.*?[^\\/]\/[?\]+*$~]*)(?:\s|$)/,Kd=/([!~[^]*(?:<[^<]*>)?\([^)]+[^\\)]\)[?\]+*$~]*)(?:\s|$)/,qd=/ /g,Qd=e=>/^[![^]*(<[^<]*>)?\(/.test(e)&&/\)[?\]+*$~]*$/.test(e),fa=e=>/^[![^]*(<[^<]*>)?\//.test(e)&&/\/[?\]+*$~]*$/.test(e),ha=function(e){return e=e.map(n=>n.trim()),e=e.filter(n=>n),e},Zd=function(e){const n=e.split(Jd);let t=[];n.forEach(o=>{if(fa(o)){t.push(o);return}t=t.concat(o.split(Kd))}),t=ha(t);let r=[];return t.forEach(o=>{Qd(o)||fa(o)?r.push(o):r=r.concat(o.split(qd))}),r=ha(r),r},pa=/\{([0-9]+)?(, *[0-9]*)?\}/,ma=/&&/,Xd=new RegExp(/^<\s*(\S+)\s*>/),_a=e=>e.charAt(0).toUpperCase()+e.substring(1),de=e=>e.charAt(e.length-1),ae=e=>e.charAt(0),Cn=e=>e.substring(1),Nn=e=>e.substring(0,e.length-1),Ln=function(e){return e=Cn(e),e=Nn(e),e},Ns=function(e,n){const t={};for(let r=0;r<2;r+=1){if(de(e)==="$"&&(t.end=!0,e=Nn(e)),ae(e)==="^"&&(t.start=!0,e=Cn(e)),de(e)==="?"&&(t.optional=!0,e=Nn(e)),(ae(e)==="["||de(e)==="]")&&(t.group=null,ae(e)==="["&&(t.groupStart=!0),de(e)==="]"&&(t.groupEnd=!0),e=e.replace(/^\[/,""),e=e.replace(/\]$/,""),ae(e)==="<")){const o=Xd.exec(e);o.length>=2&&(t.group=o[1],e=e.replace(o[0],""))}if(de(e)==="+"&&(t.greedy=!0,e=Nn(e)),e!=="*"&&de(e)==="*"&&e!=="\\*"&&(t.greedy=!0,e=Nn(e)),ae(e)==="!"&&(t.negative=!0,e=Cn(e)),ae(e)==="~"&&de(e)==="~"&&e.length>2&&(e=Ln(e),t.fuzzy=!0,t.min=n.fuzzy||.85,/\(/.test(e)===!1))return t.word=e,t;if(ae(e)==="/"&&de(e)==="/")return e=Ln(e),n.caseSensitive&&(t.use="text"),t.regex=new RegExp(e),t;if(pa.test(e)===!0&&(e=e.replace(pa,(o,a,i)=>(i===void 0?(t.min=Number(a),t.max=Number(a)):(i=i.replace(/, */,""),a===void 0?(t.min=0,t.max=Number(i)):(t.min=Number(a),t.max=Number(i||999))),t.greedy=!0,t.min||(t.optional=!0),""))),ae(e)==="("&&de(e)===")"){ma.test(e)?(t.choices=e.split(ma),t.operator="and"):(t.choices=e.split("|"),t.operator="or"),t.choices[0]=Cn(t.choices[0]);const o=t.choices.length-1;t.choices[o]=Nn(t.choices[o]),t.choices=t.choices.map(a=>a.trim()),t.choices=t.choices.filter(a=>a),t.choices=t.choices.map(a=>a.split(/ /g).map(i=>Ns(i,n))),e=""}if(ae(e)==="{"&&de(e)==="}"){if(e=Ln(e),t.root=e,/\//.test(e)){const o=t.root.split(/\//);t.root=o[0],t.pos=o[1],t.pos==="adj"&&(t.pos="Adjective"),t.pos=t.pos.charAt(0).toUpperCase()+t.pos.substr(1).toLowerCase(),o[2]!==void 0&&(t.sense=o[2])}return t}if(ae(e)==="<"&&de(e)===">")return e=Ln(e),t.chunk=_a(e),t.greedy=!0,t;if(ae(e)==="%"&&de(e)==="%")return e=Ln(e),t.switch=e,t}return ae(e)==="#"?(t.tag=Cn(e),t.tag=_a(t.tag),t):ae(e)==="@"?(t.method=Cn(e),t):e==="."?(t.anything=!0,t):e==="*"?(t.anything=!0,t.greedy=!0,t.optional=!0,t):(e&&(e=e.replace("\\*","*"),e=e.replace("\\.","."),n.caseSensitive?t.use="text":e=e.toLowerCase(),t.word=e),t)},Yd=/[a-z0-9][-–—][a-z]/i,eg=function(e,n){const t=n.model.one.prefixes;for(let r=e.length-1;r>=0;r-=1){const o=e[r];if(o.word&&Yd.test(o.word)){let a=o.word.split(/[-–—]/g);if(t.hasOwnProperty(a[0]))continue;a=a.filter(i=>i).reverse(),e.splice(r,1),a.forEach(i=>{const s=Object.assign({},o);s.word=i,e.splice(r,0,s)})}}return e},ba=function(e,n){const{all:t}=n.methods.two.transform.verb||{},r=e.root;return t?t(r,n.model):[]},ya=function(e,n){const{all:t}=n.methods.two.transform.noun||{};return t?t(e.root,n.model):[e.root]},wa=function(e,n){const{all:t}=n.methods.two.transform.adjective||{};return t?t(e.root,n.model):[e.root]},ng=function(e,n){return e=e.map(t=>{if(t.root)if(n.methods.two&&n.methods.two.transform){let r=[];t.pos?t.pos==="Verb"?r=r.concat(ba(t,n)):t.pos==="Noun"?r=r.concat(ya(t,n)):t.pos==="Adjective"&&(r=r.concat(wa(t,n))):(r=r.concat(ba(t,n)),r=r.concat(ya(t,n)),r=r.concat(wa(t,n))),r=r.filter(o=>o),r.length>0&&(t.operator="or",t.fastOr=new Set(r))}else t.machine=t.root,delete t.id,delete t.root;return t}),e},tg=function(e){let n=0,t=null;for(let r=0;r<e.length;r++){const o=e[r];o.groupStart===!0&&(t=o.group,t===null&&(t=String(n),n+=1)),t!==null&&(o.group=t),o.groupEnd===!0&&(t=null)}return e},rg=function(e){return e.map(n=>{if(n.choices!==void 0){if(n.operator!=="or"||n.fuzzy===!0)return n;n.choices.every(r=>{if(r.length!==1)return!1;const o=r[0];return o.fuzzy===!0||o.start||o.end?!1:o.word!==void 0&&o.negative!==!0&&o.optional!==!0&&o.method!==!0})===!0&&(n.fastOr=new Set,n.choices.forEach(r=>{n.fastOr.add(r[0].word)}),delete n.choices)}return n})},og=function(e){return e.map(n=>(n.fuzzy&&n.choices&&n.choices.forEach(t=>{t.length===1&&t[0].word&&(t[0].fuzzy=!0,t[0].min=n.min)}),n))},ag=function(e){return e=tg(e),e=rg(e),e=og(e),e},ig=function(e,n,t){if(e==null||e==="")return[];n=n||{},typeof e=="number"&&(e=String(e));let r=Zd(e);return r=r.map(o=>Ns(o,n)),r=eg(r,t),r=ng(r,t),r=ag(r),r},sg=function(e,n){for(const t of n)if(e.has(t))return!0;return!1},lg=function(e,n){for(let t=0;t<e.length;t+=1){const r=e[t];if(!(r.optional===!0||r.negative===!0||r.fuzzy===!0)){if(r.word!==void 0&&n.has(r.word)===!1||r.tag!==void 0&&n.has("#"+r.tag)===!1)return!0;if(r.fastOr&&sg(r.fastOr,n)===!1)return!1}}return!1},ug=function(e,n){const t=e.length,r=n.length;if(t===0)return r;if(r===0)return t;const o=(r>t?r:t)+1;if(Math.abs(t-r)>(o||100))return o||100;const a=[];for(let p=0;p<o;p++)a[p]=[p],a[p].length=o;for(let p=0;p<o;p++)a[0][p]=p;let i,s,l,u,c,f;for(let p=1;p<=t;++p)for(s=e[p-1],i=1;i<=r;++i){if(p===i&&a[p][i]>4)return t;l=n[i-1],u=s===l?0:1,c=a[p-1][i]+1,(f=a[p][i-1]+1)<c&&(c=f),(f=a[p-1][i-1]+u)<c&&(c=f),p>1&&i>1&&s===n[i-2]&&e[p-2]===l&&(f=a[p-2][i-2]+u)<c?a[p][i]=f:a[p][i]=c}return a[t][r]},cg=function(e,n,t=3){if(e===n)return 1;if(e.length<t||n.length<t)return 0;const r=ug(e,n),o=Math.max(e.length,n.length);return 1-(o===0?0:r/o)},dg=/([\u0022\uFF02\u0027\u201C\u2018\u201F\u201B\u201E\u2E42\u201A\u00AB\u2039\u2035\u2036\u2037\u301D\u0060\u301F])/,gg=/([\u0022\uFF02\u0027\u201D\u2019\u00BB\u203A\u2032\u2033\u2034\u301E\u00B4])/,va=/^[-–—]$/,Aa=/ [-–—]{1,3} /,$e=(e,n)=>e.post.indexOf(n)!==-1,rt={hasQuote:e=>dg.test(e.pre)||gg.test(e.post),hasComma:e=>$e(e,","),hasPeriod:e=>$e(e,".")===!0&&$e(e,"...")===!1,hasExclamation:e=>$e(e,"!"),hasQuestionMark:e=>$e(e,"?")||$e(e,"¿"),hasEllipses:e=>$e(e,"..")||$e(e,"…"),hasSemicolon:e=>$e(e,";"),hasColon:e=>$e(e,":"),hasSlash:e=>/\//.test(e.text),hasHyphen:e=>va.test(e.post)||va.test(e.pre),hasDash:e=>Aa.test(e.post)||Aa.test(e.pre),hasContraction:e=>!!e.implicit,isAcronym:e=>e.tags.has("Acronym"),isKnown:e=>e.tags.size>0,isTitleCase:e=>new RegExp("^\\p{Lu}[a-z'\\u00C0-\\u00FF]","u").test(e.text),isUpperCase:e=>new RegExp("^\\p{Lu}+$","u").test(e.text)};rt.hasQuotation=rt.hasQuote;let Q=function(){};const fg=function(e,n,t,r){if(n.anything===!0)return!0;if(n.start===!0&&t!==0||n.end===!0&&t!==r-1)return!1;if(n.id!==void 0&&n.id===e.id)return!0;if(n.word!==void 0)return n.use?n.word===e[n.use]:e.machine!==null&&e.machine===n.word||e.alias!==void 0&&e.alias.hasOwnProperty(n.word)||n.fuzzy===!0&&(n.word===e.root||cg(n.word,e.normal)>=n.min)||e.alias&&e.alias.some(o=>o===n.word)?!0:n.word===e.text||n.word===e.normal;if(n.tag!==void 0)return e.tags.has(n.tag)===!0;if(n.method!==void 0)return typeof rt[n.method]=="function"&&rt[n.method](e)===!0;if(n.pre!==void 0)return e.pre&&e.pre.includes(n.pre);if(n.post!==void 0)return e.post&&e.post.includes(n.post);if(n.regex!==void 0){let o=e.normal;return n.use&&(o=e[n.use]),n.regex.test(o)}if(n.chunk!==void 0)return e.chunk===n.chunk;if(n.switch!==void 0)return e.switch===n.switch;if(n.machine!==void 0)return e.normal===n.machine||e.machine===n.machine||e.root===n.machine;if(n.sense!==void 0)return e.sense===n.sense;if(n.fastOr!==void 0){if(n.pos&&!e.tags.has(n.pos))return null;const o=e.root||e.implicit||e.machine||e.normal;return n.fastOr.has(o)||n.fastOr.has(e.text)}return n.choices!==void 0?n.operator==="and"?n.choices.every(o=>Q(e,o,t,r)):n.choices.some(o=>Q(e,o,t,r)):!1};Q=function(e,n,t,r){const o=fg(e,n,t,r);return n.negative===!0?!o:o};const hg=function(e,n){const t=Object.assign({},e.regs[e.r],{start:!1,end:!1}),r=e.t;for(;e.t<e.terms.length;e.t+=1){if(n&&Q(e.terms[e.t],n,e.start_i+e.t,e.phrase_length))return e.t;const o=e.t-r+1;if(t.max!==void 0&&o===t.max)return e.t;if(Q(e.terms[e.t],t,e.start_i+e.t,e.phrase_length)===!1)return t.min!==void 0&&o<t.min?null:e.t}return e.t},pg=function(e,n){let t=e.t;if(!n)return e.terms.length;for(;t<e.terms.length;t+=1)if(Q(e.terms[t],n,e.start_i+t,e.phrase_length)===!0)return t;return null},mg=function(e,n){if(e.end===!0&&e.greedy===!0&&n.start_i+n.t<n.phrase_length-1){const t=Object.assign({},e,{end:!1});if(Q(n.terms[n.t],t,n.start_i+n.t,n.phrase_length)===!0)return!0}return!1},Xt=function(e,n){return e.groups[e.inGroup]||(e.groups[e.inGroup]={start:n,length:0}),e.groups[e.inGroup]},_g=function(e){const{regs:n}=e,t=n[e.r],r=pg(e,n[e.r+1]);if(r===null||r===0||t.min!==void 0&&r-e.t<t.min)return null;if(t.max!==void 0&&r-e.t>t.max)return e.t=e.t+t.max,!0;if(e.hasGroup===!0){const o=Xt(e,e.t);o.length=r-e.t}return e.t=r,!0},bg=function(e){return Object.prototype.toString.call(e)==="[object Array]"},Ts=function(e,n=0){const t=e.regs[e.r];let r=!1;for(let o=0;o<t.choices.length;o+=1){const a=t.choices[o];if(!bg(a))return!1;if(r=a.every((i,s)=>{let l=0;const u=e.t+s+n+l;if(e.terms[u]===void 0)return!1;const c=Q(e.terms[u],i,u+e.start_i,e.phrase_length);if(c===!0&&i.greedy===!0)for(let f=1;f<e.terms.length;f+=1){const p=e.terms[u+f];if(p)if(Q(p,i,e.start_i+f,e.phrase_length)===!0)l+=1;else break}return n+=l,c}),r){n+=a.length;break}}return r&&t.greedy===!0?Ts(e,n):n},yg=function(e){let n=0;return e.regs[e.r].choices.every(o=>{const a=o.every((i,s)=>{const l=e.t+s;return e.terms[l]===void 0?!1:Q(e.terms[l],i,l,e.phrase_length)});return a===!0&&o.length>n&&(n=o.length),a})===!0?n:!1},wg=function(e){const{regs:n}=e,t=n[e.r],r=Ts(e);if(r){if(t.negative===!0)return null;if(e.hasGroup===!0){const o=Xt(e,e.t);o.length+=r}if(t.end===!0){const o=e.phrase_length;if(e.t+e.start_i+r!==o)return null}return e.t+=r,!0}else if(!t.optional)return null;return!0},vg=function(e){const{regs:n}=e,t=n[e.r],r=yg(e);if(r){if(t.negative===!0)return null;if(e.hasGroup===!0){const o=Xt(e,e.t);o.length+=r}if(t.end===!0){const o=e.phrase_length-1;if(e.t+e.start_i!==o)return null}return e.t+=r,!0}else if(!t.optional)return null;return!0},Ag=function(e,n,t){let r=0;for(let o=e.t;o<e.terms.length;o+=1){let a=Q(e.terms[o],n,e.start_i+e.t,e.phrase_length);if(a||t&&(a=Q(e.terms[o],t,e.start_i+e.t,e.phrase_length),a)||(r+=1,n.max!==void 0&&r===n.max))break}return r===0||n.min&&n.min>r?!1:(e.t+=r,!0)},kg=function(e){const{regs:n}=e,t=n[e.r],r=Object.assign({},t);if(r.negative=!1,Q(e.terms[e.t],r,e.start_i+e.t,e.phrase_length))return!1;if(t.optional){const a=n[e.r+1];a&&(Q(e.terms[e.t],a,e.start_i+e.t,e.phrase_length)?e.r+=1:a.optional&&n[e.r+2]&&Q(e.terms[e.t],n[e.r+2],e.start_i+e.t,e.phrase_length)&&(e.r+=2))}return t.greedy?Ag(e,r,n[e.r+1]):(e.t+=1,!0)},Pg=function(e){const{regs:n}=e,t=n[e.r],r=e.terms[e.t],o=Q(r,n[e.r+1],e.start_i+e.t,e.phrase_length);if(t.negative||o){const a=e.terms[e.t+1];(!a||!Q(a,n[e.r+1],e.start_i+e.t,e.phrase_length))&&(e.r+=1)}},jg=function(e){const{regs:n,phrase_length:t}=e,r=n[e.r];return e.t=hg(e,n[e.r+1]),e.t===null||r.min&&r.min>e.t||r.end===!0&&e.start_i+e.t!==t?null:!0},$g=function(e){const n=e.terms[e.t],t=e.regs[e.r];if(n.implicit&&e.terms[e.t+1]){if(!e.terms[e.t+1].implicit)return;t.word===n.normal&&(e.t+=1),t.method==="hasContraction"&&(e.t+=1)}},xg=function(e,n){const t=e.regs[e.r],r=Xt(e,n);e.t>1&&t.greedy?r.length+=e.t-n:r.length++},hr=function(e){const{regs:n}=e,t=n[e.r],r=e.terms[e.t],o=e.t;return t.optional&&n[e.r+1]&&t.negative?!0:(t.optional&&n[e.r+1]&&Pg(e),r.implicit&&e.terms[e.t+1]&&$g(e),e.t+=1,t.end===!0&&e.t!==e.terms.length&&t.greedy!==!0||t.greedy===!0&&!jg(e)?null:(e.hasGroup===!0&&xg(e,o),!0))},_o=function(e,n,t,r){if(e.length===0||n.length===0)return null;const o={t:0,terms:e,r:0,regs:n,groups:{},start_i:t,phrase_length:r,inGroup:null};for(;o.r<n.length;o.r+=1){const s=n[o.r];if(o.hasGroup=!!s.group,o.hasGroup===!0?o.inGroup=s.group:o.inGroup=null,!o.terms[o.t]){if(n.slice(o.r).some(c=>!c.optional)===!1)break;return null}if(s.anything===!0&&s.greedy===!0){if(!_g(o))return null;continue}if(s.choices!==void 0&&s.operator==="or"){if(!wg(o))return null;continue}if(s.choices!==void 0&&s.operator==="and"){if(!vg(o))return null;continue}if(s.anything===!0){if(s.negative&&s.anything||!hr(o))return null;continue}if(mg(s,o)===!0){if(!hr(o))return null;continue}if(s.negative){if(!kg(o))return null;continue}if(Q(o.terms[o.t],s,o.start_i+o.t,o.phrase_length)===!0){if(!hr(o))return null;continue}if(s.optional!==!0)return null}const a=[null,t,o.t+t];if(a[1]===a[2])return null;const i={};return Object.keys(o.groups).forEach(s=>{const l=o.groups[s],u=t+l.start;i[s]=[null,u,u+l.length]}),{pointer:a,groups:i}},Cg=function(e,n){const t=[],r={};return e.length===0?{ptrs:t,byGroup:r}:(typeof n=="number"&&(n=String(n)),n?e.forEach(o=>{o.groups[n]&&t.push(o.groups[n])}):e.forEach(o=>{t.push(o.pointer),Object.keys(o.groups).forEach(a=>{r[a]=r[a]||[],r[a].push(o.groups[a])})}),{ptrs:t,byGroup:r})},Ng=function(e,n,t){return e=e.filter(r=>{const[o,a,i]=r.pointer,s=t[o].slice(a,i);for(let l=0;l<s.length;l+=1){const u=s.slice(l);if(_o(u,n,l,s.length)!==null)return!1}return!0}),e},Ss=function(e,n){return e.pointer[0]=n,Object.keys(e.groups).forEach(t=>{e.groups[t][0]=n}),e},Tg=function(e,n,t){let r=_o(e,n,0,e.length);return r?(r=Ss(r,t),r):null},Sg=function(e,n,t){t=t||[];const{regs:r,group:o,justOne:a}=n;let i=[];if(!r||r.length===0)return{ptrs:[],byGroup:{}};const s=r.filter(l=>l.optional!==!0&&l.negative!==!0).length;e:for(let l=0;l<e.length;l+=1){const u=e[l];if(!(t[l]&&lg(r,t[l]))){if(r[0].start===!0){const c=Tg(u,r,l);c&&i.push(c);continue}for(let c=0;c<u.length;c+=1){const f=u.slice(c);if(f.length<s)break;let p=_o(f,r,c,u.length);if(p){if(p=Ss(p,l),i.push(p),a===!0)break e;const w=p.pointer[2];Math.abs(w-1)>c&&(c=Math.abs(w-1))}}}}return r[r.length-1].end===!0&&(i=i.filter(l=>{const u=l.pointer[0];return e[u].length===l.pointer[2]})),n.notIf&&(i=Ng(i,n.notIf,e)),i=Cg(i,o),i.ptrs.forEach(l=>{const[u,c,f]=l;l[3]=e[u][c].id,l[4]=e[u][f-1].id}),i},Eg={one:{termMethods:rt,parseMatch:ig,match:Sg}};var Ig={parseMatch:function(e,n){const t=this.world(),r=t.methods.one.killUnicode;return r&&(e=r(e,t)),t.methods.one.parseMatch(e,n,t)}},Og={api:Ud,methods:Eg,lib:Ig};const Dg=/^\../,Fg=/^#./,zg=e=>(e=e.replace(/&/g,"&amp;"),e=e.replace(/</g,"&lt;"),e=e.replace(/>/g,"&gt;"),e=e.replace(/"/g,"&quot;"),e=e.replace(/'/g,"&apos;"),e),Gg=function(e){let n="",t="</span>";return e=zg(e),Dg.test(e)?n=`<span class="${e.replace(/^\./,"")}"`:Fg.test(e)?n=`<span id="${e.replace(/^#/,"")}"`:(n=`<${e}`,t=`</${e}>`),n+=">",{start:n,end:t}},Lg=function(e,n){const t={},r={};return Object.keys(n).forEach(o=>{let a=n[o];const i=Gg(o);typeof a=="string"&&(a=e.match(a)),a.docs.forEach(s=>{if(s.every(c=>c.implicit))return;const l=s[0].id;t[l]=t[l]||[],t[l].push(i.start);const u=s[s.length-1].id;r[u]=r[u]||[],r[u].push(i.end)})}),{starts:t,ends:r}},Hg=function(e){const{starts:n,ends:t}=Lg(this,e);let r="";return this.docs.forEach(o=>{for(let a=0;a<o.length;a+=1){const i=o[a];n.hasOwnProperty(i.id)&&(r+=n[i.id].join("")),r+=i.pre||"",r+=i.text||"",t.hasOwnProperty(i.id)&&(r+=t[i.id].join("")),r+=i.post||""}}),r};var Vg={html:Hg};const Es=/[,:;)\]*.?~!\u0022\uFF02\u201D\u2019\u00BB\u203A\u2032\u2033\u2034\u301E\u00B4—-]+$/,Ur=/^[(['"*~\uFF02\u201C\u2018\u201F\u201B\u201E\u2E42\u201A\u00AB\u2039\u2035\u2036\u2037\u301D\u0060\u301F]+/,Bg=/[,:;)('"\u201D\]]/,Mg=/^[-–—]$/,Wg=/ /,un=function(e,n,t=!0){let r="";return e.forEach(o=>{let a=o.pre||"",i=o.post||"";n.punctuation==="some"&&(a=a.replace(Ur,""),Mg.test(i)&&(i=" "),i=i.replace(Bg,""),i=i.replace(/\?!+/,"?"),i=i.replace(/!+/,"!"),i=i.replace(/\?+/,"?"),i=i.replace(/\.{2,}/,""),o.tags.has("Abbreviation")&&(i=i.replace(/\./,""))),n.whitespace==="some"&&(a=a.replace(/\s/,""),i=i.replace(/\s+/," ")),n.keepPunct||(a=a.replace(Ur,""),i==="-"?i=" ":i=i.replace(Es,""));let s=o[n.form||"text"]||o.normal||"";n.form==="implicit"&&(s=o.implicit||o.text),n.form==="root"&&o.implicit&&(s=o.root||o.implicit||o.normal),(n.form==="machine"||n.form==="implicit"||n.form==="root")&&o.implicit&&(!i||!Wg.test(i))&&(i+=" "),r+=a+s+i}),t===!1&&(r=r.trim()),n.lowerCase===!0&&(r=r.toLowerCase()),r},Rg=function(e,n){let t="";if(!e||!e[0]||!e[0][0])return t;for(let r=0;r<e.length;r+=1)t+=un(e[r],n,!0);if(n.keepSpace||(t=t.trim()),n.keepEndPunct===!1){e[0][0].tags.has("Emoticon")||(t=t.replace(Ur,""));const r=e[e.length-1];r[r.length-1].tags.has("Emoticon")||(t=t.replace(Es,"")),t.endsWith("'")&&!t.endsWith("s'")&&(t=t.replace(/'/,""))}return n.cleanWhitespace===!0&&(t=t.trim()),t},en={text:{form:"text"},normal:{whitespace:"some",punctuation:"some",case:"some",unicode:"some",form:"normal"},machine:{keepSpace:!1,whitespace:"some",punctuation:"some",case:"none",unicode:"some",form:"machine"},root:{keepSpace:!1,whitespace:"some",punctuation:"some",case:"some",unicode:"some",form:"root"},implicit:{form:"implicit"}};en.clean=en.normal;en.reduced=en.root;const Is=[];let cn=0;for(;cn<64;)Is[cn]=0|Math.sin(++cn%Math.PI)*4294967296;const bo=function(e){let n,t,r,o=decodeURI(encodeURI(e))+"",a=o.length;const i=[n=1732584193,t=4023233417,~n,~t],s=[];for(e=--a/4+2|15,s[--e]=a*8;~a;)s[a>>2]|=o.charCodeAt(a)<<8*a--;for(cn=o=0;cn<e;cn+=16){for(a=i;o<64;a=[r=a[3],n+((r=a[0]+[n&t|~n&r,r&n|~r&t,n^t^r,t^(n|~r)][a=o>>4]+Is[o]+~~s[cn|[o,5*o+1,3*o+5,7*o][a]&15])<<(a=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21][4*a+o++%4])|r>>>-a),n,t])n=a[1]|0,t=a[2];for(o=4;o;)i[--o]+=a[o]}for(e="";o<32;)e+=(i[o>>3]>>(1^o++)*4&15).toString(16);return e},Ug={text:!0,terms:!0},ka={case:"none",unicode:"some",form:"machine",punctuation:"some"},pr=function(e,n){return Object.assign({},e,n)},We={text:e=>un(e,{keepPunct:!0},!1),normal:e=>un(e,pr(en.normal,{keepPunct:!0}),!1),implicit:e=>un(e,pr(en.implicit,{keepPunct:!0}),!1),machine:e=>un(e,ka,!1),root:e=>un(e,pr(ka,{form:"root"}),!1),hash:e=>bo(un(e,{keepPunct:!0},!1)),offset:e=>{const n=We.text(e).length;return{index:e[0].offset.index,start:e[0].offset.start,length:n}},terms:e=>e.map(n=>{const t=Object.assign({},n);return t.tags=Array.from(n.tags),t}),confidence:(e,n,t)=>n.eq(t).confidence(),syllables:(e,n,t)=>n.eq(t).syllables(),sentence:(e,n,t)=>n.eq(t).fullSentence().text(),dirty:e=>e.some(n=>n.dirty===!0)};We.sentences=We.sentence;We.clean=We.normal;We.reduced=We.root;const Jg=function(e,n){return n=n||{},typeof n=="string"&&(n={}),n=Object.assign({},Ug,n),n.offset&&e.compute("offset"),e.docs.map((t,r)=>{const o={};return Object.keys(n).forEach(a=>{n[a]&&We[a]&&(o[a]=We[a](t,e,r))}),o})},Jr={json:function(e){const n=Jg(this,e);return typeof e=="number"?n[e]:n}};Jr.data=Jr.json;const Kg=()=>typeof window!="undefined"&&window.document,qg=function(e){const n=this.methods.one.debug||{};return e&&n.hasOwnProperty(e)?(n[e](this),this):Kg()?(n.clientSide(this),this):(n.tags(this),this)},Qg=function(e){const n=e.pre||"",t=e.post||"";return n+e.text+t},Zg=function(e,n){const t={};return Object.keys(n).forEach(r=>{e.match(r).fullPointer.forEach(a=>{t[a[3]]={fn:n[r],end:a[2]}})}),t},Os=function(e,n){const t=Zg(e,n);let r="";return e.docs.forEach((o,a)=>{for(let i=0;i<o.length;i+=1){const s=o[i];if(t.hasOwnProperty(s.id)){const{fn:l,end:u}=t[s.id],c=e.update([[a,i,u]]);r+=o[i].pre||"",r+=l(c),i=u-1,r+=o[i].post||""}else r+=Qg(s)}}),r},Xg=e=>Object.prototype.toString.call(e)==="[object Object]",Yg=function(e){const n={};return e.forEach(r=>{n[r]=n[r]||0,n[r]+=1}),Object.keys(n).map(r=>({normal:r,count:n[r]})).sort((r,o)=>r.count>o.count?-1:0)},ef=function(e){if(Xg(e))return Os(this,e);if(e==="text")return this.text();if(e==="normal")return this.text("normal");if(e==="root")return this.text("root");if(e==="machine"||e==="reduced")return this.text("machine");if(e==="hash"||e==="md5")return bo(this.text());if(e==="json")return this.json();if(e==="offset"||e==="offsets")return this.compute("offset"),this.json({offset:!0});if(e==="array")return this.docs.map(t=>t.reduce((r,o)=>r+o.pre+o.text+o.post,"").trim()).filter(t=>t);if(e==="freq"||e==="frequency"||e==="topk")return Yg(this.json({normal:!0}).map(n=>n.normal));if(e==="terms"){let n=[];return this.docs.forEach(t=>{let r=t.map(o=>o.text);r=r.filter(o=>o),n=n.concat(r)}),n}return e==="tags"?this.docs.map(n=>n.reduce((t,r)=>(t[r.implicit||r.normal]=Array.from(r.tags),t),{})):e==="debug"?this.debug():this.text()},nf={debug:qg,out:ef,wrap:function(e){return Os(this,e)}},tf=e=>Object.prototype.toString.call(e)==="[object Object]";var rf={text:function(e){let n={};if(e&&typeof e=="string"&&en.hasOwnProperty(e)?n=Object.assign({},en[e]):e&&tf(e)&&(n=Object.assign({},e)),n.keepSpace===void 0&&!this.isFull()&&(n.keepSpace=!1),n.keepEndPunct===void 0&&this.pointer){const t=this.pointer[0];t&&t[1]?n.keepEndPunct=!1:n.keepEndPunct=!0}return n.keepPunct===void 0&&(n.keepPunct=!0),n.keepSpace===void 0&&(n.keepSpace=!0),Rg(this.docs,n)}};const of=Object.assign({},nf,rf,Jr,Vg),af=function(e){Object.assign(e.prototype,of)},sf=function(e){console.log("%c -=-=- ","background-color:#6699cc;"),e.forEach(n=>{console.groupCollapsed(n.text());const r=n.docs[0].map(o=>{let a=o.text||"-";o.implicit&&(a="["+o.implicit+"]");const i="["+Array.from(o.tags).join(", ")+"]";return{text:a,tags:i}});console.table(r,["text","tags"]),console.groupEnd()})},Ie="\x1B[0m",le={green:e=>"\x1B[32m"+e+Ie,red:e=>"\x1B[31m"+e+Ie,blue:e=>"\x1B[34m"+e+Ie,magenta:e=>"\x1B[35m"+e+Ie,cyan:e=>"\x1B[36m"+e+Ie,yellow:e=>"\x1B[33m"+e+Ie,black:e=>"\x1B[30m"+e+Ie,dim:e=>"\x1B[2m"+e+Ie,i:e=>"\x1B[3m"+e+Ie},lf=function(e,n){return n.one.tagSet&&(e=e.map(t=>{if(!n.one.tagSet.hasOwnProperty(t))return t;const r=n.one.tagSet[t].color||"blue";return le[r](t)})),e.join(", ")},uf=function(e){const{docs:n,model:t}=e;n.length===0&&console.log(le.blue(`
     ──────`)),n.forEach(r=>{console.log(le.blue(`
  ┌─────────`)),r.forEach(o=>{const a=[...o.tags||[]];let i=o.text||"-";o.sense&&(i=`{${o.normal}/${o.sense}}`),o.implicit&&(i="["+o.implicit+"]"),i=le.yellow(i);let s="'"+i+"'";if(o.reference){const u=e.update([o.reference]).text("normal");s+=` - ${le.dim(le.i("["+u+"]"))}`}s=s.padEnd(18);const l=le.blue("  │ ")+le.i(s)+"  - "+lf(a,t);console.log(l)})}),console.log(`
`)},cf=function(e){const{docs:n}=e;console.log(""),n.forEach(t=>{const r=[];t.forEach(o=>{o.chunk==="Noun"?r.push(le.blue(o.implicit||o.normal)):o.chunk==="Verb"?r.push(le.green(o.implicit||o.normal)):o.chunk==="Adjective"?r.push(le.yellow(o.implicit||o.normal)):o.chunk==="Pivot"?r.push(le.red(o.implicit||o.normal)):r.push(o.implicit||o.normal)}),console.log(r.join(" "),`
`)}),console.log(`
`)},df=(e,n,t)=>{const r=t*9,o=n.start+r,a=o+n.length,i=e.substring(0,o),s=e.substring(o,a),l=e.substring(a,e.length);return[i,s,l]},gf=function(e,n,t){const r=df(e,n,t);return`${r[0]}${le.blue(r[1])}${r[2]}`},ff=function(e){if(!e.found)return;const n={};e.fullPointer.forEach(t=>{n[t[0]]=n[t[0]]||[],n[t[0]].push(t)}),Object.keys(n).forEach(t=>{let o=e.update([[Number(t)]]).text();e.update(n[t]).json({offset:!0}).forEach((s,l)=>{o=gf(o,s.offset,l)}),console.log(o)}),console.log(`
`)},hf={tags:uf,clientSide:sf,chunks:cf,highlight:ff};var pf={api:af,methods:{one:{hash:bo,debug:hf}}};const Ds=function(e,n){if(e[0]!==n[0])return!1;const[,t,r]=e,[,o,a]=n;return t<=o&&r>o||o<=t&&a>t},mf=function(e){let n=e[0][1],t=e[0][2];return e.forEach(r=>{r[1]<n&&(n=r[1]),r[2]>t&&(t=r[2])}),[e[0][0],n,t]},Yt=function(e){const n={};return e.forEach(t=>{n[t[0]]=n[t[0]]||[],n[t[0]].push(t)}),n},_f=function(e){const n={};for(let t=0;t<e.length;t+=1)n[e[t].join(",")]=e[t];return Object.values(n)},bf=function(e,n){const[t,r]=e,o=n[1],a=n[2],i={};if(r<o){const s=o<e[2]?o:e[2];i.before=[t,r,s]}return i.match=n,e[2]>a&&(i.after=[t,a,e[2]]),i},yf=function(e,n){return e[1]<=n[1]&&n[2]<=e[2]},Fs=function(e,n){const t=Yt(n),r=[];return e.forEach(o=>{const[a]=o;let i=t[a]||[];if(i=i.filter(l=>yf(o,l)),i.length===0){r.push({passthrough:o});return}i=i.sort((l,u)=>l[1]-u[1]);let s=o;i.forEach((l,u)=>{const c=bf(s,l);i[u+1]?(r.push({before:c.before,match:c.match}),c.after&&(s=c.after)):r.push(c)})}),r},wf=20,vf=function(e,n,t){for(let r=0;r<wf;r+=1){if(n[t-r]){const o=n[t-r].findIndex(a=>a.id===e);if(o!==-1)return[t-r,o]}if(n[t+r]){const o=n[t+r].findIndex(a=>a.id===e);if(o!==-1)return[t+r,o]}}return null},Af=function(e,n){const[t,r,,,o]=e,a=n[t],i=a.findIndex(s=>s.id===o);return i===-1?(e[2]=n[t].length,e[4]=a.length?a[a.length-1].id:null):e[2]=i,n[t].slice(r,e[2]+1)},kf=function(e,n){let t=[];return e.forEach((r,o)=>{if(!r)return;let[a,i,s,l,u]=r,c=n[a]||[];if(i===void 0&&(i=0),s===void 0&&(s=c.length),l&&(!c[i]||c[i].id!==l)){const f=vf(l,n,a);if(f!==null){const p=s-i;c=n[f[0]].slice(f[1],f[1]+p);const w=c[0]?c[0].id:null;e[o]=[f[0],f[1],f[1]+p,w]}}else c=c.slice(i,s);c.length!==0&&i!==s&&(u&&c[c.length-1].id!==u&&(c=Af(r,n)),t.push(c))}),t=t.filter(r=>r.length>0),t},Pf=function(e){const n=[];for(let t=0;t<e.length;t+=1)for(let r=0;r<e[t].length;r+=1)n.push(e[t][r]);return n};var jf={one:{termList:Pf,getDoc:kf,pointer:{indexN:Yt,splitAll:Fs}}};const zs=function(e,n){const t=e.concat(n),r=Yt(t);let o=[];return t.forEach(a=>{const[i]=a;if(r[i].length===1){o.push(a);return}const s=r[i].filter(u=>Ds(a,u));s.push(a);const l=mf(s);o.push(l)}),o=_f(o),o},Gs=function(e,n){const t=[];return Fs(e,n).forEach(o=>{o.passthrough&&t.push(o.passthrough),o.before&&t.push(o.before),o.after&&t.push(o.after)}),t},$f=function(e,n){const t=e[1]<n[1]?n[1]:e[1],r=e[2]>n[2]?n[2]:e[2];return t<r?[e[0],t,r]:null},xf=function(e,n){const t=Yt(n),r=[];return e.forEach(o=>{let a=t[o[0]]||[];a=a.filter(i=>Ds(o,i)),a.length!==0&&a.forEach(i=>{const s=$f(o,i);s&&r.push(s)})}),r},Cf=function(e){return Object.prototype.toString.call(e)==="[object Array]"},yo=(e,n)=>typeof e=="string"||Cf(e)?n.match(e):e||n.none(),ct=function(e,n){return e.map(t=>{const[r,o]=t;return n[r]&&n[r][o]&&(t[3]=n[r][o].id),t})},Ee={};Ee.union=function(e){e=yo(e,this);let n=zs(this.fullPointer,e.fullPointer);return n=ct(n,this.document),this.toView(n)};Ee.and=Ee.union;Ee.intersection=function(e){e=yo(e,this);let n=xf(this.fullPointer,e.fullPointer);return n=ct(n,this.document),this.toView(n)};Ee.not=function(e){e=yo(e,this);let n=Gs(this.fullPointer,e.fullPointer);return n=ct(n,this.document),this.toView(n)};Ee.difference=Ee.not;Ee.complement=function(){const e=this.all();let n=Gs(e.fullPointer,this.fullPointer);return n=ct(n,this.document),this.toView(n)};Ee.settle=function(){let e=this.fullPointer;return e.forEach(n=>{e=zs(e,[n])}),e=ct(e,this.document),this.update(e)};const Nf=function(e){Object.assign(e.prototype,Ee)};var Tf={methods:jf,api:Nf},Sf={buildNet:function(e){const t=this.methods().one.buildNet(e,this.world());return t.isNet=!0,t}};const Ef=function(e){e.prototype.sweep=function(n,t={}){const{world:r,docs:o}=this,{methods:a}=r;let i=a.one.bulkMatch(o,n,this.methods,t);t.tagger!==!1&&a.one.bulkTagger(i,o,this.world),i=i.map(l=>{const u=l.pointer,c=o[u[0]][u[1]],f=u[2]-u[1];return c.index&&(l.pointer=[c.index[0],c.index[1],u[1]+f]),l});const s=i.map(l=>l.pointer);return i=i.map(l=>(l.view=this.update([l.pointer]),delete l.regs,delete l.needs,delete l.pointer,delete l._expanded,l)),{view:this.update(s),found:i}}},Kr=function(e){return e.optional===!0||e.negative===!0?null:e.tag?"#"+e.tag:e.word?e.word:e.switch?`%${e.switch}%`:null},If=function(e){const n=[];return e.forEach(t=>{n.push(Kr(t)),t.operator==="and"&&t.choices&&t.choices.forEach(r=>{r.forEach(o=>{n.push(Kr(o))})})}),n.filter(t=>t)},Of=function(e){const n=[];let t=0;return e.forEach(r=>{r.operator==="or"&&!r.optional&&!r.negative&&(r.fastOr&&Array.from(r.fastOr).forEach(o=>{n.push(o)}),r.choices&&r.choices.forEach(o=>{o.forEach(a=>{const i=Kr(a);i&&n.push(i)})}),t+=1)}),{wants:n,count:t}},Df=function(e,n){const t=n.methods.one.parseMatch;return e.forEach(r=>{r.regs=t(r.match,{},n),typeof r.ifNo=="string"&&(r.ifNo=[r.ifNo]),r.notIf&&(r.notIf=t(r.notIf,{},n)),r.needs=If(r.regs);const{wants:o,count:a}=Of(r.regs);r.wants=o,r.minWant=a,r.minWords=r.regs.filter(i=>!i.optional).length}),e},Ff=function(e,n){e=Df(e,n);const t={};e.forEach(o=>{o.needs.forEach(a=>{t[a]=Array.isArray(t[a])?t[a]:[],t[a].push(o)}),o.wants.forEach(a=>{t[a]=Array.isArray(t[a])?t[a]:[],t[a].push(o)})}),Object.keys(t).forEach(o=>{const a={};t[o]=t[o].filter(i=>typeof a[i.match]=="boolean"?!1:(a[i.match]=!0,!0))});const r=e.filter(o=>o.needs.length===0&&o.wants.length===0);return{hooks:t,always:r}},zf=function(e,n){return e.map((t,r)=>{let o=[];Object.keys(n).forEach(i=>{e[r].has(i)&&(o=o.concat(n[i]))});const a={};return o=o.filter(i=>typeof a[i.match]=="boolean"?!1:(a[i.match]=!0,!0)),o})},Gf=function(e,n){return e.map((t,r)=>{const o=n[r];return t=t.filter(a=>a.needs.every(i=>o.has(i))),t=t.filter(a=>!(a.ifNo!==void 0&&a.ifNo.some(i=>o.has(i))===!0)),t=t.filter(a=>a.wants.length===0?!0:a.wants.filter(s=>o.has(s)).length>=a.minWant),t})},Lf=function(e,n,t,r,o){const a=[];for(let i=0;i<e.length;i+=1)for(let s=0;s<e[i].length;s+=1){const l=e[i][s],u=r.one.match([n[i]],l);if(u.ptrs.length>0&&(u.ptrs.forEach(c=>{c[0]=i;const f=Object.assign({},l,{pointer:c});l.unTag!==void 0&&(f.unTag=l.unTag),a.push(f)}),o.matchOne===!0))return[a[0]]}return a},Hf=function(e,n){return e.map((t,r)=>{const o=n[r].length;return t=t.filter(a=>o>=a.minWords),t})},Vf=function(e,n,t,r={}){const o=t.one.cacheDoc(e);let a=zf(o,n.hooks);return a=Gf(a,o),n.always.length>0&&(a=a.map(s=>s.concat(n.always))),a=Hf(a,e),Lf(a,e,o,t,r)},Bf=function(e,n,t){const r=t.one.tagSet;if(!r.hasOwnProperty(n))return!0;const o=r[n].not||[];for(let a=0;a<e.length;a+=1){const i=e[a];for(let s=0;s<o.length;s+=1)if(i.tags.has(o[s])===!0)return!1}return!0};var Pa={};const Mf=function(e,n,t){const{model:r,methods:o}=t,{getDoc:a,setTag:i,unTag:s}=o.one,l=o.two.looksPlural;return e.length===0?e:((typeof process=="undefined"||!Pa?self.env||{}:Pa).DEBUG_TAGS&&console.log(`

  \x1B[32m→ ${e.length} post-tagger:\x1B[0m`),e.map(c=>{if(!c.tag&&!c.chunk&&!c.unTag)return;const f=c.reason||c.match,p=a([c.pointer],n)[0];if(!(c.safe===!0&&(Bf(p,c.tag,r)===!1||p[p.length-1].post==="-"))){if(c.tag!==void 0){if(i(p,c.tag,t,c.safe,`[post] '${f}'`),c.tag==="Noun"&&l){const w=p[p.length-1];l(w.text)?i([w],"Plural",t,c.safe,"quick-plural"):i([w],"Singular",t,c.safe,"quick-singular")}c.freeze===!0&&p.forEach(w=>w.frozen=!0)}c.unTag!==void 0&&s(p,c.unTag,t,c.safe,f),c.chunk&&p.forEach(w=>w.chunk=c.chunk)}}))};var Wf={buildNet:Ff,bulkMatch:Vf,bulkTagger:Mf},Rf={lib:Sf,api:Ef,methods:{one:Wf}},ja={};const Ls=/ /,$a=function(e,n){n==="Noun"&&(e.chunk=n),n==="Verb"&&(e.chunk=n)},Hs=function(e,n,t,r){if(e.tags.has(n)===!0||n===".")return null;e.frozen===!0&&(r=!0);const o=t[n];if(o){if(o.not&&o.not.length>0)for(let a=0;a<o.not.length;a+=1){if(r===!0&&e.tags.has(o.not[a]))return null;e.tags.delete(o.not[a])}if(o.parents&&o.parents.length>0)for(let a=0;a<o.parents.length;a+=1)e.tags.add(o.parents[a]),$a(e,o.parents[a])}return e.tags.add(n),e.dirty=!0,$a(e,n),!0},Uf=function(e,n,t,r){const o=n.split(Ls);e.forEach((a,i)=>{let s=o[i];s&&(s=s.replace(/^#/,""),Hs(a,s,t,r))})},Jf=function(e){return Object.prototype.toString.call(e)==="[object Array]"},Kf=(e,n,t="")=>{const r=i=>"\x1B[33m\x1B[3m"+i+"\x1B[0m",o=i=>"\x1B[3m"+i+"\x1B[0m",a=e.map(i=>i.text||"["+i.implicit+"]").join(" ");typeof n!="string"&&n.length>2&&(n=n.slice(0,2).join(", #")+" +"),n=typeof n!="string"?n.join(", #"):n,console.log(` ${r(a).padEnd(24)} \x1B[32m→\x1B[0m #${n.padEnd(22)}  ${o(t)}`)},Vs=function(e,n,t={},r,o){const a=t.model.one.tagSet||{};if(!n)return;const i=typeof process=="undefined"||!ja?self.env||{}:ja;if(i&&i.DEBUG_TAGS&&Kf(e,n,o),Jf(n)===!0){n.forEach(s=>Vs(e,s,t,r));return}if(typeof n!="string"){console.warn(`compromise: Invalid tag '${n}'`);return}if(n=n.trim(),Ls.test(n)){Uf(e,n,a,r);return}n=n.replace(/^#/,"");for(let s=0;s<e.length;s+=1)Hs(e[s],n,a,r)},qf=function(e,n,t){n=n.trim().replace(/^#/,"");for(let r=0;r<e.length;r+=1){const o=e[r];if(o.frozen===!0)continue;if(n==="*"){o.tags.clear();continue}const a=t[n];if(a&&a.children.length>0)for(let i=0;i<a.children.length;i+=1)o.tags.delete(a.children[i]);o.tags.delete(n)}},Qf=function(e,n,t){if(!t.hasOwnProperty(n))return!0;const r=t[n].not||[];for(let o=0;o<r.length;o+=1)if(e.tags.has(r[o]))return!1;return!0},Qe=function(e){return e.children=e.children||[],e._cache=e._cache||{},e.props=e.props||{},e._cache.parents=e._cache.parents||[],e._cache.children=e._cache.children||[],e},Zf=/^ *(#|\/\/)/,Xf=function(e){let n=e.trim().split(/->/),t=[];n.forEach((o=>{t=t.concat((function(a){if(!(a=a.trim()))return null;if(/^\[/.test(a)&&/\]$/.test(a)){let i=(a=(a=a.replace(/^\[/,"")).replace(/\]$/,"")).split(/,/);return i=i.map((s=>s.trim())).filter((s=>s)),i=i.map((s=>Qe({id:s}))),i}return[Qe({id:a})]})(o))})),t=t.filter((o=>o));let r=t[0];for(let o=1;o<t.length;o+=1)r.children.push(t[o]),r=t[o];return t[0]},Me=(e,n)=>{let t=[],r=[e];for(;r.length>0;){let o=r.pop();t.push(o),o.children&&o.children.forEach((a=>{n&&n(o,a),r.push(a)}))}return t},wo=e=>Object.prototype.toString.call(e)==="[object Array]",ft=e=>(e=e||"").trim(),Yf=function(e=[]){return typeof e=="string"?(function(t){let r=t.split(/\r?\n/),o=[];r.forEach((i=>{if(!i.trim()||Zf.test(i))return;let s=(l=>{const u=/^( {2}|\t)/;let c=0;for(;u.test(l);)l=l.replace(u,""),c+=1;return c})(i);o.push({indent:s,node:Xf(i)})}));let a=(function(i){let s={children:[]};return i.forEach(((l,u)=>{l.indent===0?s.children=s.children.concat(l.node):i[u-1]&&(function(c,f){let p=c[f].indent;for(;f>=0;f-=1)if(c[f].indent<p)return c[f];return c[0]})(i,u).node.children.push(l.node)})),s})(o);return a=Qe(a),a})(e):wo(e)?(function(t){let r={};t.forEach((a=>{r[a.id]=a}));let o=Qe({});return t.forEach((a=>{if((a=Qe(a)).parent)if(r.hasOwnProperty(a.parent)){let i=r[a.parent];delete a.parent,i.children.push(a)}else console.warn(`[Grad] - missing node '${a.parent}'`);else o.children.push(a)})),o})(e):(Me(n=e).forEach(Qe),n);var n},eh=e=>"\x1B[31m"+e+"\x1B[0m",nh=e=>"\x1B[2m"+e+"\x1B[0m",qr=function(e,n){let t="-> ";n&&(t=nh("→ "));let r="";return Me(e).forEach(((o,a)=>{let i=o.id||"";if(n&&(i=eh(i)),a===0&&!o.id)return;let s=o._cache.parents.length;r+="    ".repeat(s)+t+i+`
`})),r},xa=function(e){let n=Me(e);n.forEach((r=>{delete(r=Object.assign({},r)).children}));let t=n[0];return t&&!t.id&&Object.keys(t.props).length===0&&n.shift(),n},Ca={text:qr,txt:qr,array:xa,flat:xa},Na=function(e,n){return n==="nested"||n==="json"?e:n==="debug"?(console.log(qr(e,!0)),null):Ca.hasOwnProperty(n)?Ca[n](e):e},mr=e=>{Me(e,((n,t)=>{n.id&&(n._cache.parents=n._cache.parents||[],t._cache.parents=n._cache.parents.concat([n.id]))}))},th=(e,n)=>(Object.keys(n).forEach((t=>{if(n[t]instanceof Set){let r=e[t]||new Set;e[t]=new Set([...r,...n[t]])}else if((r=>r&&typeof r=="object"&&!Array.isArray(r))(n[t])){let r=e[t]||{};e[t]=Object.assign({},n[t],r)}else wo(n[t])?e[t]=n[t].concat(e[t]||[]):e[t]===void 0&&(e[t]=n[t])})),e),rh=/\//;let oh=class Lt{constructor(n={}){Object.defineProperty(this,"json",{enumerable:!1,value:n,writable:!0})}get children(){return this.json.children}get id(){return this.json.id}get found(){return this.json.id||this.json.children.length>0}props(n={}){let t=this.json.props||{};return typeof n=="string"&&(t[n]=!0),this.json.props=Object.assign(t,n),this}get(n){if(n=ft(n),!rh.test(n)){let r=this.json.children.find((o=>o.id===n));return new Lt(r)}let t=((r,o)=>{let a=(i=>typeof i!="string"?i:(i=i.replace(/^\//,"")).split(/\//))(o=o||"");for(let i=0;i<a.length;i+=1){let s=r.children.find((l=>l.id===a[i]));if(!s)return null;r=s}return r})(this.json,n)||Qe({});return new Lt(t)}add(n,t={}){if(wo(n))return n.forEach((o=>this.add(ft(o),t))),this;n=ft(n);let r=Qe({id:n,props:t});return this.json.children.push(r),new Lt(r)}remove(n){return n=ft(n),this.json.children=this.json.children.filter((t=>t.id!==n)),this}nodes(){return Me(this.json).map((n=>(delete(n=Object.assign({},n)).children,n)))}cache(){return(n=>{let t=Me(n,((o,a)=>{o.id&&(o._cache.parents=o._cache.parents||[],o._cache.children=o._cache.children||[],a._cache.parents=o._cache.parents.concat([o.id]))})),r={};t.forEach((o=>{o.id&&(r[o.id]=o)})),t.forEach((o=>{o._cache.parents.forEach((a=>{r.hasOwnProperty(a)&&r[a]._cache.children.push(o.id)}))})),n._cache.children=Object.keys(r)})(this.json),this}list(){return Me(this.json)}fillDown(){var n;return n=this.json,Me(n,((t,r)=>{r.props=th(r.props,t.props)})),this}depth(){mr(this.json);let n=Me(this.json),t=n.length>1?1:0;return n.forEach((r=>{if(r._cache.parents.length===0)return;let o=r._cache.parents.length+1;o>t&&(t=o)})),t}out(n){return mr(this.json),Na(this.json,n)}debug(){return mr(this.json),Na(this.json,"debug"),this}};const Bs=function(e){let n=Yf(e);return new oh(n)};Bs.prototype.plugin=function(e){e(this)};const vn={Noun:"blue",Verb:"green",Negative:"green",Date:"red",Value:"red",Adjective:"magenta",Preposition:"cyan",Conjunction:"cyan",Determiner:"cyan",Hyphenated:"cyan",Adverb:"cyan"},ah=function(e){if(vn.hasOwnProperty(e.id))return vn[e.id];if(vn.hasOwnProperty(e.is))return vn[e.is];const n=e._cache.parents.find(t=>vn[t]);return vn[n]},ih=function(e){const n={};return e.forEach(t=>{const{not:r,also:o,is:a,novel:i}=t.props;let s=t._cache.parents;o&&(s=s.concat(o)),n[t.id]={is:a,not:r,novel:i,also:o,parents:s,children:t._cache.children,color:ah(t)}}),Object.keys(n).forEach(t=>{const r=new Set(n[t].not);n[t].not.forEach(o=>{n[o]&&n[o].children.forEach(a=>r.add(a))}),n[t].not=Array.from(r)}),n},Ta=function(e){return e?typeof e=="string"?[e]:e:[]},sh=function(e,n){return Object.keys(e).forEach(t=>{e[t].isA&&(e[t].is=e[t].isA),e[t].notA&&(e[t].not=e[t].notA),e[t].is&&typeof e[t].is=="string"&&!n.hasOwnProperty(e[t].is)&&!e.hasOwnProperty(e[t].is)&&(e[e[t].is]={}),e[t].not&&typeof e[t].not=="string"&&!e.hasOwnProperty(e[t].not)&&!n.hasOwnProperty(e[t].not)&&!e.hasOwnProperty(e[t].not)&&(e[e[t].not]={})}),e},lh=function(e,n){return e=sh(e,n),Object.keys(e).forEach(t=>{e[t].children=Ta(e[t].children),e[t].not=Ta(e[t].not)}),Object.keys(e).forEach(t=>{(e[t].not||[]).forEach(o=>{e[o]&&e[o].not&&e[o].not.push(t)})}),e},uh=function(e){const n=Object.keys(e).map(r=>{const o=e[r],a={not:new Set(o.not),also:o.also,is:o.is,novel:o.novel};return{id:r,parent:o.is,props:a,children:[]}});return Bs(n).cache().fillDown().out("array")},ch=function(e){return Object.keys(e).forEach(n=>{e[n]=Object.assign({},e[n]),e[n].novel=!0}),e},dh=function(e,n){Object.keys(n).length>0&&(e=ch(e)),e=lh(e,n);const t=Object.assign({},n,e),r=uh(t);return ih(r)};var gh={one:{setTag:Vs,unTag:qf,addTags:dh,canBe:Qf}};const Sa=function(e){return Object.prototype.toString.call(e)==="[object Array]"},fh={tag:function(e,n="",t){if(!this.found||!e)return this;const r=this.termList();if(r.length===0)return this;const{methods:o,verbose:a,world:i}=this;return a===!0&&console.log(" +  ",e,n||""),Sa(e)?e.forEach(s=>o.one.setTag(r,s,i,t,n)):o.one.setTag(r,e,i,t,n),this.uncache(),this},tagSafe:function(e,n=""){return this.tag(e,n,!0)},unTag:function(e,n){if(!this.found||!e)return this;const t=this.termList();if(t.length===0)return this;const{methods:r,verbose:o,model:a}=this;o===!0&&console.log(" -  ",e,n||"");const i=a.one.tagSet;return Sa(e)?e.forEach(s=>r.one.unTag(t,s,i)):r.one.unTag(t,e,i),this.uncache(),this},canBe:function(e){e=e.replace(/^#/,"");const n=this.model.one.tagSet,t=this.methods.one.canBe,r=[];this.document.forEach((a,i)=>{a.forEach((s,l)=>{t(s,e,n)||r.push([i,l,l+1])})});const o=this.update(r);return this.difference(o)}},hh=function(e){Object.assign(e.prototype,fh)},ph=function(e){const{model:n,methods:t}=this.world(),r=n.one.tagSet,o=t.one.addTags,a=o(e,r);return n.one.tagSet=a,this};var mh={addTags:ph};const Ea=new Set(["Auxiliary","Possessive"]),_h=function(e,n){return e=e.sort((t,r)=>{if(Ea.has(t)||!n.hasOwnProperty(r))return 1;if(Ea.has(r)||!n.hasOwnProperty(t))return-1;let o=n[t].children||[];const a=o.length;o=n[r].children||[];const i=o.length;return a-i}),e},bh=function(e){const{document:n,world:t}=e,r=t.model.one.tagSet;n.forEach(o=>{o.forEach(a=>{const i=Array.from(a.tags);a.tagRank=_h(i,r)})})};var yh={model:{one:{tagSet:{}}},compute:{tagRank:bh},methods:gh,api:hh,lib:mh};const wh=/([.!?\u203D\u2E18\u203C\u2047-\u2049\u3002]+\s)/g,vh=/^[.!?\u203D\u2E18\u203C\u2047-\u2049\u3002]+\s$/,Ah=/((?:\r?\n|\r)+)/,kh=function(e){const n=[],t=e.split(Ah);for(let r=0;r<t.length;r++){const o=t[r].split(wh);for(let a=0;a<o.length;a++)o[a+1]&&vh.test(o[a+1])===!0&&(o[a]+=o[a+1],o[a+1]=""),o[a]!==""&&n.push(o[a])}return n},Ph=/[a-z0-9\u00C0-\u00FF\u00a9\u00ae\u2000-\u3300\ud000-\udfff]/i,jh=/\S/,$h=function(e){const n=[];for(let t=0;t<e.length;t++){const r=e[t];if(!(r===void 0||r==="")){if(jh.test(r)===!1||Ph.test(r)===!1){if(n[n.length-1]){n[n.length-1]+=r;continue}else if(e[t+1]){e[t+1]=r+e[t+1];continue}}n.push(r)}}return n},xh=function(e){return!!e.match(/\n$/)},Ch=function(e,n){const t=n.methods.one.tokenize.isSentence,r=n.model.one.abbreviations||new Set,o=[];for(let a=0;a<e.length;a++){const i=e[a];e[a+1]&&!t(i,r)&&!xh(i)?e[a+1]=i+(e[a+1]||""):i&&i.length>0&&(o.push(i),e[a]="")}return o},Ia=280,Ms={'"':'"',"＂":"＂","“":"”","‟":"”","„":"”","⹂":"”","‚":"’","«":"»","‹":"›","‵":"′","‶":"″","‷":"‴","〝":"〞","〟":"〞"},Nh=RegExp("["+Object.keys(Ms).join("")+"]","g"),Th=RegExp("["+Object.values(Ms).join("")+"]","g"),Oa=function(e){if(!e)return!1;const n=e.match(Th);return n!==null&&n.length===1},Sh=function(e){const n=[];for(let t=0;t<e.length;t+=1){const o=e[t].match(Nh);if(o!==null&&o.length===1){if(Oa(e[t+1])&&e[t+1].length<Ia){e[t]+=e[t+1],n.push(e[t]),e[t+1]="",t+=1;continue}if(Oa(e[t+2])){const a=e[t+1]+e[t+2];if(a.length<Ia){e[t]+=a,n.push(e[t]),e[t+1]="",e[t+2]="",t+=2;continue}}}n.push(e[t])}return n},Eh=250,Da=/\(/g,Ih=/\)/g,Oh=function(e){const n=[];for(let t=0;t<e.length;t+=1){const o=e[t].match(Da);if(o!==null&&o.length===1&&e[t+1]&&e[t+1].length<Eh&&e[t+1].match(Ih)!==null&&o.length===1&&!Da.test(e[t+1])){e[t]+=e[t+1],n.push(e[t]),e[t+1]="",t+=1;continue}n.push(e[t])}return n},Dh=/\S/,Fa=/^\s+/,Fh=function(e,n){if(e=e||"",e=String(e),!e||typeof e!="string"||Dh.test(e)===!1)return[];e=e.replace(" "," ");const t=kh(e);let r=$h(t);if(r=Ch(r,n),r=Sh(r),r=Oh(r),r.length===0)return[e];for(let o=1;o<r.length;o+=1){const a=r[o].match(Fa);a!==null&&(r[o-1]+=a[0],r[o]=r[o].replace(Fa,""))}return r},zh=function(e,n){const t=e.split(/[-–—]/);if(t.length<=1)return!1;const{prefixes:r,suffixes:o}=n.one;return t[0].length===1&&/[a-z]/i.test(t[0])||r.hasOwnProperty(t[0])||(t[1]=t[1].trim().replace(/[.?!]$/,""),o.hasOwnProperty(t[1]))?!1:/^([a-z\u00C0-\u00FF`"'/]+)[-–—]([a-z0-9\u00C0-\u00FF].*)/i.test(e)===!0||/^[('"]?([0-9]{1,4})[-–—]([a-z\u00C0-\u00FF`"'/-]+[)'"]?$)/i.test(e)===!0},Gh=function(e){const n=[],t=e.split(/[-–—]/);let r="-";const o=e.match(/[-–—]/);o&&o[0]&&(r=o);for(let a=0;a<t.length;a++)a===t.length-1?n.push(t[a]):n.push(t[a]+r);return n},Lh=function(e){const n=/^[0-9]{1,4}(:[0-9][0-9])?([a-z]{1,2})? ?[-–—] ?$/,t=/^[0-9]{1,4}([a-z]{1,2})? ?$/;for(let r=0;r<e.length-1;r+=1)e[r+1]&&n.test(e[r])&&t.test(e[r+1])&&(e[r]=e[r]+e[r+1],e[r+1]=null);return e},Hh=new RegExp("\\p{L} ?\\/ ?\\p{L}+$","u"),Vh=function(e){for(let n=1;n<e.length-1;n++)Hh.test(e[n])&&(e[n-1]+=e[n]+e[n+1],e[n]=null,e[n+1]=null);return e},Bh=/\S/,Mh=/^[!?.]+$/,Wh=/(\S+)/;let Qr=[".","?","!",":",";","-","–","—","--","...","(",")","[","]",'"',"'","`","«","»","*","•"];Qr=Qr.reduce((e,n)=>(e[n]=!0,e),{});const Rh=function(e){return Object.prototype.toString.call(e)==="[object Array]"},Uh=function(e,n){let t=[],r=[];if(e=e||"",typeof e=="number"&&(e=String(e)),Rh(e))return e;const o=e.split(Wh);for(let i=0;i<o.length;i++){if(zh(o[i],n)===!0){r=r.concat(Gh(o[i]));continue}r.push(o[i])}let a="";for(let i=0;i<r.length;i++){const s=r[i];Bh.test(s)===!0&&Qr.hasOwnProperty(s)===!1&&Mh.test(s)===!1?(t.length>0?(t[t.length-1]+=a,t.push(s)):t.push(a+s),a=""):a+=s}return a&&(t.length===0&&(t[0]=""),t[t.length-1]+=a),t=Vh(t),t=Lh(t),t=t.filter(i=>i),t},za=new RegExp("\\p{Letter}","u"),ht=/[\p{Number}\p{Currency_Symbol}]/u,Jh=/^[a-z]\.([a-z]\.)+/i,Kh=/[sn]['’]$/,qh=function(e,n){const{prePunctuation:t,postPunctuation:r,emoticons:o}=n.one;let a=e,i="",s="";const l=Array.from(e);if(o.hasOwnProperty(e.trim()))return{str:e.trim(),pre:i,post:" "};let u=l.length;for(let c=0;c<u;c+=1){const f=l[0];if(t[f]!==!0){if((f==="+"||f==="-")&&ht.test(l[1])||f==="'"&&f.length===3&&ht.test(l[1])||za.test(f)||ht.test(f))break;i+=l.shift()}}u=l.length;for(let c=0;c<u;c+=1){const f=l[l.length-1];if(r[f]!==!0){if(za.test(f)||ht.test(f))break;f==="."&&Jh.test(a)===!0||f==="'"&&Kh.test(a)===!0||(s=l.pop()+s)}}return e=l.join(""),e===""&&(a=a.replace(/ *$/,c=>(s=c||"","")),e=a,i=""),{str:e,pre:i,post:s}},Qh=(e,n)=>{const{str:t,pre:r,post:o}=qh(e,n);return{text:t,pre:r,post:o,tags:new Set}},Zh=function(e,n){const t=n.model.one.unicode||{};e=e||"";const r=e.split("");return r.forEach((o,a)=>{t[o]&&(r[a]=t[o])}),r.join("")},Xh=function(e){e=e||"",e=e.toLowerCase(),e=e.trim();const n=e;return e=e.replace(/[,;.!?]+$/,""),e=e.replace(/\u2026/g,"..."),e=e.replace(/\u2013/g,"-"),/^[:;]/.test(e)===!1&&(e=e.replace(/\.{3,}$/g,""),e=e.replace(/[",.!:;?)]+$/g,""),e=e.replace(/^['"(]+/g,"")),e=e.replace(/[\u200B-\u200D\uFEFF]/g,""),e=e.trim(),e===""&&(e=n),e=e.replace(/([0-9]),([0-9])/g,"$1$2"),e},Yh=/([A-Z]\.)+[A-Z]?,?$/,ep=/^[A-Z]\.,?$/,np=/[A-Z]{2,}('s|,)?$/,tp=/([a-z]\.)+[a-z]\.?$/,rp=function(e){return Yh.test(e)===!0||tp.test(e)===!0||ep.test(e)===!0||np.test(e)===!0},op=function(e){return rp(e)&&(e=e.replace(/\./g,"")),e},Ws=function(e,n){const t=n.methods.one.killUnicode;let r=e.text||"";r=Xh(r),r=t(r,n),r=op(r),e.normal=r},ap=function(e,n){const{methods:t,model:r}=n,{splitSentences:o,splitTerms:a,splitWhitespace:i}=t.one.tokenize;return e=e||"",e=o(e,n).map(l=>{let u=a(l,r);return u=u.map(c=>i(c,r)),u.forEach(c=>{Ws(c,n)}),u}),e},ip=/[ .][A-Z]\.? *$/i,sp=/(?:\u2026|\.{2,}) *$/,lp=new RegExp("\\p{L}","u"),up=/\. *$/,cp=/^[A-Z]\. $/,dp=function(e,n){if(lp.test(e)===!1||ip.test(e)===!0||e.length===3&&cp.test(e)||sp.test(e)===!0)return!1;const r=e.replace(/[.!?\u203D\u2E18\u203C\u2047-\u2049] *$/,"").split(" "),o=r[r.length-1].toLowerCase();return!(n.hasOwnProperty(o)===!0&&up.test(e)===!0)};var gp={one:{killUnicode:Zh,tokenize:{splitSentences:Fh,isSentence:dp,splitTerms:Uh,splitWhitespace:Qh,fromString:ap}}};const fp={"&":"and","@":"at","%":"percent",plz:"please",bein:"being"};var hp=["approx","apt","bc","cyn","eg","esp","est","etc","ex","exp","prob","pron","gal","min","pseud","fig","jd","lat","lng","vol","fm","def","misc","plz","ea","ps","sec","pt","pref","pl","pp","qt","fr","sq","nee","ss","tel","temp","vet","ver","fem","masc","eng","adj","vb","rb","inf","situ","vivo","vitro","wr"],pp=["adj","adm","adv","asst","atty","bldg","brig","capt","cmdr","comdr","cpl","det","dr","esq","gen","gov","hon","jr","llb","lt","maj","messrs","mlle","mme","mr","mrs","ms","mstr","phd","prof","pvt","rep","reps","res","rev","sen","sens","sfc","sgt","sir","sr","supt","surg"],mp=["jan","feb","mar","apr","jun","jul","aug","sep","sept","oct","nov","dec"],_p=["ad","al","arc","ba","bl","ca","cca","col","corp","ft","fy","ie","lit","ma","md","pd","tce"],bp=["dept","univ","assn","bros","inc","ltd","co"],yp=["rd","st","dist","mt","ave","blvd","cl","cres","hwy","ariz","cal","calif","colo","conn","fla","fl","ga","ida","ia","kan","kans","minn","neb","nebr","okla","penna","penn","pa","dak","tenn","tex","ut","vt","va","wis","wisc","wy","wyo","usafa","alta","ont","que","sask"],wp=["dl","ml","gal","qt","pt","tbl","tsp","tbsp","km","dm","cm","mm","mi","td","hr","hrs","kg","hg","dg","cg","mg","µg","lb","oz","sq ft","hz","mps","mph","kmph","kb","mb","tb","lx","lm","fl oz","yb"];const vp=[[hp],[wp,"Unit"],[_p,"Noun"],[pp,"Honorific"],[mp,"Month"],[bp,"Organization"],[yp,"Place"]],Rs={},Ht={};vp.forEach(e=>{e[0].forEach(n=>{Rs[n]=!0,Ht[n]="Abbreviation",e[1]!==void 0&&(Ht[n]=[Ht[n],e[1]])})});var Ap=["anti","bi","co","contra","de","extra","infra","inter","intra","macro","micro","mis","mono","multi","peri","pre","pro","proto","pseudo","re","sub","supra","trans","tri","un","out","ex"].reduce((e,n)=>(e[n]=!0,e),{}),kp={like:!0,ish:!0,less:!0,able:!0,elect:!0,type:!0,designate:!0};const Ga={"!":"¡","?":"¿Ɂ",'"':'“”"❝❞',"'":"‘‛❛❜’","-":"—–",a:"ªÀÁÂÃÄÅàáâãäåĀāĂăĄąǍǎǞǟǠǡǺǻȀȁȂȃȦȧȺΆΑΔΛάαλАаѦѧӐӑӒӓƛæ",b:"ßþƀƁƂƃƄƅɃΒβϐϦБВЪЬвъьѢѣҌҍ",c:"¢©ÇçĆćĈĉĊċČčƆƇƈȻȼͻͼϲϹϽϾСсєҀҁҪҫ",d:"ÐĎďĐđƉƊȡƋƌ",e:"ÈÉÊËèéêëĒēĔĕĖėĘęĚěƐȄȅȆȇȨȩɆɇΈΕΞΣέεξϵЀЁЕеѐёҼҽҾҿӖӗễ",f:"ƑƒϜϝӺӻҒғſ",g:"ĜĝĞğĠġĢģƓǤǥǦǧǴǵ",h:"ĤĥĦħƕǶȞȟΉΗЂЊЋНнђћҢңҤҥҺһӉӊ",I:"ÌÍÎÏ",i:"ìíîïĨĩĪīĬĭĮįİıƖƗȈȉȊȋΊΐΪίιϊІЇіїi̇",j:"ĴĵǰȷɈɉϳЈј",k:"ĶķĸƘƙǨǩΚκЌЖКжкќҚқҜҝҞҟҠҡ",l:"ĹĺĻļĽľĿŀŁłƚƪǀǏǐȴȽΙӀӏ",m:"ΜϺϻМмӍӎ",n:"ÑñŃńŅņŇňŉŊŋƝƞǸǹȠȵΝΠήηϞЍИЙЛПийлпѝҊҋӅӆӢӣӤӥπ",o:"ÒÓÔÕÖØðòóôõöøŌōŎŏŐőƟƠơǑǒǪǫǬǭǾǿȌȍȎȏȪȫȬȭȮȯȰȱΌΘΟθοσόϕϘϙϬϴОФоѲѳӦӧӨөӪӫ",p:"ƤΡρϷϸϼРрҎҏÞ",q:"Ɋɋ",r:"ŔŕŖŗŘřƦȐȑȒȓɌɍЃГЯгяѓҐґ",s:"ŚśŜŝŞşŠšƧƨȘșȿЅѕ",t:"ŢţŤťŦŧƫƬƭƮȚțȶȾΓΤτϮТт",u:"ÙÚÛÜùúûüŨũŪūŬŭŮůŰűŲųƯưƱƲǓǔǕǖǗǘǙǚǛǜȔȕȖȗɄΰυϋύ",v:"νѴѵѶѷ",w:"ŴŵƜωώϖϢϣШЩшщѡѿ",x:"×ΧχϗϰХхҲҳӼӽӾӿ",y:"ÝýÿŶŷŸƳƴȲȳɎɏΎΥΫγψϒϓϔЎУучўѰѱҮүҰұӮӯӰӱӲӳ",z:"ŹźŻżŽžƵƶȤȥɀΖ"},Us={};Object.keys(Ga).forEach(function(e){Ga[e].split("").forEach(function(n){Us[n]=e})});const Pp={"#":!0,"@":!0,_:!0,"°":!0,"​":!0,"‌":!0,"‍":!0,"\uFEFF":!0},jp={"%":!0,_:!0,"°":!0,"​":!0,"‌":!0,"‍":!0,"\uFEFF":!0},$p={"<3":!0,"</3":!0,"<\\3":!0,":^P":!0,":^p":!0,":^O":!0,":^3":!0};var xp={one:{aliases:fp,abbreviations:Rs,prefixes:Ap,suffixes:kp,prePunctuation:Pp,postPunctuation:jp,lexicon:Ht,unicode:Us,emoticons:$p}};const La=/\//,Cp=/[a-z]\.[a-z]/i,Np=/[0-9]/,Tp=function(e,n){const t=e.normal||e.text||e.machine,r=n.model.one.aliases;if(r.hasOwnProperty(t)&&(e.alias=e.alias||[],e.alias.push(r[t])),La.test(t)&&!Cp.test(t)&&!Np.test(t)){const o=t.split(La);o.length<=3&&o.forEach(a=>{a=a.trim(),a!==""&&(e.alias=e.alias||[],e.alias.push(a))})}return e},Sp=new RegExp("^\\p{Letter}+-\\p{Letter}+$","u"),Ep=function(e){let n=e.implicit||e.normal||e.text;n=n.replace(/['’]s$/,""),n=n.replace(/s['’]$/,"s"),n=n.replace(/([aeiou][ktrp])in'$/,"$1ing"),Sp.test(n)&&(n=n.replace(/-/g,"")),n=n.replace(/^[#@]/,""),n!==e.normal&&(e.machine=n)},Ip=function(e){const n=e.docs,t={};for(let r=0;r<n.length;r+=1)for(let o=0;o<n[r].length;o+=1){const a=n[r][o],i=a.machine||a.normal;t[i]=t[i]||0,t[i]+=1}for(let r=0;r<n.length;r+=1)for(let o=0;o<n[r].length;o+=1){const a=n[r][o],i=a.machine||a.normal;a.freq=t[i]}},Op=function(e){let n=0,t=0;const r=e.document;for(let o=0;o<r.length;o+=1)for(let a=0;a<r[o].length;a+=1){const i=r[o][a];i.offset={index:t,start:n+i.pre.length,length:i.text.length},n+=i.pre.length+i.text.length+i.post.length,t+=1}},Dp=function(e){const n=e.document;for(let t=0;t<n.length;t+=1)for(let r=0;r<n[t].length;r+=1)n[t][r].index=[t,r]},Fp=function(e){let n=0;const t=e.docs;for(let r=0;r<t.length;r+=1)for(let o=0;o<t[r].length;o+=1)t[r][o].normal!==""&&(n+=1,t[r][o].wordCount=n)},_r=function(e,n){const t=e.docs;for(let r=0;r<t.length;r+=1)for(let o=0;o<t[r].length;o+=1)n(t[r][o],e.world)},zp={alias:e=>_r(e,Tp),machine:e=>_r(e,Ep),normal:e=>_r(e,Ws),freq:Ip,offset:Op,index:Dp,wordCount:Fp};var Gp={compute:zp,methods:gp,model:xp,hooks:["alias","machine","index","id"]};const Lp=function(e){const n=e.model.one.typeahead,t=e.docs;if(t.length===0||Object.keys(n).length===0)return;const r=t[t.length-1]||[],o=r[r.length-1];if(!o.post&&n.hasOwnProperty(o.normal)){const a=n[o.normal];o.implicit=a,o.machine=a,o.typeahead=!0,e.compute.preTagger&&e.last().unTag("*").compute(["lexicon","preTagger"])}};var Hp={typeahead:Lp};const Vp=function(){const e=this.docs;if(e.length===0)return this;const n=e[e.length-1]||[],t=n[n.length-1];return t.typeahead===!0&&t.machine&&(t.text=t.machine,t.normal=t.machine),this},Bp=function(e){e.prototype.autoFill=Vp},Mp=function(e,n,t){let r={};const o=[],a=t.prefixes||{};return e.forEach(i=>{i=i.toLowerCase().trim();let s=i.length;n.max&&s>n.max&&(s=n.max);for(let l=n.min;l<s;l+=1){const u=i.substring(0,l);if(!(n.safe&&t.model.one.lexicon.hasOwnProperty(u))){if(a.hasOwnProperty(u)===!0){o.push(u);continue}if(r.hasOwnProperty(u)===!0){o.push(u);continue}r[u]=i}}}),r=Object.assign({},a,r),o.forEach(i=>{delete r[i]}),r},Wp=e=>Object.prototype.toString.call(e)==="[object Object]",Rp={safe:!0,min:3},Up=function(e=[],n={}){const t=this.model();n=Object.assign({},Rp,n),Wp(e)&&(Object.assign(t.one.lexicon,e),e=Object.keys(e));const r=Mp(e,n,this.world());return Object.keys(r).forEach(o=>{if(t.one.typeahead.hasOwnProperty(o)){delete t.one.typeahead[o];return}t.one.typeahead[o]=r[o]}),this};var Jp={typeahead:Up};const Kp={one:{typeahead:{}}};var qp={model:Kp,api:Bp,lib:Jp,compute:Hp,hooks:["typeahead"]};A.extend(Fc);A.extend(pf);A.extend(Og);A.extend(Tf);A.extend(yh);A.plugin(ld);A.extend(Gp);A.extend(dd);A.plugin(Qu);A.extend(Td);A.extend(qp);A.extend(Ad);A.extend(Rf);var Js={addendum:"addenda",corpus:"corpora",criterion:"criteria",curriculum:"curricula",genus:"genera",memorandum:"memoranda",opus:"opera",ovum:"ova",phenomenon:"phenomena",referendum:"referenda",alga:"algae",alumna:"alumnae",antenna:"antennae",formula:"formulae",larva:"larvae",nebula:"nebulae",vertebra:"vertebrae",analysis:"analyses",axis:"axes",diagnosis:"diagnoses",parenthesis:"parentheses",prognosis:"prognoses",synopsis:"synopses",thesis:"theses",neurosis:"neuroses",appendix:"appendices",index:"indices",matrix:"matrices",ox:"oxen",sex:"sexes",alumnus:"alumni",bacillus:"bacilli",cactus:"cacti",fungus:"fungi",hippopotamus:"hippopotami",libretto:"libretti",modulus:"moduli",nucleus:"nuclei",octopus:"octopi",radius:"radii",stimulus:"stimuli",syllabus:"syllabi",cookie:"cookies",calorie:"calories",auntie:"aunties",movie:"movies",pie:"pies",rookie:"rookies",tie:"ties",zombie:"zombies",leaf:"leaves",loaf:"loaves",thief:"thieves",foot:"feet",goose:"geese",tooth:"teeth",beau:"beaux",chateau:"chateaux",tableau:"tableaux",bus:"buses",gas:"gases",circus:"circuses",crisis:"crises",virus:"viruses",database:"databases",excuse:"excuses",abuse:"abuses",avocado:"avocados",barracks:"barracks",child:"children",clothes:"clothes",echo:"echoes",embargo:"embargoes",epoch:"epochs",deer:"deer",halo:"halos",man:"men",woman:"women",mosquito:"mosquitoes",mouse:"mice",person:"people",quiz:"quizzes",rodeo:"rodeos",shoe:"shoes",sombrero:"sombreros",stomach:"stomachs",tornado:"tornados",tuxedo:"tuxedos",volcano:"volcanoes"},Ha={Comparative:"true¦bett1f0;arth0ew0in0;er",Superlative:"true¦earlier",PresentTense:"true¦bests,sounds",Condition:"true¦lest,unless",PastTense:"true¦began,came,d4had,kneel3l2m0sa4we1;ea0sg2;nt;eap0i0;ed;id",Participle:"true¦0:09;a06b01cZdXeat0fSgQhPoJprov0rHs7t6u4w1;ak0ithdra02o2r1;i02uY;k0v0;nd1pr04;ergoJoJ;ak0hHo3;e9h7lain,o6p5t4un3w1;o1um;rn;g,k;ol0reS;iQok0;ught,wn;ak0o1runk;ne,wn;en,wn;ewriNi1uJ;dd0s0;ut3ver1;do4se0t1;ak0h2;do2g1;roG;ne;ast0i7;iv0o1;ne,tt0;all0loBor1;bi3g2s1;ak0e0;iv0o9;dd0;ove,r1;a5eamt,iv0;hos0lu1;ng;e4i3lo2ui1;lt;wn;tt0;at0en,gun;r2w1;ak0ok0;is0;en",Gerund:"true¦accord0be0doin,go0result0stain0;ing",Expression:"true¦a0Yb0Uc0Sd0Oe0Mfarew0Lg0FhZjeez,lWmVnToOpLsJtIuFvEw7y0;a5e3i1u0;ck,p;k04p0;ee,pee;a0p,s;!h;!a,h,y;a5h2o1t0;af,f;rd up,w;atsoever,e1o0;a,ops;e,w;hoo,t;ery w06oi0L;gh,h0;! 0h,m;huh,oh;here nPsk,ut tut;h0ic;eesh,hh,it,oo;ff,h1l0ow,sst;ease,s,z;ew,ooey;h1i,mg,o0uch,w,y;h,o,ps;! 0h;hTmy go0wT;d,sh;a7evertheless,o0;!pe;eh,mm;ah,eh,m1ol0;!s;ao,fao;aCeBi9o2u0;h,mph,rra0zzC;h,y;l1o0;r6y9;la,y0;! 0;c1moCsmok0;es;ow;!p hip hoor0;ay;ck,e,llo,y;ha1i,lleluj0;ah;!ha;ah,ee4o1r0;eat scott,r;l1od0sh; grief,bye;ly;! whiz;ell;e0h,t cetera,ureka,ww,xcuse me;k,p;'oh,a0rat,uh;m0ng;mit,n0;!it;mon,o0;ngratulations,wabunga;a2oo1r0tw,ye;avo,r;!ya;h,m; 1h0ka,las,men,rgh,ye;!a,em,h,oy;la",Negative:"true¦n0;ever,o0;n,t",QuestionWord:"true¦how3wh0;at,e1ich,o0y;!m,se;n,re; come,'s",Reflexive:"true¦h4it5my5o1the0your2;ir1m1;ne3ur0;sel0;f,ves;er0im0;self",Plural:"true¦dick0gre0ones,records;ens","Unit|Noun":"true¦cEfDgChBinchAk9lb,m6newt5oz,p4qt,t1y0;ardEd;able1b0ea1sp;!l,sp;spo1;a,t,x;on9;!b,g,i1l,m,p0;h,s;!les;!b,elvin,g,m;!es;g,z;al,b;eet,oot,t;m,up0;!s",Value:"true¦a few",Imperative:"true¦bewa0come he0;re","Plural|Verb":"true¦leaves",Demonym:"true¦0:15;1:12;a0Vb0Oc0Dd0Ce08f07g04h02iYjVkTlPmLnIomHpEqatari,rCs7t5u4v3welAz2;am0Gimbabwe0;enezuel0ietnam0I;gAkrai1;aiwTex0hai,rinida0Ju2;ni0Prkmen;a5cotti4e3ingapoOlovak,oma0Spaniard,udRw2y0W;ede,iss;negal0Cr09;sh;mo0uT;o5us0Jw2;and0;a2eru0Fhilippi0Nortugu07uerto r0S;kist3lesti1na2raguay0;ma1;ani;ami00i2orweP;caragu0geri2;an,en;a3ex0Lo2;ngo0Drocc0;cedo1la2;gasy,y07;a4eb9i2;b2thua1;e0Cy0;o,t01;azakh,eny0o2uwaiI;re0;a2orda1;ma0Ap2;anO;celandic,nd4r2sraeli,ta01vo05;a2iB;ni0qi;i0oneU;aiAin2ondur0unO;di;amEe2hanai0reek,uatemal0;or2rm0;gi0;ilipino,ren8;cuadoVgyp4mira3ngli2sto1thiopi0urope0;shm0;ti;ti0;aPominUut3;a9h6o4roat3ub0ze2;ch;!i0;lom2ngol5;bi0;a6i2;le0n2;ese;lifor1m2na3;bo2eroo1;di0;angladeshi,el6o4r3ul2;gaE;azi9it;li2s1;vi0;aru2gi0;si0;fAl7merBngol0r5si0us2;sie,tr2;a2i0;li0;genti2me1;ne;ba1ge2;ri0;ni0;gh0r2;ic0;an",Organization:"true¦0:4Q;a3Tb3Bc2Od2He2Df27g1Zh1Ti1Pj1Nk1Ll1Gm12n0Po0Mp0Cqu0Br02sTtHuCv9w3xiaomi,y1;amaha,m1Bou1w1B;gov,tu3C;a4e2iki1orld trade organizati33;leaRped0O;lls fargo,st1;fie2Hinghou2R;l1rner br3U;gree3Jl street journ2Im1E;an halOeriz2Xisa,o1;dafo2Yl1;kswagMvo;b4kip,n2ps,s1;a tod3Aps;es3Mi1;lev3Fted natio3C;er,s; mobi32aco beRd bOe9gi frida3Lh3im horto3Amz,o1witt3D;shi49y1;ota,s r 05;e 1in lizzy;b3carpen3Jdaily ma3Dguess w2holli0s1w2;mashing pumpki35uprem0;ho;ea1lack eyed pe3Xyr0Q;ch bo3Dtl0;l2n3Qs1xas instrumen1U;co,la m1F;efoni0Kus;a8cientology,e5ieme2Ymirnoff,np,o3pice gir6quare0Ata1ubaru;rbuc1to34;ks;ny,undgard1;en;a2x pisto1;ls;g1Wrs;few2Minsbur31lesfor03msu2E;adiohead,b8e4o1yana3C;man empi1Xyal 1;b1dutch she4;ank;a3d 1max,vl20;bu1c2Ahot chili peppe2Ylobst2N;ll;ders dige1Ll madrid;c,s;ant3Aizn2Q;a8bs,e5fiz2Ihilip4i3r1;emier 1udenti1D;leagTo2K;nk floyd,zza hut; morrBs;psi2tro1uge0E;br33chi0Tn33;!co;lant2Un1yp16; 2ason27da2P;ld navy,pec,range juli2xf1;am;us;aAb9e6fl,h5i4o1sa,vid3wa;k2tre dame,vart1;is;ia;ke,ntendo,ss0QvZ;l,s;c,st1Otflix,w1; 1sweek;kids on the block,york0D;a,c;nd22s2t1;ional aca2Po,we0U;a,c02d0S;aDcdonalCe9i6lb,o3tv,y1;spa1;ce;b1Tnsanto,ody blu0t1;ley cr1or0T;ue;c2t1;as,subisO;helin,rosoft;dica2rcedes benz,talli1;ca;id,re;ds;cs milk,tt19z24;a3e1g,ittle caesa1P; ore09novo,x1;is,mark,us; 1bour party;pres0Dz boy;atv,fc,kk,lm,m1od1O;art;iffy lu0Roy divisi0Jpmorgan1sa;! cha09;bm,hop,k3n1tv;g,te1;l,rpol;ea;a5ewlett pack1Vi3o1sbc,yundai;me dep1n1P;ot;tac1zbollah;hi;lliburt08sbro;eneral 6hq,ithub,l5mb,o2reen d0Ou1;cci,ns n ros0;ldman sachs,o1;dye1g0H;ar;axo smith kli04encoW;electr0Nm1;oto0Z;a5bi,c barcelo4da,edex,i2leetwood m03o1rito l0G;rd,xcY;at,fa,nancial1restoZ; tim0;na;cebook,nnie mae;b0Asa,u3xxon1; m1m1;ob0J;!rosceptics;aiml0De5isney,o4u1;nkin donu2po0Zran dur1;an;ts;j,w jon0;a,f lepp12ll,peche mode,r spieg02stiny's chi1;ld;aJbc,hFiDloudflaCnn,o3r1;aigsli5eedence clearwater reviv1ossra09;al;c7inba6l4m1o0Est09;ca2p1;aq;st;dplSg1;ate;se;a c1o chanQ;ola;re;a,sco1tigroup;! systems;ev2i1;ck fil a,na daily;r1y;on;d2pital o1rls jr;ne;bury,ill1;ac;aEbc,eBf9l5mw,ni,o1p,rexiteeU;ei3mbardiIston 1;glo1pizza;be;ng;o2ue c1;roV;ckbuster video,omingda1;le; g1g1;oodriL;cht2e ge0rkshire hathaw1;ay;el;cardi,idu,nana republ3s1xt5y5;f,kin robbi1;ns;ic;bYcTdidSerosmith,iRlKmEnheuser busDol,ppleAr6s4u3v2y1;er;is,on;di,todesk;hland o1sociated E;il;b3g2m1;co;os;ys; compu1be0;te1;rs;ch;c,d,erican3t1;!r1;ak; ex1;pre1;ss; 5catel2ta1;ir;! lu1;ce1;nt;jazeera,qae1;da;g,rbnb;as;/dc,a3er,tivision1;! blizz1;ard;demy of scienc0;es;ba",Possessive:"true¦its,my,our0thy;!s","Noun|Verb":"true¦0:9W;1:AA;2:96;3:A3;4:9R;5:A2;6:9K;7:8N;8:7L;9:A8;A:93;B:8D;C:8X;a9Ob8Qc7Id6Re6Gf5Sg5Hh55i4Xj4Uk4Rl4Em40n3Vo3Sp2Squ2Rr21s0Jt02u00vVwGyFzD;ip,oD;ne,om;awn,e6Fie68;aOeMhJiHoErD;ap,e9Oink2;nd0rDuC;kDry,sh5Hth;!shop;ck,nDpe,re,sh;!d,g;e86iD;p,sD;k,p0t2;aDed,lco8W;r,th0;it,lk,rEsDt4ve,x;h,te;!ehou1ra9;aGen5FiFoD;iDmAte,w;ce,d;be,ew,sA;cuum,l4B;pDr7;da5gra6Elo6A;aReQhrPiOoMrGuEwiDy5Z;n,st;nDrn;e,n7O;aGeFiEoDu6;t,ub2;bu5ck4Jgg0m,p;at,k,nd;ck,de,in,nsDp,v7J;f0i8R;ll,ne,p,r4Yss,t94uD;ch,r;ck,de,e,le,me,p,re;e5Wow,u6;ar,e,ll,mp0st,xt;g,lDng2rg7Ps5x;k,ly;a0Sc0Ne0Kh0Fi0Dk0Cl0Am08n06o05pXquaBtKuFwD;ea88iD;ng,pe,t4;bGit,m,ppErD;fa3ge,pri1v2U;lDo6S;e6Py;!je8;aMeLiKoHrEuDy2;dy,ff,mb2;a85eEiDo5Pugg2;ke,ng;am,ss,t4;ckEop,p,rD;e,m;ing,pi2;ck,nk,t4;er,m,p;ck,ff,ge,in,ke,lEmp,nd,p2rDte,y;!e,t;k,l;aJeIiHlGoFrDur,y;ay,e56inDu3;g,k2;ns8Bt;a5Qit;ll,n,r87te;ed,ll;m,n,rk;b,uC;aDee1Tow;ke,p;a5Je4FiDo53;le,rk;eep,iDou4;ce,p,t;ateboa7Ii;de,gnDl2Vnk,p,ze;!al;aGeFiEoDuff2;ck,p,re,w;ft,p,v0;d,i3Ylt0;ck,de,pe,re,ve;aEed,nDrv1It;se,t2N;l,r4t;aGhedu2oBrD;aEeDibb2o3Z;en,w;pe,t4;le,n,r2M;cDfegua72il,mp2;k,rifi3;aZeHhy6LiGoEuD;b,in,le,n,s5X;a6ck,ll,oDpe,u5;f,t;de,ng,ot,p,s1W;aTcSdo,el,fQgPje8lOmMnLo17pJque6sFturn,vDwa6V;eDi27;al,r1;er74oFpe8tEuD;lt,me;!a55;l71rt;air,eaDly,o53;l,t;dezvo2Zt;aDedy;ke,rk;ea1i4G;a6Iist0r5N;act6Yer1Vo71uD;nd,se;a38o6F;ch,s6G;c1Dge,iEke,lly,nDp1Wt1W;ge,k,t;n,se;es6Biv0;a04e00hYiXlToNrEsy4uD;mp,n4rcha1sh;aKeIiHoDu4O;be,ceFdu3fi2grDje8mi1p,te6;amDe6W;!me;ed,ss;ce,de,nt;sDy;er6Cs;cti3i1;iHlFoEp,re,sDuCw0;e,i5Yt;l,p;iDl;ce,sh;nt,s5V;aEce,e32uD;g,mp,n7;ce,nDy;!t;ck,le,n17pe,tNvot;a1oD;ne,tograph;ak,eFnErDt;fu55mA;!c32;!l,r;ckJiInHrFsEtDu1y;ch,e9;s,te;k,tD;!y;!ic;nt,r,se;!a7;bje8ff0il,oErDutli3Qver4B;bAd0ie9;ze;a4ReFoDur1;d,tD;e,i3;ed,gle8tD;!work;aMeKiIoEuD;rd0;ck,d3Rld,nEp,uDve;nt,th;it5EkD;ey;lk,n4Brr5CsDx;s,ta2B;asuBn4UrDss;ge,it;il,nFp,rk3WsEtD;ch,t0;h,k,t0;da5n0oeuvB;aLeJiHoEuD;mp,st;aEbby,ck,g,oDve;k,t;d,n;cDe,ft,mAnIst;en1k;aDc0Pe4vK;ch,d,k,p,se;bFcEnd,p,t4uD;gh,n4;e,k;el,o2U;eEiDno4E;ck,d,ll,ss;el,y;aEo1OuD;i3mp;m,zz;mpJnEr46ssD;ue;c1Rdex,fluGha2k,se2HteDvoi3;nt,rD;e6fa3viD;ew;en3;a8le2A;aJeHiGoEuD;g,nt;l3Ano2Dok,pDr1u1;!e;ghli1Fke,nt,re,t;aDd7lp;d,t;ck,mGndFrEsh,tDu9;ch,e;bo3Xm,ne4Eve6;!le;!m0;aMear,ift,lKossJrFuD;arDe4Alp,n;antee,d;aFiEoDumb2;uCwth;ll,nd,p;de,sp;ip;aBoDue;ss,w;g,in,me,ng,s,te,ze;aZeWiRlNoJrFuD;ck,el,nDss,zz;c38d;aEoDy;st,wn;cDgme,me,nchi1;tuB;cFg,il,ld,rD;ce,e29mDwa31;!at;us;aFe0Vip,oDy;at,ck,od,wD;!er;g,ke,me,re,sh,vo1E;eGgFlEnDre,sh,t,x;an3i0Q;e,m,t0;ht,uB;ld;aEeDn3;d,l;r,tuB;ce,il,ll,rm,vo2W;cho,d7ffe8nMsKxFyeD;!baD;ll;cGerci1hFpDtra8;eriDo0W;en3me9;au6ibA;el,han7u1;caDtima5;pe;count0d,vy;a01eSiMoJrEuDye;b,el,mp,pli2X;aGeFiEoD;ne,p;ft,ll,nk,p,ve;am,ss;ft,g,in;cEd7ubt,wnloD;ad;k,u0E;ge6p,sFt4vD;e,iDor3;de;char7gui1h,liEpD;at4lay,u5;ke;al,bKcJfeIlGmaCposAsEtaD;il;e07iD;gn,re;ay,ega5iD;ght;at,ct;li04rea1;a5ut;b,ma7n3rDte;e,t;a0Eent0Dh06irc2l03oKrFuD;be,e,rDt;b,e,l,ve;aGeFoEuDy;sh;p,ss,wd;dAep;ck,ft,sh;at,de,in,lTmMnFordina5py,re,st,uDv0;gh,nDp2rt;s01t;ceHdu8fli8glomeIsFtDveN;a8rD;a6ol;e9tru8;ct;ntDrn;ra5;bHfoGmFpD;leDouCromi1;me9;aCe9it,u5;rt;at,iD;ne;lap1oD;r,ur;aEiDoud,ub;ck,p;im,w;aEeDip;at,ck,er;iGllen7nErD;ge,m,t;ge,nD;el;n,r;er,re;ke,ll,mp,noe,pGrXsFtEuDve;se,ti0I;alog,ch;h,t;!tuB;re;a03eZiXlToPrHuEyD;pa11;bb2ck2dgEff0mp,rDst,zz;den,n;et;anJeHiFoadEuD;i1sh;ca6;be,d7;ge;aDed;ch,k;ch,d;aFg,mb,nEoDrd0tt2x,ycott;k,st,t;d,e;rd,st;aFeCiDoYur;nk,tz;nd;me;as,d,ke,nd,opsy,tD;!ch,e;aFef,lt,nDt;d,efA;it;r,t;ck,il,lan3nIrFsEtt2;le;e,h;!gDk;aDe;in;!d,g,k;bu1c05dZge,iYlVnTppQrLsIttGucEwaD;rd;tiD;on;aDempt;ck;k,sD;i6ocia5;st;chFmD;!oD;ur;!iD;ve;eEroa4;ch;al;chDg0sw0;or;aEt0;er;rm;d,m,r;dreHvD;an3oD;ca5;te;ce;ss;cDe,he,t;eFoD;rd,u9;nt;nt,ss;se",Actor:"true¦0:7B;1:7G;2:6A;3:7F;4:7O;5:7K;a6Nb62c4Ud4Be41f3Sg3Bh30i2Uj2Qkin2Pl2Km26n1Zo1Sp0Vqu0Tr0JsQtJuHvEw8yo6;gi,ut6;h,ub0;aAe9i8o7r6;estl0it0;m2rk0;fe,nn0t2Bza2H;atherm2ld0;ge earn0it0nder0rri1;eter7i6oyF;ll5Qp,s3Z;an,ina2U;n6s0;c6Uder03;aoisea23e9herapi5iktok0o8r6ut1yco6S;a6endseLo43;d0mp,nscri0Bvel0;ddl0u1G;a0Qchn7en6na4st0;ag0;i3Oo0D;aiXcUeRhPiMki0mu26oJpGquaFtBu7wee6;p0theart;lt2per7r6;f0ge6Iviv1;h6inten0Ist5Ivis1;ero,um2;a8ep7r6;ang0eam0;bro2Nc2Ofa2Nmo2Nsi20;ff0tesm2;tt0;ec7ir2Do6;kesp59u0M;ia5Jt3;l7me6An,rcere6ul;r,ss;di0oi5;n7s6;sy,t0;g0n0;am2ephe1Iow6;girl,m2r2Q;cretInior cit3Fr6;gea4v6;a4it1;hol4Xi7reen6ulpt1;wr2C;e01on;l1nt;aEe9o8u6;l0nn6;er up,ingE;g40le mod3Zof0;a4Zc8fug2Ppo32searQv6;ere4Uolution6;ary;e6luYru22;ptio3T;bbi,dic5Vpp0;arter6e2Z;back;aYeWhSiRlOoKr8sycho7u6;nk,p31;logi5;aGeDiBo6;d9fess1g7ph47s6;pe2Ktitu51;en6ramm0;it1y;igy,uc0;est4Nme mini0Unce6s3E;!ss;a7si6;de4;ch0;ctiti39nk0P;dca0Oet,li6pula50rnst42;c2Itic6;al scie6i2;nti5;a6umb0;nn0y6;er,ma4Lwright;lgrim,one0;a8iloso7otogra7ra6ysi1V;se;ph0;ntom,rmaci5;r6ssi1T;form0s4O;i3El,nel3Yr8st1tr6wn;i6on;arWot;ent4Wi42tn0;ccupa4ffBp8r7ut6;ca5l0B;ac4Iganiz0ig2Fph2;er3t6;i1Jomet6;ri5;ic0spring;aBe9ie4Xo7u6;n,rser3J;b6mad,vi4V;le2Vo4D;i6mesis,phew;ce,ghb1;nny,rr3t1X;aEeDiAo7u6yst1Y;m8si16;der3gul,m7n6th0;arDk;!my;ni7s6;f02s0Jt0;on,st0;chan1Qnt1rcha4;gi9k0n8rtyr,t6y1;e,riar6;ch;ag0iac;ci2stra3I;a7e2Aieutena4o6;rd,s0v0;bor0d7ndlo6ss,urea3Fwy0ym2;rd;!y;!s28;e8o7u6;ggl0;gg0urna2U;st0;c3Hdol,llu3Ummigra4n6; l9c1Qfa4habi42nov3s7ve6;nt1stig3;pe0Nt6;a1Fig3ru0M;aw;airFeBistoAo8u6ygie1K;man6sba2H;!ita8;bo,st6usekN;age,e3P;ri2;ir,r6;m7o6;!ine;it;dress0sty2C;aLeIhostGirl26ladi3oCrand7u6;e5ru;c9daug0Jfa8m7pa6s2Y;!re4;a,o6;th0;hi1B;al7d6lf0;!de3A;ie,k6te26;eep0;!wr6;it0;isha,n6;i6tl04;us;mbl0rden0;aDella,iAo7r6;eela2Nie1P;e,re6ster pare4;be1Hm2r6st0;unn0;an2ZgZlmm17nanci0r6tt0;e6st la2H; marsh2OfigXm2;rm0th0;conoEdDlectriCm8n7x6;amin0cellency,i2A;emy,trepreneur,vironmenta1J;c8p6;er1loye6;e,r;ee;ci2;it1;mi5;aKeBi8ork,ri7u6we02;de,tche2H;ft0v0;ct3eti7plom2Hre6va;ct1;ci2ti2;aDcor3fencCi0InAput9s7tectLvel6;op0;ce1Ge6ign0;rt0;ee,y;iz6;en;em2;c1Ml0;d8nc0redev7ug6;ht0;il;!dy;a06e04fo,hXitizenWlToBr9u6;r3stomer6;! representat6;ive;e3it6;ic;lJmGnAord9rpor1Nu7w6;boy,ork0;n6ri0;ciTte1Q;in3;fidantAgressSs9t6;e0Kr6;ibut1o6;ll0;tab13ul1O;!e;edi2m6pos0rade;a0EeQissi6;on0;leag8on7um6;ni5;el;ue;e6own;an0r6;ic,k;!s;a9e7i6um;ld;erle6f;ad0;ir7nce6plFract0;ll1;m2wI;lebri6o;ty;dBptAr6shi0;e7pe6;nt0;r,t6;ak0;ain;et;aMeLiJlogg0oErBu6;dd0Fild0rgl9siness6;m2p7w6;om2;ers05;ar;i7o6;!k0th0;cklay0de,gadi0;hemi2oge8y6;!frie6;nd;ym2;an;cyc6sR;li5;atbox0ings;by,nk0r6;b0on7te6;nd0;!e07;c04dWge4nQpLrHsFtAu7yatull6;ah;nt7t6;h1oG;!ie;h8t6;e6orney;nda4;ie5le6;te;sis00tron6;aut,om0;chbis8isto7tis6;an,t;crU;hop;ost9p6;ari6rentiS;ti6;on;le;a9cest1im3nou8y6;bo6;dy;nc0;ly5rc6;hi5;mi8v6;entur0is1;er;ni7r6;al;str3;at1;or;counBquaintanArob9t6;ivi5or,re6;ss;st;at;ce;ta4;nt","Adj|Noun":"true¦0:16;a1Db17c0Ud0Re0Mf0Dg0Ah08i06ju05l02mWnUoSpNrIsBt7u4v1watershed;a1ision0Z;gabo4nilla,ria1;b0Vnt;ndergr1pstairs;adua14ou1;nd;a3e1oken,ri0;en,r1;min0rori13;boo,n;age,e5ilv0Flack,o3quat,ta2u1well;bordina0Xper5;b0Lndard;ciali0Yl1vereign;e,ve16;cret,n1ri0;ior;a4e2ou1ubbiL;nd,tiY;ar,bBl0Wnt0p1side11;resent0Vublican;ci0Qsh;a4eriodic0last0Zotenti0r1;emi2incip0o1;!fession0;er,um;rall4st,tie0U;ff1pposi0Hv0;ens0Oi0C;agg01ov1uts;el;a5e3iniatJo1;bi01der07r1;al,t0;di1tr0N;an,um;le,riG;attOi2u1;sh;ber0ght,qC;stice,veniT;de0mpressioYn1;cumbe0Edividu0no0Dsta0Eterim;alf,o1umdrum;bby,melF;en2old,ra1;ph0Bve;er0ious;a7e5i4l3u1;git03t1;ure;uid;ne;llow,m1;aFiL;ir,t,vo1;riOuriO;l3p00x1;c1ecutUpeV;ess;d1iK;er;ar2e1;mographUrivO;k,l2;hiGlassSo2rude,unn1;ing;m5n1operK;creCstitueOte2vertab1;le;mpor1nt;ary;ic,m2p1;anion,lex;er2u1;ni8;ci0;al;e5lank,o4r1;i2u1;te;ef;ttom,urgeois;st;cadem9d6l2ntarct9r1;ab,ct8;e3tern1;at1;ive;rt;oles1ult;ce1;nt;ic","Adj|Past":"true¦0:4Q;1:4C;2:4H;3:4E;a44b3Tc36d2Je29f20g1Wh1Si1Jj1Gkno1Fl1Am15n12o0Xp0Mqu0Kr08sLtEuAv9w4yellow0;a7ea6o4rinkl0;r4u3Y;n,ri0;k31th3;rp0sh0tZ;ari0e1O;n5p4s0;d1li1Rset;cov3derstood,i4;fi0t0;a8e3Rhr7i6ouTr4urn0wi4C;a4imm0ou2G;ck0in0pp0;ed,r0;eat2Qi37;m0nn0r4;get0ni2T;aOcKeIhGimFm0Hoak0pDt7u4;bsid3Ogge44s4;pe4ta2Y;ct0nd0;a8e7i2Eok0r5u4;ff0mp0nn0;ength2Hip4;ed,p0;am0reotyp0;in0t0;eci4ik0oH;al3Efi0;pRul1;a4ock0ut;d0r0;a4c1Jle2t31;l0s3Ut0;a6or5r4;at4e25;ch0;r0tt3;t4ut0;is2Mur1;aEe5o4;tt0;cAdJf2Bg9je2l8m0Knew0p7qu6s4;eTpe2t4;or0ri2;e3Dir0;e1lac0;at0e2Q;i0Rul1;eiv0o4ycl0;mme2Lrd0v3;in0lli0ti2A;a4ot0;li28;aCer30iBlAo9r5u4;mp0zzl0;e6i2Oo4;ce2Fd4lo1Anou30pos0te2v0;uc0;fe1CocCp0Iss0;i2Kli1L;ann0e2CuS;ck0erc0ss0;ck0i2Hr4st0;allLk0;bse7c6pp13rgan2Dver4;lo4whelm0;ok0;cupi0;rv0;aJe5o4;t0uri1A;ed0gle2;a6e5ix0o4ut0ys1N;di1Nt15u26;as0Clt0;n4rk0;ag0ufact0A;e6i5o4;ad0ck0st,v0;cens0m04st0;ft,v4;el0;tt0wn;a5o15u4;dg0s1B;gg0;llumSmpAn4sol1;br0cre1Ldebt0f8jZspir0t5v4;it0olv0;e4ox0Y;gr1n4re23;d0si15;e2l1o1Wuri1;li0o01r4;ov0;a6e1o4um03;ok0r4;ri0Z;mm3rm0;i6r5u4;a1Bid0;a0Ui0Rown;ft0;aAe9i8l6oc0Ir4;a4i0oz0Y;ctHg19m0;avo0Ju4;st3;ni08tt0x0;ar0;d0il0sc4;in1;dCl1mBn9quipp0s8x4;agger1c6p4te0T;a0Se4os0;ct0rie1D;it0;cap0tabliZ;cha0XgFha1As4;ur0;a0Zbarra0N;i0Buc1;aMeDi5r4;a01i0;gni08miniSre2s4;a9c6grun0Ft4;o4re0Hu17;rt0;iplWou4;nt0r4;ag0;bl0;cBdRf9l8p7ra6t5v4;elop0ot0;ail0ermQ;ng0;re07;ay0ight0;e4in0o0M;rr0;ay0enTor1;m5t0z4;ed,zl0;ag0p4;en0;aPeLhIlHo9r6u4;lt4r0stom03;iv1;a5owd0u4;sh0;ck0mp0;d0loAm7n4ok0v3;centr1f5s4troC;id3olid1;us0;b5pl4;ic1;in0;r0ur0;assi9os0utt3;ar5i4;ll0;g0m0;lebr1n6r4;ti4;fi0;tralJ;g0lcul1;aDewild3iCl9o7r5urn4;ed,t;ok4uis0;en;il0r0t4und;tl0;e5i4;nd0;ss0;as0;ffl0k0laMs0tt3;bPcNdKfIg0lFmaz0nDppBrm0ss9u5wa4;rd0;g5thor4;iz0;me4;nt0;o6u4;m0r0;li0re4;ci1;im1ticip1;at0;a5leg0t3;er0;rm0;fe2;ct0;ju5o7va4;nc0;st0;ce4knowledg0;pt0;and5so4;rb0;on0;ed",Singular:"true¦0:5J;1:5H;2:4W;3:4S;4:52;5:57;6:5L;7:56;8:5B;a52b4Lc3Nd35e2Xf2Og2Jh28in24j23k22l1Um1Ln1Ho1Bp0Rqu0Qr0FsZtMuHvCw9x r58yo yo;a9ha3Po3Q;f3i4Rt0Gy9;! arou39;arCeAideo ga2Qo9;cabu4Jl5C;gOr9t;di4Zt1Y;iety,ni4P;nBp30rAs 9;do43s5E;bani1in0;coordinat3Ader9;estima1to24we41; rex,aKeJhHiFoErBuAv9;! show;m2On2rntLto1D;agedy,ib9o4E;e,u9;n0ta46;ni1p2rq3L;c,er,m9;etF;ing9ree26;!y;am,mp3F;ct2le6x return;aNcMeKhor4QiJkHoGpin off,tDuBy9;ll9ner7st4T;ab2X;b9i1n28per bowl,rro1X;st3Ltot0;atAipe2Go1Lrate7udent9;! lo0I;i39u1;ft ser4Lmeo1I;elet5i9;ll,r3V;b38gn2Tte;ab2Jc9min3B;t,urity gua2N;e6ho2Y;bbatic0la3Jndwi0Qpi5;av5eDhetor2iAo9;de6om,w;tAv9;erb2C;e,u0;bDcBf9publ2r10spi1;er9orm3;e6r0;i9ord label;p2Ht0;a1u46;estion mark,ot2F;aPeMhoLiIlGoErAu9yram1F;ddi3HpErpo1Js3J;eBo9;bl3Zs9;pe3Jta1;dic1Rmi1Fp1Qroga8ss relea1F;p9rt0;py;a9ebisci1;q2Dte;cn2eAg9;!gy;!r;ne call,tocoK;anut,dAr9t0yo1;cen3Jsp3K;al,est0;nop4rAt9;e,hog5;adi11i2V;atme0bj3FcBpia1rde0thers,utspok5ve9wn3;n,r9;ti0Pview;cuAe9;an;pi3;arBitAot9umb3;a2Fhi2R;e,ra1;cot2ra8;aFeCiAo9ur0;nopo4p18rni2Nsq1Rti36uld;c,li11n0As9tt5;chief,si34;dAnu,t9;al,i3;al,ic;gna1mm0nd15rsupi0te9yf4;ri0;aDegCiBu9;ddi1n9;ch;me,p09; Be0M;bor14y9; 9er;up;eyno1itt5;el4ourn0;cBdices,itia8ni25sAtel0Lvert9;eb1J;e28titu1;en8i2T;aIeEighDoAu9;man right,s22;me9rmoFsp1Ftb0K;! r9;un; scho0YriY;a9i1N;d9v5; start,pho9;ne;ndful,sh brown,v5ze;aBelat0Ilaci3r9ul4yp1S;an9enadi3id;a1Cd slam,ny;df4r9;l2ni1I;aGeti1HiFlu1oCrAun9;er0;ee market,i9onti3;ga1;l4ur9;so9;me;ePref4;br2mi4;conoFffi7gg,lecto0Rmbas1EnCpidem2s1Zth2venBxAyel9;id;ampZempl0Nte6;i19t;er7terp9;ri9;se;my;eLiEoBr9ump tru0U;agonf4i9;er,ve thru;cAg7i4or,ssi3wn9;side;to0EumenE;aEgniDnn3sAvide9;nd;conte6incen8p9tri11;osi9;ti0C;ta0H;le0X;athBcAf9ni0terre6;ault 05err0;al,im0;!b9;ed;aWeThMiLlJoDr9;edit caBuc9;ib9;le;rd;efficDke,lCmmuniqLnsApi3rr0t0Xus9yo1;in;erv9uI;ato02;ic,lQ;ie6;er7i9oth;e6n2;ty,vil wM;aDeqCick5ocoBr9;istmas car9ysanthemum;ol;la1;ue;ndeli3racteri9;st2;iAllEr9;e0tifica1;liZ;hi3nFpErCt9ucus;erpi9hedr0;ll9;ar;!bohyd9ri3;ra1;it0;aAe,nib0t9;on;l,ry;aMeLiop2leJoHrDu9;nny,r9tterf4;g9i0;la9;ry;eakAi9;ck;fa9throB;st;dy,ro9wl;ugh;mi9;sh;an,l4;nkiArri3;er;ng;cSdMlInFppeti1rDsBtt2utop9;sy;ic;ce6pe9;ct;r9sen0;ay;ecAoma4tiA;ly;do1;i5l9;er7y;gy;en; hominDjAvan9;tage;ec8;ti9;ve;em;cCeAqui9;tt0;ta1;te;iAru0;al;de6;nt","Person|Noun":"true¦a0Eb07c03dWeUfQgOhLjHkiGlFmCnBolive,p7r4s3trini06v1wa0;ng,rd,tts;an,enus,iol0;a,et;ky,onPumm09;ay,e1o0uby;bin,d,se;ed,x;a2e1o0;l,tt04;aLnJ;dYge,tR;at,orm;a0eloW;t0x,ya;!s;a9eo,iH;ng,tP;a2e1o0;lGy;an,w3;de,smi4y;a0erb,iOolBuntR;ll,z0;el;ail,e0iLuy;ne;a1ern,i0lo;elds,nn;ith,n0;ny;a0dEmir,ula,ve;rl;a4e3i1j,ol0;ly;ck,x0;ie;an,ja;i0wn;sy;am,h0liff,rystal;a0in,ristian;mbers,ri0;ty;a4e3i2o,r0ud;an0ook;dy;ll;nedict,rg;k0nks;er;l0rt;fredo,ma","Actor|Verb":"true¦aCb8c5doctor,engineAfool,g3host,judge,m2nerd,p1recruit,scout,ushAvolunteAwi0;mp,tneA;arent,ilot;an,ime;eek,oof,r0uide;adu8oom;ha1o0;ach,nscript,ok;mpion,uffeur;o2u0;lly,tch0;er;ss;ddi1ffili0rchite1;ate;ct",MaleName:"true¦0:H6;1:FZ;2:DS;3:GQ;4:CZ;5:FV;6:GM;7:FP;8:GW;9:ET;A:C2;B:GD;aF8bE1cCQdBMeASfA1g8Yh88i7Uj6Sk6Bl5Mm48n3So3Ip33qu31r26s1Et0Ru0Ov0CwTxSyHzC;aCor0;cChC1karia,nAT;!hDkC;!aF6;!ar7CeF5;aJevgenBSoEuC;en,rFVsCu3FvEF;if,uf;nDs6OusC;ouf,s6N;aCg;s,tC;an,h0;hli,nCrosE1ss09;is,nC;!iBU;avi2ho5;aPeNiDoCyaEL;jcieBJlfgang,odrFutR;lFnC;f8TsC;lCt1;ow;bGey,frEhe4QlC;aE5iCy;am,e,s;ed8iC;d,ed;eAur;i,ndeD2rn2sC;!l9t1;lDyC;l1ne;lDtC;!er;aCHy;aKernDAiFladDoC;jteB0lodymyr;!iC;mFQsDB;cFha0ktBZnceDrgCOvC;a0ek;!nC;t,zo;!e4StBV;lCnC7sily;!entC;in9J;ghE2lCm70nax,ri,sm0;riCyss87;ch,k;aWeRhNiLoGrEuDyC;!l2roEDs1;n6r6E;avD0eCist0oy,um0;ntCRvBKy;bFdAWmCny;!asDmCoharu;aFFie,y;!z;iA6y;mCt4;!my,othy;adEeoDia0SomC;!as;!dor91;!de4;dFrC;enBKrC;anBJeCy;ll,nBI;!dy;dgh,ha,iCnn2req,tsu5V;cDAka;aYcotWeThPiMlobod0oKpenc2tEurDvenAEyCzym1;ed,lvest2;aj,e9V;anFeDuC;!aA;fan17phEQvCwaA;e77ie;!islaCl9;v,w;lom1rBuC;leymaDHta;dDgmu9UlCm1yabonga;as,v8B;!dhart8Yn9;aEeClo75;lCrm0;d1t1;h9Jne,qu1Jun,wn,yne;aDbastiEDk2Yl5Mpp,rgCth,ymoCU;e1Dio;m4n;!tC;!ie,y;eDPlFmEnCq67tosCMul;dCj2UtiA5;e01ro;!iATkeB6mC4u5;!ik,vato9K;aZeUheC8iRoGuDyC;an,ou;b99dDf4peAssC;!elEG;ol00y;an,bLc7MdJel,geIh0lHmGnEry,sDyC;!ce;ar7Ocoe,s;!aCnBU;ld,n;an,eo;a7Ef;l7Jr;e3Eg2n9olfo,riC;go;bBNeDH;cCl9;ar87c86h54kCo;!ey,ie,y;cFeA3gDid,ubByCza;an8Ln06;g85iC;naC6s;ep;ch8Kfa5hHin2je8HlGmFndEoHpha5sDul,wi36yC;an,mo8O;h9Im4;alDSol3O;iD0on;f,ph;ul;e9CinC;cy,t1;aOeLhilJiFrCyoG;aDeC;m,st1;ka85v2O;eDoC;tr;r8GtC;er,ro;!ipCl6H;!p6U;dCLrcy,tC;ar,e9JrC;!o7;b9Udra8So9UscAHtri62ulCv8I;!ie,o7;ctav6Ji2lImHndrBRrGsDtCum6wB;is,to;aDc6k6m0vCwaBE;al79;ma;i,vR;ar,er;aDeksandr,ivC;er,i2;f,v;aNeLguyBiFoCu3O;aDel,j4l0ma0rC;beAm0;h,m;cFels,g5i9EkDlC;es,s;!au,h96l78olaC;!i,y;hCkCol76;ol75;al,d,il,ls1vC;ilAF;hom,tC;e,hC;anCy;!a5i5;aYeViLoGuDyC;l4Nr1;hamDr84staC;fa,p6E;ed,mG;di10e,hamEis4JntDritz,sCussa;es,he;e,y;ad,ed,mC;ad,ed;cGgu5hai,kFlEnDtchC;!e8O;a9Pik;house,o7t1;ae73eC3ha8Iolaj;ah,hDkC;!ey,y;aDeC;al,l;el,l;hDlv3rC;le,ri8Ev4T;di,met;ay0c00gn4hWjd,ks2NlTmadZnSrKsXtDuric7VxC;imilBKwe8B;eHhEi69tCus,y69;!eo,hCia7;ew,i67;eDiC;as,eu,s;us,w;j,o;cHiGkFlEqu8Qsha83tCv3;iCy;!m,n;in,on;el,o7us;a6Yo7us;!elCin,o7us;!l8o;frAEi5Zny,u5;achDcoCik;lm;ai,y;amDdi,e5VmC;oud;adCm6W;ou;aulCi9P;ay;aWeOiMloyd,oJuDyC;le,nd1;cFdEiDkCth2uk;a7e;gi,s,z;ov7Cv6Hw6H;!as,iC;a6Een;g0nn52renDuCvA4we7D;!iS;!zo;am,n4oC;n5r;a9Yevi,la5KnHoFst2thaEvC;eCi;nte;bo;nCpo8V;!a82el,id;!nC;aAy;mEnd1rDsz73urenCwr6K;ce,t;ry,s;ar,beAont;aOeIhalHiFla4onr63rDu5SylC;e,s;istCzysztof;i0oph2;er0ngsl9p,rC;ilA9k,ollos;ed,id;en0iGnDrmCv4Z;it;!dDnCt1;e2Ny;ri4Z;r,th;cp2j4mEna8BrDsp6them,uC;ri;im,l;al,il;a03eXiVoFuC;an,lCst3;en,iC;an,en,o,us;aQeOhKkub4AnIrGsDzC;ef;eDhCi9Wue;!ua;!f,ph;dCge;i,on;!aCny;h,s,th6J;anDnC;!ath6Hie,n72;!nC;!es;!l,sCy;ph;o,qu3;an,mC;!i,m6V;d,ffFns,rCs4;a7JemDmai7QoCry;me,ni1H;i9Dy;!e73rC;ey,y;cKdBkImHrEsDvi2yC;dBs1;on,p2;ed,oDrCv67;e6Qod;d,s61;al,es5Wis1;a,e,oCub;b,v;ob,qu13;aTbNchiMgLke53lija,nuKonut,rIsEtCv0;ai,suC;ki;aDha0i8XmaCsac;el,il;ac,iaC;h,s;a,vinCw3;!g;k,nngu6X;nac1Xor;ka;ai,rahC;im;aReLoIuCyd6;beAgGmFsC;eyDsC;a3e3;in,n;ber5W;h,o;m2raDsse3wC;a5Pie;c49t1K;a0Qct3XiGnDrC;beAman08;dr7VrC;iCy2N;!k,q1R;n0Tt3S;bKlJmza,nIo,rEsDyC;a5KdB;an,s0;lEo67r2IuCv9;hi5Hki,tC;a,o;an,ey;k,s;!im;ib;a08e00iUlenToQrMuCyorgy;iHnFsC;!taC;f,vC;!e,o;n6tC;er,h2;do,lC;herDlC;auCerQ;me;aEegCov2;!g,orC;!io,y;dy,h7C;dfr9nza3XrDttfC;ri6C;an,d47;!n;acoGlEno,oCuseppe;rgiCvan6O;!o,s;be6Ies,lC;es;mo;oFrC;aDha4HrCt;it,y;ld,rd8;ffErgC;!e7iCy;!os;!r9;bElBrCv3;eCla1Nr4Hth,y;th;e,rC;e3YielC;!i4;aXeSiQlOorrest,rCyod2E;aHedFiC;edDtC;s,z;ri18;!d42eri11riC;ck,k;nCs2;cEkC;ie,lC;in,yn;esLisC;!co,z3M;etch2oC;ri0yd;d5lConn;ip;deriFliEng,rC;dinaCg4nan0B;nd8;pe,x;co;bCdi,hd;iEriC;ce,zC;io;an,en,o;benez2dZfrYit0lTmMnJo3rFsteb0th0ugenEvCymBzra;an,eCge4D;ns,re3K;!e;gi,iDnCrol,v3w3;est8ie,st;cCk;!h,k;o0DriCzo;co,qC;ue;aHerGiDmC;aGe3A;lCrh0;!iC;a10o,s;s1y;nu5;beAd1iEliDm2t1viCwood;n,s;ot28s;!as,j5Hot,sC;ha;a3en;!dGg6mFoDua2QwC;a2Pin;arC;do;oZuZ;ie;a04eTiOmitrNoFrag0uEwDylC;an,l0;ay3Hig4D;a3Gdl9nc0st3;minFnDri0ugCvydGy2S;!lF;!a36nCov0;e1Eie,y;go,iDykC;as;cCk;!k;i,y;armuFetDll1mitri7neCon,rk;sh;er,m6riC;ch;id;andLepak,j0lbeAmetri4nIon,rGsEvDwCxt2;ay30ey;en,in;hawn,moC;nd;ek,riC;ck;is,nC;is,y;rt;re;an,le,mKnIrEvC;e,iC;!d;en,iEne0PrCyl;eCin,yl;l45n;n,o,us;!iCny;el,lo;iCon;an,en,on;a0Fe0Ch03iar0lRoJrFuDyrC;il,us;rtC;!is;aEistC;iaCob12;no;ig;dy,lInErC;ey,neliCy;s,us;nEor,rDstaC;nt3;ad;or;by,e,in,l3t1;aHeEiCyde;fCnt,ve;fo0Xt1;menDt4;us;s,t;rFuDyC;!t1;dCs;e,io;enC;ce;aHeGrisC;!toC;phCs;!eC;!r;st2t;d,rCs;b5leC;s,y;cDdrCs6;ic;il;lHmFrC;ey,lDroCy;ll;!o7t1;er1iC;lo;!eb,v3;a09eZiVjorn,laUoSrEuCyr1;ddy,rtKst2;er;aKeFiEuDyC;an,ce,on;ce,no;an,ce;nDtC;!t;dDtC;!on;an,on;dFnC;dDisC;lav;en,on;!foOl9y;bby,gd0rCyd;is;i0Lke;bElDshC;al;al,lL;ek;nIrCshoi;at,nEtC;!raC;m,nd;aDhaCie;rd;rd8;!iDjam3nCs1;ie,y;to;kaMlazs,nHrC;n9rDtC;!holomew;eCy;tt;ey;dCeD;ar,iC;le;ar1Nb1Dd16fon15gust3hm12i0Zja0Yl0Bm07nTputsiSrGsaFugustEveDyCziz;a0kh0;ry;o,us;hi;aMchiKiJjun,mHnEon,tCy0;em,hCie,ur8;ur;aDoC;!ld;ud,v;aCin;an,nd8;!el,ki;baCe;ld;ta;aq;aMdHgel8tCw6;hoFoC;iDnC;!i8y;ne;ny;er7rCy;eDzC;ej;!as,i,j,s,w;!s;s,tolC;iCy;!y;ar,iEmaCos;nu5r;el;ne,r,t;aVbSdBeJfHiGl01onFphonsEt1vC;aPin;on;e,o;so,zo;!sR;!onZrC;ed;c,jaHksFssaHxC;!andC;er,rC;e,os,u;andCei;ar,er,r;ndC;ro;en;eDrecC;ht;rt8;dd3in,n,sC;taC;ir;ni;dDm6;ar;an,en;ad,eC;d,t;in;so;aGi,olErDvC;ik;ian8;f8ph;!o;mCn;!a;dGeFraDuC;!bakr,lfazl;hCm;am;!l;allFel,oulaye,ulC;!lDrahm0;an;ah,o;ah;av,on",Uncountable:"true¦0:2E;1:2L;2:33;a2Ub2Lc29d22e1Rf1Ng1Eh16i11j0Yk0Wl0Rm0Hn0Do0Cp03rZsLt9uran2Jv7w3you gu0E;a5his17i4oo3;d,l;ldlife,ne;rm8t1;apor,ernacul29i3;neg28ol1Otae;eDhBiAo8r4un3yranny;a,gst1B;aff2Oea1Ko4ue nor3;th;o08u3;bleshoot2Ose1Tt;night,othpas1Vwn3;foEsfoE;me off,n;er3und1;e,mod2S;a,nnis;aDcCeBhAi9ki8o7p6t4u3weepstak0;g1Unshi2Hshi;ati08e3;am,el;ace2Keci0;ap,cc1meth2C;n,ttl0;lk;eep,ingl0or1C;lf,na1Gri0;ene1Kisso1C;d0Wfe2l4nd,t3;i0Iurn;m1Ut;abi0e4ic3;e,ke15;c3i01laxa11search;ogni10rea10;a9e8hys7luto,o5re3ut2;amble,mis0s3ten20;en1Zs0L;l3rk;i28l0EyH; 16i28;a24tr0F;nt3ti0M;i0s;bstetri24vercrowd1Qxyg09;a5e4owada3utella;ys;ptu1Ows;il poliZtional securi2;aAe8o5u3;m3s1H;ps;n3o1K;ey,o3;gamy;a3cha0Elancholy,rchandi1Htallurgy;sl0t;chine3g1Aj1Hrs,thema1Q; learn1Cry;aught1e6i5ogi4u3;ck,g12;c,s1M;ce,ghtn18nguis1LteratWv1;ath1isVss;ara0EindergartPn3;icke0Aowled0Y;e3upit1;a3llyfiGwel0G;ns;ce,gnor6mp5n3;forma00ter3;net,sta07;atiSort3rov;an18;a7e6isto09o3ung1;ckey,mework,ne4o3rseradi8spitali2use arrest;ky;s2y;adquarteXre;ir,libut,ppiHs3;hi3te;sh;ene8l6o5r3um,ymnas11;a3eZ;niUss;lf,re;ut3yce0F;en; 3ti0W;edit0Hpo3;ol;aNicFlour,o4urnit3;ure;od,rgive3uri1wl;ness;arCcono0LducaBlectr9n7quip8thi0Pvery6x3;ist4per3;ti0B;en0J;body,o08th07;joy3tertain3;ment;ici2o3;ni0H;tiS;nings,th;emi02i6o4raugh3ynas2;ts;pe,wnstai3;rs;abet0ce,s3;honZrepu3;te;aDelciChAivi07l8o3urrency;al,ld w6mmenta5n3ral,ttIuscoB;fusiHt 3;ed;ry;ar;assi01oth0;es;aos,e3;eMwK;us;d,rO;a8i6lood,owlHread5u3;ntGtt1;er;!th;lliarJs3;on;g3ss;ga3;ge;cKdviJeroGirFmBn6ppeal court,r4spi3thleL;rin;ithmet3sen3;ic;i6y3;o4th3;ing;ne;se;en5n3;es2;ty;ds;craft;bi8d3nau7;yna3;mi6;ce;id,ous3;ti3;cs",Infinitive:"true¦0:9G;1:9T;2:AD;3:90;4:9Z;5:84;6:AH;7:A9;8:92;9:A0;A:AG;B:AI;C:9V;D:8R;E:8O;F:97;G:6H;H:7D;a94b8Hc7Jd68e4Zf4Mg4Gh4Ai3Qj3Nk3Kl3Bm34nou48o2Vp2Equ2Dr1Es0CtZuTvRwI;aOeNiLors5rI;eJiI;ng,te;ak,st3;d5e8TthI;draw,er;a2d,ep;i2ke,nIrn;d1t;aIie;liADniAry;nJpI;ho8Llift;cov1dJear8Hfound8DlIplug,rav82tie,ve94;eaAo3X;erIo;cut,go,staAFvalA3w2G;aSeQhNoMrIu73;aIe72;ffi3Smp3nsI;aBfo7CpI;i8oD;pp3ugh5;aJiJrIwaD;eat5i2;nk;aImA0;ch,se;ck3ilor,keImp1r8L;! paD;a0Ic0He0Fh0Bi0Al08mugg3n07o05p02qu01tUuLwI;aJeeIim;p,t5;ll7Wy;bNccMffLggeCmmKppJrI;mouFpa6Zvi2;o0re6Y;ari0on;er,i4;e7Numb;li9KmJsiIveD;de,st;er9it;aMe8MiKrI;ang3eIi2;ng27w;fIng;f5le;b,gg1rI;t3ve;a4AiA;a4UeJit,l7DoI;il,of;ak,nd;lIot7Kw;icEve;atGeak,i0O;aIi6;m,y;ft,ng,t;aKi6CoJriIun;nk,v6Q;ot,rt5;ke,rp5tt1;eIll,nd,que8Gv1w;!k,m;aven9ul8W;dd5tis1Iy;a0FeKiJoI;am,t,ut;d,p5;a0Ab08c06d05f01group,hea00iZjoi4lXmWnVpTq3MsOtMup,vI;amp,eJiIo3B;sEve;l,rI;e,t;i8rI;ie2ofE;eLiKpo8PtIurfa4;o24rI;aHiBuctu8;de,gn,st;mb3nt;el,hra0lIreseF;a4e71;d1ew,o07;aHe3Fo2;a7eFiIo6Jy;e2nq41ve;mbur0nf38;r0t;inKleBocus,rJuI;el,rbiA;aBeA;an4e;aBu4;ei2k8Bla43oIyc3;gni39nci3up,v1;oot,uI;ff;ct,d,liIp;se,ze;tt3viA;aAenGit,o7;aWerUinpoiFlumm1LoTrLuI;b47ke,niArIt;poDsuI;aFe;eMoI;cKd,fe4XhibEmo7noJpo0sp1tru6vI;e,i6o5L;un4;la3Nu8;aGclu6dJf1occupy,sup0JvI;a6BeF;etermi4TiB;aGllu7rtr5Ksse4Q;cei2fo4NiAmea7plex,sIva6;eve8iCua6;mp1rItrol,ve;a6It6E;bOccuNmEpMutLverIwe;l07sJtu6Yu0wI;helm;ee,h1F;gr5Cnu2Cpa4;era7i4Ipo0;py,r;ey,seItaH;r2ss;aMe0ViJoIultiply;leCu6Pw;micJnIspla4;ce,g3us;!k;iIke,na9;m,ntaH;aPeLiIo0u3N;ke,ng1quIv5;eIi6S;fy;aKnIss5;d,gI;th5;rn,ve;ng2Gu1N;eep,idnJnI;e4Cow;ap;oHuI;gg3xtaI;po0;gno8mVnIrk;cTdRfQgeChPitia7ju8q1CsNtKun6EvI;a6eIo11;nt,rt,st;erJimi6BoxiPrI;odu4u6;aBn,pr03ru6C;iCpi8tIu8;all,il,ruB;abEibE;eCo3Eu0;iIul9;ca7;i7lu6;b5Xmer0pI;aLer4Uin9ly,oJrI;e3Ais6Bo2;rt,se,veI;riA;le,rt;aLeKiIoiCuD;de,jaInd1;ck;ar,iT;mp1ng,pp5raIve;ng5Mss;ath1et,iMle27oLrI;aJeIow;et;b,pp3ze;!ve5A;gg3ve;aTer45i5RlSorMrJuI;lf4Cndrai0r48;eJiIolic;ght5;e0Qsh5;b3XeLfeEgJsI;a3Dee;eIi2;!t;clo0go,shIwa4Z;ad3F;att1ee,i36;lt1st5;a0OdEl0Mm0FnXquip,rWsVtGvTxI;aRcPeDhOiNpJtIu6;ing0Yol;eKi8lIo0un9;aHoI;it,re;ct,di7l;st,t;a3oDu3B;e30lI;a10u6;lt,mi28;alua7oI;ke,l2;chew,pou0tab19;a0u4U;aYcVdTfSgQhan4joy,lPqOrNsuMtKvI;e0YisI;a9i50;er,i4rI;aHenGuC;e,re;iGol0F;ui8;ar9iC;a9eIra2ulf;nd1;or4;ang1oIu8;r0w;irc3lo0ou0ErJuI;mb1;oaGy4D;b3ct;bKer9pI;hasiIow1;ze;aKody,rI;a4oiI;d1l;lm,rk;ap0eBuI;ci40de;rIt;ma0Rn;a0Re04iKo,rIwind3;aw,ed9oI;wn;agno0e,ff1g,mi2Kne,sLvI;eIul9;rIst;ge,t;aWbVcQlod9mant3pNru3TsMtI;iIoDu37;lJngI;uiA;!l;ol2ua6;eJlIo0ro2;a4ea0;n0r0;a2Xe36lKoIu0S;uIv1;ra9;aIo0;im;a3Kur0;b3rm;af5b01cVduBep5fUliTmQnOpMrLsiCtaGvI;eIol2;lop;ch;a20i2;aDiBloIoD;re,y;oIy;te,un4;eJoI;liA;an;mEv1;a4i0Ao06raud,y;ei2iMla8oKrI;ee,yI;!pt;de,mIup3;missi34po0;de,ma7ph1;aJrief,uI;g,nk;rk;mp5rk5uF;a0Dea0h0Ai09l08oKrIurta1G;a2ea7ipp3uI;mb3;ales4e04habEinci6ll03m00nIrro6;cXdUfQju8no7qu1sLtKvI;eIin4;ne,r9y;aHin2Bribu7;er2iLoli2Epi8tJuI;lt,me;itu7raH;in;d1st;eKiJoIroFu0;rm;de,gu8rm;ss;eJoI;ne;mn,n0;eIlu6ur;al,i2;buCe,men4pI;eIi3ly;l,te;eBi6u6;r4xiC;ean0iT;rcumveFte;eJirp,oI;o0p;riAw;ncIre5t1ulk;el;a02eSi6lQoPrKuI;iXrIy;st,y;aLeaKiJoad5;en;ng;stfeLtX;ke;il,l11mba0WrrMth1;eIow;ed;!coQfrie1LgPhMliLqueaKstJtrIwild1;ay;ow;th;e2tt3;a2eJoI;ld;ad;!in,ui3;me;bysEckfi8ff3tI;he;b15c0Rd0Iff0Ggree,l0Cm09n03ppZrXsQttOuMvJwaE;it;eDoI;id;rt;gIto0X;meF;aIeCraB;ch,in;pi8sJtoI;niA;aKeIi04u8;mb3rt,ss;le;il;re;g0Hi0ou0rI;an9i2;eaKly,oiFrI;ai0o2;nt;r,se;aMi0GnJtI;icipa7;eJoIul;un4y;al;ly0;aJu0;se;lga08ze;iKlI;e9oIu6;t,w;gn;ix,oI;rd;a03jNmiKoJsoI;rb;pt,rn;niIt;st1;er;ouJuC;st;rn;cLhie2knowled9quiItiva7;es4re;ce;ge;eQliOoKrJusI;e,tom;ue;mIst;moJpI;any,liA;da7;ma7;te;pt;andPduBet,i6oKsI;coKol2;ve;liArt,uI;nd;sh;de;ct;on",Person:"true¦0:1Q;a29b1Zc1Md1Ee18f15g13h0Ri0Qj0Nk0Jl0Gm09n06o05p00rPsItCusain bolt,v9w4xzibit,y1;anni,oko on2uji,v1;an,es;en,o;a3ednesday adams,i2o1;lfram,o0Q;ll ferrell,z khalifa;lt disn1Qr1;hol,r0G;a2i1oltai06;n dies0Zrginia wo17;lentino rossi,n goG;a4h3i2ripp,u1yra banks;lZpac shakur;ger woods,mba07;eresa may,or;kashi,t1ylor;um,ya1B;a5carlett johanss0h4i3lobodan milosevic,no2ocr1Lpider1uperm0Fwami; m0Em0E;op dogg,w whi1H;egfried,nbad;akespeaTerlock holm1Sia labeouf;ddam hussa16nt1;a cla11ig9;aAe6i5o3u1za;mi,n dmc,paul,sh limbau1;gh;bin hood,d stew16nald1thko;in0Mo;han0Yngo starr,valdo;ese witherspo0i1mbrandt;ll2nh1;old;ey,y;chmaninoff,ffi,iJshid,y roma1H;a4e3i2la16o1uff daddy;cahont0Ie;lar,p19;le,rZ;lm17ris hilt0;leg,prah winfr0Sra;a2e1iles cra1Bostradam0J; yo,l5tt06wmQ;pole0s;a5e4i2o1ubar03;by,lie5net,rriss0N;randa ju1tt romn0M;ly;rl0GssiaB;cklemo1rkov,s0ta hari,ya angelou;re;ady gaga,e1ibera0Pu;bron jam0Xch wale1e;sa;anye west,e3i1obe bryant;d cudi,efer suther1;la0P;ats,sha;a2effers0fk,k rowling,rr tolki1;en;ck the ripp0Mwaharlal nehru,y z;liTnez,ron m7;a7e5i3u1;lk hog5mphrey1sa01;! bog05;l1tl0H;de; m1dwig,nry 4;an;ile selassFlle ber4m3rrison1;! 1;ford;id,mo09;ry;ast0iannis,o1;odwPtye;ergus0lorence nightinga08r1;an1ederic chopN;s,z;ff5m2nya,ustaXzeki1;el;eril lagasse,i1;le zatop1nem;ek;ie;a6e4i2octor w1rake;ho;ck w1ego maradoC;olf;g1mi lovaOnzel washingt0;as;l1nHrth vadR;ai lNt0;a8h5lint0o1thulhu;n1olio;an,fuci1;us;on;aucKop2ristian baMy1;na;in;millo,ptain beefhe4r1;dinal wols2son1;! palmF;ey;art;a8e5hatt,i3oHro1;ck,n1;te;ll g1ng crosby;atB;ck,nazir bhut2rtil,yon1;ce;to;nksy,rack ob1;ama;l 6r3shton kutch2vril lavig8yn ra1;nd;er;chimed2istot1;le;es;capo2paci1;no;ne",Adjective:"true¦0:AI;1:BS;2:BI;3:BA;4:A8;5:84;6:AV;7:AN;8:AF;9:7H;A:BQ;B:AY;C:BC;D:BH;E:9Y;aA2b9Ec8Fd7We79f6Ng6Eh61i4Xj4Wk4Tl4Im41n3Po36p2Oquart7Pr2Ds1Dt14uSvOwFye29;aMeKhIiHoF;man5oFrth7G;dADzy;despreB1n w97s86;acked1UoleF;!sa6;ather1PeFll o70ste1D;!k5;nt1Ist6Ate4;aHeGiFola5T;bBUce versa,gi3Lle;ng67rsa5R;ca1gBSluAV;lt0PnLpHrGsFttermoBL;ef9Ku3;b96ge1; Hb32pGsFtiAH;ca6ide d4R;er,i85;f52to da2;a0Fbeco0Hc0Bd04e02f01gu1XheaBGiXkn4OmUnTopp06pRrNsJtHus0wF;aFiel3K;nt0rra0P;app0eXoF;ld,uS;eHi37o5ApGuF;perv06spec39;e1ok9O;en,ttl0;eFu5;cogn06gul2RlGqu84sF;erv0olv0;at0en33;aFrecede0E;id,rallel0;am0otic0;aFet;rri0tF;ch0;nFq26vers3;sur0terFv7U;eFrupt0;st0;air,inish0orese98;mploy0n7Ov97xpF;ect0lain0;eHisFocume01ue;clFput0;os0;cid0rF;!a8Scov9ha8Jlyi8nea8Gprivileg0sMwF;aFei9I;t9y;hGircumcFonvin2U;is0;aFeck0;lleng0rt0;b20ppea85ssuGttend0uthorF;iz0;mi8;i4Ara;aLeIhoHip 25oGrF;anspare1encha1i2;geth9leADp notch,rpB;rny,ugh6H;ena8DmpGrFs6U;r49tia4;eCo8P;leFst4M;nt0;a0Dc09e07h06i04ki03l01mug,nobbi4XoVpRqueami4XtKuFymb94;bHccinAi generis,pFr5;erFre7N;! dup9b,vi70;du0li7Lp6IsFurb7J;eq9Atanda9X;aKeJi16o2QrGubboFy4Q;rn;aightFin5GungS; fFfF;or7V;adfa9Pri6;lwa6Ftu82;arHeGir6NlendBot Fry;on;c3Qe1S;k5se; call0lImb9phistic16rHuFviV;ndFth1B;proof;dBry;dFub6; o2A;e60ipF;pe4shod;ll0n d7R;g2HnF;ceEg6ist9;am3Se9;co1Zem5lfFn6Are7; suf4Xi43;aGholFient3A;ar5;rlFt4A;et;cr0me,tisfac7F;aOeIheumatoBiGoF;bu8Ztt7Gy3;ghtFv3; 1Sf6X;cJdu8PlInown0pro69sGtF;ard0;is47oF;lu2na1;e1Suc45;alcit8Xe1ondi2;bBci3mpa1;aSePicayu7laOoNrGuF;bl7Tnjabi;eKiIoF;b7VfGmi49pFxi2M;er,ort81;a7uD;maFor,sti7va2;!ry;ciDexis0Ima2CpaB;in55puli8G;cBid;ac2Ynt 3IrFti2;ma40tFv7W;!i3Z;i2YrFss7R;anoBtF; 5XiF;al,s5V;bSffQkPld OnMrLth9utKverF;!aIbMdHhGni75seas,t,wF;ei74rou74;a63e7A;ue;ll;do1Ger,si6A;d3Qg2Aotu5Z; bFbFe on o7g3Uli7;oa80;fashion0school;!ay; gua7XbFha5Uli7;eat;eHligGsF;ce7er0So1C;at0;diFse;a1e1;aOeNiMoGuF;anc0de; moEnHrthFt6V;!eFwe7L;a7Krn;chaGdescri7Iprof30sF;top;la1;ght5;arby,cessa4ighbor5wlyw0xt;k0usiaFv3;ti8;aQeNiLoHuF;dIltiF;facet0p6;deHlGnFot,rbBst;ochro4Xth5;dy;rn,st;ddle ag0nF;dbloZi,or;ag9diocEga,naGrFtropolit4Q;e,ry;ci8;cIgenta,inHj0Fkeshift,mmGnFri4Oscu61ver18;da5Dy;ali4Lo4U;!stream;abEho;aOeLiIoFumberi8;ngFuti1R;stan3RtF;erm,i4H;ghtGteraF;l,ry,te;heart0wei5O;ft JgFss9th3;al,eFi0M;nda4;nguBps0te5;apGind5noF;wi8;ut;ad0itte4uniW;ce co0Hgno6Mll0Cm04nHpso 2UrF;a2releF;va1; ZaYcoWdReQfOgrNhibi4Ri05nMoLsHtFvalu5M;aAeF;nDrdepe2K;a7iGolFuboI;ub6ve1;de,gF;nifica1;rdi5N;a2er;own;eriIiLluenVrF;ar0eq5H;pt,rt;eHiGoFul1O;or;e,reA;fiFpe26termi5E;ni2;mpFnsideCrreA;le2;ccuCdeq5Ene,ppr4J;fFsitu,vitro;ro1;mJpF;arHeGl15oFrop9;li2r11;n2LrfeA;ti3;aGeFi18;d4BnD;tuE;egGiF;c0YteC;al,iF;tiF;ma2;ld;aOelNiLoFuma7;a4meInHrrGsFur5;ti6;if4E;e58o3U; ma3GsF;ick;ghfalut2HspF;an49;li00pf33;i4llow0ndGrdFtM; 05coEworki8;sy,y;aLener44iga3Blob3oKrGuF;il1Nng ho;aFea1Fizzl0;cGtF;ef2Vis;ef2U;ld3Aod;iFuc2D;nf2R;aVeSiQlOoJrF;aGeFil5ug3;q43tf2O;gFnt3S;i6ra1;lk13oHrF; keeps,eFge0Vm9tu41;g0Ei2Ds3R;liF;sh;ag4Mowe4uF;e1or45;e4nF;al,i2;d Gmini7rF;ti6ve1;up;bl0lDmIr Fst pac0ux;oGreacF;hi8;ff;ed,ili0R;aXfVlTmQnOqu3rMthere3veryday,xF;aApIquisi2traHuF;be48lF;ta1;!va2L;edRlF;icF;it;eAstF;whi6; Famor0ough,tiE;rou2sui2;erGiF;ne1;ge1;dFe2Aoq34;er5;ficF;ie1;g9sF;t,ygF;oi8;er;aWeMiHoGrFue;ea4owY;ci6mina1ne,r31ti8ubQ;dact2Jfficult,m,sGverF;ge1se;creGePjoi1paCtF;a1inA;et,te; Nadp0WceMfiLgeneCliJmuEpeIreliAsGvoF;id,ut;pFtitu2ul1L;eCoF;nde1;ca2ghF;tf13;a1ni2;as0;facto;i5ngero0I;ar0Ce09h07i06l05oOrIuF;rmudgeon5stoma4teF;sy;ly;aIeHu1EystalF; cleFli7;ar;epy;fFv17z0;ty;erUgTloSmPnGrpoCunterclVveFy;rt;cLdJgr21jIsHtrF;aFi2;dic0Yry;eq1Yta1;oi1ug3;escenFuN;di8;a1QeFiD;it0;atoDmensuCpF;ass1SulF;so4;ni3ss3;e1niza1;ci1J;ockwiD;rcumspeAvil;eFintzy;e4wy;leGrtaF;in;ba2;diac,ef00;a00ePiLliJoGrFuck nak0;and new,isk,on22;gGldface,naF; fi05fi05;us;nd,tF;he;gGpartisFzarE;an;tiF;me;autifOhiNlLnHsFyoN;iWtselF;li8;eGiFt;gn;aFfi03;th;at0oF;v0w;nd;ul;ckwards,rF;e,rT; priori,b13c0Zd0Tf0Ng0Ihe0Hl09mp6nt06pZrTsQttracti0MuLvIwF;aGkF;wa1B;ke,re;ant garGeraF;ge;de;diIsteEtF;heFoimmu7;nt07;re;to4;hGlFtu2;eep;en;bitIchiv3roHtF;ifiFsy;ci3;ga1;ra4;ry;pFt;aHetizi8rF;oprF;ia2;llFre1;ed,i8;ng;iquFsy;at0e;ed;cohKiJkaHl,oGriFterX;ght;ne,of;li7;ne;ke,ve;olF;ic;ad;ain07gressiIi6rF;eeF;ab6;le;ve;fGraB;id;ectGlF;ue1;ioF;na2; JaIeGvF;erD;pt,qF;ua2;ma1;hoc,infinitum;cuCquiGtu3u2;al;esce1;ra2;erSjeAlPoNrKsGuF;nda1;e1olu2trF;aAuD;se;te;eaGuF;pt;st;aFve;rd;aFe;ze;ct;ra1;nt",Pronoun:"true¦elle,h3i2me,she,th0us,we,you;e0ou;e,m,y;!l,t;e,im",Preposition:"true¦aPbMcLdKexcept,fIinGmid,notwithstandiWoDpXqua,sCt7u4v2w0;/o,hereSith0;! whHin,oW;ersus,i0;a,s a vis;n1p0;!on;like,til;h1ill,oward0;!s;an,ereby,r0;ough0u;!oM;ans,ince,o that,uch G;f1n0ut;!to;!f;! 0to;effect,part;or,r0;om;espite,own,u3;hez,irca;ar1e0oBy;sides,tween;ri7;bo8cross,ft7lo6m4propos,round,s1t0;!op;! 0;a whole,long 0;as;id0ong0;!st;ng;er;ut",SportsTeam:"true¦0:18;1:1E;2:1D;3:14;a1Db15c0Sd0Kfc dallas,g0Ihouston 0Hindiana0Gjacksonville jagua0k0El0Am01new UoRpKqueens parkJreal salt lake,sBt6utah jazz,vancouver whitecaps,w4yW;ashington 4h10;natio1Mredski2wizar0W;ampa bay 7e6o4;ronto 4ttenham hotspur;blue ja0Mrapto0;nnessee tita2xasD;buccanee0ra0K;a8eattle 6porting kansas0Wt4; louis 4oke0V;c1Drams;marine0s4;eah13ounH;cramento Rn 4;antonio spu0diego 4francisco gJjose earthquak1;char08paB; ran07;a9h6ittsburgh 5ortland t4;imbe0rail blaze0;pirat1steele0;il4oenix su2;adelphia 4li1;eagl1philNunE;dr1;akland 4klahoma city thunder,rlando magic;athle0Lrai4;de0;england 8orleans 7york 4;g5je3knYme3red bul0Xy4;anke1;ian3;pelica2sain3;patrio3revolut4;ion;anchEeAi4ontreal impact;ami 8lwaukee b7nnesota 4;t5vi4;kings;imberwolv1wi2;rewe0uc0J;dolphi2heat,marli2;mphis grizz4ts;li1;a6eic5os angeles 4;clippe0dodFlaB;esterV; galaxy,ke0;ansas city 4nF;chiefs,roya0D; pace0polis col3;astr05dynamo,rocke3texa2;olden state warrio0reen bay pac4;ke0;allas 8e4i04od6;nver 6troit 4;lio2pisto2ti4;ge0;broncYnugge3;cowbo5maver4;icZ;ys;arEelLhAincinnati 8leveland 6ol4;orado r4umbus crew sc;api7ocki1;brow2cavalie0guar4in4;dia2;bengaVre4;ds;arlotte horAicago 4;b5cubs,fire,wh4;iteB;ea0ulQ;diff4olina panthe0; city;altimore Alackburn rove0oston 6rooklyn 4uffalo bilN;ne3;ts;cel5red4; sox;tics;rs;oriol1rave2;rizona Ast8tlanta 4;brav1falco2h4;awA;ns;es;on villa,r4;os;c6di4;amondbac4;ks;ardi4;na4;ls",Unit:"true¦a07b04cXdWexVfTgRhePinYjoule0BkMlJmDnan08oCp9quart0Bsq ft,t7volts,w6y2ze3°1µ0;g,s;c,f,n;dVear1o0;ttR; 0s 0;old;att,b;erNon0;!ne02;ascals,e1i0;cXnt00;rcent,tJ;hms,unceY;/s,e4i0m²,²,³;/h,cro2l0;e0liK;!²;grLsR;gCtJ;it1u0;menQx;erPreP;b5elvins,ilo1m0notO;/h,ph,²;!byGgrEmCs;ct0rtzL;aJogrC;allonJb0ig3rB;ps;a0emtEl oz,t4;hrenheit,radG;aby9;eci3m1;aratDe1m0oulombD;²,³;lsius,nti0;gr2lit1m0;et0;er8;am7;b1y0;te5;l,ps;c2tt0;os0;econd1;re0;!s","Noun|Gerund":"true¦0:3O;1:3M;2:3N;3:3D;4:32;5:2V;6:3E;7:3K;8:36;9:3J;A:3B;a3Pb37c2Jd27e23f1Vg1Sh1Mi1Ij1Gk1Dl18m13n11o0Wp0Pques0Sr0EsTtNunderMvKwFyDzB;eroi0oB;ni0o3P;aw2eB;ar2l3;aEed4hispe5i5oCrB;ap8est3i1;n0ErB;ki0r31;i1r2s9tc9;isualizi0oB;lunt1Vti0;stan4ta6;aFeDhin6iCraBy8;c6di0i2vel1M;mi0p8;aBs1;c9si0;l6n2s1;aUcReQhOiMkatKl2Wmo6nowJpeItFuCwB;ea5im37;b35f0FrB;fi0vB;e2Mi2J;aAoryt1KrCuB;d2KfS;etc9ugg3;l3n4;bCi0;ebBi0;oar4;gnBnAt1;a3i0;ip8oB;p8rte2u1;a1r27t1;hCo5reBulp1;a2Qe2;edu3oo3;i3yi0;aKeEi4oCuB;li0n2;oBwi0;fi0;aFcEhear7laxi0nDpor1sB;pon4tructB;r2Iu5;de5;or4yc3;di0so2;p8ti0;aFeacek20laEoCrBublis9;a1Teten4in1oces7;iso2siB;tio2;n2yi0;ckaAin1rB;ki0t1O;fEpeDrganiCvB;erco24ula1;si0zi0;ni0ra1;fe5;avi0QeBur7;gotia1twor6;aDeCi2oB;de3nito5;a2dita1e1ssaA;int0XnBrke1;ifUufactu5;aEeaDiBodAyi0;cen7f1mi1stB;e2i0;r2si0;n4ug9;iCnB;ea4it1;c6l3;ogAuB;dAgg3stif12;ci0llust0VmDnBro2;nova1sp0NterBven1;ac1vie02;agi2plo4;aDea1iCoBun1;l4w3;ki0ri0;nd3rB;roWvB;es1;aCene0Lli4rBui4;ee1ie0N;rde2the5;aHeGiDlCorBros1un4;e0Pmat1;ir1oo4;gh1lCnBs9;anZdi0;i0li0;e3nX;r0Zscina1;a1du01nCxB;erci7plo5;chan1di0ginB;ee5;aLeHiGoub1rCum8wB;el3;aDeCiB;bb3n6vi0;a0Qs7;wi0;rTscoDvi0;ba1coZlBvelo8;eCiB;ve5;ga1;nGti0;aVelebUhSlPoDrBur3yc3;aBos7yi0;f1w3;aLdi0lJmFnBo6pi0ve5;dDsCvinB;ci0;trBul1;uc1;muniDpB;lBo7;ai2;ca1;lBo5;ec1;c9ti0;ap8eaCimToBubT;ni0t9;ni0ri0;aBee5;n1t1;ra1;m8rCs1te5;ri0;vi0;aPeNitMlLoGrDuB;dge1il4llBr8;yi0;an4eat9oadB;cas1;di0;a1mEokB;i0kB;ee8;pi0;bi0;es7oa1;c9i0;gin2lonAt1;gi0;bysit1c6ki0tt3;li0;ki0;bando2cGdverti7gi0pproac9rgDssuCtB;trac1;mi0;ui0;hi0;si0;coun1ti0;ti0;ni0;ng",PhrasalVerb:"true¦0:92;1:96;2:8H;3:8V;4:8A;5:83;6:85;7:98;8:90;9:8G;A:8X;B:8R;C:8U;D:8S;E:70;F:97;G:8Y;H:81;I:7H;J:79;a9Fb7Uc6Rd6Le6Jf5Ig50h4Biron0j47k40l3Em31n2Yo2Wp2Cquiet Hr1Xs0KtZuXvacuu6QwNyammerBzK;ero Dip LonK;e0k0;by,ov9up;aQeMhLiKor0Mrit19;mp0n3Fpe0r5s5;ackAeel Di0S;aLiKn33;gh 3Wrd0;n Dr K;do1in,oJ;it 79k5lk Lrm 69sh Kt83v60;aw3do1o7up;aw3in,oC;rgeBsK;e 2herE;a00eYhViRoQrMuKypP;ckErn K;do1in,oJup;aLiKot0y 30;ckl7Zp F;ck HdK;e 5Y;n7Wp 3Es5K;ck MdLe Kghten 6me0p o0Rre0;aw3ba4do1in,up;e Iy 2;by,oG;ink Lrow K;aw3ba4in,up;ba4ov9up;aKe 77ll62;m 2r 5M;ckBke Llk K;ov9shit,u47;aKba4do1in,leave,o4Dup;ba4ft9pa69w3;a0Vc0Te0Mh0Ii0Fl09m08n07o06p01quar5GtQuOwK;earMiK;ngLtch K;aw3ba4o8K; by;cKi6Bm 2ss0;k 64;aReQiPoNrKud35;aigh2Det75iK;ke 7Sng K;al6Yup;p Krm2F;by,in,oG;c3Ln3Lr 2tc4O;p F;c3Jmp0nd LrKveAy 2O;e Ht 2L;ba4do1up;ar3GeNiMlLrKurB;ead0ingBuc5;a49it 6H;c5ll o3Cn 2;ak Fe1Xll0;a3Bber 2rt0und like;ap 5Vow Duggl5;ash 6Noke0;eep NiKow 6;cLp K;o6Dup;e 68;in,oK;ff,v9;de19gn 4NnKt 6Gz5;gKkE; al6Ale0;aMoKu5W;ot Kut0w 7M;aw3ba4f48oC;c2WdeEk6EveA;e Pll1Nnd Orv5tK; Ktl5J;do1foLin,o7upK;!on;ot,r5Z;aw3ba4do1in,o33up;oCto;al66out0rK;ap65ew 6J;ilAv5;aXeUiSoOuK;b 5Yle0n Kstl5;aLba4do1inKo2Ith4Nu5P;!to;c2Xr8w3;ll Mot LpeAuK;g3Ind17;a2Wf3Po7;ar8in,o7up;ng 68p oKs5;ff,p18;aKelAinEnt0;c6Hd K;o4Dup;c27t0;aZeYiWlToQrOsyc35uK;ll Mn5Kt K;aKba4do1in,oJto47up;pa4Dw3;a3Jdo1in,o21to45up;attleBess KiNop 2;ah2Fon;iLp Kr4Zu1Gwer 6N;do1in,o6Nup;nt0;aLuK;gEmp 6;ce u20y 6D;ck Kg0le 4An 6p5B;oJup;el 5NncilE;c53ir 39n0ss MtLy K;ba4oG; Hc2R;aw3ba4in,oJ;pKw4Y;e4Xt D;aLerd0oK;dAt53;il Hrrow H;aTeQiPoLuK;ddl5ll I;c1FnkeyMp 6uthAve K;aKdo1in,o4Lup;l4Nw3; wi4K;ss0x 2;asur5e3SlLss K;a21up;t 6;ke Ln 6rKs2Ax0;k 6ryA;do,fun,oCsure,up;a02eViQoLuK;ck0st I;aNc4Fg MoKse0;k Kse4D;aft9ba4do1forw37in56o0Zu46;in,oJ;d 6;e NghtMnLsKve 00;ten F;e 2k 2; 2e46;ar8do1in;aMt LvelK; oC;do1go,in,o7up;nEve K;in,oK;pKut;en;c5p 2sh LtchBughAy K;do1o59;in4Po7;eMick Lnock K;do1oCup;oCup;eLy K;in,up;l Ip K;aw3ba4do1f04in,oJto,up;aMoLuK;ic5mpE;ke3St H;c43zz 2;a01eWiToPuK;nLrrKsh 6;y 2;keLt K;ar8do1;r H;lKneErse3K;d Ke 2;ba4dKfast,o0Cup;ear,o1;de Lt K;ba4on,up;aw3o7;aKlp0;d Ml Ir Kt 2;fKof;rom;f11in,o03uW;cPm 2nLsh0ve Kz2P;at,it,to;d Lg KkerP;do1in,o2Tup;do1in,oK;ut,v9;k 2;aZeTive Rloss IoMrLunK; f0S;ab hold,in43ow 2U; Kof 2I;aMb1Mit,oLr8th1IuK;nd9;ff,n,v9;bo7ft9hQw3;aw3bKdo1in,oJrise,up,w3;a4ir2H;ar 6ek0t K;aLb1Fdo1in,oKr8up;ff,n,ut,v9;cLhKl2Fr8t,w3;ead;ross;d aKng 2;bo7;a0Ee07iYlUoQrMuK;ck Ke2N;ar8up;eLighten KownBy 2;aw3oG;eKshe27; 2z5;g 2lMol Krk I;aKwi20;bo7r8;d 6low 2;aLeKip0;sh0;g 6ke0mKrKtten H;e F;gRlPnNrLsKzzle0;h F;e Km 2;aw3ba4up;d0isK;h 2;e Kl 1T;aw3fPin,o7;ht ba4ure0;ePnLsK;s 2;cMd K;fKoG;or;e D;d04l 2;cNll Krm0t1G;aLbKdo1in,o09sho0Eth08victim;a4ehi2O;pa0C;e K;do1oGup;at Kdge0nd 12y5;in,o7up;aOi1HoNrK;aLess 6op KuN;aw3b03in,oC;gBwB; Ile0ubl1B;m 2;a0Ah05l02oOrLut K;aw3ba4do1oCup;ackBeep LoKy0;ss Dwd0;by,do1in,o0Uup;me NoLuntK; o2A;k 6l K;do1oG;aRbQforOin,oNtKu0O;hLoKrue;geth9;rough;ff,ut,v9;th,wK;ard;a4y;paKr8w3;rt;eaLose K;in,oCup;n 6r F;aNeLiK;ll0pE;ck Der Kw F;on,up;t 2;lRncel0rOsMtch LveE; in;o1Nup;h Dt K;doubt,oG;ry LvK;e 08;aw3oJ;l Km H;aLba4do1oJup;ff,n,ut;r8w3;a0Ve0MiteAl0Fo04rQuK;bblNckl05il0Dlk 6ndl05rLsKtMy FzzA;t 00;n 0HsK;t D;e I;ov9;anWeaUiLush K;oGup;ghQng K;aNba4do1forMin,oLuK;nd9p;n,ut;th;bo7lKr8w3;ong;teK;n 2;k K;do1in,o7up;ch0;arTg 6iRn5oPrNssMttlLunce Kx D;aw3ba4;e 6; ar8;e H;do1;k Dt 2;e 2;l 6;do1up;d 2;aPeed0oKurt0;cMw K;aw3ba4do1o7up;ck;k K;in,oC;ck0nk0stA; oQaNef 2lt0nd K;do1ov9up;er;up;r Lt K;do1in,oCup;do1o7;ff,nK;to;ck Pil0nMrgLsK;h D;ainBe D;g DkB; on;in,o7;aw3do1in,oCup;ff,ut;ay;ct FdQir0sk MuctionA; oG;ff;ar8o7;ouK;nd; o7;d K;do1oKup;ff,n;wn;o7up;ut",ProperNoun:"true¦aIbDc8dalhousHe7f5gosford,h4iron maiden,kirby,landsdowne,m2nis,r1s0wembF;herwood,paldiB;iel,othwe1;cgi0ercedes,issy;ll;intBudsB;airview,lorence,ra0;mpt9nco;lmo,uro;a1h0;arlt6es5risti;rl0talina;et4i0;ng;arb3e0;et1nt0rke0;ley;on;ie;bid,jax","Person|Place":"true¦a8d6h4jordan,k3orlando,s1vi0;ctor9rgin9;a0ydney;lvador,mara,ntia4;ent,obe;amil0ous0;ton;arw2ie0;go;lexandr1ust0;in;ia",LastName:"true¦0:BR;1:BF;2:B5;3:BH;4:AX;5:9Y;6:B6;7:BK;8:B0;9:AV;A:AL;B:8Q;C:8G;D:7K;E:BM;F:AH;aBDb9Zc8Wd88e81f7Kg6Wh64i60j5Lk4Vl4Dm39n2Wo2Op25quispe,r1Ls0Pt0Ev03wTxSyKzG;aIhGimmerm6A;aGou,u;ng,o;khar5ytsE;aKeun9BiHoGun;koya32shiBU;!lG;diGmaz;rim,z;maGng;da,g52mo83sGzaC;aChiBV;iao,u;aLeJiHoGright,u;jcA5lff,ng;lGmm0nkl0sniewsC;kiB1liams33s3;bGiss,lt0;b,er,st0;a6Vgn0lHtG;anabe,s3;k0sh,tG;e2Non;aLeKiHoGukD;gt,lk5roby5;dHllalGnogr3Kr1Css0val3S;ba,ob1W;al,ov4;lasHsel8W;lJn dIrgBEsHzG;qu7;ilyEqu7siljE;en b6Aijk,yk;enzueAIverde;aPeix1VhKi2j8ka43oJrIsui,uG;om5UrG;c2n0un1;an,emblA7ynisC;dorAMlst3Km4rrAth;atch0i8UoG;mHrG;are84laci79;ps3sG;en,on;hirDkah9Mnaka,te,varA;a06ch01eYhUiRmOoMtIuHvGzabo;en9Jobod3N;ar7bot4lliv2zuC;aIeHoG;i7Bj4AyanAB;ele,in2FpheBvens25;l8rm0;kol5lovy5re7Tsa,to,uG;ng,sa;iGy72;rn5tG;!h;l71mHnGrbu;at9cla9Egh;moBo7M;aIeGimizu;hu,vchG;en8Luk;la,r1G;gu9infe5YmGoh,pulveA7rra5P;jGyG;on5;evi6iltz,miHneid0roed0uGwarz;be3Elz;dHtG;!t,z;!t;ar4Th8ito,ka4OlJnGr4saCto,unde19v4;ch7dHtGz;a5Le,os;b53e16;as,ihDm4Po0Y;aVeSiPoJuHyG;a6oo,u;bio,iz,sG;so,u;bKc8Fdrigue67ge10j9YmJosevelt,sItHux,wG;e,li6;a9Ch;enb4Usi;a54e4L;erts15i93;bei4JcHes,vGzzo;as,e9;ci,hards12;ag2es,iHut0yG;es,nol5N;s,t0;dImHnGsmu97v6C;tan1;ir7os;ic,u;aUeOhMiJoHrGut8;asad,if6Zochazk27;lishc2GpGrti72u10we76;e3Aov51;cHe45nG;as,to;as70hl0;aGillips;k,m,n6I;a3Hde3Wete0Bna,rJtG;ersHrovGters54;!a,ic;!en,on;eGic,kiBss3;i9ra,tz,z;h86k,padopoulIrk0tHvG;ic,l4N;el,te39;os;bMconn2Ag2TlJnei6PrHsbor6XweBzG;dem7Rturk;ella4DtGwe6N;ega,iz;iGof7Hs8I;vGyn1R;ei9;aSri1;aPeNiJoGune50ym2;rHvGwak;ak4Qik5otn66;odahl,r4S;cholsZeHkolGls4Jx3;ic,ov84;ls1miG;!n1;ils3mG;co4Xec;gy,kaGray2sh,var38;jiGmu9shiG;ma;a07c04eZiWoMuHyeG;rs;lJnIrGssoli6S;atGp03r7C;i,ov4;oz,te58;d0l0;h2lOnNo0RrHsGza1A;er,s;aKeJiIoz5risHtG;e56on;!on;!n7K;au,i9no,t5J;!lA;r1Btgome59;i3El0;cracFhhail5kkeHlG;l0os64;ls1;hmeJiIj30lHn3Krci0ssiGyer2N;!er;n0Po;er,j0;dDti;cartHlG;aughl8e2;hy;dQe7Egnu68i0jer3TkPmNnMrItHyG;er,r;ei,ic,su21thews;iHkDquAroqu8tinG;ez,s;a5Xc,nG;!o;ci5Vn;a5UmG;ad5;ar5e6Kin1;rig77s1;aVeOiLoJuHyG;!nch;k4nGo;d,gu;mbarGpe3Fvr4we;di;!nGu,yana2B;coln,dG;b21holm,strom;bedEfeKhIitn0kaHn8rGw35;oy;!j;m11tG;in1on1;bvGvG;re;iGmmy,ng,rs2Qu,voie,ws3;ne,t1F;aZeYh2iWlUnez50oNrJuHvar2woG;k,n;cerGmar68znets5;a,o34;aHem0isGyeziu;h23t3O;m0sni4Fus3KvG;ch4O;bay57ch,rh0Usk16vaIwalGzl5;czGsC;yk;cIlG;!cGen4K;huk;!ev4ic,s;e8uiveG;rt;eff0kGl4mu9nnun1;ucF;ll0nnedy;hn,llKminsCne,pIrHstra3Qto,ur,yGzl5;a,s0;j0Rls22;l2oG;or;oe;aPenOha6im14oHuG;ng,r4;e32hInHrge32u6vG;anD;es,ss3;anHnsG;en,on,t3;nesGs1R;en,s1;kiBnings,s1;cJkob4EnGrv0E;kDsG;en,sG;en0Ion;ks3obs2A;brahimDglesi5Nke5Fl0Qno07oneIshikHto,vanoG;u,v54;awa;scu;aVeOiNjaltal8oIrist50uG;!aGb0ghAynh;m2ng;a6dz4fIjgaa3Hk,lHpUrGwe,x3X;ak1Gvat;mAt;er,fm3WmG;ann;ggiBtchcock;iJmingw4BnHrGss;nand7re9;deGriks1;rs3;kkiHnG;on1;la,n1;dz4g1lvoQmOns0ZqNrMsJuIwHyG;asFes;kiB;g1ng;anHhiG;mo14;i,ov0J;di6p0r10t;ue;alaG;in1;rs1;aVeorgUheorghe,iSjonRoLrJuGw3;errGnnar3Co,staf3Ctierr7zm2;a,eG;ro;ayli6ee2Lg4iffithGub0;!s;lIme0UnHodGrbachE;e,m2;calvAzale0S;dGubE;bGs0E;erg;aj,i;bs3l,mGordaO;en7;iev3U;gnMlJmaIndFo,rGsFuthi0;cGdn0za;ia;ge;eaHlG;agh0i,o;no;e,on;aVerQiLjeldsted,lKoIrHuG;chs,entAji41ll0;eem2iedm2;ntaGrt8urni0wl0;na;emi6orA;lipIsHtzgeraG;ld;ch0h0;ovG;!ic;hatDnanIrG;arGei9;a,i;deY;ov4;b0rre1D;dKinsJriksIsGvaB;cob3GpGtra3D;inoza,osiQ;en,s3;te8;er,is3warG;ds;aXePiNjurhuMoKrisco15uHvorakG;!oT;arte,boHmitru,nn,rGt3C;and,ic;is;g2he0Omingu7nErd1ItG;to;us;aGcki2Hmitr2Ossanayake,x3;s,z; JbnaIlHmirGrvisFvi,w2;!ov4;gado,ic;th;bo0groot,jo6lHsilGvriA;va;a cruz,e3uG;ca;hl,mcevsCnIt2WviG;dGes,s;ov,s3;ielsGku22;!en;ki;a0Be06hRiobQlarkPoIrGunningh1H;awfo0RivGuz;elli;h1lKntJoIrGs2Nx;byn,reG;a,ia;ke,p0;i,rer2K;em2liB;ns;!e;anu;aOeMiu,oIristGu6we;eGiaG;ns1;i,ng,p9uHwGy;!dH;dGng;huJ;!n,onGu6;!g;kJnIpm2ttHudhGv7;ry;erjee,o14;!d,g;ma,raboG;rty;bJl0Cng4rG;eghetHnG;a,y;ti;an,ota1C;cerAlder3mpbeLrIstGvadi0B;iGro;llo;doHl0Er,t0uGvalho;so;so,zo;ll;a0Fe01hYiXlUoNrKuIyG;rLtyG;qi;chan2rG;ke,ns;ank5iem,oGyant;oks,wG;ne;gdan5nIruya,su,uchaHyKziG;c,n5;rd;darGik;enG;ko;ov;aGond15;nco,zG;ev4;ancFshw16;a08oGuiy2;umGwmG;ik;ckRethov1gu,ktPnNrG;gJisInG;ascoGds1;ni;ha;er,mG;anG;!n;gtGit7nP;ss3;asF;hi;er,hG;am;b4ch,ez,hRiley,kk0ldw8nMrIshHtAu0;es;ir;bInHtlGua;ett;es,i0;ieYosa;dGik;a9yoG;padhyG;ay;ra;k,ng;ic;bb0Acos09d07g04kht05lZnPrLsl2tJyG;aHd8;in;la;chis3kiG;ns3;aImstro6sl2;an;ng;ujo,ya;dJgelHsaG;ri;ovG;!a;ersJov,reG;aGjEws;ss1;en;en,on,s3;on;eksejEiyEmeiIvG;ar7es;ez;da;ev;arwHuilG;ar;al;ams,l0;er;ta;as",Ordinal:"true¦eBf7nin5s3t0zeroE;enDhir1we0;lfCn7;d,t3;e0ixt8;cond,vent7;et0th;e6ie7;i2o0;r0urt3;tie4;ft1rst;ight0lev1;e0h,ie1;en0;th",Cardinal:"true¦bEeBf5mEnine7one,s4t0zero;en,h2rDw0;e0o;lve,n5;irt6ousands,ree;even2ix2;i3o0;r1ur0;!t2;ty;ft0ve;e2y;ight0lev1;!e0y;en;illions",Multiple:"true¦b3hundred,m3qu2se1t0;housand,r2;pt1xt1;adr0int0;illion",City:"true¦0:74;1:61;2:6G;3:6J;4:5S;a68b53c4Id48e44f3Wg3Hh39i31j2Wk2Fl23m1Mn1Co19p0Wq0Ur0Os05tRuQvLwDxiBy9z5;a7h5i4Muri4O;a5e5ongsh0;ng3H;greb,nzib5G;ang2e5okoha3Sunfu;katerin3Hrev0;a5n0Q;m5Hn;arsBeAi6roclBu5;h0xi,zh5P;c7n5;d5nipeg,terth4;hoek,s1L;hi5Zkl3A;l63xford;aw;a8e6i5ladivost5Molgogr6L;en3lni6S;ni22r5;o3saill4N;lenc4Wncouv3Sr3ughn;lan bat1Crumqi,trecht;aFbilisi,eEheDiBo9r7u5;l21n63r5;in,ku;i5ondh62;es51poli;kyo,m2Zron1Pulo5;n,uS;an5jua3l2Tmisoa6Bra3;j4Tshui; hag62ssaloni2H;gucigal26hr0l av1U;briz,i6llinn,mpe56ng5rtu,shk2R;i3Esh0;an,chu1n0p2Eyu0;aEeDh8kopje,owe1Gt7u5;ra5zh4X;ba0Ht;aten is55ockholm,rasbou67uttga2V;an8e6i5;jiazhua1llo1m5Xy0;f50n5;ya1zh4H;gh3Kt4Q;att45o1Vv44;cramen16int ClBn5o paulo,ppo3Rrajevo; 7aa,t5;a 5o domin3E;a3fe,m1M;antonio,die3Cfrancisco,j5ped3Nsalvad0J;o5u0;se;em,t lake ci5Fz25;lou58peters24;a9e8i6o5;me,t59;ga,o5yadh;! de janei3F;cife,ims,nn3Jykjavik;b4Sip4lei2Inc2Pwalpindi;ingdao,u5;ez2i0Q;aFeEhDiCo9r7u6yong5;ya1;eb59ya1;a5etor3M;g52to;rt5zn0; 5la4Co;au prin0Melizabe24sa03;ls3Prae5Atts26;iladelph3Gnom pe1Aoenix;ki1tah tik3E;dua,lerYnaji,r4Ot5;na,r32;ak44des0Km1Mr6s5ttawa;a3Vlo;an,d06;a7ew5ing2Fovosibir1Jyc; 5cast36;del24orlea44taip14;g8iro4Wn5pl2Wshv33v0;ch6ji1t5;es,o1;a1o1;a6o5p4;ya;no,sa0W;aEeCi9o6u5;mb2Ani26sc3Y;gadishu,nt6s5;c13ul;evideo,pelli1Rre2Z;ami,l6n14s5;kolc,sissauga;an,waukee;cca,d5lbour2Mmph41ndo1Cssi3;an,ell2Xi3;cau,drAkass2Sl9n8r5shh4A;aca6ib5rakesh,se2L;or;i1Sy;a4EchFdal0Zi47;mo;id;aDeAi8o6u5vSy2;anMckn0Odhia3;n5s angel26;d2g bea1N;brev2Be3Lma5nz,sb2verpo28;!ss27; ma39i5;c5pzig;est16; p6g5ho2Wn0Cusan24;os;az,la33;aHharFiClaipeBo9rak0Du7y5;iv,o5;to;ala lump4n5;mi1sh0;hi0Hlka2Xpavog4si5wlo2;ce;da;ev,n5rkuk;gst2sha5;sa;k5toum;iv;bHdu3llakuric0Qmpa3Fn6ohsiu1ra5un1Iwaguc0Q;c0Pj;d5o,p4;ah1Ty;a7e6i5ohannesV;l1Vn0;dd36rusalem;ip4k5;ar2H;bad0mph1OnArkutUs7taXz5;mir,tapala5;pa;fah0l6tanb5;ul;am2Zi2H;che2d5;ianap2Mo20;aAe7o5yder2W; chi mi5ms,nolulu;nh;f6lsin5rakli2;ki;ei;ifa,lifax,mCn5rb1Dva3;g8nov01oi;aFdanEenDhCiPlasgBo9raz,u5;a5jr23;dal6ng5yaquil;zh1J;aja2Oupe;ld coa1Bthen5;bu2S;ow;ent;e0Uoa;sk;lw7n5za;dhi5gt1E;nag0U;ay;aisal29es,o8r6ukuya5;ma;ankfu5esno;rt;rt5sh0; wor6ale5;za;th;d5indhov0Pl paso;in5mont2;bur5;gh;aBe8ha0Xisp4o7resd0Lu5;b5esseldorf,nkirk,rb0shanbe;ai,l0I;ha,nggu0rtmu13;hradSl6nv5troit;er;hi;donghIe6k09l5masc1Zr es sala1KugavpiY;i0lU;gu,je2;aJebu,hAleve0Vo5raio02uriti1Q;lo7n6penhag0Ar5;do1Ok;akKst0V;gUm5;bo;aBen8i6ongqi1ristchur5;ch;ang m7ca5ttago1;go;g6n5;ai;du,zho1;ng5ttogr14;ch8sha,zh07;gliari,i9lga8mayenJn6pe town,r5tanO;acCdiff;ber1Ac5;un;ry;ro;aWeNhKirmingh0WoJr9u5;chareTdapeTenos air7r5s0tu0;g5sa;as;es;a9is6usse5;ls;ba6t5;ol;ne;sil8tisla7zzav5;il5;le;va;ia;goZst2;op6ubaneshw5;ar;al;iCl9ng8r5;g6l5n;in;en;aluru,hazi;fa6grade,o horizon5;te;st;ji1rut;ghd0BkFn9ot8r7s6yan n4;ur;el,r07;celo3i,ranquil09;ou;du1g6ja lu5;ka;alo6k5;ok;re;ng;ers5u;field;a05b02cc01ddis aba00gartaZhmedXizawl,lSmPnHqa00rEsBt7uck5;la5;nd;he7l5;an5;ta;ns;h5unci2;dod,gab5;at;li5;ngt2;on;a8c5kaOtwerp;hora6o3;na;ge;h7p5;ol5;is;eim;aravati,m0s5;terd5;am; 7buquerq6eppo,giers,ma5;ty;ue;basrah al qadim5mawsil al jadid5;ah;ab5;ad;la;ba;ra;idj0u dha5;bi;an;lbo6rh5;us;rg",Region:"true¦0:2O;1:2L;2:2U;3:2F;a2Sb2Fc21d1Wes1Vf1Tg1Oh1Ki1Fj1Bk16l13m0Sn09o07pYqVrSsJtEuBverAw6y4zacatec2W;akut0o0Fu4;cat1k09;a5est 4isconsin,yomi1O;bengal,virgin0;rwick3shington4;! dc;acruz,mont;dmurt0t4;ah,tar4; 2Pa12;a6e5laxca1Vripu21u4;scaEva;langa2nnessee,x2J;bas10m4smQtar29;aulip2Hil nadu;a9elang07i7o5taf16u4ylh1J;ff02rr09s1E;me1Gno1Uuth 4;cZdY;ber0c4kkim,naloa;hu1ily;n5rawak,skatchew1xo4;ny; luis potosi,ta catari2;a4hodeA;j4ngp0C;asth1shahi;ingh29u4;e4intana roo;bec,en6retaro;aAe6rince edward4unjab; i4;sl0G;i,n5r4;ak,nambu0F;a0Rnsylv4;an0;ha0Pra4;!na;axa0Zdisha,h4klaho21ntar4reg7ss0Dx0I;io;aLeEo6u4;evo le4nav0X;on;r4tt18va scot0;f9mandy,th4; 4ampton3;c6d5yo4;rk3;ako1O;aroli2;olk;bras1Nva0Dw4; 6foundland4;! and labrad4;or;brunswick,hamp3jers5mexiTyork4;! state;ey;galPyarit;aAeghala0Mi6o4;nta2r4;dov0elos;ch6dlanDn5ss4zor11;issippi,ouri;as geraPneso18;ig1oac1;dhy12harasht0Gine,lac07ni5r4ssachusetts;anhao,i el,ylG;p4toba;ur;anca3e4incoln3ouisI;e4iR;ds;a6e5h4omi;aka06ul2;dah,lant1ntucky,ra01;bardino,lmyk0ns0Qr4;achay,el0nata0X;alis6har4iangxi;kh4;and;co;daho,llino7n4owa;d5gush4;et0;ia2;is;a6ert5i4un1;dalFm0D;ford3;mp3rya2waii;ansu,eorg0lou7oa,u4;an4izhou,jarat;ajuato,gdo4;ng;cester3;lori4uji1;da;sex;ageUe7o5uran4;go;rs4;et;lawaMrby3;aFeaEh9o4rim08umbr0;ahui7l6nnectic5rsi4ventry;ca;ut;i03orado;la;e5hattisgarh,i4uvash0;apRhuahua;chn5rke4;ss0;ya;ra;lGm4;bridge3peche;a9ihar,r8u4;ck4ryat0;ingham3;shi4;re;emen,itish columb0;h0ja cal8lk7s4v7;hkorto4que;st1;an;ar0;iforn0;ia;dygHguascalientes,lBndhr9r5ss4;am;izo2kans5un4;achal 7;as;na;a 4;pradesh;a6ber5t4;ai;ta;ba5s4;ka;ma;ea",Place:"true¦0:4T;1:4V;2:44;3:4B;4:3I;a4Eb3Gc2Td2Ge26f25g1Vh1Ji1Fk1Cl14m0Vn0No0Jp08r04sTtNuLvJw7y5;a5o0Syz;kut1Bngtze;aDeChitBi9o5upatki,ycom2P;ki26o5;d5l1B;b3Ps5;i4to3Y;c0SllowbroCn5;c2Qgh2;by,chur1P;ed0ntw3Gs22;ke6r3St5;erf1f1; is0Gf3V;auxha3Mirgin is0Jost5;ok;laanbaatar,pto5xb3E;n,wn;a9eotihuac43h7ive49o6ru2Nsarskoe selo,u5;l2Dzigo47;nto,rquay,tt2J;am3e 5orn3E;bronx,hamptons;hiti,j mah0Iu1N;aEcotts bluff,eCfo,herbroQoApring9t7u5yd2F;dbu1Wn5;der03set3B;aff1ock2Nr5;atf1oud;hi37w24;ho,uth5; 1Iam1Zwo3E;a5i2O;f2Tt0;int lawrence riv3Pkhal2D;ayleigh,ed7i5oc1Z;chmo1Eo gran4ver5;be1Dfr09si4; s39cliffe,hi2Y;aCe9h8i5ompeii,utn2;c6ne5tcai2T; 2Pc0G;keri13t0;l,x;k,lh2mbr6n5r2J;n1Hzance;oke;cif38pahanaumokuak30r5;k5then0;si4w1K;ak7r6x5;f1l2X;ange county,d,f1inoco;mTw1G;e8i1Uo5;r5tt2N;th5wi0E; 0Sam19;uschwanste1Pw5; eng6a5h2market,po36;rk;la0P;a8co,e6i5uc;dt1Yll0Z;adow5ko0H;lands;chu picchu,gad2Ridsto1Ql8n7ple6r5;kh2; g1Cw11;hatt2Osf2B;ibu,t0ve1Z;a8e7gw,hr,in5owlOynd02;coln memori5dl2C;al;asi4w3;kefr7mbe1On5s,x;ca2Ig5si05;f1l27t0;ont;azan kreml14e6itchen2Gosrae,rasnoyar5ul;sk;ns0Hs1U;ax,cn,lf1n6ps5st;wiN;d5glew0Lverness;ian27ochina;aDeBi6kg,nd,ov5unti2H;d,enweep;gh6llc5;reL;bu03l5;and5;!s;r5yw0C;ef1tf1;libu24mp6r5stings;f1lem,row;stead,t0;aDodavari,r5uelph;avenAe5imsS;at 8en5; 6f1Fwi5;ch;acr3vall1H;brita0Flak3;hur5;st;ng3y villa0W;airhavHco,ra;aAgli9nf17ppi8u7ver6x5;et1Lf1;glad3t0;rope,st0;ng;nt0;rls1Ls5;t 5;e5si4;nd;aCe9fw,ig8o7ryd6u5xb;mfri3nstab00rh2tt0;en;nca18rcKv19wnt0B;by;n6r5vonpo1D;ry;!h2;nu8r5;l6t5;f1moor;ingt0;be;aLdg,eIgk,hClBo5royd0;l6m5rnwa0B;pt0;c7lingw6osse5;um;ood;he0S;earwat0St;a8el6i5uuk;chen itza,mney ro07natSricahua;m0Zt5;enh2;mor5rlottetPth2;ro;dar 5ntervilA;breaks,faZg5;rove;ld9m8r5versh2;lis6rizo pla5;in;le;bLpbellf1;weQ;aZcn,eNingl01kk,lackLolt0r5uckV;aGiAo5;ckt0ok5wns cany0;lyn,s5;i4to5;ne;de;dge6gh5;am,t0;n6t5;own;or5;th;ceb6m5;lNpt0;rid5;ge;bu5pool,wa8;rn;aconsfEdf1lBr9verly7x5;hi5;ll; hi5;lls;wi5;ck; air,l5;ingh2;am;ie5;ld;ltimore,rnsl6tters5;ea;ey;bLct0driadic,frica,ginJlGmFn9rc8s7tl6yleOzor3;es;!ant8;hcroft,ia; de triomphe,t6;adyr,ca8dov9tarct5;ic5; oce5;an;st5;er;ericas,s;be6dersh5hambra,list0;ot;rt0;cou5;rt;bot7i5;ngd0;on;sf1;ord",Country:"true¦0:38;1:2L;2:3B;a2Xb2Ec22d1Ye1Sf1Mg1Ch1Ai14j12k0Zl0Um0Gn05om2pZqat1KrXsKtCu7v5wal4yemTz3;a25imbabwe;es,lis and futu2Y;a3enezue32ietnam;nuatu,tican city;gTk6nited 4ruXs3zbeE; 2Ca,sr;arab emirat0Kkingdom,states3;! of am2Y;!raiV;a8haCimor les0Co7rinidad 5u3;nis0rk3valu;ey,me2Zs and caic1V;and t3t3;oba1L;go,kel10nga;iw2ji3nz2T;ki2V;aDcotl1eCi9lov8o6pa2Dri lanka,u5w3yr0;az3edAitzerl1;il1;d2riname;lomon1Xmal0uth 3;afr2KkMsud2;ak0en0;erra leoFn3;gapo1Yt maart3;en;negLrb0ychellZ;int 3moa,n marino,udi arab0;hele26luc0mart21;epublic of ir0Eom2Euss0w3;an27;a4eIhilippinUitcairn1Mo3uerto riN;l1rtugF;ki2Dl4nama,pua new0Vra3;gu7;au,esti3;ne;aBe9i7or3;folk1Ith4w3;ay; k3ern mariana1D;or0O;caragua,ger3ue;!ia;p3ther1Aw zeal1;al;mib0u3;ru;a7exi6icro0Bo3yanm06;ldova,n3roc5zambA;a4gol0t3;enegro,serrat;co;cAdagasc01l7r5urit4yot3;te;an0i16;shall0Xtin3;ique;a4div3i,ta;es;wi,ys0;ao,ed02;a6e5i3uxembourg;b3echtenste12thu1G;er0ya;ban0Isotho;os,tv0;azakh1Fe4iriba04o3uwait,yrgyz1F;rXsovo;eling0Knya;a3erG;ma16p2;c7nd6r4s3taly,vory coast;le of m2rael;a3el1;n,q;ia,oJ;el1;aiTon3ungary;dur0Ng kong;aBermany,ha0QibraltAre8u3;a6ern5inea3ya0P;! biss3;au;sey;deloupe,m,tema0Q;e3na0N;ce,nl1;ar;bUmb0;a7i6r3;ance,ench 3;guia0Epoly3;nes0;ji,nl1;lklandUroeU;ast tim7cu6gypt,l salv6ngl1quatorial4ritr5st3thiop0;on0; guin3;ea;ad3;or;enmark,jibou5ominica4r con3;go;!n C;ti;aBentral african Ah8o5roat0u4yprRzech3; 9ia;ba,racao;c4lo3morQngo brazzaville,okGsta r04te de ivoiL;mb0;osE;i3ristmasG;le,na;republic;m3naUpe verde,ymanA;bod0ero3;on;aGeDhut2o9r5u3;lgar0r3;kina faso,ma,undi;azil,itish 3unei;virgin3; is3;lands;liv0nai5snia and herzegoviHtswaHuvet3; isl1;and;re;l3n8rmuG;ar3gium,ize;us;h4ngladesh,rbad3;os;am4ra3;in;as;fghaGlDmBn6r4ustr3zerbaij2;al0ia;genti3men0uba;na;dorra,g5t3;arct7igua and barbu3;da;o3uil3;la;er3;ica;b3ger0;an0;ia;ni3;st2;an",FirstName:"true¦aTblair,cQdOfrancoZgabMhinaLilya,jHkClBm6ni4quinn,re3s0;h0umit,yd;ay,e0iloh;a,lby;g9ne;co,ko0;!s;a1el0ina,org6;!okuhF;ds,naia,r1tt0xiB;i,y;ion,lo;ashawn,eif,uca;a3e1ir0rM;an;lsFn0rry;dall,yat5;i,sD;a0essIie,ude;i1m0;ie,mG;me;ta;rie0y;le;arcy,ev0;an,on;as1h0;arl8eyenne;ey,sidy;drien,kira,l4nd1ubr0vi;ey;i,r0;a,e0;a,y;ex2f1o0;is;ie;ei,is",WeekDay:"true¦fri2mon2s1t0wednesd3;hurs1ues1;aturd1und1;!d0;ay0;!s",Month:"true¦dec0february,july,nov0octo1sept0;em0;ber",Date:"true¦ago,on4som4t1week0yesterd5; end,ends;mr1o0;d2morrow;!w;ed0;ay",Duration:"true¦centurAd8h7m5q4se3w1y0;ear8r8;eek0k7;!end,s;ason,c5;tr,uarter;i0onth3;llisecond2nute2;our1r1;ay0ecade0;!s;ies,y",FemaleName:"true¦0:J7;1:JB;2:IJ;3:IK;4:J1;5:IO;6:JS;7:JO;8:HB;9:JK;A:H4;B:I2;C:IT;D:JH;E:IX;F:BA;G:I4;aGTbFLcDRdD0eBMfB4gADh9Ti9Gj8Dk7Cl5Wm48n3Lo3Hp33qu32r29s15t0Eu0Cv02wVxiTyOzH;aLeIineb,oHsof3;e3Sf3la,ra;h2iKlIna,ynH;ab,ep;da,ma;da,h2iHra;nab;aKeJi0FolB7uIvH;et8onDP;i0na;le0sen3;el,gm3Hn,rGLs8W;aoHme0nyi;m5XyAD;aMendDZhiDGiH;dele9lJnH;if48niHo0;e,f47;a,helmi0lHma;a,ow;ka0nB;aNeKiHusa5;ck84kIl8oleAviH;anFenJ4;ky,toriBK;da,lA8rHs0;a,nHoniH9;a,iFR;leHnesH9;nILrH;i1y;g9rHs6xHA;su5te;aYeUhRiNoLrIuHy2;i,la;acJ3iHu0J;c3na,sH;hFta;nHr0F;iFya;aJffaEOnHs6;a,gtiH;ng;!nFSra;aIeHomasi0;a,l9Oo8Ares1;l3ndolwethu;g9Fo88rIssH;!a,ie;eHi,ri7;sa,za;bOlMmKnIrHs6tia0wa0;a60yn;iHya;a,ka,s6;arFe2iHm77ra;!ka;a,iH;a,t6;at6it6;a0Ecarlett,e0AhWiSkye,neza0oQri,tNuIyH;bIGlvi1;ha,mayIJniAsIzH;an3Net8ie,y;anHi7;!a,e,nH;aCe;aIeH;fan4l5Dphan6E;cI5r5;b3fiAAm0LnHphi1;d2ia,ja,ya;er2lJmon1nIobh8QtH;a,i;dy;lETv3;aMeIirHo0risFDy5;a,lDM;ba,e0i5lJrH;iHr6Jyl;!d8Ifa;ia,lDZ;hd,iMki2nJrIu0w0yH;la,ma,na;i,le9on,ron,yn;aIda,ia,nHon;a,on;!ya;k6mH;!aa;lJrItaye82vH;da,inj;e0ife;en1i0ma;anA9bLd5Oh1SiBkKlJmInd2rHs6vannaC;aCi0;ant6i2;lDOma,ome;ee0in8Tu2;in1ri0;a05eZhXiUoHuthDM;bScRghQl8LnPsJwIxH;anB3ie,y;an,e0;aIeHie,lD;ann7ll1marDGtA;!lHnn1;iHyn;e,nH;a,dF;da,i,na;ayy8G;hel67io;bDRerAyn;a,cIkHmas,nFta,ya;ki,o;h8Xki;ea,iannGMoH;da,n1P;an0bJemFgi0iInHta,y0;a8Bee;han86na;a,eH;cHkaC;a,ca;bi0chIe,i0mo0nHquETy0;di,ia;aERelHiB;!e,le;een4ia0;aPeOhMiLoJrHute6A;iHudenCV;scil3LyamvaB;lHrt3;i0ly;a,paluk;ilome0oebe,ylH;is,lis;ggy,nelope,r5t2;ige,m0VnKo5rvaDMtIulH;a,et8in1;ricHt4T;a,e,ia;do2i07;ctav3dIfD3is6ksa0lHphD3umC5yunbileg;a,ga,iv3;eHvAF;l3t8;aWeUiMoIurHy5;!ay,ul;a,eJor,rIuH;f,r;aCeEma;ll1mi;aNcLhariBQkKlaJna,sHta,vi;anHha;ur;!y;a,iDZki;hoGk9YolH;a,e4P;!mh;hir,lHna,risDEsreE;!a,iDDlBV;asuMdLh3i6Dl5nKomi7rgEVtH;aHhal4;lHs6;i1ya;cy,et8;e9iF0ya;nngu2X;a0Ackenz4e02iMoJrignayani,uriDJyH;a,rH;a,iOlNna,tG;bi0i2llBJnH;a,iH;ca,ka,qD9;a,cUdo4ZkaTlOmi,nMrItzi,yH;ar;aJiIlH;anET;am;!l,nB;dy,eHh,n4;nhGrva;aKdJe0iCUlH;iHy;cent,e;red;!gros;!e5;ae5hH;ae5el3Z;ag5DgNi,lKrH;edi7AiIjem,on,yH;em,l;em,sCG;an4iHliCF;nHsCJ;a,da;!an,han;b09cASd07e,g05ha,i04ja,l02n00rLsoum5YtKuIv84xBKyHz4;bell,ra,soBB;d7rH;a,eE;h8Gild1t4;a,cUgQiKjor4l7Un4s6tJwa,yH;!aHbe6Xja9lAE;m,nBL;a,ha,in1;!aJbCGeIja,lDna,sHt63;!a,ol,sa;!l1D;!h,mInH;!a,e,n1;!awit,i;arJeIie,oHr48ueri8;!t;!ry;et46i3B;el4Xi7Cy;dHon,ue5;akranAy;ak,en,iHlo3S;a,ka,nB;a,re,s4te;daHg4;!l3E;alDd4elHge,isDJon0;ei9in1yn;el,le;a0Ne0CiXoQuLyH;d3la,nH;!a,dIe2OnHsCT;!a,e2N;a,sCR;aD4cJel0Pis1lIna,pHz;e,iA;a,u,wa;iHy;a0Se,ja,l2NnB;is,l1UrItt1LuHvel4;el5is1;aKeIi7na,rH;aADi7;lHn1tA;ei;!in1;aTbb9HdSepa,lNnKsJvIzH;!a,be5Ret8z4;!ia;a,et8;!a,dH;a,sHy;ay,ey,i,y;a,iJja,lH;iHy;aA8e;!aH;!nF;ia,ya;!nH;!a,ne;aPda,e0iNjYla,nMoKsJtHx93y5;iHt4;c3t3;e2PlCO;la,nHra;a,ie,o2;a,or1;a,gh,laH;!ni;!h,nH;a,d2e,n5V;cOdon9DiNkes6mi9Gna,rMtJurIvHxmi,y5;ern1in3;a,e5Aie,yn;as6iIoH;nya,ya;fa,s6;a,isA9;a,la;ey,ie,y;a04eZhXiOlASoNrJyH;lHra;a,ee,ie;istHy6I;a,en,iIyH;!na;!e,n5F;nul,ri,urtnB8;aOerNlB7mJrHzzy;a,stH;en,in;!berlImernH;aq;eHi,y;e,y;a,stE;!na,ra;aHei2ongordzol;dij1w5;el7UiKjsi,lJnIrH;a,i,ri;d2na,za;ey,i,lBLs4y;ra,s6;biAcARdiat7MeBAiSlQmPnyakuma1DrNss6NtKviAyH;!e,lH;a,eH;e,i8T;!a6HeIhHi4TlDri0y;ar8Her8Hie,leErBAy;!lyn8Ori0;a,en,iHl5Xoli0yn;!ma,nFs95;a5il1;ei8Mi,lH;e,ie;a,tl6O;a0AeZiWoOuH;anMdLlHst88;es,iH;a8NeHs8X;!n9tH;!a,te;e5Mi3My;a,iA;!anNcelDdMelGhan7VleLni,sIva0yH;a,ce;eHie;fHlDph7Y;a,in1;en,n1;i7y;!a,e,n45;lHng;!i1DlH;!i1C;anNle0nKrJsH;i8JsH;!e,i8I;i,ri;!a,elGif2CnH;a,et8iHy;!e,f2A;a,eJiInH;a,eIiH;e,n1;!t8;cMda,mi,nIque4YsminFvie2y9zH;min7;a7eIiH;ce,e,n1s;!lHs82t0F;e,le;inIk6HlDquelH;in1yn;da,ta;da,lRmPnOo0rNsIvaHwo0zaro;!a0lu,na;aJiIlaHob89;!n9R;do2;belHdo2;!a,e,l3B;a7Ben1i0ma;di2es,gr72ji;a9elBogH;en1;a,e9iHo0se;a0na;aSeOiJoHus7Kyacin2C;da,ll4rten24snH;a,i9U;lImaH;ri;aIdHlaI;a,egard;ry;ath1BiJlInrietArmi9sH;sa,t1A;en2Uga,mi;di;bi2Fil8MlNnMrJsItHwa,yl8M;i5Tt4;n60ti;iHmo51ri53;etH;!te;aCnaC;a,ey,l4;a02eWiRlPoNrKunJwH;enHyne1R;!dolD;ay,el;acieIetHiselB;a,chE;!la;ld1CogooH;sh;adys,enHor3yn2K;a,da,na;aKgi,lIna,ov8EselHta;a,e,le;da,liH;an;!n0;mLnJorgIrH;ald5Si,m3Etrud7;et8i4X;a,eHna;s29vieve;ma;bIle,mHrnet,yG;al5Si5;iIrielH;a,l1;!ja;aTeQiPlorOoz3rH;anJeIiH;da,eB;da,ja;!cH;esIiHoi0P;n1s66;!ca;a,enc3;en,o0;lIn0rnH;anB;ec3ic3;jr,nArKtHy7;emIiHma,oumaA;ha,ma,n;eh;ah,iBrah,za0;cr4Rd0Re0Qi0Pk0Ol07mXn54rUsOtNuMvHwa;aKelIiH;!e,ta;inFyn;!a;!ngel4V;geni1ni47;h5Yien9ta;mLperanKtH;eIhHrel5;er;l31r7;za;a,eralB;iHma,ne4Lyn;cHka,n;a,ka;aPeNiKmH;aHe21ie,y;!li9nuH;elG;lHn1;e7iHy;a,e,ja;lHrald;da,y;!nue5;aWeUiNlMma,no2oKsJvH;a,iH;na,ra;a,ie;iHuiH;se;a,en,ie,y;a0c3da,e,f,nMsJzaH;!betHveA;e,h;aHe,ka;!beH;th;!a,or;anor,nH;!a,i;!in1na;ate1Rta;leEs6;vi;eIiHna,wi0;e,th;l,n;aYeMh3iLjeneKoH;lor5Vminiq4Ln3FrHtt4;a,eEis,la,othHthy;ea,y;ba;an09naCon9ya;anQbPde,eOiMlJmetr3nHsir5M;a,iH;ce,se;a,iIla,orHphi9;es,is;a,l6F;dHrdH;re;!d5Ena;!b2ForaCraC;a,d2nH;!a,e;hl3i0l0GmNnLphn1rIvi1WyH;le,na;a,by,cIia,lH;a,en1;ey,ie;a,et8iH;!ca,el1Aka,z;arHia;is;a0Re0Nh04i02lUoJristIynH;di,th3;al,i0;lPnMrIurH;tn1D;aJd2OiHn2Ori9;!nH;a,e,n1;!l4;cepci5Cn4sH;tanHuelo;ce,za;eHleE;en,t8;aJeoIotH;il54;!pat2;ir7rJudH;et8iH;a,ne;a,e,iH;ce,sZ;a2er2ndH;i,y;aReNloe,rH;isJyH;stH;al;sy,tH;a1Sen,iHy;an1e,n1;deJlseIrH;!i7yl;a,y;li9;nMrH;isKlImH;ai9;a,eHot8;n1t8;!sa;d2elGtH;al,elG;cIlH;es8i47;el3ilH;e,ia,y;itlYlXmilWndVrMsKtHy5;aIeIhHri0;er1IleErDy;ri0;a38sH;a37ie;a,iOlLmeJolIrH;ie,ol;!e,in1yn;lHn;!a,la;a,eIie,otHy;a,ta;ne,y;na,s1X;a0Ii0I;a,e,l1;isAl4;in,yn;a0Ke02iZlXoUrH;andi7eRiJoIyH;an0nn;nwDoke;an3HdgMgiLtH;n31tH;!aInH;ey,i,y;ny;d,t8;etH;!t7;an0e,nH;da,na;bbi7glarIlo07nH;iAn4;ka;ancHythe;a,he;an1Clja0nHsm3M;iAtH;ou;aWcVlinUniArPssOtJulaCvH;!erlH;ey,y;hJsy,tH;e,iHy7;e,na;!anH;ie,y;!ie;nItHyl;ha,ie;adIiH;ce;et8i9;ay,da;ca,ky;!triH;ce,z;rbJyaH;rmH;aa;a2o2ra;a2Ub2Od25g21i1Sj5l18m0Zn0Boi,r06sWtVuPvOwa,yIzH;ra,u0;aKes6gJlIn,seH;!l;in;un;!nH;a,na;a,i2K;drLguJrIsteH;ja;el3;stH;in1;a,ey,i,y;aahua,he0;hIi2Gja,miAs2DtrH;id;aMlIraqHt21;at;eIi7yH;!n;e,iHy;gh;!nH;ti;iJleIo6piA;ta;en,n1t8;aHelG;!n1J;a01dje5eZgViTjRnKohito,toHya;inet8nH;el5ia;te;!aKeIiHmJ;e,ka;!mHtt7;ar4;!belIliHmU;sa;!l1;a,eliH;ca;ka,sHta;a,sa;elHie;a,iH;a,ca,n1qH;ue;!tH;a,te;!bImHstasiMya;ar3;el;aLberKeliJiHy;e,l3naH;!ta;a,ja;!ly;hGiIl3nB;da;a,ra;le;aWba,ePiMlKthJyH;a,c3sH;a,on,sa;ea;iHys0N;e,s0M;a,cIn1sHza;a,e,ha,on,sa;e,ia,ja;c3is6jaKksaKna,sJxH;aHia;!nd2;ia,saH;nd2;ra;ia;i0nIyH;ah,na;a,is,naCoud;la;c6da,leEmNnLsH;haClH;inHyY;g,n;!h;a,o,slH;ey;ee;en;at6g4nIusH;ti0;es;ie;aWdiTelMrH;eJiH;anMenH;a,e,ne;an0;na;!aLeKiIyH;nn;a,n1;a,e;!ne;!iH;de;e,lDsH;on;yn;!lH;i9yn;ne;aKbIiHrL;!e,gaK;ey,i7y;!e;gaH;il;dKliyJradhIs6;ha;ya;ah;a,ya",Honorific:"true¦director1field marsh2lieutenant1rear0sergeant major,vice0; admir1; gener0;al","Adj|Gerund":"true¦0:3F;1:3H;2:31;3:2X;4:35;5:33;6:3C;7:2Z;8:36;9:29;a33b2Tc2Bd1Te1If19g12h0Zi0Rl0Nm0Gnu0Fo0Ap04rYsKtEuBvAw1Ayiel3;ar6e08;nBpA;l1Rs0B;fol3n1Zsett2;aEeDhrBi4ouc7rAwis0;e0Bif2oub2us0yi1;ea1SiA;l2vi1;l2mp0rr1J;nt1Vxi1;aMcreec7enten2NhLkyrocke0lo0Vmi2oJpHtDuBweA;e0Ul2;pp2ArA;gi1pri5roun3;aBea8iAri2Hun9;mula0r4;gge4rA;t2vi1;ark2eAraw2;e3llb2F;aAot7;ki1ri1;i9oc29;dYtisf6;aEeBive0oAus7;a4l2;assu4defi9fres7ig9juve07mai9s0vAwar3;ea2italiAol1G;si1zi1;gi1ll6mb2vi1;a6eDier23lun1VrAun2C;eBoA;mi5vo1Z;ce3s5vai2;n3rpleA;xi1;ffCpWutBverAwi1;arc7lap04p0Pri3whel8;goi1l6st1J;en3sA;et0;m2Jrtu4;aEeDiCoBuAyst0L;mb2;t1Jvi1;s5tiga0;an1Rl0n3smeri26;dAtu4;de9;aCeaBiAo0U;fesa0Tvi1;di1ni1;c1Fg19s0;llumiGmFnArri0R;cDfurHsCtBviA;go23ti1;e1Oimi21oxica0rig0V;pi4ul0;orpo20r0K;po5;na0;eaBorr02umilA;ia0;li1rtwar8;lFrA;atiDipCoBuelA;i1li1;undbrea10wi1;pi1;f6ng;a4ea8;a3etc7it0lEoCrBulfA;il2;ee1FighXust1L;rAun3;ebo3thco8;aCoA;a0wA;e4i1;mi1tte4;lectrJmHnExA;aCci0hBis0pA;an3lo3;aOila1B;c0spe1A;ab2coura0CdBergi13ga0Clive9ric7s02tA;hral2i0J;ea4u4;barras5er09pA;owe4;if6;aQeIiBrA;if0;sAzz6;aEgDhearCsen0tA;rAur11;ac0es5;te9;us0;ppoin0r8;biliGcDfi9gra3ligh0mBpres5sAvasG;erE;an3ea9orA;ali0L;a6eiBli9rA;ea5;vi1;ta0;maPri1s7un0zz2;aPhMlo5oAripp2ut0;mGnArrespon3;cer9fDspi4tA;inBrA;as0ibu0ol2;ui1;lic0u5;ni1;fDmCpA;eAromi5;l2ti1;an3;or0;aAil2;llenAnAr8;gi1;l8ptAri1;iva0;aff2eGin3lFoDrBuA;d3st2;eathtaAui5;ki1;gg2i2o8ri1unA;ci1;in3;co8wiA;lAtc7;de4;bsorVcOgonMlJmHnno6ppea2rFsA;pi4su4toA;nBun3;di1;is7;hi1;res0;li1;aFu5;si1;ar8lu4;ri1;mi1;iAzi1;zi1;cAhi1;eleDomA;moBpan6;yi1;da0;ra0;ti1;bi1;ng",Comparable:"true¦0:3C;1:3Q;2:3F;a3Tb3Cc33d2Te2Mf2Ag1Wh1Li1Fj1Ek1Bl13m0Xn0So0Rp0Iqu0Gr07sHtCug0vAw4y3za0Q;el10ouN;ary,e6hi5i3ry;ck0Cde,l3n1ry,se;d,y;ny,te;a3i3R;k,ry;a3erda2ulgar;gue,in,st;a6en2Xhi5i4ouZr3;anqu2Cen1ue;dy,g36me0ny;ck,rs28;ll,me,rt,wd3I;aRcaPeOhMiLkin0BlImGoEpDt6u4w3;eet,ift;b3dd0Wperfi21rre28;sta26t21;a8e7iff,r4u3;pUr1;a4ict,o3;ng;ig2Vn0N;a1ep,rn;le,rk,te0;e1Si2Vright0;ci1Yft,l3on,re;emn,id;a3el0;ll,rt;e4i3y;g2Mm0Z;ek,nd2T;ck24l0mp1L;a3iRrill,y;dy,l01rp;ve0Jxy;n1Jr3;ce,y;d,fe,int0l1Hv0V;a8e6i5o3ude;mantic,o19sy,u3;gh;pe,t1P;a3d,mo0A;dy,l;gg4iFndom,p3re,w;id;ed;ai2i3;ck,et;hoAi1Fl9o8r5u3;ny,r3;e,p11;egna2ic4o3;fouSud;ey,k0;liXor;ain,easa2;ny;dd,i0ld,ranL;aive,e5i4o3u14;b0Sisy,rm0Ysy;bb0ce,mb0R;a3r1w;r,t;ad,e5ild,o4u3;nda12te;ist,o1;a4ek,l3;low;s0ty;a8e7i6o3ucky;f0Jn4o15u3ve0w10y0N;d,sy;e0g;ke0l,mp,tt0Eve0;e1Qwd;me,r3te;ge;e4i3;nd;en;ol0ui19;cy,ll,n3;secu6t3;e3ima4;llege2rmedia3;te;re;aAe7i6o5u3;ge,m3ng1C;bYid;me0t;gh,l0;a3fXsita2;dy,rWv3;en0y;nd13ppy,r3;d3sh;!y;aFenEhCiBlAoofy,r3;a8e6i5o3ue0Z;o3ss;vy;m,s0;at,e3y;dy,n;nd,y;ad,ib,ooD;a2d1;a3o3;st0;tDuiS;u1y;aCeebBi9l8o6r5u3;ll,n3r0N;!ny;aCesh,iend0;a3nd,rmD;my;at,ir7;erce,nan3;ci9;le;r,ul3;ty;a6erie,sse4v3xtre0B;il;nti3;al;r4s3;tern,y;ly,th0;appZe9i5ru4u3;mb;nk;r5vi4z3;zy;ne;e,ty;a3ep,n9;d3f,r;!ly;agey,h8l7o5r4u3;dd0r0te;isp,uel;ar3ld,mmon,st0ward0zy;se;evKou1;e3il0;ap,e3;sy;aHiFlCoAr5u3;ff,r0sy;ly;a6i3oad;g4llia2;nt;ht;sh,ve;ld,un3;cy;a4o3ue;nd,o1;ck,nd;g,tt3;er;d,ld,w1;dy;bsu6ng5we3;so3;me;ry;rd",Adverb:"true¦a08b05d00eYfSheQinPjustOkinda,likewiZmMnJoEpCquite,r9s5t2u0very,well;ltima01p0; to,wards5;h1iny bit,o0wiO;o,t6;en,us;eldom,o0uch;!me1rt0; of;how,times,w0C;a1e0;alS;ndomRth05;ar excellenEer0oint blank; Lhaps;f3n0utright;ce0ly;! 0;ag05moX; courGten;ewJo0; longWt 0;onHwithstand9;aybe,eanwhiNore0;!ovT;! aboX;deed,steY;lla,n0;ce;or3u0;ck1l9rther0;!moK;ing; 0evK;exampCgood,suH;n mas0vI;se;e0irect2; 2fini0;te0;ly;juAtrop;ackward,y 0;far,no0; means,w; GbroFd nauseam,gEl7ny5part,s4t 2w0;ay,hi0;le;be7l0mo7wor7;arge,ea6; soon,i4;mo0way;re;l 3mo2ongsi1ready,so,togeth0ways;er;de;st;b1t0;hat;ut;ain;ad;lot,posteriori",Conjunction:"true¦aXbTcReNhowMiEjust00noBo9p8supposing,t5wh0yet;e1il0o3;e,st;n1re0thN; if,by,vM;evL;h0il,o;erefOo0;!uU;lus,rovided th9;r0therwiM;! not; mattEr,w0;! 0;since,th4w7;f4n0; 0asmuch;as mIcaForder t0;h0o;at;! 0;only,t0w0;hen;!ev3;ith2ven0;! 0;if,tB;er;o0uz;s,z;e0ut,y the time;cau1f0;ore;se;lt3nd,s 0;far1if,m0soon1t2;uch0; as;hou0;gh",Currency:"true¦$,aud,bQcOdJeurIfHgbp,hkd,iGjpy,kElDp8r7s3usd,x2y1z0¢,£,¥,ден,лв,руб,฿,₡,₨,€,₭,﷼;lotyQł;en,uanP;af,of;h0t5;e0il5;k0q0;elK;oubleJp,upeeJ;e2ound st0;er0;lingG;n0soF;ceEnies;empi7i7;n,r0wanzaCyatC;!onaBw;ls,nr;ori7ranc9;!os;en3i2kk,o0;b0ll2;ra5;me4n0rham4;ar3;e0ny;nt1;aht,itcoin0;!s",Determiner:"true¦aBboth,d9e6few,le5mu8neiDplenty,s4th2various,wh0;at0ich0;evC;a0e4is,ose;!t;everal,ome;!ast,s;a1l0very;!se;ch;e0u;!s;!n0;!o0y;th0;er","Adj|Present":"true¦a07b04cVdQeNfJhollIidRlEmCnarrIoBp9qua8r7s3t2uttFw0;aKet,ro0;ng,u08;endChin;e2hort,l1mooth,our,pa9tray,u0;re,speU;i2ow;cu6da02leSpaN;eplica01i02;ck;aHerfePr0;eseUime,omV;bscu1pen,wn;atu0e3odeH;re;a2e1ive,ow0;er;an;st,y;ow;a2i1oul,r0;ee,inge;rm;iIke,ncy,st;l1mpty,x0;emHpress;abo4ic7;amp,e2i1oub0ry,ull;le;ffu9re6;fu8libe0;raE;alm,l5o0;mpleCn3ol,rr1unterfe0;it;e0u7;ct;juga8sum7;ea1o0;se;n,r;ankru1lu0;nt;pt;li2pproxi0rticula1;ma0;te;ght","Person|Adj":"true¦b3du2earnest,frank,mi2r0san1woo1;an0ich,u1;dy;sty;ella,rown",Modal:"true¦c5lets,m4ought3sh1w0;ill,o5;a0o4;ll,nt;! to,a;ight,ust;an,o0;uld",Verb:"true¦born,cannot,gonna,has,keep tabs,msg","Person|Verb":"true¦b8ch7dr6foster,gra5ja9lan4ma2ni9ollie,p1rob,s0wade;kip,pike,t5ue;at,eg,ier2;ck,r0;k,shal;ce;ce,nt;ew;ase,u1;iff,l1ob,u0;ck;aze,ossom","Person|Date":"true¦a2j0sep;an0une;!uary;p0ugust,v0;ril"};const dn=36,Zr="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ",Va=Zr.split("").reduce(function(e,n,t){return e[n]=t,e},{}),Qp=function(e){if(Zr[e]!==void 0)return Zr[e];let n=1,t=dn,r="";for(;e>=t;e-=t,n++,t*=dn);for(;n--;){const o=e%dn;r=String.fromCharCode((o<10?48:55)+o)+r,e=(e-o)/dn}return r},Zp=function(e){if(Va[e]!==void 0)return Va[e];let n=0,t=1,r=dn,o=1;for(;t<e.length;n+=r,t++,r*=dn);for(let a=e.length-1;a>=0;a--,o*=dn){let i=e.charCodeAt(a)-48;i>10&&(i-=7),n+=i*o}return n};var Xr={toAlphaCode:Qp,fromAlphaCode:Zp};const Xp=function(e){const n=new RegExp("([0-9A-Z]+):([0-9A-Z]+)");for(let t=0;t<e.nodes.length;t++){const r=n.exec(e.nodes[t]);if(!r){e.symCount=t;break}e.syms[Xr.fromAlphaCode(r[1])]=Xr.fromAlphaCode(r[2])}e.nodes=e.nodes.slice(e.symCount,e.nodes.length)},Yp=function(e,n,t){const r=Xr.fromAlphaCode(n);return r<e.symCount?e.syms[r]:t+r+1-e.symCount},em=function(e){const n=[],t=(r,o)=>{let a=e.nodes[r];a[0]==="!"&&(n.push(o),a=a.slice(1));const i=a.split(/([A-Z0-9,]+)/g);for(let s=0;s<i.length;s+=2){const l=i[s],u=i[s+1];if(!l)continue;const c=o+l;if(u===","||u===void 0){n.push(c);continue}const f=Yp(e,u,r);t(f,c)}};return t(0,""),n},nm=function(e){const n={nodes:e.split(";"),syms:[],symCount:0};return e.match(":")&&Xp(n),em(n)},tm=function(e){if(!e)return{};const n=e.split("|").reduce((r,o)=>{const a=o.split("¦");return r[a[0]]=a[1],r},{}),t={};return Object.keys(n).forEach(function(r){const o=nm(n[r]);r==="true"&&(r=!0);for(let a=0;a<o.length;a++){const i=o[a];t.hasOwnProperty(i)===!0?Array.isArray(t[i])===!1?t[i]=[t[i],r]:t[i].push(r):t[i]=r}}),t},be=["Possessive","Pronoun"],rm={"20th century fox":"Organization","7 eleven":"Organization","motel 6":"Organization",g8:"Organization",vh1:"Organization","76ers":"SportsTeam","49ers":"SportsTeam",q1:"Date",q2:"Date",q3:"Date",q4:"Date",km2:"Unit",m2:"Unit",dm2:"Unit",cm2:"Unit",mm2:"Unit",mile2:"Unit",in2:"Unit",yd2:"Unit",ft2:"Unit",m3:"Unit",dm3:"Unit",cm3:"Unit",in3:"Unit",ft3:"Unit",yd3:"Unit","at&t":"Organization","black & decker":"Organization","h & m":"Organization","johnson & johnson":"Organization","procter & gamble":"Organization","ben & jerry's":"Organization","&":"Conjunction",i:["Pronoun","Singular"],he:["Pronoun","Singular"],she:["Pronoun","Singular"],it:["Pronoun","Singular"],they:["Pronoun","Plural"],we:["Pronoun","Plural"],was:["Copula","PastTense"],is:["Copula","PresentTense"],are:["Copula","PresentTense"],am:["Copula","PresentTense"],were:["Copula","PastTense"],her:be,his:be,hers:be,their:be,theirs:be,themselves:be,your:be,our:be,ours:be,my:be,its:be,vs:["Conjunction","Abbreviation"],if:["Condition","Preposition"],closer:"Comparative",closest:"Superlative",much:"Adverb",may:"Modal",babysat:"PastTense",blew:"PastTense",drank:"PastTense",drove:"PastTense",forgave:"PastTense",skiied:"PastTense",spilt:"PastTense",stung:"PastTense",swam:"PastTense",swung:"PastTense",guaranteed:"PastTense",shrunk:"PastTense",nears:"PresentTense",nearing:"Gerund",neared:"PastTense",no:["Negative","Expression"]};var om={"20th century fox":"Organization","7 eleven":"Organization","motel 6":"Organization","excuse me":"Expression","financial times":"Organization","guns n roses":"Organization","la z boy":"Organization","labour party":"Organization","new kids on the block":"Organization","new york times":"Organization","the guess who":"Organization","thin lizzy":"Organization","prime minister":"Actor","free market":"Singular","lay up":"Singular","living room":"Singular","living rooms":"Plural","spin off":"Singular","appeal court":"Uncountable","cold war":"Uncountable","gene pool":"Uncountable","machine learning":"Uncountable","nail polish":"Uncountable","time off":"Uncountable","take part":"Infinitive","bill gates":"Person","doctor who":"Person","dr who":"Person","he man":"Person","iron man":"Person","kid cudi":"Person","run dmc":"Person","rush limbaugh":"Person","snow white":"Person","tiger woods":"Person","brand new":"Adjective","en route":"Adjective","left wing":"Adjective","off guard":"Adjective","on board":"Adjective","part time":"Adjective","right wing":"Adjective","so called":"Adjective","spot on":"Adjective","straight forward":"Adjective","super duper":"Adjective","tip top":"Adjective","top notch":"Adjective","up to date":"Adjective","win win":"Adjective","brooklyn nets":"SportsTeam","chicago bears":"SportsTeam","houston astros":"SportsTeam","houston dynamo":"SportsTeam","houston rockets":"SportsTeam","houston texans":"SportsTeam","minnesota twins":"SportsTeam","orlando magic":"SportsTeam","san antonio spurs":"SportsTeam","san diego chargers":"SportsTeam","san diego padres":"SportsTeam","iron maiden":"ProperNoun","isle of man":"Country","united states":"Country","united states of america":"Country","prince edward island":"Region","cedar breaks":"Place","cedar falls":"Place","point blank":"Adverb","tiny bit":"Adverb","by the time":"Conjunction","no matter":"Conjunction","civil wars":"Plural","credit cards":"Plural","default rates":"Plural","free markets":"Plural","head starts":"Plural","home runs":"Plural","lay ups":"Plural","phone calls":"Plural","press releases":"Plural","record labels":"Plural","soft serves":"Plural","student loans":"Plural","tax returns":"Plural","tv shows":"Plural","video games":"Plural","took part":"PastTense","takes part":"PresentTense","taking part":"Gerund","taken part":"Participle","light bulb":"Noun","rush hour":"Noun","fluid ounce":"Unit","the rolling stones":"Organization"},am=[":(",":)",":P",":p",":O",";(",";)",";P",";p",";O",":3",":|",":/",":\\",":$",":*",":@",":-(",":-)",":-P",":-p",":-O",":-3",":-|",":-/",":-\\",":-$",":-*",":-@",":^(",":^)",":^P",":^p",":^O",":^3",":^|",":^/",":^\\",":^$",":^*",":^@","):","(:","$:","*:",")-:","(-:","$-:","*-:",")^:","(^:","$^:","*^:","<3","</3","<\\3","=("];const pt={a:[[/(antenn|formul|nebul|vertebr|vit)a$/i,"$1ae"],[/ia$/i,"ia"]],e:[[/(kn|l|w)ife$/i,"$1ives"],[/(hive)$/i,"$1s"],[/([m|l])ouse$/i,"$1ice"],[/([m|l])ice$/i,"$1ice"]],f:[[/^(dwar|handkerchie|hoo|scar|whar)f$/i,"$1ves"],[/^((?:ca|e|ha|(?:our|them|your)?se|she|wo)l|lea|loa|shea|thie)f$/i,"$1ves"]],i:[[/(octop|vir)i$/i,"$1i"]],m:[[/([ti])um$/i,"$1a"]],n:[[/^(oxen)$/i,"$1"]],o:[[/(al|ad|at|er|et|ed)o$/i,"$1oes"]],s:[[/(ax|test)is$/i,"$1es"],[/(alias|status)$/i,"$1es"],[/sis$/i,"ses"],[/(bu)s$/i,"$1ses"],[/(sis)$/i,"ses"],[/^(?!talis|.*hu)(.*)man$/i,"$1men"],[/(octop|vir|radi|nucle|fung|cact|stimul)us$/i,"$1i"]],x:[[/(matr|vert|ind|cort)(ix|ex)$/i,"$1ices"],[/^(ox)$/i,"$1en"]],y:[[/([^aeiouy]|qu)y$/i,"$1ies"]],z:[[/(quiz)$/i,"$1zes"]]},im=/([xsz]|ch|sh)$/,sm=function(e){const n=e[e.length-1];if(pt.hasOwnProperty(n)===!0)for(let t=0;t<pt[n].length;t+=1){const r=pt[n][t][0];if(r.test(e)===!0)return e.replace(r,pt[n][t][1])}return null},er=function(e="",n){const{irregularPlurals:t,uncountable:r}=n.two;if(r.hasOwnProperty(e))return e;if(t.hasOwnProperty(e))return t[e];const o=sm(e);return o!==null?o:im.test(e)?e+"es":e+"s"},lm=/\|/,Dn=rm,Yr={},um={two:{irregularPlurals:Js,uncountable:{}}};Object.keys(Ha).forEach(e=>{const n=tm(Ha[e]);if(!lm.test(e)){Object.keys(n).forEach(t=>{Dn[t]=e});return}Object.keys(n).forEach(t=>{if(Yr[t]=e,e==="Noun|Verb"){const r=er(t,um);Yr[r]="Plural|Verb"}})});am.forEach(e=>Dn[e]="Emoticon");delete Dn[""];delete Dn[null];delete Dn[" "];const h="Singular";var L={beforeTags:{Determiner:h,Possessive:h,Acronym:h,Noun:h,Adjective:h,PresentTense:h,Gerund:h,PastTense:h,Infinitive:h,Date:h,Ordinal:h,Demonym:h},afterTags:{Value:h,Modal:h,Copula:h,PresentTense:h,PastTense:h,Demonym:h,Actor:h},beforeWords:{the:h,with:h,without:h,of:h,for:h,any:h,all:h,on:h,cut:h,cuts:h,increase:h,decrease:h,raise:h,drop:h,save:h,saved:h,saves:h,make:h,makes:h,made:h,minus:h,plus:h,than:h,another:h,versus:h,neither:h,about:h,favorite:h,best:h,daily:h,weekly:h,linear:h,binary:h,mobile:h,lexical:h,technical:h,computer:h,scientific:h,security:h,government:h,popular:h,formal:h,no:h,more:h,one:h,let:h,her:h,his:h,their:h,our:h,us:h,sheer:h,monthly:h,yearly:h,current:h,previous:h,upcoming:h,last:h,next:h,main:h,initial:h,final:h,beginning:h,end:h,top:h,bottom:h,future:h,past:h,major:h,minor:h,side:h,central:h,peripheral:h,public:h,private:h},afterWords:{of:h,system:h,aid:h,method:h,utility:h,tool:h,reform:h,therapy:h,philosophy:h,room:h,authority:h,says:h,said:h,wants:h,wanted:h,is:h,did:h,do:h,can:h,wise:h}};const m="Infinitive";var ne={beforeTags:{Modal:m,Adverb:m,Negative:m,Plural:m},afterTags:{Determiner:m,Adverb:m,Possessive:m,Reflexive:m,Preposition:m,Cardinal:m,Comparative:m,Superlative:m},beforeWords:{i:m,we:m,you:m,they:m,to:m,please:m,will:m,have:m,had:m,would:m,could:m,should:m,do:m,did:m,does:m,can:m,must:m,us:m,me:m,let:m,even:m,when:m,help:m,he:m,she:m,it:m,being:m,bi:m,co:m,contra:m,de:m,inter:m,intra:m,mis:m,pre:m,out:m,counter:m,nobody:m,somebody:m,anybody:m,everybody:m},afterWords:{the:m,me:m,you:m,him:m,us:m,her:m,his:m,them:m,they:m,it:m,himself:m,herself:m,itself:m,myself:m,ourselves:m,themselves:m,something:m,anything:m,a:m,an:m,up:m,down:m,by:m,out:m,off:m,under:m,what:m,all:m,to:m,because:m,although:m,how:m,otherwise:m,together:m,though:m,into:m,yet:m,more:m,here:m,there:m,away:m}};const cm={beforeTags:Object.assign({},ne.beforeTags,L.beforeTags,{}),afterTags:Object.assign({},ne.afterTags,L.afterTags,{}),beforeWords:Object.assign({},ne.beforeWords,L.beforeWords,{}),afterWords:Object.assign({},ne.afterWords,L.afterWords,{})},_="Adjective";var R={beforeTags:{Determiner:_,Possessive:_,Hyphenated:_},afterTags:{Adjective:_},beforeWords:{seem:_,seemed:_,seems:_,feel:_,feels:_,felt:_,stay:_,appear:_,appears:_,appeared:_,also:_,over:_,under:_,too:_,it:_,but:_,still:_,really:_,quite:_,well:_,very:_,truly:_,how:_,deeply:_,hella:_,profoundly:_,extremely:_,so:_,badly:_,mostly:_,totally:_,awfully:_,rather:_,nothing:_,something:_,anything:_,not:_,me:_,is:_,face:_,faces:_,faced:_,look:_,looks:_,looked:_,reveal:_,reveals:_,revealed:_,sound:_,sounded:_,sounds:_,remains:_,remained:_,prove:_,proves:_,proved:_,becomes:_,stays:_,tastes:_,taste:_,smells:_,smell:_,gets:_,grows:_,as:_,rings:_,radiates:_,conveys:_,convey:_,conveyed:_,of:_},afterWords:{too:_,also:_,or:_,enough:_,as:_}};const y="Gerund";var Ze={beforeTags:{Adverb:y,Preposition:y,Conjunction:y},afterTags:{Adverb:y,Possessive:y,Person:y,Pronoun:y,Determiner:y,Copula:y,Preposition:y,Conjunction:y,Comparative:y},beforeWords:{been:y,keep:y,continue:y,stop:y,am:y,be:y,me:y,began:y,start:y,starts:y,started:y,stops:y,stopped:y,help:y,helps:y,avoid:y,avoids:y,love:y,loves:y,loved:y,hate:y,hates:y,hated:y},afterWords:{you:y,me:y,her:y,him:y,his:y,them:y,their:y,it:y,this:y,there:y,on:y,about:y,for:y,up:y,down:y}};const j="Gerund",Ue="Adjective",dm={beforeTags:Object.assign({},R.beforeTags,Ze.beforeTags,{Imperative:j,Infinitive:Ue,Plural:j}),afterTags:Object.assign({},R.afterTags,Ze.afterTags,{Noun:Ue}),beforeWords:Object.assign({},R.beforeWords,Ze.beforeWords,{is:Ue,are:j,was:Ue,of:Ue,suggest:j,suggests:j,suggested:j,recommend:j,recommends:j,recommended:j,imagine:j,imagines:j,imagined:j,consider:j,considered:j,considering:j,resist:j,resists:j,resisted:j,avoid:j,avoided:j,avoiding:j,except:Ue,accept:Ue,assess:j,explore:j,fear:j,fears:j,appreciate:j,question:j,help:j,embrace:j,with:Ue}),afterWords:Object.assign({},R.afterWords,Ze.afterWords,{to:j,not:j,the:j})},Ba={beforeTags:{Determiner:void 0,Cardinal:"Noun",PhrasalVerb:"Adjective"},afterTags:{}},gm={beforeTags:Object.assign({},R.beforeTags,L.beforeTags,Ba.beforeTags),afterTags:Object.assign({},R.afterTags,L.afterTags,Ba.afterTags),beforeWords:Object.assign({},R.beforeWords,L.beforeWords,{are:"Adjective",is:"Adjective",was:"Adjective",be:"Adjective",off:"Adjective",out:"Adjective"}),afterWords:Object.assign({},R.afterWords,L.afterWords)},v="PastTense",Hn="Adjective",mt={beforeTags:{Adverb:v,Pronoun:v,ProperNoun:v,Auxiliary:v,Noun:v},afterTags:{Possessive:v,Pronoun:v,Determiner:v,Adverb:v,Comparative:v,Date:v,Gerund:v},beforeWords:{be:v,who:v,get:Hn,had:v,has:v,have:v,been:v,it:v,as:v,for:Hn,more:Hn,always:Hn},afterWords:{by:v,back:v,out:v,in:v,up:v,down:v,before:v,after:v,for:v,the:v,with:v,as:v,on:v,at:v,between:v,to:v,into:v,us:v,them:v,his:v,her:v,their:v,our:v,me:v,about:Hn}};var fm={beforeTags:Object.assign({},R.beforeTags,mt.beforeTags),afterTags:Object.assign({},R.afterTags,mt.afterTags),beforeWords:Object.assign({},R.beforeWords,mt.beforeWords),afterWords:Object.assign({},R.afterWords,mt.afterWords)};const hm={afterTags:{Noun:"Adjective",Conjunction:void 0}},pm={beforeTags:Object.assign({},R.beforeTags,ne.beforeTags,{Adverb:void 0,Negative:void 0}),afterTags:Object.assign({},R.afterTags,ne.afterTags,hm.afterTags),beforeWords:Object.assign({},R.beforeWords,ne.beforeWords,{have:void 0,had:void 0,not:void 0,went:"Adjective",goes:"Adjective",got:"Adjective",be:"Adjective"}),afterWords:Object.assign({},R.afterWords,ne.afterWords,{to:void 0,as:"Adjective"})},_t={beforeTags:{Copula:"Gerund",PastTense:"Gerund",PresentTense:"Gerund",Infinitive:"Gerund"},afterTags:{Value:"Gerund"},beforeWords:{are:"Gerund",were:"Gerund",be:"Gerund",no:"Gerund",without:"Gerund",you:"Gerund",we:"Gerund",they:"Gerund",he:"Gerund",she:"Gerund",us:"Gerund",them:"Gerund"},afterWords:{the:"Gerund",this:"Gerund",that:"Gerund",me:"Gerund",us:"Gerund",them:"Gerund"}},mm={beforeTags:Object.assign({},Ze.beforeTags,L.beforeTags,_t.beforeTags),afterTags:Object.assign({},Ze.afterTags,L.afterTags,_t.afterTags),beforeWords:Object.assign({},Ze.beforeWords,L.beforeWords,_t.beforeWords),afterWords:Object.assign({},Ze.afterWords,L.afterWords,_t.afterWords)},An="Singular",tn="Infinitive",_m={beforeTags:Object.assign({},ne.beforeTags,L.beforeTags,{Adjective:An,Particle:An}),afterTags:Object.assign({},ne.afterTags,L.afterTags,{ProperNoun:tn,Gerund:tn,Adjective:tn,Copula:An}),beforeWords:Object.assign({},ne.beforeWords,L.beforeWords,{is:An,was:An,of:An,have:null}),afterWords:Object.assign({},ne.afterWords,L.afterWords,{instead:tn,about:tn,his:tn,her:tn,to:null,by:null,in:null})},S="Person";var U={beforeTags:{Honorific:S,Person:S},afterTags:{Person:S,ProperNoun:S,Verb:S},beforeWords:{hi:S,hey:S,yo:S,dear:S,hello:S},afterWords:{said:S,says:S,told:S,tells:S,feels:S,felt:S,seems:S,thinks:S,thought:S,spends:S,spendt:S,plays:S,played:S,sing:S,sang:S,learn:S,learned:S,wants:S,wanted:S}};const F="Month",bm="Person",bt={beforeTags:{Date:F,Value:F},afterTags:{Date:F,Value:F},beforeWords:{by:F,in:F,on:F,during:F,after:F,before:F,between:F,until:F,til:F,sometime:F,of:F,this:F,next:F,last:F,previous:F,following:F,with:bm},afterWords:{sometime:F,in:F,of:F,until:F,the:F}};var ym={beforeTags:Object.assign({},U.beforeTags,bt.beforeTags),afterTags:Object.assign({},U.afterTags,bt.afterTags),beforeWords:Object.assign({},U.beforeWords,bt.beforeWords),afterWords:Object.assign({},U.afterWords,bt.afterWords)};const wm={beforeTags:Object.assign({},L.beforeTags,U.beforeTags),afterTags:Object.assign({},L.afterTags,U.afterTags),beforeWords:Object.assign({},L.beforeWords,U.beforeWords,{i:"Infinitive",we:"Infinitive"}),afterWords:Object.assign({},L.afterWords,U.afterWords)},vm={beforeTags:Object.assign({},L.beforeTags,U.beforeTags,ne.beforeTags),afterTags:Object.assign({},L.afterTags,U.afterTags,ne.afterTags),beforeWords:Object.assign({},L.beforeWords,U.beforeWords,ne.beforeWords),afterWords:Object.assign({},L.afterWords,U.afterWords,ne.afterWords)},Z="Place",yt={beforeTags:{Place:Z},afterTags:{Place:Z,Abbreviation:Z},beforeWords:{in:Z,by:Z,near:Z,from:Z,to:Z},afterWords:{in:Z,by:Z,near:Z,from:Z,to:Z,government:Z,council:Z,region:Z,city:Z}},Am={beforeTags:Object.assign({},yt.beforeTags,U.beforeTags),afterTags:Object.assign({},yt.afterTags,U.afterTags),beforeWords:Object.assign({},yt.beforeWords,U.beforeWords),afterWords:Object.assign({},yt.afterWords,U.afterWords)},km={beforeTags:Object.assign({},U.beforeTags,R.beforeTags),afterTags:Object.assign({},U.afterTags,R.afterTags),beforeWords:Object.assign({},U.beforeWords,R.beforeWords),afterWords:Object.assign({},U.afterWords,R.afterWords)},ge="Unit",Pm={beforeTags:{Value:ge},afterTags:{},beforeWords:{per:ge,every:ge,each:ge,square:ge,cubic:ge,sq:ge,metric:ge},afterWords:{per:ge,squared:ge,cubed:ge,long:ge}},Tn={"Actor|Verb":cm,"Adj|Gerund":dm,"Adj|Noun":gm,"Adj|Past":fm,"Adj|Present":pm,"Noun|Verb":_m,"Noun|Gerund":mm,"Person|Noun":wm,"Person|Date":ym,"Person|Verb":vm,"Person|Place":Am,"Person|Adj":km,"Unit|Noun":Pm},wt=(e,n)=>{const t=Object.keys(e).reduce((r,o)=>(r[o]=e[o]==="Infinitive"?"PresentTense":"Plural",r),{});return Object.assign(t,n)};Tn["Plural|Verb"]={beforeWords:wt(Tn["Noun|Verb"].beforeWords,{had:"Plural",have:"Plural"}),afterWords:wt(Tn["Noun|Verb"].afterWords,{his:"PresentTense",her:"PresentTense",its:"PresentTense",in:null,to:null,is:"PresentTense",by:"PresentTense"}),beforeTags:wt(Tn["Noun|Verb"].beforeTags,{Conjunction:"PresentTense",Noun:void 0,ProperNoun:"PresentTense"}),afterTags:wt(Tn["Noun|Verb"].afterTags,{Gerund:"Plural",Noun:"PresentTense",Value:"PresentTense"})};const T="Adjective",J="Infinitive",rn="PresentTense",k="Singular",K="PastTense",kn="Adverb",ie="Plural",H="Actor",vt="Verb",Y="Noun",jm="ProperNoun",ye="LastName",Ma="Modal",E="Place",br="Participle";var $m=[null,null,{ea:k,ia:Y,ic:T,ly:kn,"'n":vt,"'t":vt},{oed:K,ued:K,xed:K," so":kn,"'ll":Ma,"'re":"Copula",azy:T,eer:Y,end:vt,ped:K,ffy:T,ify:J,ing:"Gerund",ize:J,ibe:J,lar:T,mum:T,nes:rn,nny:T,ous:T,que:T,ger:Y,ber:Y,rol:k,sis:k,ogy:k,oid:k,ian:k,zes:rn,eld:K,ken:br,ven:br,ten:br,ect:J,ict:J,ign:J,oze:J,ful:T,bal:T,ton:Y,pur:E},{amed:K,aped:K,ched:K,lked:K,rked:K,reed:K,nded:K,mned:T,cted:K,dged:K,ield:k,akis:ye,cede:J,chuk:ye,czyk:ye,ects:rn,iend:k,ends:vt,enko:ye,ette:k,iary:k,wner:k,fies:rn,fore:kn,gate:J,gone:T,ices:ie,ints:ie,ruct:J,ines:ie,ions:ie,ners:ie,pers:ie,lers:ie,less:T,llen:T,made:T,nsen:ye,oses:rn,ould:Ma,some:T,sson:ye,ians:ie,tion:k,tage:Y,ique:k,tive:T,tors:Y,vice:k,lier:k,fier:k,wned:K,gent:k,tist:H,pist:H,rist:H,mist:H,yist:H,vist:H,ists:H,lite:k,site:k,rite:k,mite:k,bite:k,mate:k,date:k,ndal:k,vent:k,uist:H,gist:H,note:k,cide:k,ence:k,wide:T,vide:J,ract:J,duce:J,pose:J,eive:J,lyze:J,lyse:J,iant:T,nary:T,ghty:T,uent:T,erer:H,bury:E,dorf:Y,esty:Y,wych:E,dale:E,folk:E,vale:E,abad:E,sham:E,wick:E,view:E},{elist:H,holic:k,phite:k,tized:K,urned:K,eased:K,ances:ie,bound:T,ettes:ie,fully:kn,ishes:rn,ities:ie,marek:ye,nssen:ye,ology:Y,osome:k,tment:k,ports:ie,rough:T,tches:rn,tieth:"Ordinal",tures:ie,wards:kn,where:kn,archy:Y,pathy:Y,opoly:Y,embly:Y,phate:Y,ndent:k,scent:k,onist:H,anist:H,alist:H,olist:H,icist:H,ounce:J,iable:T,borne:T,gnant:T,inant:T,igent:T,atory:T,rient:k,dient:k,maker:H,burgh:E,mouth:E,ceter:E,ville:E,hurst:E,stead:E,endon:E,brook:E,shire:E,worth:Y,field:jm,ridge:E},{auskas:ye,parent:k,cedent:k,ionary:k,cklist:k,brooke:E,keeper:H,logist:H,teenth:"Value",worker:H,master:H,writer:H,brough:E,cester:E,ington:E,cliffe:E,ingham:E},{chester:E,logists:H,opoulos:ye,borough:E,sdottir:ye}];const se="Adjective",I="Noun",Vn="Verb";var xm=[null,null,{},{neo:I,bio:I,"de-":Vn,"re-":Vn,"un-":Vn,"ex-":I},{anti:I,auto:I,faux:se,hexa:I,kilo:I,mono:I,nano:I,octa:I,poly:I,semi:se,tele:I,"pro-":se,"mis-":Vn,"dis-":Vn,"pre-":se},{anglo:I,centi:I,ethno:I,ferro:I,grand:I,hepta:I,hydro:I,intro:I,macro:I,micro:I,milli:I,nitro:I,penta:I,quasi:se,radio:I,tetra:I,"omni-":se,"post-":se},{pseudo:se,"extra-":se,"hyper-":se,"inter-":se,"intra-":se,"deca-":se},{electro:I}];const G="Adjective",At="Infinitive",kt="PresentTense",Oe="Singular",te="PastTense",Wa="Adverb",De="Expression",Ra="Actor",Ua="Verb",Ja="Noun",Pt="LastName";var Cm={a:[[/.[aeiou]na$/,Ja,"tuna"],[/.[oau][wvl]ska$/,Pt],[/.[^aeiou]ica$/,Oe,"harmonica"],[/^([hyj]a+)+$/,De,"haha"]],c:[[/.[^aeiou]ic$/,G]],d:[[/[aeiou](pp|ll|ss|ff|gg|tt|rr|bb|nn|mm)ed$/,te,"popped"],[/.[aeo]{2}[bdgmnprvz]ed$/,te,"rammed"],[/.[aeiou][sg]hed$/,te,"gushed"],[/.[aeiou]red$/,te,"hired"],[/.[aeiou]r?ried$/,te,"hurried"],[/[^aeiou]ard$/,Oe,"steward"],[/[aeiou][^aeiou]id$/,G,""],[/.[vrl]id$/,G,"livid"],[/..led$/,te,"hurled"],[/.[iao]sed$/,te,""],[/[aeiou]n?[cs]ed$/,te,""],[/[aeiou][rl]?[mnf]ed$/,te,""],[/[aeiou][ns]?c?ked$/,te,"bunked"],[/[aeiou]gned$/,te],[/[aeiou][nl]?ged$/,te],[/.[tdbwxyz]ed$/,te],[/[^aeiou][aeiou][tvx]ed$/,te],[/.[cdflmnprstv]ied$/,te,"emptied"]],e:[[/.[lnr]ize$/,At,"antagonize"],[/.[^aeiou]ise$/,At,"antagonise"],[/.[aeiou]te$/,At,"bite"],[/.[^aeiou][ai]ble$/,G,"fixable"],[/.[^aeiou]eable$/,G,"maleable"],[/.[ts]ive$/,G,"festive"],[/[a-z]-like$/,G,"woman-like"]],h:[[/.[^aeiouf]ish$/,G,"cornish"],[/.v[iy]ch$/,Pt,"..ovich"],[/^ug?h+$/,De,"ughh"],[/^uh[ -]?oh$/,De,"uhoh"],[/[a-z]-ish$/,G,"cartoon-ish"]],i:[[/.[oau][wvl]ski$/,Pt,"polish-male"]],k:[[/^(k){2}$/,De,"kkkk"]],l:[[/.[gl]ial$/,G,"familial"],[/.[^aeiou]ful$/,G,"fitful"],[/.[nrtumcd]al$/,G,"natal"],[/.[^aeiou][ei]al$/,G,"familial"]],m:[[/.[^aeiou]ium$/,Oe,"magnesium"],[/[^aeiou]ism$/,Oe,"schism"],[/^[hu]m+$/,De,"hmm"],[/^\d+ ?[ap]m$/,"Date","3am"]],n:[[/.[lsrnpb]ian$/,G,"republican"],[/[^aeiou]ician$/,Ra,"musician"],[/[aeiou][ktrp]in'$/,"Gerund","cookin'"]],o:[[/^no+$/,De,"noooo"],[/^(yo)+$/,De,"yoo"],[/^wo{2,}[pt]?$/,De,"woop"]],r:[[/.[bdfklmst]ler$/,"Noun"],[/[aeiou][pns]er$/,Oe],[/[^i]fer$/,At],[/.[^aeiou][ao]pher$/,Ra],[/.[lk]er$/,"Noun"],[/.ier$/,"Comparative"]],t:[[/.[di]est$/,"Superlative"],[/.[icldtgrv]ent$/,G],[/[aeiou].*ist$/,G],[/^[a-z]et$/,Ua]],s:[[/.[^aeiou]ises$/,kt],[/.[rln]ates$/,kt],[/.[^z]ens$/,Ua],[/.[lstrn]us$/,Oe],[/.[aeiou]sks$/,kt],[/.[aeiou]kes$/,kt],[/[aeiou][^aeiou]is$/,Oe],[/[a-z]'s$/,Ja],[/^yes+$/,De]],v:[[/.[^aeiou][ai][kln]ov$/,Pt]],y:[[/.[cts]hy$/,G],[/.[st]ty$/,G],[/.[tnl]ary$/,G],[/.[oe]ry$/,Oe],[/[rdntkbhs]ly$/,Wa],[/.(gg|bb|zz)ly$/,G],[/...lly$/,Wa],[/.[gk]y$/,G],[/[bszmp]{2}y$/,G],[/.[ai]my$/,G],[/[ea]{2}zy$/,G],[/.[^aeiou]ity$/,Oe]]};const ee="Verb",O="Noun";var Nm={leftTags:[["Adjective",O],["Possessive",O],["Determiner",O],["Adverb",ee],["Pronoun",ee],["Value",O],["Ordinal",O],["Modal",ee],["Superlative",O],["Demonym",O],["Honorific","Person"]],leftWords:[["i",ee],["first",O],["it",ee],["there",ee],["not",ee],["because",O],["if",O],["but",O],["who",ee],["this",O],["his",O],["when",O],["you",ee],["very","Adjective"],["old",O],["never",ee],["before",O],["a",O],["the",O],["been",ee]],rightTags:[["Copula",O],["PastTense",O],["Conjunction",O],["Modal",O]],rightWords:[["there",ee],["me",ee],["man","Adjective"],["him",ee],["it",ee],["were",O],["took",O],["himself",ee],["went",O],["who",O],["jr","Person"]]},_n={Comparative:{fwd:"3:ser,ier¦1er:h,t,f,l,n¦1r:e¦2er:ss,or,om",both:"3er:ver,ear,alm¦3ner:hin¦3ter:lat¦2mer:im¦2er:ng,rm,mb¦2ber:ib¦2ger:ig¦1er:w,p,k,d¦ier:y",rev:"1:tter,yer¦2:uer,ver,ffer,oner,eler,ller,iler,ster,cer,uler,sher,ener,gher,aner,adder,nter,eter,rter,hter,rner,fter¦3:oser,ooler,eafer,user,airer,bler,maler,tler,eater,uger,rger,ainer,urer,ealer,icher,pler,emner,icter,nser,iser¦4:arser,viner,ucher,rosser,somer,ndomer,moter,oother,uarer,hiter¦5:nuiner,esser,emier¦ar:urther",ex:"worse:bad¦better:good¦4er:fair,gray,poor¦1urther:far¦3ter:fat,hot,wet¦3der:mad,sad¦3er:shy,fun¦4der:glad¦:¦4r:cute,dire,fake,fine,free,lame,late,pale,rare,ripe,rude,safe,sore,tame,wide¦5r:eerie,stale"},Gerund:{fwd:"1:nning,tting,rring,pping,eing,mming,gging,dding,bbing,kking¦2:eking,oling,eling,eming¦3:velling,siting,uiting,fiting,loting,geting,ialing,celling¦4:graming",both:"1:aing,iing,fing,xing,ying,oing,hing,wing¦2:tzing,rping,izzing,bting,mning,sping,wling,rling,wding,rbing,uping,lming,wning,mping,oning,lting,mbing,lking,fting,hting,sking,gning,pting,cking,ening,nking,iling,eping,ering,rting,rming,cting,lping,ssing,nting,nding,lding,sting,rning,rding,rking¦3:belling,siping,toming,yaking,uaking,oaning,auling,ooping,aiding,naping,euring,tolling,uzzing,ganing,haning,ualing,halling,iasing,auding,ieting,ceting,ouling,voring,ralling,garing,joring,oaming,oaking,roring,nelling,ooring,uelling,eaming,ooding,eaping,eeting,ooting,ooming,xiting,keting,ooking,ulling,airing,oaring,biting,outing,oiting,earing,naling,oading,eeding,ouring,eaking,aiming,illing,oining,eaning,onging,ealing,aining,eading¦4:thoming,melling,aboring,ivoting,weating,dfilling,onoring,eriting,imiting,tialling,rgining,otoring,linging,winging,lleting,louding,spelling,mpelling,heating,feating,opelling,choring,welling,ymaking,ctoring,calling,peating,iloring,laiting,utoring,uditing,mmaking,loating,iciting,waiting,mbating,voiding,otalling,nsoring,nselling,ocusing,itoring,eloping¦5:rselling,umpeting,atrolling,treating,tselling,rpreting,pringing,ummeting,ossoming,elmaking,eselling,rediting,totyping,onmaking,rfeiting,ntrolling¦5e:chmaking,dkeeping,severing,erouting,ecreting,ephoning,uthoring,ravening,reathing,pediting,erfering,eotyping,fringing,entoring,ombining,ompeting¦4e:emaking,eething,twining,rruling,chuting,xciting,rseding,scoping,edoring,pinging,lunging,agining,craping,pleting,eleting,nciting,nfining,ncoding,tponing,ecoding,writing,esaling,nvening,gnoring,evoting,mpeding,rvening,dhering,mpiling,storing,nviting,ploring¦3e:tining,nuring,saking,miring,haling,ceding,xuding,rining,nuting,laring,caring,miling,riding,hoking,piring,lading,curing,uading,noting,taping,futing,paring,hading,loding,siring,guring,vading,voking,during,niting,laning,caping,luting,muting,ruding,ciding,juring,laming,caling,hining,uoting,liding,ciling,duling,tuting,puting,cuting,coring,uiding,tiring,turing,siding,rading,enging,haping,buting,lining,taking,anging,haring,uiring,coming,mining,moting,suring,viding,luding¦2e:tring,zling,uging,oging,gling,iging,vring,fling,lging,obing,psing,pling,ubing,cling,dling,wsing,iking,rsing,dging,kling,ysing,tling,rging,eging,nsing,uning,osing,uming,using,ibing,bling,aging,ising,asing,ating¦2ie:rlying¦1e:zing,uing,cing,ving",rev:"ying:ie¦1ing:se,ke,te,we,ne,re,de,pe,me,le,c,he¦2ing:ll,ng,dd,ee,ye,oe,rg,us¦2ning:un¦2ging:og,ag,ug,ig,eg¦2ming:um¦2bing:ub,ab,eb,ob¦3ning:lan,can,hin,pin,win¦3ring:cur,lur,tir,tar,pur,car¦3ing:ait,del,eel,fin,eat,oat,eem,lel,ool,ein,uin¦3ping:rop,rap,top,uip,wap,hip,hop,lap,rip,cap¦3ming:tem,wim,rim,kim,lim¦3ting:mat,cut,pot,lit,lot,hat,set,pit,put¦3ding:hed,bed,bid¦3king:rek¦3ling:cil,pel¦3bing:rib¦4ning:egin¦4ing:isit,ruit,ilot,nsit,dget,rkel,ival,rcel¦4ring:efer,nfer¦4ting:rmit,mmit,ysit,dmit,emit,bmit,tfit,gret¦4ling:evel,xcel,ivel¦4ding:hred¦5ing:arget,posit,rofit¦5ring:nsfer¦5ting:nsmit,orget,cquit¦5ling:ancel,istil",ex:"3:adding,eating,aiming,aiding,airing,outing,gassing,setting,getting,putting,cutting,winning,sitting,betting,mapping,tapping,letting,bidding,hitting,tanning,netting,popping,fitting,capping,lapping,barring,banning,vetting,topping,rotting,tipping,potting,wetting,pitting,dipping,budding,hemming,pinning,jetting,kidding,padding,podding,sipping,wedding,bedding,donning,warring,penning,gutting,cueing,wadding,petting,ripping,napping,matting,tinning,binning,dimming,hopping,mopping,nodding,panning,rapping,ridding,sinning¦4:selling,falling,calling,waiting,editing,telling,rolling,heating,boating,hanging,beating,coating,singing,tolling,felling,polling,discing,seating,voiding,gelling,yelling,baiting,reining,ruining,seeking,spanning,stepping,knitting,emitting,slipping,quitting,dialing,omitting,clipping,shutting,skinning,abutting,flipping,trotting,cramming,fretting,suiting¦5:bringing,treating,spelling,stalling,trolling,expelling,rivaling,wringing,deterring,singeing,befitting,refitting¦6:enrolling,distilling,scrolling,strolling,caucusing,travelling¦7:installing,redefining,stencilling,recharging,overeating,benefiting,unraveling,programing¦9:reprogramming¦is:being¦2e:using,aging,owing¦3e:making,taking,coming,noting,hiring,filing,coding,citing,doping,baking,coping,hoping,lading,caring,naming,voting,riding,mining,curing,lining,ruling,typing,boring,dining,firing,hiding,piling,taping,waning,baling,boning,faring,honing,wiping,luring,timing,wading,piping,fading,biting,zoning,daring,waking,gaming,raking,ceding,tiring,coking,wining,joking,paring,gaping,poking,pining,coring,liming,toting,roping,wiring,aching¦4e:writing,storing,eroding,framing,smoking,tasting,wasting,phoning,shaking,abiding,braking,flaking,pasting,priming,shoring,sloping,withing,hinging¦5e:defining,refining,renaming,swathing,fringing,reciting¦1ie:dying,tying,lying,vying¦7e:sunbathing"},Participle:{fwd:"1:mt¦2:llen¦3:iven,aken¦:ne¦y:in",both:"1:wn¦2:me,aten¦3:seen,bidden,isen¦4:roven,asten¦3l:pilt¦3d:uilt¦2e:itten¦1im:wum¦1eak:poken¦1ine:hone¦1ose:osen¦1in:gun¦1ake:woken¦ear:orn¦eal:olen¦eeze:ozen¦et:otten¦ink:unk¦ing:ung",rev:"2:un¦oken:eak¦ought:eek¦oven:eave¦1ne:o¦1own:ly¦1den:de¦1in:ay¦2t:am¦2n:ee¦3en:all¦4n:rive,sake,take¦5n:rgive",ex:"2:been¦3:seen,run¦4:given,taken¦5:shaken¦2eak:broken¦1ive:dove¦2y:flown¦3e:hidden,ridden¦1eek:sought¦1ake:woken¦1eave:woven"},PastTense:{fwd:"1:tted,wed,gged,nned,een,rred,pped,yed,bbed,oed,dded,rd,wn,mmed¦2:eed,nded,et,hted,st,oled,ut,emed,eled,lded,ken,rt,nked,apt,ant,eped,eked¦3:eared,eat,eaded,nelled,ealt,eeded,ooted,eaked,eaned,eeted,mited,bid,uit,ead,uited,ealed,geted,velled,ialed,belled¦4:ebuted,hined,comed¦y:ied¦ome:ame¦ear:ore¦ind:ound¦ing:ung,ang¦ep:pt¦ink:ank,unk¦ig:ug¦all:ell¦ee:aw¦ive:ave¦eeze:oze¦old:eld¦ave:ft¦ake:ook¦ell:old¦ite:ote¦ide:ode¦ine:one¦in:un,on¦eal:ole¦im:am¦ie:ay¦and:ood¦1ise:rose¦1eak:roke¦1ing:rought¦1ive:rove¦1el:elt¦1id:bade¦1et:got¦1y:aid¦1it:sat¦3e:lid¦3d:pent",both:"1:aed,fed,xed,hed¦2:sged,xted,wled,rped,lked,kied,lmed,lped,uped,bted,rbed,rked,wned,rled,mped,fted,mned,mbed,zzed,omed,ened,cked,gned,lted,sked,ued,zed,nted,ered,rted,rmed,ced,sted,rned,ssed,rded,pted,ved,cted¦3:cled,eined,siped,ooned,uked,ymed,jored,ouded,ioted,oaned,lged,asped,iged,mured,oided,eiled,yped,taled,moned,yled,lit,kled,oaked,gled,naled,fled,uined,oared,valled,koned,soned,aided,obed,ibed,meted,nicked,rored,micked,keted,vred,ooped,oaded,rited,aired,auled,filled,ouled,ooded,ceted,tolled,oited,bited,aped,tled,vored,dled,eamed,nsed,rsed,sited,owded,pled,sored,rged,osed,pelled,oured,psed,oated,loned,aimed,illed,eured,tred,ioned,celled,bled,wsed,ooked,oiled,itzed,iked,iased,onged,ased,ailed,uned,umed,ained,auded,nulled,ysed,eged,ised,aged,oined,ated,used,dged,doned¦4:ntied,efited,uaked,caded,fired,roped,halled,roked,himed,culed,tared,lared,tuted,uared,routed,pited,naked,miled,houted,helled,hared,cored,caled,tired,peated,futed,ciled,called,tined,moted,filed,sided,poned,iloted,honed,lleted,huted,ruled,cured,named,preted,vaded,sured,talled,haled,peded,gined,nited,uided,ramed,feited,laked,gured,ctored,unged,pired,cuted,voked,eloped,ralled,rined,coded,icited,vided,uaded,voted,mined,sired,noted,lined,nselled,luted,jured,fided,puted,piled,pared,olored,cided,hoked,enged,tured,geoned,cotted,lamed,uiled,waited,udited,anged,luded,mired,uired,raded¦5:modelled,izzled,eleted,umpeted,ailored,rseded,treated,eduled,ecited,rammed,eceded,atrolled,nitored,basted,twined,itialled,ncited,gnored,ploded,xcited,nrolled,namelled,plored,efeated,redited,ntrolled,nfined,pleted,llided,lcined,eathed,ibuted,lloted,dhered,cceded¦3ad:sled¦2aw:drew¦2ot:hot¦2ke:made¦2ow:hrew,grew¦2ose:hose¦2d:ilt¦2in:egan¦1un:ran¦1ink:hought¦1ick:tuck¦1ike:ruck¦1eak:poke,nuck¦1it:pat¦1o:did¦1ow:new¦1ake:woke¦go:went",rev:"3:rst,hed,hut,cut,set¦4:tbid¦5:dcast,eread,pread,erbid¦ought:uy,eek¦1ied:ny,ly,dy,ry,fy,py,vy,by,ty,cy¦1ung:ling,ting,wing¦1pt:eep¦1ank:rink¦1ore:bear,wear¦1ave:give¦1oze:reeze¦1ound:rind,wind¦1ook:take,hake¦1aw:see¦1old:sell¦1ote:rite¦1ole:teal¦1unk:tink¦1am:wim¦1ay:lie¦1ood:tand¦1eld:hold¦2d:he,ge,re,le,leed,ne,reed,be,ye,lee,pe,we¦2ed:dd,oy,or,ey,gg,rr,us,ew,to¦2ame:ecome,rcome¦2ped:ap¦2ged:ag,og,ug,eg¦2bed:ub,ab,ib,ob¦2lt:neel¦2id:pay¦2ang:pring¦2ove:trive¦2med:um¦2ode:rride¦2at:ysit¦3ted:mit,hat,mat,lat,pot,rot,bat¦3ed:low,end,tow,und,ond,eem,lay,cho,dow,xit,eld,ald,uld,law,lel,eat,oll,ray,ank,fin,oam,out,how,iek,tay,haw,ait,vet,say,cay,bow¦3d:ste,ede,ode,ete,ree,ude,ame,oke,ote,ime,ute,ade¦3red:lur,cur,pur,car¦3ped:hop,rop,uip,rip,lip,tep,top¦3ded:bed,rod,kid¦3ade:orbid¦3led:uel¦3ned:lan,can,kin,pan,tun¦3med:rim,lim¦4ted:quit,llot¦4ed:pear,rrow,rand,lean,mand,anel,pand,reet,link,abel,evel,imit,ceed,ruit,mind,peal,veal,hool,head,pell,well,mell,uell,band,hear,weak¦4led:nnel,qual,ebel,ivel¦4red:nfer,efer,sfer¦4n:sake,trew¦4d:ntee¦4ded:hred¦4ned:rpin¦5ed:light,nceal,right,ndear,arget,hread,eight,rtial,eboot¦5d:edite,nvite¦5ted:egret¦5led:ravel",ex:"2:been,upped¦3:added,aged,aided,aimed,aired,bid,died,dyed,egged,erred,eyed,fit,gassed,hit,lied,owed,pent,pied,tied,used,vied,oiled,outed,banned,barred,bet,canned,cut,dipped,donned,ended,feed,inked,jarred,let,manned,mowed,netted,padded,panned,pitted,popped,potted,put,set,sewn,sowed,tanned,tipped,topped,vowed,weed,bowed,jammed,binned,dimmed,hopped,mopped,nodded,pinned,rigged,sinned,towed,vetted¦4:ached,baked,baled,boned,bored,called,caned,cared,ceded,cited,coded,cored,cubed,cured,dared,dined,edited,exited,faked,fared,filed,fined,fired,fuelled,gamed,gelled,hired,hoped,joked,lined,mined,named,noted,piled,poked,polled,pored,pulled,reaped,roamed,rolled,ruled,seated,shed,sided,timed,tolled,toned,voted,waited,walled,waned,winged,wiped,wired,zoned,yelled,tamed,lubed,roped,faded,mired,caked,honed,banged,culled,heated,raked,welled,banded,beat,cast,cooled,cost,dealt,feared,folded,footed,handed,headed,heard,hurt,knitted,landed,leaked,leapt,linked,meant,minded,molded,neared,needed,peaked,plodded,plotted,pooled,quit,read,rooted,sealed,seeded,seeped,shipped,shunned,skimmed,slammed,sparred,stemmed,stirred,suited,thinned,twinned,swayed,winked,dialed,abutted,blotted,fretted,healed,heeded,peeled,reeled¦5:basted,cheated,equalled,eroded,exiled,focused,opined,pleated,primed,quoted,scouted,shored,sloped,smoked,sniped,spelled,spouted,routed,staked,stored,swelled,tasted,treated,wasted,smelled,dwelled,honored,prided,quelled,eloped,scared,coveted,sweated,breaded,cleared,debuted,deterred,freaked,modeled,pleaded,rebutted,speeded¦6:anchored,defined,endured,impaled,invited,refined,revered,strolled,cringed,recast,thrust,unfolded¦7:authored,combined,competed,conceded,convened,excreted,extruded,redefined,restored,secreted,rescinded,welcomed¦8:expedited,infringed¦9:interfered,intervened,persevered¦10:contravened¦eat:ate¦is:was¦go:went¦are:were¦3d:bent,lent,rent,sent¦3e:bit,fled,hid,lost¦3ed:bled,bred¦2ow:blew,grew¦1uy:bought¦2tch:caught¦1o:did¦1ive:dove,gave¦2aw:drew¦2ed:fed¦2y:flew,laid,paid,said¦1ight:fought¦1et:got¦2ve:had¦1ang:hung¦2ad:led¦2ght:lit¦2ke:made¦2et:met¦1un:ran¦1ise:rose¦1it:sat¦1eek:sought¦1each:taught¦1ake:woke,took¦1eave:wove¦2ise:arose¦1ear:bore,tore,wore¦1ind:bound,found,wound¦2eak:broke¦2ing:brought,wrung¦1ome:came¦2ive:drove¦1ig:dug¦1all:fell¦2el:felt¦4et:forgot¦1old:held¦2ave:left¦1ing:rang,sang¦1ide:rode¦1ink:sank¦1ee:saw¦2ine:shone¦4e:slid¦1ell:sold,told¦4d:spent¦2in:spun¦1in:won"},PresentTense:{fwd:"1:oes¦1ve:as",both:"1:xes¦2:zzes,ches,shes,sses¦3:iases¦2y:llies,plies¦1y:cies,bies,ties,vies,nies,pies,dies,ries,fies¦:s",rev:"1ies:ly¦2es:us,go,do¦3es:cho,eto",ex:"2:does,goes¦3:gasses¦5:focuses¦is:are¦3y:relies¦2y:flies¦2ve:has"},Superlative:{fwd:"1st:e¦1est:l,m,f,s¦1iest:cey¦2est:or,ir¦3est:ver",both:"4:east¦5:hwest¦5lest:erful¦4est:weet,lgar,tter,oung¦4most:uter¦3est:ger,der,rey,iet,ong,ear¦3test:lat¦3most:ner¦2est:pt,ft,nt,ct,rt,ht¦2test:it¦2gest:ig¦1est:b,k,n,p,h,d,w¦iest:y",rev:"1:ttest,nnest,yest¦2:sest,stest,rmest,cest,vest,lmest,olest,ilest,ulest,ssest,imest,uest¦3:rgest,eatest,oorest,plest,allest,urest,iefest,uelest,blest,ugest,amest,yalest,ealest,illest,tlest,itest¦4:cerest,eriest,somest,rmalest,ndomest,motest,uarest,tiffest¦5:leverest,rangest¦ar:urthest¦3ey:riciest",ex:"best:good¦worst:bad¦5est:great¦4est:fast,full,fair,dull¦3test:hot,wet,fat¦4nest:thin¦1urthest:far¦3est:gay,shy,ill¦4test:neat¦4st:late,wide,fine,safe,cute,fake,pale,rare,rude,sore,ripe,dire¦6st:severe"},AdjToNoun:{fwd:"1:tistic,eable,lful,sful,ting,tty¦2:onate,rtable,geous,ced,seful,ctful¦3:ortive,ented¦arity:ear¦y:etic¦fulness:begone¦1ity:re¦1y:tiful,gic¦2ity:ile,imous,ilous,ime¦2ion:ated¦2eness:iving¦2y:trious¦2ation:iring¦2tion:vant¦3ion:ect¦3ce:mant,mantic¦3tion:irable¦3y:est,estic¦3m:mistic,listic¦3ess:ning¦4n:utious¦4on:rative,native,vative,ective¦4ce:erant",both:"1:king,wing¦2:alous,ltuous,oyful,rdous¦3:gorous,ectable,werful,amatic¦4:oised,usical,agical,raceful,ocused,lined,ightful¦5ness:stful,lding,itous,nuous,ulous,otous,nable,gious,ayful,rvous,ntous,lsive,peful,entle,ciful,osive,leful,isive,ncise,reful,mious¦5ty:ivacious¦5ties:ubtle¦5ce:ilient,adiant,atient¦5cy:icient¦5sm:gmatic¦5on:sessive,dictive¦5ity:pular,sonal,eative,entic¦5sity:uminous¦5ism:conic¦5nce:mperate¦5ility:mitable¦5ment:xcited¦5n:bitious¦4cy:brant,etent,curate¦4ility:erable,acable,icable,ptable¦4ty:nacious,aive,oyal,dacious¦4n:icious¦4ce:vient,erent,stent,ndent,dient,quent,ident¦4ness:adic,ound,hing,pant,sant,oing,oist,tute¦4icity:imple¦4ment:fined,mused¦4ism:otic¦4ry:dantic¦4ity:tund,eral¦4edness:hand¦4on:uitive¦4lity:pitable¦4sm:eroic,namic¦4sity:nerous¦3th:arm¦3ility:pable,bable,dable,iable¦3cy:hant,nant,icate¦3ness:red,hin,nse,ict,iet,ite,oud,ind,ied,rce¦3ion:lute¦3ity:ual,gal,volous,ial¦3ce:sent,fensive,lant,gant,gent,lent,dant¦3on:asive¦3m:fist,sistic,iastic¦3y:terious,xurious,ronic,tastic¦3ur:amorous¦3e:tunate¦3ation:mined¦3sy:rteous¦3ty:ain¦3ry:ave¦3ment:azed¦2ness:de,on,ue,rn,ur,ft,rp,pe,om,ge,rd,od,ay,ss,er,ll,oy,ap,ht,ld,ad,rt¦2inousness:umous¦2ity:neous,ene,id,ane¦2cy:bate,late¦2ation:ized¦2ility:oble,ible¦2y:odic¦2e:oving,aring¦2s:ost¦2itude:pt¦2dom:ee¦2ance:uring¦2tion:reet¦2ion:oted¦2sion:ending¦2liness:an¦2or:rdent¦1th:ung¦1e:uable¦1ness:w,h,k,f¦1ility:mble¦1or:vent¦1ement:ging¦1tiquity:ncient¦1ment:hed¦verty:or¦ength:ong¦eat:ot¦pth:ep¦iness:y",rev:"",ex:"5:forceful,humorous¦8:charismatic¦13:understanding¦5ity:active¦11ness:adventurous,inquisitive,resourceful¦8on:aggressive,automatic,perceptive¦7ness:amorous,fatuous,furtive,ominous,serious¦5ness:ample,sweet¦12ness:apprehensive,cantankerous,contemptuous,ostentatious¦13ness:argumentative,conscientious¦9ness:assertive,facetious,imperious,inventive,oblivious,rapacious,receptive,seditious,whimsical¦10ness:attractive,expressive,impressive,loquacious,salubrious,thoughtful¦3edom:boring¦4ness:calm,fast,keen,tame¦8ness:cheerful,gracious,specious,spurious,timorous,unctuous¦5sity:curious¦9ion:deliberate¦8ion:desperate¦6e:expensive¦7ce:fragrant¦3y:furious¦9ility:ineluctable¦6ism:mystical¦8ity:physical,proactive,sensitive,vertical¦5cy:pliant¦7ity:positive¦9ity:practical¦12ism:professional¦6ce:prudent¦3ness:red¦6cy:vagrant¦3dom:wise"}};const Tm=function(e,n={}){return n.hasOwnProperty(e)?n[e]:null},Sm=function(e,n=[]){for(let t=0;t<n.length;t+=1)if(e.endsWith(n[t]))return e;return null},Em=function(e,n,t={}){n=n||{};let r=e.length-1;for(let o=r;o>=1;o-=1){let a=e.length-o,i=e.substring(a,e.length);if(n.hasOwnProperty(i)===!0)return e.slice(0,a)+n[i];if(t.hasOwnProperty(i)===!0)return e.slice(0,a)+t[i]}return n.hasOwnProperty("")?e+=n[""]:t.hasOwnProperty("")?e+=t[""]:null},ue=function(e="",n={}){let t=Tm(e,n.ex);return t=t||Sm(e,n.same),t=t||Em(e,n.fwd,n.both),t=t||e,t},Ka=function(e){return Object.entries(e).reduce((n,t)=>(n[t[1]]=t[0],n),{})},Fn=function(e={}){return{reversed:!0,both:Ka(e.both),ex:Ka(e.ex),fwd:e.rev||{}}},qa=/^([0-9]+)/,Im=function(e){let n={};return e.split("¦").forEach(t=>{let[r,o]=t.split(":");o=(o||"").split(","),o.forEach(a=>{n[a]=r})}),n},Om=function(e="",n=""){n=String(n);let t=n.match(qa);if(t===null)return n;let r=Number(t[1])||0;return e.substring(0,r)+n.replace(qa,"")},jt=function(e){let n=Im(e);return Object.keys(n).reduce((t,r)=>(t[r]=Om(r,n[r]),t),{})},bn=function(e={}){return typeof e=="string"&&(e=JSON.parse(e)),e.fwd=jt(e.fwd||""),e.both=jt(e.both||""),e.rev=jt(e.rev||""),e.ex=jt(e.ex||""),e},Ks=bn(_n.PastTense),qs=bn(_n.PresentTense),Qs=bn(_n.Gerund),Zs=bn(_n.Participle),Dm=Fn(Ks),Fm=Fn(qs),zm=Fn(Qs),Gm=Fn(Zs),Xs=bn(_n.Comparative),Ys=bn(_n.Superlative),Lm=Fn(Xs),Hm=Fn(Ys),Vm=bn(_n.AdjToNoun);var el={fromPast:Ks,fromPresent:qs,fromGerund:Qs,fromParticiple:Zs,toPast:Dm,toPresent:Fm,toGerund:zm,toParticiple:Gm,toComparative:Xs,toSuperlative:Ys,fromComparative:Lm,fromSuperlative:Hm,adjToNoun:Vm},Bm=[[/^[\w.]+@[\w.]+\.[a-z]{2,3}$/,"Email"],[/^(https?:\/\/|www\.)+\w+\.[a-z]{2,3}/,"Url","http.."],[/^[a-z0-9./].+\.(com|net|gov|org|ly|edu|info|biz|dev|ru|jp|de|in|uk|br|io|ai)/,"Url",".com"],[/^[PMCE]ST$/,"Timezone","EST"],[/^ma?c'[a-z]{3}/,"LastName","mc'neil"],[/^o'[a-z]{3}/,"LastName","o'connor"],[/^ma?cd[aeiou][a-z]{3}/,"LastName","mcdonald"],[/^(lol)+[sz]$/,"Expression","lol"],[/^wo{2,}a*h?$/,"Expression","wooah"],[/^(hee?){2,}h?$/,"Expression","hehe"],[/^(un|de|re)\\-[a-z\u00C0-\u00FF]{2}/,"Verb","un-vite"],[/^(m|k|cm|km)\/(s|h|hr)$/,"Unit","5 k/m"],[/^(ug|ng|mg)\/(l|m3|ft3)$/,"Unit","ug/L"],[new RegExp("[^:/]\\/\\p{Letter}","u"),"SlashedTerm","love/hate"]],Mm=[[new RegExp("^#[\\p{Number}_]*\\p{Letter}","u"),"HashTag"],[/^@\w{2,}$/,"AtMention"],[/^([A-Z]\.){2}[A-Z]?/i,["Acronym","Noun"],"F.B.I"],[/.{3}[lkmnp]in['‘’‛‵′`´]$/,"Gerund","chillin'"],[/.{4}s['‘’‛‵′`´]$/,"Possessive","flanders'"],[/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u,"Emoji","emoji-class"]],Wm=[[/^@1?[0-9](am|pm)$/i,"Time","3pm"],[/^@1?[0-9]:[0-9]{2}(am|pm)?$/i,"Time","3:30pm"],[/^'[0-9]{2}$/,"Year"],[/^[012]?[0-9](:[0-5][0-9])(:[0-5][0-9])$/,"Time","3:12:31"],[/^[012]?[0-9](:[0-5][0-9])?(:[0-5][0-9])? ?(am|pm)$/i,"Time","1:12pm"],[/^[012]?[0-9](:[0-5][0-9])(:[0-5][0-9])? ?(am|pm)?$/i,"Time","1:12:31pm"],[/^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}/i,"Date","iso-date"],[/^[0-9]{1,4}-[0-9]{1,2}-[0-9]{1,4}$/,"Date","iso-dash"],[/^[0-9]{1,4}\/[0-9]{1,2}\/([0-9]{4}|[0-9]{2})$/,"Date","iso-slash"],[/^[0-9]{1,4}\.[0-9]{1,2}\.[0-9]{1,4}$/,"Date","iso-dot"],[/^[0-9]{1,4}-[a-z]{2,9}-[0-9]{1,4}$/i,"Date","12-dec-2019"],[/^utc ?[+-]?[0-9]+$/,"Timezone","utc-9"],[/^(gmt|utc)[+-][0-9]{1,2}$/i,"Timezone","gmt-3"],[/^[0-9]{3}-[0-9]{4}$/,"PhoneNumber","421-0029"],[/^(\+?[0-9][ -])?[0-9]{3}[ -]?[0-9]{3}-[0-9]{4}$/,"PhoneNumber","1-800-"],[new RegExp("^[-+]?\\p{Currency_Symbol}[-+]?[0-9]+(,[0-9]{3})*(\\.[0-9]+)?([kmb]|bn)?\\+?$","u"),["Money","Value"],"$5.30"],[new RegExp("^[-+]?[0-9]+(,[0-9]{3})*(\\.[0-9]+)?\\p{Currency_Symbol}\\+?$","u"),["Money","Value"],"5.30£"],[/^[-+]?[$£]?[0-9]([0-9,.])+(usd|eur|jpy|gbp|cad|aud|chf|cny|hkd|nzd|kr|rub)$/i,["Money","Value"],"$400usd"],[/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?\+?$/,["Cardinal","NumericValue"],"5,999"],[/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?(st|nd|rd|r?th)$/,["Ordinal","NumericValue"],"53rd"],[/^\.[0-9]+\+?$/,["Cardinal","NumericValue"],".73th"],[/^[-+]?[0-9]+(,[0-9]{3})*(\.[0-9]+)?%\+?$/,["Percent","Cardinal","NumericValue"],"-4%"],[/^\.[0-9]+%$/,["Percent","Cardinal","NumericValue"],".3%"],[/^[0-9]{1,4}\/[0-9]{1,4}(st|nd|rd|th)?s?$/,["Fraction","NumericValue"],"2/3rds"],[/^[0-9.]{1,3}[a-z]{0,2}[-–—][0-9]{1,3}[a-z]{0,2}$/,["Value","NumberRange"],"3-4"],[/^[0-9]{1,2}(:[0-9][0-9])?(am|pm)? ?[-–—] ?[0-9]{1,2}(:[0-9][0-9])?(am|pm)$/,["Time","NumberRange"],"3-4pm"],[/^[0-9.]+([a-z°]{1,4})$/,"NumericValue","9km"]],Rm=["academy","administration","agence","agences","agencies","agency","airlines","airways","army","assoc","associates","association","assurance","authority","autorite","aviation","bank","banque","board","boys","brands","brewery","brotherhood","brothers","bureau","cafe","co","caisse","capital","care","cathedral","center","centre","chemicals","choir","chronicle","church","circus","clinic","clinique","club","co","coalition","coffee","collective","college","commission","committee","communications","community","company","comprehensive","computers","confederation","conference","conseil","consulting","containers","corporation","corps","corp","council","crew","data","departement","department","departments","design","development","directorate","division","drilling","education","eglise","electric","electricity","energy","ensemble","enterprise","enterprises","entertainment","estate","etat","faculty","faction","federation","financial","fm","foundation","fund","gas","gazette","girls","government","group","guild","herald","holdings","hospital","hotel","hotels","inc","industries","institut","institute","institutes","insurance","international","interstate","investment","investments","investors","journal","laboratory","labs","llc","ltd","limited","machines","magazine","management","marine","marketing","markets","media","memorial","ministere","ministry","military","mobile","motor","motors","musee","museum","news","observatory","office","oil","optical","orchestra","organization","partners","partnership","petrol","petroleum","pharmacare","pharmaceutical","pharmaceuticals","pizza","plc","police","politburo","polytechnic","post","power","press","productions","quartet","radio","reserve","resources","restaurant","restaurants","savings","school","securities","service","services","societe","subsidiary","society","sons","subcommittee","syndicat","systems","telecommunications","telegraph","television","times","tribunal","tv","union","university","utilities","workers"].reduce((e,n)=>(e[n]=!0,e),{}),Um=["atoll","basin","bay","beach","bluff","bog","camp","canyon","canyons","cape","cave","caves","cliffs","coast","cove","coves","crater","crossing","creek","desert","dune","dunes","downs","estates","escarpment","estuary","falls","fjord","fjords","forest","forests","glacier","gorge","gorges","grove","gulf","gully","highland","heights","hollow","hill","hills","inlet","island","islands","isthmus","junction","knoll","lagoon","lake","lakeshore","marsh","marshes","mount","mountain","mountains","narrows","peninsula","plains","plateau","pond","rapids","ravine","reef","reefs","ridge","river","rivers","sandhill","shoal","shore","shoreline","shores","strait","straits","springs","stream","swamp","tombolo","trail","trails","trench","valley","vallies","village","volcano","waterfall","watershed","wetland","woods","acres","burough","county","district","municipality","prefecture","province","region","reservation","state","territory","borough","metropolis","downtown","uptown","midtown","city","town","township","hamlet","country","kingdom","enclave","neighbourhood","neighborhood","kingdom","ward","zone","airport","amphitheater","arch","arena","auditorium","bar","barn","basilica","battlefield","bridge","building","castle","centre","coliseum","cineplex","complex","dam","farm","field","fort","garden","gardens","gymnasium","hall","house","levee","library","manor","memorial","monument","museum","gallery","palace","pillar","pits","plantation","playhouse","quarry","sportsfield","sportsplex","stadium","terrace","terraces","theater","tower","park","parks","site","ranch","raceway","sportsplex","ave","st","street","rd","road","lane","landing","crescent","cr","way","tr","terrace","avenue"].reduce((e,n)=>(e[n]=!0,e),{}),$t=[[/([^v])ies$/i,"$1y"],[/(ise)s$/i,"$1"],[/(kn|[^o]l|w)ives$/i,"$1ife"],[/^((?:ca|e|ha|(?:our|them|your)?se|she|wo)l|lea|loa|shea|thie)ves$/i,"$1f"],[/^(dwar|handkerchie|hoo|scar|whar)ves$/i,"$1f"],[/(antenn|formul|nebul|vertebr|vit)ae$/i,"$1a"],[/(octop|vir|radi|nucle|fung|cact|stimul)(i)$/i,"$1us"],[/(buffal|tomat|tornad)(oes)$/i,"$1o"],[/(ause)s$/i,"$1"],[/(ease)s$/i,"$1"],[/(ious)es$/i,"$1"],[/(ouse)s$/i,"$1"],[/(ose)s$/i,"$1"],[/(..ase)s$/i,"$1"],[/(..[aeiu]s)es$/i,"$1"],[/(vert|ind|cort)(ices)$/i,"$1ex"],[/(matr|append)(ices)$/i,"$1ix"],[/([xo]|ch|ss|sh)es$/i,"$1"],[/men$/i,"man"],[/(n)ews$/i,"$1ews"],[/([ti])a$/i,"$1um"],[/([^aeiouy]|qu)ies$/i,"$1y"],[/(s)eries$/i,"$1eries"],[/(m)ovies$/i,"$1ovie"],[/(cris|ax|test)es$/i,"$1is"],[/(alias|status)es$/i,"$1"],[/(ss)$/i,"$1"],[/(ic)s$/i,"$1"],[/s$/i,""]];const Jm=function(e){return Object.keys(e).reduce((n,t)=>(n[e[t]]=t,n),{})},nl=function(e,n){const{irregularPlurals:t}=n.two,r=Jm(t);if(r.hasOwnProperty(e))return r[e];for(let o=0;o<$t.length;o++)if($t[o][0].test(e)===!0)return e=e.replace($t[o][0],$t[o][1]),e;return e},Km=function(e,n){const t=[e],r=er(e,n);r!==e&&t.push(r);const o=nl(e,n);return o!==e&&t.push(o),t};var qm={toPlural:er,toSingular:nl,all:Km};let gn={Gerund:["ing"],Actor:["erer"],Infinitive:["ate","ize","tion","rify","then","ress","ify","age","nce","ect","ise","ine","ish","ace","ash","ure","tch","end","ack","and","ute","ade","ock","ite","ase","ose","use","ive","int","nge","lay","est","ain","ant","ent","eed","er","le","unk","ung","upt","en"],PastTense:["ept","ed","lt","nt","ew","ld"],PresentTense:["rks","cks","nks","ngs","mps","tes","zes","ers","les","acks","ends","ands","ocks","lays","eads","lls","els","ils","ows","nds","ays","ams","ars","ops","ffs","als","urs","lds","ews","ips","es","ts","ns"],Participle:["ken","wn"]};gn=Object.keys(gn).reduce((e,n)=>(gn[n].forEach(t=>e[t]=n),e),{});const tl=function(e){const n=e.substring(e.length-3);if(gn.hasOwnProperty(n)===!0)return gn[n];const t=e.substring(e.length-2);return gn.hasOwnProperty(t)===!0?gn[t]:e.substring(e.length-1)==="s"?"PresentTense":null},Qm=function(e,n){let t="",r={};n.one&&n.one.prefixes&&(r=n.one.prefixes);let[o,a]=e.split(/ /);return a&&r[o]===!0&&(t=o,o=a,a=""),{prefix:t,verb:o,particle:a}},Qa={are:"be",were:"be",been:"be",is:"be",am:"be",was:"be",be:"be",being:"be"},eo=function(e,n,t){const{fromPast:r,fromPresent:o,fromGerund:a,fromParticiple:i}=n.two.models,{prefix:s,verb:l,particle:u}=Qm(e,n);let c="";if(t||(t=tl(e)),Qa.hasOwnProperty(e))c=Qa[e];else if(t==="Participle")c=ue(l,i);else if(t==="PastTense")c=ue(l,r);else if(t==="PresentTense")c=ue(l,o);else if(t==="Gerund")c=ue(l,a);else return e;return u&&(c+=" "+u),s&&(c=s+" "+c),c},Zm=e=>/ /.test(e)?e.split(/ /):[e,""],vo=function(e,n){const{toPast:t,toPresent:r,toGerund:o,toParticiple:a}=n.two.models;if(e==="be")return{Infinitive:e,Gerund:"being",PastTense:"was",PresentTense:"is"};const[i,s]=Zm(e),l={Infinitive:i,PastTense:ue(i,t),PresentTense:ue(i,r),Gerund:ue(i,o),FutureTense:"will "+i};let u=ue(i,a);if(u!==e&&u!==l.PastTense){const c=n.one.lexicon||{};(c[u]==="Participle"||c[u]==="Adjective")&&(e==="play"&&(u="played"),l.Participle=u)}return s&&Object.keys(l).forEach(c=>{l[c]+=" "+s}),l},Xm=function(e,n){const t=vo(e,n);return delete t.FutureTense,Object.values(t).filter(r=>r)};var Ym={toInfinitive:eo,conjugate:vo,all:Xm};const Ao=function(e,n){const t=n.two.models.toSuperlative;return ue(e,t)},ko=function(e,n){const t=n.two.models.toComparative;return ue(e,t)},e_=function(e,n){const t=n.two.models.fromComparative;return ue(e,t)},n_=function(e,n){const t=n.two.models.fromSuperlative;return ue(e,t)},t_=function(e,n){const t=n.two.models.adjToNoun;return ue(e,t)},rl=function(e="",n=[]){const t=e.length,r=t<=6?t-1:6;for(let o=r;o>=1;o-=1){const a=e.substring(t-o,e.length);if(n[a.length].hasOwnProperty(a)===!0){const i=e.slice(0,t-o),s=n[a.length][a];return i+s}}return null},P="ically",r_=new Set(["analyt"+P,"chem"+P,"class"+P,"clin"+P,"crit"+P,"ecolog"+P,"electr"+P,"empir"+P,"frant"+P,"grammat"+P,"ident"+P,"ideolog"+P,"log"+P,"mag"+P,"mathemat"+P,"mechan"+P,"med"+P,"method"+P,"method"+P,"mus"+P,"phys"+P,"phys"+P,"polit"+P,"pract"+P,"rad"+P,"satir"+P,"statist"+P,"techn"+P,"technolog"+P,"theoret"+P,"typ"+P,"vert"+P,"whims"+P]),o_=[null,{},{ly:""},{ily:"y",bly:"ble",ply:"ple"},{ally:"al",rply:"rp"},{ually:"ual",ially:"ial",cally:"cal",eally:"eal",rally:"ral",nally:"nal",mally:"mal",eeply:"eep",eaply:"eap"},{ically:"ic"}],a_=new Set(["early","only","hourly","daily","weekly","monthly","yearly","mostly","duly","unduly","especially","undoubtedly","conversely","namely","exceedingly","presumably","accordingly","overly","best","latter","little","long","low"]),Za={wholly:"whole",fully:"full",truly:"true",gently:"gentle",singly:"single",customarily:"customary",idly:"idle",publically:"public",quickly:"quick",superbly:"superb",cynically:"cynical",well:"good"},i_=function(e){return e.endsWith("ly")?r_.has(e)?e.replace(/ically/,"ical"):a_.has(e)?null:Za.hasOwnProperty(e)?Za[e]:rl(e,o_)||e:null},s_=[null,{y:"ily"},{ly:"ly",ic:"ically"},{ial:"ially",ual:"ually",tle:"tly",ble:"bly",ple:"ply",ary:"arily"},{},{},{}],Xa={cool:"cooly",whole:"wholly",full:"fully",good:"well",idle:"idly",public:"publicly",single:"singly",special:"especially"},ol=function(e){if(Xa.hasOwnProperty(e))return Xa[e];let n=rl(e,s_);return n||(n=e+"ly"),n},l_=function(e,n){let t=[e];return t.push(Ao(e,n)),t.push(ko(e,n)),t.push(ol(e)),t=t.filter(r=>r),t=new Set(t),Array.from(t)};var u_={toSuperlative:Ao,toComparative:ko,toAdverb:ol,toNoun:t_,fromAdverb:i_,fromSuperlative:n_,fromComparative:e_,all:l_},c_={noun:qm,verb:Ym,adjective:u_},Ya={Singular:(e,n,t,r)=>{const o=r.one.lexicon,a=t.two.transform.noun.toPlural(e,r);o[a]||(n[a]=n[a]||"Plural")},Actor:(e,n,t,r)=>{const o=r.one.lexicon,a=t.two.transform.noun.toPlural(e,r);o[a]||(n[a]=n[a]||["Plural","Actor"])},Comparable:(e,n,t,r)=>{const o=r.one.lexicon,{toSuperlative:a,toComparative:i}=t.two.transform.adjective,s=a(e,r);o[s]||(n[s]=n[s]||"Superlative");const l=i(e,r);o[l]||(n[l]=n[l]||"Comparative"),n[e]="Adjective"},Demonym:(e,n,t,r)=>{const o=t.two.transform.noun.toPlural(e,r);n[o]=n[o]||["Demonym","Plural"]},Infinitive:(e,n,t,r)=>{const o=r.one.lexicon,a=t.two.transform.verb.conjugate(e,r);Object.entries(a).forEach(i=>{!o[i[1]]&&!n[i[1]]&&i[0]!=="FutureTense"&&(n[i[1]]=i[0])})},PhrasalVerb:(e,n,t,r)=>{const o=r.one.lexicon;n[e]=["PhrasalVerb","Infinitive"];const a=r.one._multiCache,[i,s]=e.split(" ");o[i]||(n[i]=n[i]||"Infinitive");const l=t.two.transform.verb.conjugate(i,r);delete l.FutureTense,Object.entries(l).forEach(u=>{if(u[0]==="Actor"||u[1]==="")return;!n[u[1]]&&!o[u[1]]&&(n[u[1]]=u[0]),a[u[1]]=2;const c=u[1]+" "+s;n[c]=n[c]||[u[0],"PhrasalVerb"]})},Multiple:(e,n)=>{n[e]=["Multiple","Cardinal"],n[e+"th"]=["Multiple","Ordinal"],n[e+"ths"]=["Multiple","Fraction"]},Cardinal:(e,n)=>{n[e]=["TextValue","Cardinal"]},Ordinal:(e,n)=>{n[e]=["TextValue","Ordinal"],n[e+"s"]=["TextValue","Fraction"]},Place:(e,n)=>{n[e]=["Place","ProperNoun"]},Region:(e,n)=>{n[e]=["Region","ProperNoun"]}};const d_=function(e,n){const{methods:t,model:r}=n,o={},a={};return Object.keys(e).forEach(i=>{const s=e[i];i=i.toLowerCase().trim(),i=i.replace(/'s\b/,"");const l=i.split(/ /);l.length>1&&(a[l[0]]===void 0||l.length>a[l[0]])&&(a[l[0]]=l.length),Ya.hasOwnProperty(s)===!0&&Ya[s](i,o,t,r),o[i]=o[i]||s}),delete o[""],delete o[null],delete o[" "],{lex:o,_multi:a}},g_=function(e,n){const t=/^[0-9]+$/,r=e[n];if(!r)return!1;const o=new Set(["may","april","august","jan"]);if(r.normal==="like"||o.has(r.normal)||r.tags.has("Place")||r.tags.has("Date"))return!1;if(e[n-1]){const i=e[n-1];if(i.tags.has("Date")||o.has(i.normal)||i.tags.has("Adjective")||r.tags.has("Adjective"))return!1}const a=r.normal;return!((a.length===1||a.length===2||a.length===4)&&t.test(a))},f_=function(e){const n=/[,:;]/,t=[];return e.forEach(r=>{let o=0;r.forEach((a,i)=>{n.test(a.post)&&g_(r,i+1)&&(t.push(r.slice(o,i+1)),o=i+1)}),o<r.length&&t.push(r.slice(o,r.length))}),t},ei={e:["mice","louse","antennae","formulae","nebulae","vertebrae","vitae"],i:["tia","octopi","viri","radii","nuclei","fungi","cacti","stimuli"],n:["men"],t:["feet"]},h_=new Set(["israelis","menus","logos"]),p_=["bus","mas","was","ias","xas","vas","cis","lis","nis","ois","ris","sis","tis","xis","aus","cus","eus","fus","gus","ius","lus","nus","das","ous","pus","rus","sus","tus","xus","aos","igos","ados","ogos","'s","ss"],al=function(e){if(!e||e.length<=3)return!1;if(h_.has(e))return!0;const n=e[e.length-1];return ei.hasOwnProperty(n)?ei[n].find(t=>e.endsWith(t)):!(n!=="s"||p_.find(t=>e.endsWith(t)))};var no={two:{quickSplit:f_,expandLexicon:d_,transform:c_,looksPlural:al}};const m_=function(e){const{irregularPlurals:n}=e.two,{lexicon:t}=e.one;return Object.entries(n).forEach(r=>{t[r[0]]=t[r[0]]||"Singular",t[r[1]]=t[r[1]]||"Plural"}),e},to={one:{lexicon:{}},two:{models:el}},__={"Actor|Verb":"Actor","Adj|Gerund":"Adjective","Adj|Noun":"Adjective","Adj|Past":"Adjective","Adj|Present":"Adjective","Noun|Verb":"Singular","Noun|Gerund":"Gerund","Person|Noun":"Noun","Person|Date":"Month","Person|Verb":"FirstName","Person|Place":"Person","Person|Adj":"Comparative","Plural|Verb":"Plural","Unit|Noun":"Noun"},il=function(e,n){const t={model:n,methods:no},{lex:r,_multi:o}=no.two.expandLexicon(e,t);return Object.assign(n.one.lexicon,r),Object.assign(n.one._multiCache,o),n},b_=function(e,n){return Object.keys(e).forEach(t=>{e[t]==="Uncountable"&&(n.two.uncountable[t]=!0,e[t]="Uncountable")}),n},ni=function(e,n,t){const r=vo(e,to);n[r.PastTense]=n[r.PastTense]||"PastTense",n[r.Gerund]=n[r.Gerund]||"Gerund",t===!0&&(n[r.PresentTense]=n[r.PresentTense]||"PresentTense")},ti=function(e,n,t){const r=Ao(e,t);n[r]=n[r]||"Superlative";const o=ko(e,t);n[o]=n[o]||"Comparative"},y_=function(e,n,t){const r=er(e,t);n[r]=n[r]||"Plural"},w_=function(e,n){const t={},r=n.one.lexicon;return Object.keys(e).forEach(o=>{const a=e[o];if(t[o]=__[a],(a==="Noun|Verb"||a==="Person|Verb"||a==="Actor|Verb")&&ni(o,r,!1),a==="Adj|Present"&&(ni(o,r,!0),ti(o,r,n)),a==="Person|Adj"&&ti(o,r,n),a==="Adj|Gerund"||a==="Noun|Gerund"){const i=eo(o,to,"Gerund");r[i]||(t[i]="Infinitive")}if((a==="Noun|Gerund"||a==="Adj|Noun"||a==="Person|Noun")&&y_(o,r,n),a==="Adj|Past"){const i=eo(o,to,"PastTense");r[i]||(t[i]="Infinitive")}}),n=il(t,n),n},v_=function(e){return e=il(e.one.lexicon,e),e=b_(e.one.lexicon,e),e=w_(e.two.switches,e),e=m_(e),e};let ro={one:{_multiCache:{},lexicon:Dn,frozenLex:om},two:{irregularPlurals:Js,models:el,suffixPatterns:$m,prefixPatterns:xm,endsWith:Cm,neighbours:Nm,regexNormal:Bm,regexText:Mm,regexNumbers:Wm,switches:Yr,clues:Tn,uncountable:{},orgWords:Rm,placeWords:Um}};ro=v_(ro);const A_=function(e,n,t,r){const o=r.methods.one.setTag;if(e.length>=3){const a=/:/;if(e[0].post.match(a)){const s=e[1];if(s.tags.has("Value")||s.tags.has("Email")||s.tags.has("PhoneNumber"))return;o([e[0]],"Expression",r,null,"2-punct-colon''")}}},k_=function(e,n,t,r){const o=r.methods.one.setTag;e[n].post==="-"&&e[n+1]&&o([e[n],e[n+1]],"Hyphenated",r,null,"1-punct-hyphen''")},ri=/^(under|over|mis|re|un|dis|semi)-?/,P_=function(e,n,t){const r=t.two.switches,o=e[n];if(r.hasOwnProperty(o.normal)){o.switch=r[o.normal];return}if(ri.test(o.normal)){const a=o.normal.replace(ri,"");a.length>3&&r.hasOwnProperty(a)&&(o.switch=r[a])}};var oi={};const j_=(e,n,t="")=>{const r=i=>"\x1B[33m\x1B[3m"+i+"\x1B[0m",o=i=>"\x1B[3m"+i+"\x1B[0m",a=e.text||"["+e.implicit+"]";typeof n!="string"&&n.length>2&&(n=n.slice(0,2).join(", #")+" +"),n=typeof n!="string"?n.join(", #"):n,console.log(` ${r(a).padEnd(24)} \x1B[32m→\x1B[0m #${n.padEnd(22)}  ${o(t)}`)},M=function(e,n,t){if(!n||n.length===0||e.frozen===!0)return;const r=typeof process=="undefined"||!oi?self.env||{}:oi;r&&r.DEBUG_TAGS&&j_(e,n,t),e.tags=e.tags||new Set,typeof n=="string"?e.tags.add(n):n.forEach(o=>e.tags.add(o))},$_=["Acronym","Abbreviation","ProperNoun","Uncountable","Possessive","Pronoun","Activity","Honorific","Month"],x_=function(e){!e.tags.has("Noun")||e.tags.has("Plural")||e.tags.has("Singular")||$_.find(n=>e.tags.has(n))||(al(e.normal)?M(e,"Plural","3-plural-guess"):M(e,"Singular","3-singular-guess"))},C_=function(e){const n=e.tags;if(n.has("Verb")&&n.size===1){const t=tl(e.normal);t&&M(e,t,"3-verb-tense-guess")}},dt=function(e,n,t){const r=e[n],o=Array.from(r.tags);for(let a=0;a<o.length;a+=1)if(t.one.tagSet[o[a]]){const i=t.one.tagSet[o[a]].parents;M(r,i,` -inferred by #${o[a]}`)}x_(r),C_(r)},N_=new RegExp("^\\p{Lu}[\\p{Ll}'’]","u"),T_=/[0-9]/,S_=["Date","Month","WeekDay","Unit","Expression"],E_=/[IVX]/,I_=/^[IVXLCDM]{2,}$/,O_=/^M{0,4}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/,D_={li:!0,dc:!0,md:!0,dm:!0,ml:!0},F_=function(e,n,t){const r=e[n];r.index=r.index||[0,0];const o=r.index[1],a=r.text||"";return o!==0&&N_.test(a)===!0&&T_.test(a)===!1?S_.find(i=>r.tags.has(i))||r.pre.match(/["']$/)||r.normal==="the"?null:(dt(e,n,t),!r.tags.has("Noun")&&!r.frozen&&r.tags.clear(),M(r,"ProperNoun","2-titlecase"),!0):a.length>=2&&I_.test(a)&&E_.test(a)&&O_.test(a)&&!D_[r.normal]?(M(r,"RomanNumeral","2-xvii"),!0):null},ai=function(e="",n=[]){const t=e.length;let r=7;t<=r&&(r=t-1);for(let o=r;o>1;o-=1){const a=e.substring(t-o,t);if(n[a.length].hasOwnProperty(a)===!0)return n[a.length][a]}return null},z_=function(e,n,t){const r=e[n];if(r.tags.size===0){let o=ai(r.normal,t.two.suffixPatterns);if(o!==null)return M(r,o,"2-suffix"),r.confidence=.7,!0;if(r.implicit&&(o=ai(r.implicit,t.two.suffixPatterns),o!==null))return M(r,o,"2-implicit-suffix"),r.confidence=.7,!0}return null},ii=/['‘’‛‵′`´]/,yr=function(e,n){for(let t=0;t<n.length;t+=1)if(n[t][0].test(e)===!0)return n[t];return null},G_=function(e="",n){const t=e[e.length-1];if(n.hasOwnProperty(t)===!0){const r=n[t]||[];for(let o=0;o<r.length;o+=1)if(r[o][0].test(e)===!0)return r[o]}return null},L_=function(e,n,t,r){const o=r.methods.one.setTag,{regexText:a,regexNormal:i,regexNumbers:s,endsWith:l}=t.two,u=e[n],c=u.machine||u.normal;let f=u.text;ii.test(u.post)&&!ii.test(u.pre)&&(f+=u.post.trim());let p=yr(f,a)||yr(c,i);return!p&&/[0-9]/.test(c)&&(p=yr(c,s)),!p&&u.tags.size===0&&(p=G_(c,l)),p?(o([u],p[1],r,null,`2-regex-'${p[2]||p[0]}'`),u.confidence=.6,!0):null},H_=function(e="",n=[]){const t=e.length;let r=7;r>t-3&&(r=t-3);for(let o=r;o>2;o-=1){const a=e.substring(0,o);if(n[a.length].hasOwnProperty(a)===!0)return n[a.length][a]}return null},V_=function(e,n,t){const r=e[n];if(r.tags.size===0){const o=H_(r.normal,t.two.prefixPatterns);if(o!==null)return M(r,o,"2-prefix"),r.confidence=.5,!0}return null},B_=1400,M_=2100,W_=new Set(["in","on","by","until","for","to","during","throughout","through","within","before","after","of","this","next","last","circa","around","post","pre","budget","classic","plan","may"]),si=function(e){if(!e)return!1;const n=e.normal||e.implicit;return!!(W_.has(n)||e.tags.has("Date")||e.tags.has("Month")||e.tags.has("WeekDay")||e.tags.has("Year")||e.tags.has("ProperNoun"))},li=function(e){return e?!!(e.tags.has("Ordinal")||e.tags.has("Cardinal")&&e.normal.length<3||e.normal==="is"||e.normal==="was"):!1},ui=function(e){return e&&(e.tags.has("Date")||e.tags.has("Month")||e.tags.has("WeekDay")||e.tags.has("Year"))},R_=function(e,n){const t=e[n];if(t.tags.has("NumericValue")&&t.tags.has("Cardinal")&&t.normal.length===4){const r=Number(t.normal);if(r&&!isNaN(r)&&r>B_&&r<M_){const o=e[n-1],a=e[n+1];if(si(o)||si(a))return M(t,"Year","2-tagYear");if(r>=1920&&r<2025){if(li(o)||li(a))return M(t,"Year","2-tagYear-close");if(ui(e[n-2])||ui(e[n+2]))return M(t,"Year","2-tagYear-far");if(o&&(o.tags.has("Determiner")||o.tags.has("Possessive"))&&a&&a.tags.has("Noun")&&!a.tags.has("Plural"))return M(t,"Year","2-tagYear-noun")}}}return null},U_=function(e,n,t,r){const o=r.methods.one.setTag,a=e[n],i=["PastTense","PresentTense","Auxiliary","Modal","Particle"];a.tags.has("Verb")&&(i.find(l=>a.tags.has(l))||o([a],"Infinitive",r,null,"2-verb-type''"))},sl=/^[A-Z]('s|,)?$/,ll=/^[A-Z-]+$/,ul=/^[A-Z]+s$/,J_=/([A-Z]\.)+[A-Z]?,?$/,K_=/[A-Z]{2,}('s|,)?$/,q_=/([a-z]\.)+[a-z]\.?$/,cl={I:!0,A:!0},Q_={la:!0,ny:!0,us:!0,dc:!0,gb:!0},Z_=function(e,n){let t=e.text;if(ll.test(t)===!1)if(t.length>3&&ul.test(t)===!0)t=t.replace(/s$/,"");else return!1;return t.length>5||cl.hasOwnProperty(t)||n.one.lexicon.hasOwnProperty(e.normal)?!1:J_.test(t)===!0||q_.test(t)===!0||sl.test(t)===!0||K_.test(t)===!0},X_=function(e,n,t){const r=e[n];return r.tags.has("RomanNumeral")||r.tags.has("Acronym")||r.frozen?null:Z_(r,t)?(r.tags.clear(),M(r,["Acronym","Noun"],"3-no-period-acronym"),Q_[r.normal]===!0&&M(r,"Place","3-place-acronym"),ul.test(r.text)===!0&&M(r,"Plural","3-plural-acronym"),!0):!cl.hasOwnProperty(r.text)&&sl.test(r.text)?(r.tags.clear(),M(r,["Acronym","Noun"],"3-one-letter-acronym"),!0):r.tags.has("Organization")&&r.text.length<=3?(M(r,"Acronym","3-org-acronym"),!0):r.tags.has("Organization")&&ll.test(r.text)&&r.text.length<=6?(M(r,"Acronym","3-titlecase-acronym"),!0):null},ci=function(e,n){if(!e)return null;const t=n.find(r=>e.normal===r[0]);return t?t[1]:null},di=function(e,n){if(!e)return null;const t=n.find(r=>e.tags.has(r[0]));return t?t[1]:null},Y_=function(e,n,t){const{leftTags:r,leftWords:o,rightWords:a,rightTags:i}=t.two.neighbours,s=e[n];if(s.tags.size===0){let l=null;if(l=l||ci(e[n-1],o),l=l||ci(e[n+1],a),l=l||di(e[n-1],r),l=l||di(e[n+1],i),l)return M(s,l,"3-[neighbour]"),dt(e,n,t),e[n].confidence=.2,!0}return null},e0=e=>new RegExp("^\\p{Lu}[\\p{Ll}'’]","u").test(e),gi=function(e,n,t){return!e||e.tags.has("FirstName")||e.tags.has("Place")?!1:e.tags.has("ProperNoun")||e.tags.has("Organization")||e.tags.has("Acronym")?!0:!t&&e0(e.text)?n===0?e.tags.has("Singular"):!0:!1},n0=function(e,n,t,r){const o=t.model.two.orgWords,a=t.methods.one.setTag,i=e[n],s=i.machine||i.normal;if(o[s]===!0&&gi(e[n-1],n-1,r)){a([e[n]],"Organization",t,null,"3-[org-word]");for(let l=n;l>=0&&gi(e[l],l,r);l-=1)a([e[l]],"Organization",t,null,"3-[org-word]")}return null},t0=e=>new RegExp("^\\p{Lu}[\\p{Ll}'’]","u").test(e),r0=/'s$/,fi=new Set(["athletic","city","community","eastern","federal","financial","great","historic","historical","local","memorial","municipal","national","northern","provincial","southern","state","western","spring","pine","sunset","view","oak","maple","spruce","cedar","willow"]),o0=new Set(["center","centre","way","range","bar","bridge","field","pit"]),hi=function(e,n,t){if(!e)return!1;const r=e.tags;return r.has("Organization")||r.has("Possessive")||r0.test(e.normal)?!1:r.has("ProperNoun")||r.has("Place")?!0:!t&&t0(e.text)?n===0?r.has("Singular"):!0:!1},a0=function(e,n,t,r){const o=t.model.two.placeWords,a=t.methods.one.setTag,i=e[n],s=i.machine||i.normal;if(o[s]===!0){for(let l=n-1;l>=0;l-=1)if(!fi.has(e[l].normal)){if(hi(e[l],l,r)){a(e.slice(l,n+1),"Place",t,null,"3-[place-of-foo]");continue}break}if(o0.has(s))return!1;for(let l=n+1;l<e.length;l+=1){if(hi(e[l],l,r))return a(e.slice(n,l+1),"Place",t,null,"3-[foo-place]"),!0;if(!(e[l].normal==="of"||fi.has(e[l].normal)))break}}return null},i0=function(e,n,t){let r=!1;const o=e[n].tags;(o.size===0||o.size===1&&(o.has("Hyphenated")||o.has("HashTag")||o.has("Prefix")||o.has("SlashedTerm")))&&(r=!0),r&&(M(e[n],"Noun","3-[fallback]"),dt(e,n,t),e[n].confidence=.1)},s0=/^[A-Z][a-z]/,we=(e,n)=>e[n].tags.has("ProperNoun")&&s0.test(e[n].text)?"Noun":null,pi=(e,n,t)=>n===0&&!e[1]?t:null,l0=function(e,n){return!e[n+1]&&e[n-1]&&e[n-1].tags.has("Determiner")?"Noun":null},u0=function(e,n,t){return n===0&&e.length>3?t:null},mi={"Adj|Gerund":(e,n)=>we(e,n),"Adj|Noun":(e,n)=>we(e,n)||l0(e,n),"Actor|Verb":(e,n)=>we(e,n),"Adj|Past":(e,n)=>we(e,n),"Adj|Present":(e,n)=>we(e,n),"Noun|Gerund":(e,n)=>we(e,n),"Noun|Verb":(e,n)=>n>0&&we(e,n)||pi(e,n,"Infinitive"),"Plural|Verb":(e,n)=>we(e,n)||pi(e,n,"PresentTense")||u0(e,n,"Plural"),"Person|Noun":(e,n)=>we(e,n),"Person|Verb":(e,n)=>n!==0?we(e,n):null,"Person|Adj":(e,n)=>n===0&&e.length>1||we(e,n)?"Person":null};var _i={};const Po=typeof process=="undefined"||!_i?self.env||{}:_i,bi=/^(under|over|mis|re|un|dis|semi)-?/,yi=(e,n)=>{if(!e||!n)return null;const t=e.normal||e.implicit;let r=null;return n.hasOwnProperty(t)&&(r=n[t]),r&&Po.DEBUG_TAGS&&console.log(`
  \x1B[2m\x1B[3m     ↓ - '${t}' \x1B[0m`),r},wi=(e,n={},t)=>{if(!e||!n)return null;let o=Array.from(e.tags).sort((a,i)=>{const s=t[a]?t[a].parents.length:0,l=t[i]?t[i].parents.length:0;return s>l?-1:1}).find(a=>n[a]);return o&&Po.DEBUG_TAGS&&console.log(`  \x1B[2m\x1B[3m      ↓ - '${e.normal||e.implicit}' (#${o})  \x1B[0m`),o=n[o],o},c0=function(e,n,t,r){var s;if(!t)return null;const o=((s=e[n-1])==null?void 0:s.text)!=="also"?n-1:Math.max(0,n-2),a=r.one.tagSet;let i=yi(e[n+1],t.afterWords);return i=i||yi(e[o],t.beforeWords),i=i||wi(e[o],t.beforeTags,a),i=i||wi(e[n+1],t.afterTags,a),i},d0=function(e,n,t){const r=t.model,o=t.methods.one.setTag,{switches:a,clues:i}=r.two,s=e[n];let l=s.normal||s.implicit||"";if(bi.test(l)&&!a[l]&&(l=l.replace(bi,"")),s.switch){const u=s.switch;if(s.tags.has("Acronym")||s.tags.has("PhrasalVerb"))return;let c=c0(e,n,i[u],r);mi[u]&&(c=mi[u](e,n)||c),c?(o([s],c,t,null,`3-[switch] (${u})`),dt(e,n,r)):Po.DEBUG_TAGS&&console.log(`
 -> X  - '${l}'  : (${u})  `)}},g0={there:!0,this:!0,it:!0,him:!0,her:!0,us:!0},f0=function(e,n){const t=n.methods.one.setTag,r=n.model.one._multiCache||{},o=e[0];if((o.switch==="Noun|Verb"||o.tags.has("Infinitive"))&&e.length>=2){if(e.length<4&&!g0[e[1].normal]||!o.tags.has("PhrasalVerb")&&r.hasOwnProperty(o.normal))return;(e[1].tags.has("Noun")||e[1].tags.has("Determiner"))&&(!e.slice(1,3).some(l=>l.tags.has("Verb"))||o.tags.has("#PhrasalVerb"))&&t([o],"Imperative",n,null,"3-[imperative]")}},h0=function(e){if(e.filter(t=>!t.tags.has("ProperNoun")).length<=3)return!1;const n=/^[a-z]/;return e.every(t=>!n.test(t.text))},p0=function(e,n,t){e.forEach(r=>{A_(r,0,n,t)})},m0=function(e,n,t,r){for(let o=0;o<e.length;o+=1)e[o].frozen!==!0&&(P_(e,o,n),r===!1&&F_(e,o,n),z_(e,o,n),L_(e,o,n,t),V_(e,o,n),R_(e,o))},_0=function(e,n,t,r){for(let o=0;o<e.length;o+=1){let a=X_(e,o,n);dt(e,o,n),a=a||Y_(e,o,n),a=a||i0(e,o,n)}for(let o=0;o<e.length;o+=1)e[o].frozen!==!0&&(n0(e,o,t,r),a0(e,o,t,r),d0(e,o,t),U_(e,o,n,t),k_(e,o,n,t));f0(e,t)},b0=function(e){const{methods:n,model:t,world:r}=e,o=e.docs;p0(o,t,r);const a=n.two.quickSplit(o);for(let i=0;i<a.length;i+=1){const s=a[i],l=h0(s);m0(s,t,r,l),_0(s,t,r,l)}return a},vi={Possessive:e=>{let n=e.machine||e.normal||e.text;return n=n.replace(/'s$/,""),n},Plural:(e,n)=>{const t=e.machine||e.normal||e.text;return n.methods.two.transform.noun.toSingular(t,n.model)},Copula:()=>"is",PastTense:(e,n)=>{const t=e.machine||e.normal||e.text;return n.methods.two.transform.verb.toInfinitive(t,n.model,"PastTense")},Gerund:(e,n)=>{const t=e.machine||e.normal||e.text;return n.methods.two.transform.verb.toInfinitive(t,n.model,"Gerund")},PresentTense:(e,n)=>{const t=e.machine||e.normal||e.text;return e.tags.has("Infinitive")?t:n.methods.two.transform.verb.toInfinitive(t,n.model,"PresentTense")},Comparative:(e,n)=>{const t=e.machine||e.normal||e.text;return n.methods.two.transform.adjective.fromComparative(t,n.model)},Superlative:(e,n)=>{const t=e.machine||e.normal||e.text;return n.methods.two.transform.adjective.fromSuperlative(t,n.model)},Adverb:(e,n)=>{const{fromAdverb:t}=n.methods.two.transform.adjective,r=e.machine||e.normal||e.text;return t(r)}},y0=function(e){const n=e.world,t=Object.keys(vi);e.docs.forEach(r=>{for(let o=0;o<r.length;o+=1){const a=r[o];for(let i=0;i<t.length;i+=1)if(a.tags.has(t[i])){const s=vi[t[i]],l=s(a,n);a.normal!==l&&(a.root=l);break}}})},Ai={Adverb:"RB",Comparative:"JJR",Superlative:"JJS",Adjective:"JJ",TO:"Conjunction",Modal:"MD",Auxiliary:"MD",Gerund:"VBG",PastTense:"VBD",Participle:"VBN",PresentTense:"VBZ",Infinitive:"VB",Particle:"RP",Verb:"VB",Pronoun:"PRP",Cardinal:"CD",Conjunction:"CC",Determiner:"DT",Preposition:"IN",QuestionWord:"WP",Expression:"UH",Possessive:"POS",ProperNoun:"NNP",Person:"NNP",Place:"NNP",Organization:"NNP",Singular:"NN",Plural:"NNS",Noun:"NN",There:"EX"},w0=function(e){if(e.tags.has("ProperNoun")&&e.tags.has("Plural"))return"NNPS";if(e.tags.has("Possessive")&&e.tags.has("Pronoun"))return"PRP$";if(e.normal==="there")return"EX";if(e.normal==="to")return"TO";const n=e.tagRank||[];for(let t=0;t<n.length;t+=1)if(Ai.hasOwnProperty(n[t]))return Ai[n[t]];return null},v0=function(e){e.compute("tagRank"),e.docs.forEach(n=>{n.forEach(t=>{t.penn=w0(t)})})};var A0={preTagger:b0,root:y0,penn:v0};const wr=["Person","Place","Organization"];var k0={Noun:{not:["Verb","Adjective","Adverb","Value","Determiner"]},Singular:{is:"Noun",not:["Plural","Uncountable"]},ProperNoun:{is:"Noun"},Person:{is:"Singular",also:["ProperNoun"],not:["Place","Organization","Date"]},FirstName:{is:"Person"},MaleName:{is:"FirstName",not:["FemaleName","LastName"]},FemaleName:{is:"FirstName",not:["MaleName","LastName"]},LastName:{is:"Person",not:["FirstName"]},Honorific:{is:"Person",not:["FirstName","LastName","Value"]},Place:{is:"Singular",not:["Person","Organization"]},Country:{is:"Place",also:["ProperNoun"],not:["City"]},City:{is:"Place",also:["ProperNoun"],not:["Country"]},Region:{is:"Place",also:["ProperNoun"]},Address:{},Organization:{is:"ProperNoun",not:["Person","Place"]},SportsTeam:{is:"Organization"},School:{is:"Organization"},Company:{is:"Organization"},Plural:{is:"Noun",not:["Singular","Uncountable"]},Uncountable:{is:"Noun"},Pronoun:{is:"Noun",not:wr},Actor:{is:"Noun",not:["Place","Organization"]},Activity:{is:"Noun",not:["Person","Place"]},Unit:{is:"Noun",not:wr},Demonym:{is:"Noun",also:["ProperNoun"],not:wr},Possessive:{is:"Noun"},Reflexive:{is:"Pronoun"}},P0={Verb:{not:["Noun","Adjective","Adverb","Value","Expression"]},PresentTense:{is:"Verb",not:["PastTense","FutureTense"]},Infinitive:{is:"PresentTense",not:["Gerund"]},Imperative:{is:"Verb",not:["PastTense","Gerund","Copula"]},Gerund:{is:"PresentTense",not:["Copula"]},PastTense:{is:"Verb",not:["PresentTense","Gerund","FutureTense"]},FutureTense:{is:"Verb",not:["PresentTense","PastTense"]},Copula:{is:"Verb"},Modal:{is:"Verb",not:["Infinitive"]},Participle:{is:"PastTense"},Auxiliary:{is:"Verb",not:["PastTense","PresentTense","Gerund","Conjunction"]},PhrasalVerb:{is:"Verb"},Particle:{is:"PhrasalVerb",not:["PastTense","PresentTense","Copula","Gerund"]},Passive:{is:"Verb"}},j0={Value:{not:["Verb","Adjective","Adverb"]},Ordinal:{is:"Value",not:["Cardinal"]},Cardinal:{is:"Value",not:["Ordinal"]},Fraction:{is:"Value",not:["Noun"]},Multiple:{is:"TextValue"},RomanNumeral:{is:"Cardinal",not:["TextValue"]},TextValue:{is:"Value",not:["NumericValue"]},NumericValue:{is:"Value",not:["TextValue"]},Money:{is:"Cardinal"},Percent:{is:"Value"}},$0={Date:{not:["Verb","Adverb","Adjective"]},Month:{is:"Date",also:["Noun"],not:["Year","WeekDay","Time"]},WeekDay:{is:"Date",also:["Noun"]},Year:{is:"Date",not:["RomanNumeral"]},FinancialQuarter:{is:"Date",not:"Fraction"},Holiday:{is:"Date",also:["Noun"]},Season:{is:"Date"},Timezone:{is:"Date",also:["Noun"],not:["ProperNoun"]},Time:{is:"Date",not:["AtMention"]},Duration:{is:"Date",also:["Noun"]}};const x0=["Noun","Verb","Adjective","Adverb","Value","QuestionWord"];var C0={Adjective:{not:["Noun","Verb","Adverb","Value"]},Comparable:{is:"Adjective"},Comparative:{is:"Adjective"},Superlative:{is:"Adjective",not:["Comparative"]},NumberRange:{},Adverb:{not:["Noun","Verb","Adjective","Value"]},Determiner:{not:["Noun","Verb","Adjective","Adverb","QuestionWord","Conjunction"]},Conjunction:{not:x0},Preposition:{not:["Noun","Verb","Adjective","Adverb","QuestionWord","Determiner"]},QuestionWord:{not:["Determiner"]},Currency:{is:"Noun"},Expression:{not:["Noun","Adjective","Verb","Adverb"]},Abbreviation:{},Url:{not:["HashTag","PhoneNumber","Verb","Adjective","Value","AtMention","Email","SlashedTerm"]},PhoneNumber:{not:["HashTag","Verb","Adjective","Value","AtMention","Email"]},HashTag:{},AtMention:{is:"Noun",not:["HashTag","Email"]},Emoji:{not:["HashTag","Verb","Adjective","Value","AtMention"]},Emoticon:{not:["HashTag","Verb","Adjective","Value","AtMention","SlashedTerm"]},SlashedTerm:{not:["Emoticon","Url","Value"]},Email:{not:["HashTag","Verb","Adjective","Value","AtMention"]},Acronym:{not:["Plural","RomanNumeral","Pronoun","Date"]},Negative:{not:["Noun","Adjective","Value","Expression"]},Condition:{not:["Verb","Adjective","Noun","Value"]},There:{not:["Verb","Adjective","Noun","Value","Conjunction","Preposition"]},Prefix:{not:["Abbreviation","Acronym","ProperNoun"]},Hyphenated:{}};const N0=Object.assign({},k0,P0,j0,$0,C0);var T0={compute:A0,methods:no,model:ro,tags:N0,hooks:["preTagger"]};const S0=/[,)"';:\-–—.…]/,Fe=function(e,n){if(!e.found)return;const t=e.termList();for(let r=0;r<t.length-1;r++){const o=t[r];if(S0.test(o.post))return}t[0].implicit=t[0].normal,t[0].text+=n,t[0].normal+=n,t.slice(1).forEach(r=>{r.implicit=r.normal,r.text="",r.normal=""});for(let r=0;r<t.length-1;r++)t[r].post=t[r].post.replace(/ /,"")},E0=function(){const e=this.not("@hasContraction");let n=e.match("(we|they|you) are");return Fe(n,"'re"),n=e.match("(he|she|they|it|we|you) will"),Fe(n,"'ll"),n=e.match("(he|she|they|it|we) is"),Fe(n,"'s"),n=e.match("#Person is"),Fe(n,"'s"),n=e.match("#Person would"),Fe(n,"'d"),n=e.match("(is|was|had|would|should|could|do|does|have|has|can) not"),Fe(n,"n't"),n=e.match("(i|we|they) have"),Fe(n,"'ve"),n=e.match("(would|should|could) have"),Fe(n,"'ve"),n=e.match("i am"),Fe(n,"'m"),n=e.match("going to"),this},I0=new RegExp("^\\p{Lu}[\\p{Ll}'’]","u"),O0=function(e=""){return e=e.replace(/^ *[a-z\u00C0-\u00FF]/,n=>n.toUpperCase()),e},D0=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Contraction"}expand(){return this.docs.forEach(r=>{const o=I0.test(r[0].text);r.forEach((a,i)=>{a.text=a.implicit||"",delete a.implicit,i<r.length-1&&a.post===""&&(a.post+=" "),a.dirty=!0}),o&&(r[0].text=O0(r[0].text))}),this.compute("normal"),this}}e.prototype.contractions=function(){const t=this.match("@hasContraction+");return new n(this.document,t.pointer)},e.prototype.contract=E0},F0=function(e,n,t){const[r,o]=n;!t||t.length===0||(t=t.map((a,i)=>(a.implicit=a.text,a.machine=a.text,a.pre="",a.post="",a.text="",a.normal="",a.index=[r,o+i],a)),t[0]&&(t[0].pre=e[r][o].pre,t[t.length-1].post=e[r][o].post,t[0].text=e[r][o].text,t[0].normal=e[r][o].normal),e[r].splice(o,1,...t))},z0=/'/,G0=new Set(["been","become"]),L0=new Set(["what","how","when","if","too"]),H0=new Set(["too","also","enough"]),V0=(e,n)=>{for(let t=n+1;t<e.length;t+=1){const r=e[t];if(G0.has(r.normal))return"has";if(L0.has(r.normal)||r.tags.has("Gerund")||r.tags.has("Determiner")||r.tags.has("Adjective")||r.switch==="Adj|Past"&&e[t+1]&&(H0.has(e[t+1].normal)||e[t+1].tags.has("Preposition")))return"is";if(r.tags.has("PastTense"))return e[t+1]&&e[t+1].normal==="for"?"is":"has"}return"is"},B0=function(e,n){const t=e[n].normal.split(z0)[0];if(t==="let")return[t,"us"];if(t==="there"){const r=e[n+1];if(r&&r.tags.has("Plural"))return[t,"are"]}return V0(e,n)==="has"?[t,"has"]:[t,"is"]},M0=/'/,W0=new Set(["better","done","before","it","had"]),R0=new Set(["have","be"]),U0=(e,n)=>{for(let t=n+1;t<e.length;t+=1){const r=e[t];if(W0.has(r.normal))return"had";if(R0.has(r.normal))return"would";if(r.tags.has("PastTense")||r.switch==="Adj|Past")return"had";if(r.tags.has("PresentTense")||r.tags.has("Infinitive"))return"would";if(r.tags.has("#Determiner"))return"had";if(r.tags.has("Adjective"))return"would"}return!1},J0=function(e,n){const t=e[n].normal.split(M0)[0];return t==="how"||t==="what"?[t,"did"]:U0(e,n)==="had"?[t,"had"]:[t,"would"]},K0=function(e,n){for(let t=n-1;t>=0;t-=1)if(e[t].tags.has("Noun")||e[t].tags.has("Pronoun")||e[t].tags.has("Plural")||e[t].tags.has("Singular"))return e[t];return null},q0=function(e,n){if(e[n].normal==="ain't"||e[n].normal==="aint"){if(e[n+1]&&e[n+1].normal==="never")return["have"];const r=K0(e,n);if(r){if(r.normal==="we"||r.normal==="they")return["are","not"];if(r.normal==="i")return["am","not"];if(r.tags&&r.tags.has("Plural"))return["are","not"]}return["is","not"]}return[e[n].normal.replace(/n't/,""),"not"]},Q0={that:!0,there:!0,let:!0,here:!0,everywhere:!0},Z0={in:!0,by:!0,for:!0},X0=new Set(["too","also","enough","about"]),Y0=new Set(["is","are","did","were","could","should","must","had","have"]),e1=(e,n)=>{const t=e[n];if(Q0.hasOwnProperty(t.machine||t.normal))return!1;if(t.tags.has("Possessive"))return!0;if(t.tags.has("QuestionWord")||t.normal==="he's"||t.normal==="she's")return!1;const r=e[n+1];if(!r)return!0;if(t.normal==="it's")return!!r.tags.has("#Noun");if(r.switch=="Noun|Gerund"){const o=e[n+2];return o?o.tags.has("Copula")?!0:(o.normal==="on"||o.normal==="in",!1):!!(t.tags.has("Actor")||t.tags.has("ProperNoun"))}if(r.tags.has("Verb"))return r.tags.has("Infinitive")?!0:r.tags.has("Gerund")?!1:!!r.tags.has("PresentTense");if(r.switch==="Adj|Noun"){const o=e[n+2];if(!o)return!1;if(Y0.has(o.normal))return!0;if(X0.has(o.normal))return!1}if(r.tags.has("Noun")){const o=r.machine||r.normal;return!(o==="here"||o==="there"||o==="everywhere"||r.tags.has("Possessive")||r.tags.has("ProperNoun")&&!t.tags.has("ProperNoun"))}if(e[n-1]&&Z0[e[n-1].normal]===!0)return!0;if(r.tags.has("Adjective")){const o=e[n+2];if(!o)return!1;if(o.tags.has("Noun")&&!o.tags.has("Pronoun")){const a=r.normal;return!(a==="above"||a==="below"||a==="behind")}return o.switch==="Noun|Verb"}return!!r.tags.has("Value")},ki=/'/,n1=function(e){e.forEach((n,t)=>{n.index&&(n.index[1]=t)})},t1=function(e,n,t,r){const o=n.update();o.document=[e];let a=t+r;t>0&&(t-=1),e[a]&&(a+=1),o.ptrs=[[0,t,a]],o.compute(["freeze","lexicon","preTagger","unfreeze"]),n1(e)},Pi={d:(e,n)=>J0(e,n),t:(e,n)=>q0(e,n),s:(e,n,t)=>e1(e,n)?t.methods.one.setTag([e[n]],"Possessive",t,null,"2-contraction"):B0(e,n)},r1=function(e,n){const t=n.fromText(e.join(" "));return t.compute("id"),t.docs[0]},o1=e=>{const{world:n,document:t}=e;t.forEach((r,o)=>{for(let a=r.length-1;a>=0;a-=1){if(r[a].implicit)continue;let i=null;ki.test(r[a].normal)===!0&&(i=r[a].normal.split(ki)[1]);let s=null;if(Pi.hasOwnProperty(i)&&(s=Pi[i](r,a,n)),s){s=r1(s,e),F0(t,[o,a],s),t1(t[o],e,a,s.length);continue}}})};var a1={contractionTwo:o1},i1={compute:a1,api:D0,hooks:["contractionTwo"]},s1=[{match:"[(all|both)] #Determiner #Noun",group:0,tag:"Noun",reason:"all-noun"},{match:"#Copula [(just|alone)]$",group:0,tag:"Adjective",reason:"not-adverb"},{match:"#Singular is #Adverb? [#PastTense$]",group:0,tag:"Adjective",reason:"is-filled"},{match:"[#PastTense] #Singular is",group:0,tag:"Adjective",reason:"smoked-poutine"},{match:"[#PastTense] #Plural are",group:0,tag:"Adjective",reason:"baked-onions"},{match:"well [#PastTense]",group:0,tag:"Adjective",reason:"well-made"},{match:"#Copula [fucked up?]",group:0,tag:"Adjective",reason:"swears-adjective"},{match:"#Singular (seems|appears) #Adverb? [#PastTense$]",group:0,tag:"Adjective",reason:"seems-filled"},{match:"#Copula #Adjective? [(out|in|through)]$",group:0,tag:"Adjective",reason:"still-out"},{match:"^[#Adjective] (the|your) #Noun",group:0,notIf:"(all|even)",tag:"Infinitive",reason:"shut-the"},{match:"the [said] #Noun",group:0,tag:"Adjective",reason:"the-said-card"},{match:"[#Hyphenated (#Hyphenated && #PastTense)] (#Noun|#Conjunction)",group:0,tag:"Adjective",notIf:"#Adverb",reason:"faith-based"},{match:"[#Hyphenated (#Hyphenated && #Gerund)] (#Noun|#Conjunction)",group:0,tag:"Adjective",notIf:"#Adverb",reason:"self-driving"},{match:"[#PastTense (#Hyphenated && #PhrasalVerb)] (#Noun|#Conjunction)",group:0,tag:"Adjective",reason:"dammed-up"},{match:"(#Hyphenated && #Value) fold",tag:"Adjective",reason:"two-fold"},{match:"must (#Hyphenated && #Infinitive)",tag:"Adjective",reason:"must-win"},{match:"(#Hyphenated && #Infinitive) #Hyphenated",tag:"Adjective",notIf:"#PhrasalVerb",reason:"vacuum-sealed"},{match:"too much",tag:"Adverb Adjective",reason:"bit-4"},{match:"a bit much",tag:"Determiner Adverb Adjective",reason:"bit-3"},{match:"[(un|contra|extra|inter|intra|macro|micro|mid|mis|mono|multi|pre|sub|tri|ex)] #Adjective",group:0,tag:["Adjective","Prefix"],reason:"un-skilled"}];const l1="(dark|bright|flat|light|soft|pale|dead|dim|faux|little|wee|sheer|most|near|good|extra|all)",ji="(hard|fast|late|early|high|right|deep|close|direct)";var u1=[{match:"#Adverb [#Adverb] (and|or|then)",group:0,tag:"Adjective",reason:"kinda-sparkly-and"},{match:`[${l1}] #Adjective`,group:0,tag:"Adverb",reason:"dark-green"},{match:"#Copula [far too] #Adjective",group:0,tag:"Adverb",reason:"far-too"},{match:"#Copula [still] (in|#Gerund|#Adjective)",group:0,tag:"Adverb",reason:"was-still-walking"},{match:`#Plural ${ji}`,tag:"#PresentTense #Adverb",reason:"studies-hard"},{match:`#Verb [${ji}] !#Noun?`,group:0,notIf:"(#Copula|get|got|getting|become|became|becoming|feel|feels|feeling|#Determiner|#Preposition)",tag:"Adverb",reason:"shops-direct"},{match:"[#Plural] a lot",tag:"PresentTense",reason:"studies-a-lot"}],c1=[{match:"as [#Gerund] as",group:0,tag:"Adjective",reason:"as-gerund-as"},{match:"more [#Gerund] than",group:0,tag:"Adjective",reason:"more-gerund-than"},{match:"(so|very|extremely) [#Gerund]",group:0,tag:"Adjective",reason:"so-gerund"},{match:"(found|found) it #Adverb? [#Gerund]",group:0,tag:"Adjective",reason:"found-it-gerund"},{match:"a (little|bit|wee) bit? [#Gerund]",group:0,tag:"Adjective",reason:"a-bit-gerund"},{match:"#Gerund [#Gerund]",group:0,tag:"Adjective",notIf:"(impersonating|practicing|considering|assuming)",reason:"looking-annoying"},{match:"(looked|look|looks) #Adverb? [%Adj|Gerund%]",group:0,tag:"Adjective",notIf:"(impersonating|practicing|considering|assuming)",reason:"looked-amazing"},{match:"[%Adj|Gerund%] #Determiner",group:0,tag:"Gerund",reason:"developing-a"},{match:"#Possessive [%Adj|Gerund%] #Noun",group:0,tag:"Adjective",reason:"leading-manufacturer"},{match:"%Noun|Gerund% %Adj|Gerund%",tag:"Gerund #Adjective",reason:"meaning-alluring"},{match:"(face|embrace|reveal|stop|start|resume) %Adj|Gerund%",tag:"#PresentTense #Adjective",reason:"face-shocking"},{match:"(are|were) [%Adj|Gerund%] #Plural",group:0,tag:"Adjective",reason:"are-enduring-symbols"}],d1=[{match:"#Determiner [#Adjective] #Copula",group:0,tag:"Noun",reason:"the-adj-is"},{match:"#Adjective [#Adjective] #Copula",group:0,tag:"Noun",reason:"adj-adj-is"},{match:"(his|its) [%Adj|Noun%]",group:0,tag:"Noun",notIf:"#Hyphenated",reason:"his-fine"},{match:"#Copula #Adverb? [all]",group:0,tag:"Noun",reason:"is-all"},{match:"(have|had) [#Adjective] #Preposition .",group:0,tag:"Noun",reason:"have-fun"},{match:"#Gerund (giant|capital|center|zone|application)",tag:"Noun",reason:"brewing-giant"},{match:"#Preposition (a|an) [#Adjective]$",group:0,tag:"Noun",reason:"an-instant"},{match:"no [#Adjective] #Modal",group:0,tag:"Noun",reason:"no-golden"},{match:"[brand #Gerund?] new",group:0,tag:"Adverb",reason:"brand-new"},{match:"(#Determiner|#Comparative|new|different) [kind]",group:0,tag:"Noun",reason:"some-kind"},{match:"#Possessive [%Adj|Noun%] #Noun",group:0,tag:"Adjective",reason:"her-favourite"},{match:"must && #Hyphenated .",tag:"Adjective",reason:"must-win"},{match:"#Determiner [#Adjective]$",tag:"Noun",notIf:"(this|that|#Comparative|#Superlative)",reason:"the-south"},{match:"(#Noun && #Hyphenated) (#Adjective && #Hyphenated)",tag:"Adjective",notIf:"(this|that|#Comparative|#Superlative)",reason:"company-wide"},{match:"#Determiner [#Adjective] (#Copula|#Determiner)",notIf:"(#Comparative|#Superlative)",group:0,tag:"Noun",reason:"the-poor"},{match:"[%Adj|Noun%] #Noun",notIf:"(#Pronoun|#ProperNoun)",group:0,tag:"Adjective",reason:"stable-foundations"}],g1=[{match:"(slowly|quickly) [#Adjective]",group:0,tag:"Verb",reason:"slowly-adj"},{match:"does (#Adverb|not)? [#Adjective]",group:0,tag:"PresentTense",reason:"does-mean"},{match:"[(fine|okay|cool|ok)] by me",group:0,tag:"Adjective",reason:"okay-by-me"},{match:"i (#Adverb|do)? not? [mean]",group:0,tag:"PresentTense",reason:"i-mean"},{match:"will #Adjective",tag:"Auxiliary Infinitive",reason:"will-adj"},{match:"#Pronoun [#Adjective] #Determiner #Adjective? #Noun",group:0,tag:"Verb",reason:"he-adj-the"},{match:"#Copula [%Adj|Present%] to #Verb",group:0,tag:"Verb",reason:"adj-to"},{match:"#Copula [#Adjective] (well|badly|quickly|slowly)",group:0,tag:"Verb",reason:"done-well"},{match:"#Adjective and [#Gerund] !#Preposition?",group:0,tag:"Adjective",reason:"rude-and-x"},{match:"#Copula #Adverb? (over|under) [#PastTense]",group:0,tag:"Adjective",reason:"over-cooked"},{match:"#Copula #Adjective+ (and|or) [#PastTense]$",group:0,tag:"Adjective",reason:"bland-and-overcooked"},{match:"got #Adverb? [#PastTense] of",group:0,tag:"Adjective",reason:"got-tired-of"},{match:"(seem|seems|seemed|appear|appeared|appears|feel|feels|felt|sound|sounds|sounded) (#Adverb|#Adjective)? [#PastTense]",group:0,tag:"Adjective",reason:"felt-loved"},{match:"(seem|feel|seemed|felt) [#PastTense #Particle?]",group:0,tag:"Adjective",reason:"seem-confused"},{match:"a (bit|little|tad) [#PastTense #Particle?]",group:0,tag:"Adjective",reason:"a-bit-confused"},{match:"not be [%Adj|Past% #Particle?]",group:0,tag:"Adjective",reason:"do-not-be-confused"},{match:"#Copula just [%Adj|Past% #Particle?]",group:0,tag:"Adjective",reason:"is-just-right"},{match:"as [#Infinitive] as",group:0,tag:"Adjective",reason:"as-pale-as"},{match:"[%Adj|Past%] and #Adjective",group:0,tag:"Adjective",reason:"faled-and-oppressive"},{match:"or [#PastTense] #Noun",group:0,tag:"Adjective",notIf:"(#Copula|#Pronoun)",reason:"or-heightened-emotion"},{match:"(become|became|becoming|becomes) [#Verb]",group:0,tag:"Adjective",reason:"become-verb"},{match:"#Possessive [#PastTense] #Noun",group:0,tag:"Adjective",reason:"declared-intentions"},{match:"#Copula #Pronoun [%Adj|Present%]",group:0,tag:"Adjective",reason:"is-he-cool"},{match:"#Copula [%Adj|Past%] with",group:0,tag:"Adjective",notIf:"(associated|worn|baked|aged|armed|bound|fried|loaded|mixed|packed|pumped|filled|sealed)",reason:"is-crowded-with"},{match:"#Copula #Adverb? [%Adj|Present%]$",group:0,tag:"Adjective",reason:"was-empty$"}],f1=[{match:"[still] #Adjective",group:0,tag:"Adverb",reason:"still-advb"},{match:"[still] #Verb",group:0,tag:"Adverb",reason:"still-verb"},{match:"[so] #Adjective",group:0,tag:"Adverb",reason:"so-adv"},{match:"[way] #Comparative",group:0,tag:"Adverb",reason:"way-adj"},{match:"[way] #Adverb #Adjective",group:0,tag:"Adverb",reason:"way-too-adj"},{match:"[all] #Verb",group:0,tag:"Adverb",reason:"all-verb"},{match:"#Verb  [like]",group:0,notIf:"(#Modal|#PhrasalVerb)",tag:"Adverb",reason:"verb-like"},{match:"(barely|hardly) even",tag:"Adverb",reason:"barely-even"},{match:"[even] #Verb",group:0,tag:"Adverb",reason:"even-walk"},{match:"[even] #Comparative",group:0,tag:"Adverb",reason:"even-worse"},{match:"[even] (#Determiner|#Possessive)",group:0,tag:"#Adverb",reason:"even-the"},{match:"even left",tag:"#Adverb #Verb",reason:"even-left"},{match:"[way] #Adjective",group:0,tag:"#Adverb",reason:"way-over"},{match:"#PresentTense [(hard|quick|bright|slow|fast|backwards|forwards)]",notIf:"#Copula",group:0,tag:"Adverb",reason:"lazy-ly"},{match:"[much] #Adjective",group:0,tag:"Adverb",reason:"bit-1"},{match:"#Copula [#Adverb]$",group:0,tag:"Adjective",reason:"is-well"},{match:"a [(little|bit|wee) bit?] #Adjective",group:0,tag:"Adverb",reason:"a-bit-cold"},{match:"[(super|pretty)] #Adjective",group:0,tag:"Adverb",reason:"super-strong"},{match:"(become|fall|grow) #Adverb? [#PastTense]",group:0,tag:"Adjective",reason:"overly-weakened"},{match:"(a|an) #Adverb [#Participle] #Noun",group:0,tag:"Adjective",reason:"completely-beaten"},{match:"#Determiner #Adverb? [close]",group:0,tag:"Adjective",reason:"a-close"},{match:"#Gerund #Adverb? [close]",group:0,tag:"Adverb",notIf:"(getting|becoming|feeling)",reason:"being-close"},{match:"(the|those|these|a|an) [#Participle] #Noun",group:0,tag:"Adjective",reason:"blown-motor"},{match:"(#PresentTense|#PastTense) [back]",group:0,tag:"Adverb",notIf:"(#PhrasalVerb|#Copula)",reason:"charge-back"},{match:"#Verb [around]",group:0,tag:"Adverb",notIf:"#PhrasalVerb",reason:"send-around"},{match:"[later] #PresentTense",group:0,tag:"Adverb",reason:"later-say"},{match:"#Determiner [well] !#PastTense?",group:0,tag:"Noun",reason:"the-well"},{match:"#Adjective [enough]",group:0,tag:"Adverb",reason:"high-enough"}],h1=[{match:"#Holiday (day|eve)",tag:"Holiday",reason:"holiday-day"},{match:"#Value of #Month",tag:"Date",reason:"value-of-month"},{match:"#Cardinal #Month",tag:"Date",reason:"cardinal-month"},{match:"#Month #Value to #Value",tag:"Date",reason:"value-to-value"},{match:"#Month the #Value",tag:"Date",reason:"month-the-value"},{match:"(#WeekDay|#Month) #Value",tag:"Date",reason:"date-value"},{match:"#Value (#WeekDay|#Month)",tag:"Date",reason:"value-date"},{match:"(#TextValue && #Date) #TextValue",tag:"Date",reason:"textvalue-date"},{match:"#Month #NumberRange",tag:"Date",reason:"aug 20-21"},{match:"#WeekDay #Month #Ordinal",tag:"Date",reason:"week mm-dd"},{match:"#Month #Ordinal #Cardinal",tag:"Date",reason:"mm-dd-yyy"},{match:"(#Place|#Demonmym|#Time) (standard|daylight|central|mountain)? time",tag:"Timezone",reason:"std-time"},{match:"(eastern|mountain|pacific|central|atlantic) (standard|daylight|summer)? time",tag:"Timezone",reason:"eastern-time"},{match:"#Time [(eastern|mountain|pacific|central|est|pst|gmt)]",group:0,tag:"Timezone",reason:"5pm-central"},{match:"(central|western|eastern) european time",tag:"Timezone",reason:"cet"}],p1=[{match:"[sun] the #Ordinal",tag:"WeekDay",reason:"sun-the-5th"},{match:"[sun] #Date",group:0,tag:"WeekDay",reason:"sun-feb"},{match:"#Date (on|this|next|last|during)? [sun]",group:0,tag:"WeekDay",reason:"1pm-sun"},{match:"(in|by|before|during|on|until|after|of|within|all) [sat]",group:0,tag:"WeekDay",reason:"sat"},{match:"(in|by|before|during|on|until|after|of|within|all) [wed]",group:0,tag:"WeekDay",reason:"wed"},{match:"(in|by|before|during|on|until|after|of|within|all) [march]",group:0,tag:"Month",reason:"march"},{match:"[sat] #Date",group:0,tag:"WeekDay",reason:"sat-feb"},{match:"#Preposition [(march|may)]",group:0,tag:"Month",reason:"in-month"},{match:"(this|next|last) (march|may) !#Infinitive?",tag:"#Date #Month",reason:"this-month"},{match:"(march|may) the? #Value",tag:"#Month #Date #Date",reason:"march-5th"},{match:"#Value of? (march|may)",tag:"#Date #Date #Month",reason:"5th-of-march"},{match:"[(march|may)] .? #Date",group:0,tag:"Month",reason:"march-and-feb"},{match:"#Date .? [(march|may)]",group:0,tag:"Month",reason:"feb-and-march"},{match:"#Adverb [(march|may)]",group:0,tag:"Verb",reason:"quickly-march"},{match:"[(march|may)] #Adverb",group:0,tag:"Verb",reason:"march-quickly"},{match:"#Value (am|pm)",tag:"Time",reason:"2-am"}];const m1="(feel|sense|process|rush|side|bomb|bully|challenge|cover|crush|dump|exchange|flow|function|issue|lecture|limit|march|process)";var _1=[{match:"(the|any) [more]",group:0,tag:"Singular",reason:"more-noun"},{match:"[more] #Noun",group:0,tag:"Adjective",reason:"more-noun"},{match:"(right|rights) of .",tag:"Noun",reason:"right-of"},{match:"a [bit]",group:0,tag:"Singular",reason:"bit-2"},{match:"a [must]",group:0,tag:"Singular",reason:"must-2"},{match:"(we|us) [all]",group:0,tag:"Noun",reason:"we all"},{match:"due to [#Verb]",group:0,tag:"Noun",reason:"due-to"},{match:"some [#Verb] #Plural",group:0,tag:"Noun",reason:"determiner6"},{match:"#Possessive #Ordinal [#PastTense]",group:0,tag:"Noun",reason:"first-thought"},{match:"(the|this|those|these) #Adjective [%Verb|Noun%]",group:0,tag:"Noun",notIf:"#Copula",reason:"the-adj-verb"},{match:"(the|this|those|these) #Adverb #Adjective [#Verb]",group:0,tag:"Noun",reason:"determiner4"},{match:"the [#Verb] #Preposition .",group:0,tag:"Noun",reason:"determiner1"},{match:"(a|an|the) [#Verb] of",group:0,tag:"Noun",reason:"the-verb-of"},{match:"#Determiner #Noun of [#Verb]",group:0,tag:"Noun",notIf:"#Gerund",reason:"noun-of-noun"},{match:"#PastTense #Preposition [#PresentTense]",group:0,notIf:"#Gerund",tag:"Noun",reason:"ended-in-ruins"},{match:"#Conjunction [u]",group:0,tag:"Pronoun",reason:"u-pronoun-2"},{match:"[u] #Verb",group:0,tag:"Pronoun",reason:"u-pronoun-1"},{match:"#Determiner [(western|eastern|northern|southern|central)] #Noun",group:0,tag:"Noun",reason:"western-line"},{match:"(#Singular && @hasHyphen) #PresentTense",tag:"Noun",reason:"hyphen-verb"},{match:"is no [#Verb]",group:0,tag:"Noun",reason:"is-no-verb"},{match:"do [so]",group:0,tag:"Noun",reason:"so-noun"},{match:"#Determiner [(shit|damn|hell)]",group:0,tag:"Noun",reason:"swears-noun"},{match:"to [(shit|hell)]",group:0,tag:"Noun",reason:"to-swears"},{match:"(the|these) [#Singular] (were|are)",group:0,tag:"Plural",reason:"singular-were"},{match:"a #Noun+ or #Adverb+? [#Verb]",group:0,tag:"Noun",reason:"noun-or-noun"},{match:"(the|those|these|a|an) #Adjective? [#PresentTense #Particle?]",group:0,tag:"Noun",notIf:"(seem|appear|include|#Gerund|#Copula)",reason:"det-inf"},{match:"#Noun #Actor",tag:"Actor",notIf:"(#Person|#Pronoun)",reason:"thing-doer"},{match:"#Gerund #Actor",tag:"Actor",reason:"gerund-doer"},{match:"co #Singular",tag:"Actor",reason:"co-noun"},{match:"[#Noun+] #Actor",group:0,tag:"Actor",notIf:"(#Honorific|#Pronoun|#Possessive)",reason:"air-traffic-controller"},{match:"(urban|cardiac|cardiovascular|respiratory|medical|clinical|visual|graphic|creative|dental|exotic|fine|certified|registered|technical|virtual|professional|amateur|junior|senior|special|pharmaceutical|theoretical)+ #Noun? #Actor",tag:"Actor",reason:"fine-artist"},{match:"#Noun+ (coach|chef|king|engineer|fellow|personality|boy|girl|man|woman|master)",tag:"Actor",reason:"dance-coach"},{match:"chief . officer",tag:"Actor",reason:"chief-x-officer"},{match:"chief of #Noun+",tag:"Actor",reason:"chief-of-police"},{match:"senior? vice? president of #Noun+",tag:"Actor",reason:"president-of"},{match:"#Determiner [sun]",group:0,tag:"Singular",reason:"the-sun"},{match:"#Verb (a|an) [#Value]$",group:0,tag:"Singular",reason:"did-a-value"},{match:"the [(can|will|may)]",group:0,tag:"Singular",reason:"the can"},{match:"#FirstName #Acronym? (#Possessive && #LastName)",tag:"Possessive",reason:"name-poss"},{match:"#Organization+ #Possessive",tag:"Possessive",reason:"org-possessive"},{match:"#Place+ #Possessive",tag:"Possessive",reason:"place-possessive"},{match:"#Possessive #PresentTense #Particle?",notIf:"(#Gerund|her)",tag:"Noun",reason:"possessive-verb"},{match:"(my|our|their|her|his|its) [(#Plural && #Actor)] #Noun",tag:"Possessive",reason:"my-dads"},{match:"#Value of a [second]",group:0,unTag:"Value",tag:"Singular",reason:"10th-of-a-second"},{match:"#Value [seconds]",group:0,unTag:"Value",tag:"Plural",reason:"10-seconds"},{match:"in [#Infinitive]",group:0,tag:"Singular",reason:"in-age"},{match:"a [#Adjective] #Preposition",group:0,tag:"Noun",reason:"a-minor-in"},{match:"#Determiner [#Singular] said",group:0,tag:"Actor",reason:"the-actor-said"},{match:`#Determiner #Noun [${m1}] !(#Preposition|to|#Adverb)?`,group:0,tag:"Noun",reason:"the-noun-sense"},{match:"[#PresentTense] (of|by|for) (a|an|the) #Noun #Copula",group:0,tag:"Plural",reason:"photographs-of"},{match:"#Infinitive and [%Noun|Verb%]",group:0,tag:"Infinitive",reason:"fight and win"},{match:"#Noun and [#Verb] and #Noun",group:0,tag:"Noun",reason:"peace-and-flowers"},{match:"the #Cardinal [%Adj|Noun%]",group:0,tag:"Noun",reason:"the-1992-classic"},{match:"#Copula the [%Adj|Noun%] #Noun",group:0,tag:"Adjective",reason:"the-premier-university"},{match:"i #Verb [me] #Noun",group:0,tag:"Possessive",reason:"scottish-me"},{match:"[#PresentTense] (music|class|lesson|night|party|festival|league|ceremony)",group:0,tag:"Noun",reason:"dance-music"},{match:"[wit] (me|it)",group:0,tag:"Presposition",reason:"wit-me"},{match:"#PastTense #Possessive [#Verb]",group:0,tag:"Noun",notIf:"(saw|made)",reason:"left-her-boots"},{match:"#Value [%Plural|Verb%]",group:0,tag:"Plural",notIf:"(one|1|a|an)",reason:"35-signs"},{match:"had [#PresentTense]",group:0,tag:"Noun",notIf:"(#Gerund|come|become)",reason:"had-time"},{match:"%Adj|Noun% %Noun|Verb%",tag:"#Adjective #Noun",notIf:"#ProperNoun #Noun",reason:"instant-access"},{match:"#Determiner [%Adj|Noun%] #Conjunction",group:0,tag:"Noun",reason:"a-rep-to"},{match:"#Adjective #Noun [%Plural|Verb%]$",group:0,tag:"Plural",notIf:"#Pronoun",reason:"near-death-experiences"},{match:"#Possessive #Noun [%Plural|Verb%]$",group:0,tag:"Plural",reason:"your-guild-colors"}],b1=[{match:"(this|that|the|a|an) [#Gerund #Infinitive]",group:0,tag:"Singular",reason:"the-planning-process"},{match:"(that|the) [#Gerund #PresentTense]",group:0,ifNo:"#Copula",tag:"Plural",reason:"the-paving-stones"},{match:"#Determiner [#Gerund] #Noun",group:0,tag:"Adjective",reason:"the-gerund-noun"},{match:"#Pronoun #Infinitive [#Gerund] #PresentTense",group:0,tag:"Noun",reason:"tipping-sucks"},{match:"#Adjective [#Gerund]",group:0,tag:"Noun",notIf:"(still|even|just)",reason:"early-warning"},{match:"[#Gerund] #Adverb? not? #Copula",group:0,tag:"Activity",reason:"gerund-copula"},{match:"#Copula [(#Gerund|#Activity)] #Copula",group:0,tag:"Gerund",reason:"are-doing-is"},{match:"[#Gerund] #Modal",group:0,tag:"Activity",reason:"gerund-modal"},{match:"#Singular for [%Noun|Gerund%]",group:0,tag:"Gerund",reason:"noun-for-gerund"},{match:"#Comparative (for|at) [%Noun|Gerund%]",group:0,tag:"Gerund",reason:"better-for-gerund"},{match:"#PresentTense the [#Gerund]",group:0,tag:"Noun",reason:"keep-the-touching"}],y1=[{match:"#Infinitive (this|that|the) [#Infinitive]",group:0,tag:"Noun",reason:"do-this-dance"},{match:"#Gerund #Determiner [#Infinitive]",group:0,tag:"Noun",reason:"running-a-show"},{match:"#Determiner (only|further|just|more|backward) [#Infinitive]",group:0,tag:"Noun",reason:"the-only-reason"},{match:"(the|this|a|an) [#Infinitive] #Adverb? #Verb",group:0,tag:"Noun",reason:"determiner5"},{match:"#Determiner #Adjective #Adjective? [#Infinitive]",group:0,tag:"Noun",reason:"a-nice-inf"},{match:"#Determiner #Demonym [#PresentTense]",group:0,tag:"Noun",reason:"mexican-train"},{match:"#Adjective #Noun+ [#Infinitive] #Copula",group:0,tag:"Noun",reason:"career-move"},{match:"at some [#Infinitive]",group:0,tag:"Noun",reason:"at-some-inf"},{match:"(go|goes|went) to [#Infinitive]",group:0,tag:"Noun",reason:"goes-to-verb"},{match:"(a|an) #Adjective? #Noun [#Infinitive] (#Preposition|#Noun)",group:0,notIf:"from",tag:"Noun",reason:"a-noun-inf"},{match:"(a|an) #Noun [#Infinitive]$",group:0,tag:"Noun",reason:"a-noun-inf2"},{match:"#Gerund #Adjective? for [#Infinitive]",group:0,tag:"Noun",reason:"running-for"},{match:"about [#Infinitive]",group:0,tag:"Singular",reason:"about-love"},{match:"#Plural on [#Infinitive]",group:0,tag:"Noun",reason:"on-stage"},{match:"any [#Infinitive]",group:0,tag:"Noun",reason:"any-charge"},{match:"no [#Infinitive]",group:0,tag:"Noun",reason:"no-doubt"},{match:"number of [#PresentTense]",group:0,tag:"Noun",reason:"number-of-x"},{match:"(taught|teaches|learns|learned) [#PresentTense]",group:0,tag:"Noun",reason:"teaches-x"},{match:"(try|use|attempt|build|make) [#Verb #Particle?]",notIf:"(#Copula|#Noun|sure|fun|up)",group:0,tag:"Noun",reason:"do-verb"},{match:"^[#Infinitive] (is|was)",group:0,tag:"Noun",reason:"checkmate-is"},{match:"#Infinitive much [#Infinitive]",group:0,tag:"Noun",reason:"get-much"},{match:"[cause] #Pronoun #Verb",group:0,tag:"Conjunction",reason:"cause-cuz"},{match:"the #Singular [#Infinitive] #Noun",group:0,tag:"Noun",notIf:"#Pronoun",reason:"cardio-dance"},{match:"#Determiner #Modal [#Noun]",group:0,tag:"PresentTense",reason:"should-smoke"},{match:"this [#Plural]",group:0,tag:"PresentTense",notIf:"(#Preposition|#Date)",reason:"this-verbs"},{match:"#Noun that [#Plural]",group:0,tag:"PresentTense",notIf:"(#Preposition|#Pronoun|way)",reason:"voice-that-rocks"},{match:"that [#Plural] to",group:0,tag:"PresentTense",notIf:"#Preposition",reason:"that-leads-to"},{match:"(let|make|made) (him|her|it|#Person|#Place|#Organization)+ [#Singular] (a|an|the|it)",group:0,tag:"Infinitive",reason:"let-him-glue"},{match:"#Verb (all|every|each|most|some|no) [#PresentTense]",notIf:"#Modal",group:0,tag:"Noun",reason:"all-presentTense"},{match:"(had|have|#PastTense) #Adjective [#PresentTense]",group:0,tag:"Noun",notIf:"better",reason:"adj-presentTense"},{match:"#Value #Adjective [#PresentTense]",group:0,tag:"Noun",notIf:"#Copula",reason:"one-big-reason"},{match:"#PastTense #Adjective+ [#PresentTense]",group:0,tag:"Noun",notIf:"(#Copula|better)",reason:"won-wide-support"},{match:"(many|few|several|couple) [#PresentTense]",group:0,tag:"Noun",notIf:"#Copula",reason:"many-poses"},{match:"#Determiner #Adverb #Adjective [%Noun|Verb%]",group:0,tag:"Noun",notIf:"#Copula",reason:"very-big-dream"},{match:"from #Noun to [%Noun|Verb%]",group:0,tag:"Noun",reason:"start-to-finish"},{match:"(for|with|of) #Noun (and|or|not) [%Noun|Verb%]",group:0,tag:"Noun",notIf:"#Pronoun",reason:"for-food-and-gas"},{match:"#Adjective #Adjective [#PresentTense]",group:0,tag:"Noun",notIf:"#Copula",reason:"adorable-little-store"},{match:"#Gerund #Adverb? #Comparative [#PresentTense]",group:0,tag:"Noun",notIf:"#Copula",reason:"higher-costs"},{match:"(#Noun && @hasComma) #Noun (and|or) [#PresentTense]",group:0,tag:"Noun",notIf:"#Copula",reason:"noun-list"},{match:"(many|any|some|several) [#PresentTense] for",group:0,tag:"Noun",reason:"any-verbs-for"},{match:"to #PresentTense #Noun [#PresentTense] #Preposition",group:0,tag:"Noun",reason:"gas-exchange"},{match:"#PastTense (until|as|through|without) [#PresentTense]",group:0,tag:"Noun",reason:"waited-until-release"},{match:"#Gerund like #Adjective? [#PresentTense]",group:0,tag:"Plural",reason:"like-hot-cakes"},{match:"some #Adjective [#PresentTense]",group:0,tag:"Noun",reason:"some-reason"},{match:"for some [#PresentTense]",group:0,tag:"Noun",reason:"for-some-reason"},{match:"(same|some|the|that|a) kind of [#PresentTense]",group:0,tag:"Noun",reason:"some-kind-of"},{match:"(same|some|the|that|a) type of [#PresentTense]",group:0,tag:"Noun",reason:"some-type-of"},{match:"#Gerund #Adjective #Preposition [#PresentTense]",group:0,tag:"Noun",reason:"doing-better-for-x"},{match:"(get|got|have) #Comparative [#PresentTense]",group:0,tag:"Noun",reason:"got-better-aim"},{match:"whose [#PresentTense] #Copula",group:0,tag:"Noun",reason:"whos-name-was"},{match:"#PhrasalVerb #Particle #Preposition [#PresentTense]",group:0,tag:"Noun",reason:"given-up-on-x"},{match:"there (are|were) #Adjective? [#PresentTense]",group:0,tag:"Plural",reason:"there-are"},{match:"#Value [#PresentTense] of",group:0,notIf:"(one|1|#Copula|#Infinitive)",tag:"Plural",reason:"2-trains"},{match:"[#PresentTense] (are|were) #Adjective",group:0,tag:"Plural",reason:"compromises-are-possible"},{match:"^[(hope|guess|thought|think)] #Pronoun #Verb",group:0,tag:"Infinitive",reason:"suppose-i"},{match:"#Possessive #Adjective [#Verb]",group:0,tag:"Noun",notIf:"#Copula",reason:"our-full-support"},{match:"[(tastes|smells)] #Adverb? #Adjective",group:0,tag:"PresentTense",reason:"tastes-good"},{match:"#Copula #Gerund [#PresentTense] !by?",group:0,tag:"Noun",notIf:"going",reason:"ignoring-commute"},{match:"#Determiner #Adjective? [(shed|thought|rose|bid|saw|spelt)]",group:0,tag:"Noun",reason:"noun-past"},{match:"how to [%Noun|Verb%]",group:0,tag:"Infinitive",reason:"how-to-noun"},{match:"which [%Noun|Verb%] #Noun",group:0,tag:"Infinitive",reason:"which-boost-it"},{match:"#Gerund [%Plural|Verb%]",group:0,tag:"Plural",reason:"asking-questions"},{match:"(ready|available|difficult|hard|easy|made|attempt|try) to [%Noun|Verb%]",group:0,tag:"Infinitive",reason:"ready-to-noun"},{match:"(bring|went|go|drive|run|bike) to [%Noun|Verb%]",group:0,tag:"Noun",reason:"bring-to-noun"},{match:"#Modal #Noun [%Noun|Verb%]",group:0,tag:"Infinitive",reason:"would-you-look"},{match:"#Copula just [#Infinitive]",group:0,tag:"Noun",reason:"is-just-spam"},{match:"^%Noun|Verb% %Plural|Verb%",tag:"Imperative #Plural",reason:"request-copies"},{match:"#Adjective #Plural and [%Plural|Verb%]",group:0,tag:"#Plural",reason:"pickles-and-drinks"},{match:"#Determiner #Year [#Verb]",group:0,tag:"Noun",reason:"the-1968-film"},{match:"#Determiner [#PhrasalVerb #Particle]",group:0,tag:"Noun",reason:"the-break-up"},{match:"#Determiner [%Adj|Noun%] #Noun",group:0,tag:"Adjective",notIf:"(#Pronoun|#Possessive|#ProperNoun)",reason:"the-individual-goals"},{match:"[%Noun|Verb%] or #Infinitive",group:0,tag:"Infinitive",reason:"work-or-prepare"},{match:"to #Infinitive [#PresentTense]",group:0,tag:"Noun",notIf:"(#Gerund|#Copula|help)",reason:"to-give-thanks"},{match:"[#Noun] me",group:0,tag:"Verb",reason:"kills-me"},{match:"%Plural|Verb% %Plural|Verb%",tag:"#PresentTense #Plural",reason:"removes-wrinkles"}],w1=[{match:"#Money and #Money #Currency?",tag:"Money",reason:"money-and-money"},{match:"#Value #Currency [and] #Value (cents|ore|centavos|sens)",group:0,tag:"money",reason:"and-5-cents"},{match:"#Value (mark|rand|won|rub|ore)",tag:"#Money #Currency",reason:"4-mark"},{match:"a pound",tag:"#Money #Unit",reason:"a-pound"},{match:"#Value (pound|pounds)",tag:"#Money #Unit",reason:"4-pounds"}],v1=[{match:"[(half|quarter)] of? (a|an)",group:0,tag:"Fraction",reason:"millionth"},{match:"#Adverb [half]",group:0,tag:"Fraction",reason:"nearly-half"},{match:"[half] the",group:0,tag:"Fraction",reason:"half-the"},{match:"#Cardinal and a half",tag:"Fraction",reason:"and-a-half"},{match:"#Value (halves|halfs|quarters)",tag:"Fraction",reason:"two-halves"},{match:"a #Ordinal",tag:"Fraction",reason:"a-quarter"},{match:"[#Cardinal+] (#Fraction && /s$/)",tag:"Fraction",reason:"seven-fifths"},{match:"[#Cardinal+ #Ordinal] of .",group:0,tag:"Fraction",reason:"ordinal-of"},{match:"[(#NumericValue && #Ordinal)] of .",group:0,tag:"Fraction",reason:"num-ordinal-of"},{match:"(a|one) #Cardinal?+ #Ordinal",tag:"Fraction",reason:"a-ordinal"},{match:"#Cardinal+ out? of every? #Cardinal",tag:"Fraction",reason:"out-of"}],A1=[{match:"#Cardinal [second]",tag:"Unit",reason:"one-second"},{match:"!once? [(a|an)] (#Duration|hundred|thousand|million|billion|trillion)",group:0,tag:"Value",reason:"a-is-one"},{match:"1 #Value #PhoneNumber",tag:"PhoneNumber",reason:"1-800-Value"},{match:"#NumericValue #PhoneNumber",tag:"PhoneNumber",reason:"(800) PhoneNumber"},{match:"#Demonym #Currency",tag:"Currency",reason:"demonym-currency"},{match:"#Value [(buck|bucks|grand)]",group:0,tag:"Currency",reason:"value-bucks"},{match:"[#Value+] #Currency",group:0,tag:"Money",reason:"15 usd"},{match:"[second] #Noun",group:0,tag:"Ordinal",reason:"second-noun"},{match:"#Value+ [#Currency]",group:0,tag:"Unit",reason:"5-yan"},{match:"#Value [(foot|feet)]",group:0,tag:"Unit",reason:"foot-unit"},{match:"#Value [#Abbreviation]",group:0,tag:"Unit",reason:"value-abbr"},{match:"#Value [k]",group:0,tag:"Unit",reason:"value-k"},{match:"#Unit an hour",tag:"Unit",reason:"unit-an-hour"},{match:"(minus|negative) #Value",tag:"Value",reason:"minus-value"},{match:"#Value (point|decimal) #Value",tag:"Value",reason:"value-point-value"},{match:"#Determiner [(half|quarter)] #Ordinal",group:0,tag:"Value",reason:"half-ordinal"},{match:"#Multiple+ and #Value",tag:"Value",reason:"magnitude-and-value"},{match:"#Value #Unit [(per|an) (hr|hour|sec|second|min|minute)]",group:0,tag:"Unit",reason:"12-miles-per-second"},{match:"#Value [(square|cubic)] #Unit",group:0,tag:"Unit",reason:"square-miles"}],k1=[{match:"#Copula [(#Noun|#PresentTense)] #LastName",group:0,tag:"FirstName",reason:"copula-noun-lastname"},{match:"(sister|pope|brother|father|aunt|uncle|grandpa|grandfather|grandma) #ProperNoun",tag:"Person",reason:"lady-titlecase",safe:!0},{match:"#FirstName [#Determiner #Noun] #LastName",group:0,tag:"Person",reason:"first-noun-last"},{match:"#ProperNoun (b|c|d|e|f|g|h|j|k|l|m|n|o|p|q|r|s|t|u|v|w|x|y|z) #ProperNoun",tag:"Person",reason:"titlecase-acronym-titlecase",safe:!0},{match:"#Acronym #LastName",tag:"Person",reason:"acronym-lastname",safe:!0},{match:"#Person (jr|sr|md)",tag:"Person",reason:"person-honorific"},{match:"#Honorific #Acronym",tag:"Person",reason:"Honorific-TitleCase"},{match:"#Person #Person the? #RomanNumeral",tag:"Person",reason:"roman-numeral"},{match:"#FirstName [/^[^aiurck]$/]",group:0,tag:["Acronym","Person"],reason:"john-e"},{match:"#Noun van der? #Noun",tag:"Person",reason:"van der noun",safe:!0},{match:"(king|queen|prince|saint|lady) of #Noun",tag:"Person",reason:"king-of-noun",safe:!0},{match:"(prince|lady) #Place",tag:"Person",reason:"lady-place"},{match:"(king|queen|prince|saint) #ProperNoun",tag:"Person",notIf:"#Place",reason:"saint-foo"},{match:"al (#Person|#ProperNoun)",tag:"Person",reason:"al-borlen",safe:!0},{match:"#FirstName de #Noun",tag:"Person",reason:"bill-de-noun"},{match:"#FirstName (bin|al) #Noun",tag:"Person",reason:"bill-al-noun"},{match:"#FirstName #Acronym #ProperNoun",tag:"Person",reason:"bill-acronym-title"},{match:"#FirstName #FirstName #ProperNoun",tag:"Person",reason:"bill-firstname-title"},{match:"#Honorific #FirstName? #ProperNoun",tag:"Person",reason:"dr-john-Title"},{match:"#FirstName the #Adjective",tag:"Person",reason:"name-the-great"},{match:"#ProperNoun (van|al|bin) #ProperNoun",tag:"Person",reason:"title-van-title",safe:!0},{match:"#ProperNoun (de|du) la? #ProperNoun",tag:"Person",notIf:"#Place",reason:"title-de-title"},{match:"#Singular #Acronym #LastName",tag:"#FirstName #Person .",reason:"title-acro-noun",safe:!0},{match:"[#ProperNoun] #Person",group:0,tag:"Person",reason:"proper-person",safe:!0},{match:"#Person [#ProperNoun #ProperNoun]",group:0,tag:"Person",notIf:"#Possessive",reason:"three-name-person",safe:!0},{match:"#FirstName #Acronym? [#ProperNoun]",group:0,tag:"LastName",notIf:"#Possessive",reason:"firstname-titlecase"},{match:"#FirstName [#FirstName]",group:0,tag:"LastName",reason:"firstname-firstname"},{match:"#FirstName #Acronym #Noun",tag:"Person",reason:"n-acro-noun",safe:!0},{match:"#FirstName [(de|di|du|van|von)] #Person",group:0,tag:"LastName",reason:"de-firstname"},{match:"[(lieutenant|corporal|sergeant|captain|qeen|king|admiral|major|colonel|marshal|president|queen|king)+] #ProperNoun",group:0,tag:"Honorific",reason:"seargeant-john"},{match:"[(private|general|major|rear|prime|field|count|miss)] #Honorific? #Person",group:0,tag:["Honorific","Person"],reason:"ambg-honorifics"},{match:"#Honorific #FirstName [#Singular]",group:0,tag:"LastName",notIf:"#Possessive",reason:"dr-john-foo",safe:!0},{match:"[(his|her) (majesty|honour|worship|excellency|honorable)] #Person",group:0,tag:"Honorific",reason:"his-excellency"},{match:"#Honorific #Actor",tag:"Honorific",reason:"Lieutenant colonel"},{match:"(first|second|third|1st|2nd|3rd) #Actor",tag:"Honorific",reason:"first lady"},{match:"#Person #RomanNumeral",tag:"Person",reason:"louis-IV"}],P1=[{match:"#FirstName #Noun$",tag:". #LastName",notIf:"(#Possessive|#Organization|#Place|#Pronoun|@hasTitleCase)",reason:"firstname-noun"},{match:"%Person|Date% #Acronym? #ProperNoun",tag:"Person",reason:"jan-thierson"},{match:"%Person|Noun% #Acronym? #ProperNoun",tag:"Person",reason:"switch-person",safe:!0},{match:"%Person|Noun% #Organization",tag:"Organization",reason:"olive-garden"},{match:"%Person|Verb% #Acronym? #ProperNoun",tag:"Person",reason:"verb-propernoun",ifNo:"#Actor"},{match:"[%Person|Verb%] (will|had|has|said|says|told|did|learned|wants|wanted)",group:0,tag:"Person",reason:"person-said"},{match:"[%Person|Place%] (harbor|harbour|pier|town|city|place|dump|landfill)",group:0,tag:"Place",reason:"sydney-harbour"},{match:"(west|east|north|south) [%Person|Place%]",group:0,tag:"Place",reason:"east-sydney"},{match:"#Modal [%Person|Verb%]",group:0,tag:"Verb",reason:"would-mark"},{match:"#Adverb [%Person|Verb%]",group:0,tag:"Verb",reason:"really-mark"},{match:"[%Person|Verb%] (#Adverb|#Comparative)",group:0,tag:"Verb",reason:"drew-closer"},{match:"%Person|Verb% #Person",tag:"Person",reason:"rob-smith"},{match:"%Person|Verb% #Acronym #ProperNoun",tag:"Person",reason:"rob-a-smith"},{match:"[will] #Verb",group:0,tag:"Modal",reason:"will-verb"},{match:"(will && @isTitleCase) #ProperNoun",tag:"Person",reason:"will-name"},{match:"(#FirstName && !#Possessive) [#Singular] #Verb",group:0,safe:!0,tag:"LastName",reason:"jack-layton"},{match:"^[#Singular] #Person #Verb",group:0,safe:!0,tag:"Person",reason:"sherwood-anderson"},{match:"(a|an) [#Person]$",group:0,unTag:"Person",reason:"a-warhol"}],j1=[{match:"#Copula (pretty|dead|full|well|sure) (#Adjective|#Noun)",tag:"#Copula #Adverb #Adjective",reason:"sometimes-adverb"},{match:"(#Pronoun|#Person) (had|#Adverb)? [better] #PresentTense",group:0,tag:"Modal",reason:"i-better"},{match:"(#Modal|i|they|we|do) not? [like]",group:0,tag:"PresentTense",reason:"modal-like"},{match:"#Noun #Adverb? [left]",group:0,tag:"PastTense",reason:"left-verb"},{match:"will #Adverb? not? #Adverb? [be] #Gerund",group:0,tag:"Copula",reason:"will-be-copula"},{match:"will #Adverb? not? #Adverb? [be] #Adjective",group:0,tag:"Copula",reason:"be-copula"},{match:"[march] (up|down|back|toward)",notIf:"#Date",group:0,tag:"Infinitive",reason:"march-to"},{match:"#Modal [march]",group:0,tag:"Infinitive",reason:"must-march"},{match:"[may] be",group:0,tag:"Verb",reason:"may-be"},{match:"[(subject|subjects|subjected)] to",group:0,tag:"Verb",reason:"subject to"},{match:"[home] to",group:0,tag:"PresentTense",reason:"home to"},{match:"[open] #Determiner",group:0,tag:"Infinitive",reason:"open-the"},{match:"(were|was) being [#PresentTense]",group:0,tag:"PastTense",reason:"was-being"},{match:"(had|has|have) [been /en$/]",group:0,tag:"Auxiliary Participle",reason:"had-been-broken"},{match:"(had|has|have) [been /ed$/]",group:0,tag:"Auxiliary PastTense",reason:"had-been-smoked"},{match:"(had|has) #Adverb? [been] #Adverb? #PastTense",group:0,tag:"Auxiliary",reason:"had-been-adj"},{match:"(had|has) to [#Noun] (#Determiner|#Possessive)",group:0,tag:"Infinitive",reason:"had-to-noun"},{match:"have [#PresentTense]",group:0,tag:"PastTense",notIf:"(come|gotten)",reason:"have-read"},{match:"(does|will|#Modal) that [work]",group:0,tag:"PastTense",reason:"does-that-work"},{match:"[(sound|sounds)] #Adjective",group:0,tag:"PresentTense",reason:"sounds-fun"},{match:"[(look|looks)] #Adjective",group:0,tag:"PresentTense",reason:"looks-good"},{match:"[(start|starts|stop|stops|begin|begins)] #Gerund",group:0,tag:"Verb",reason:"starts-thinking"},{match:"(have|had) read",tag:"Modal #PastTense",reason:"read-read"},{match:"(is|was|were) [(under|over) #PastTense]",group:0,tag:"Adverb Adjective",reason:"was-under-cooked"},{match:"[shit] (#Determiner|#Possessive|them)",group:0,tag:"Verb",reason:"swear1-verb"},{match:"[damn] (#Determiner|#Possessive|them)",group:0,tag:"Verb",reason:"swear2-verb"},{match:"[fuck] (#Determiner|#Possessive|them)",group:0,tag:"Verb",reason:"swear3-verb"},{match:"#Plural that %Noun|Verb%",tag:". #Preposition #Infinitive",reason:"jobs-that-work"},{match:"[works] for me",group:0,tag:"PresentTense",reason:"works-for-me"},{match:"as #Pronoun [please]",group:0,tag:"Infinitive",reason:"as-we-please"},{match:"[(co|mis|de|inter|intra|pre|re|un|out|under|over|counter)] #Verb",group:0,tag:["Verb","Prefix"],notIf:"(#Copula|#PhrasalVerb)",reason:"co-write"},{match:"#PastTense and [%Adj|Past%]",group:0,tag:"PastTense",reason:"dressed-and-left"},{match:"[%Adj|Past%] and #PastTense",group:0,tag:"PastTense",reason:"dressed-and-left"},{match:"#Copula #Pronoun [%Adj|Past%]",group:0,tag:"Adjective",reason:"is-he-stoked"},{match:"to [%Noun|Verb%] #Preposition",group:0,tag:"Infinitive",reason:"to-dream-of"}],$1=[{match:"will (#Adverb|not)+? [have] (#Adverb|not)+? #Verb",group:0,tag:"Auxiliary",reason:"will-have-vb"},{match:"[#Copula] (#Adverb|not)+? (#Gerund|#PastTense)",group:0,tag:"Auxiliary",reason:"copula-walking"},{match:"[(#Modal|did)+] (#Adverb|not)+? #Verb",group:0,tag:"Auxiliary",reason:"modal-verb"},{match:"#Modal (#Adverb|not)+? [have] (#Adverb|not)+? [had] (#Adverb|not)+? #Verb",group:0,tag:"Auxiliary",reason:"would-have"},{match:"[(has|had)] (#Adverb|not)+? #PastTense",group:0,tag:"Auxiliary",reason:"had-walked"},{match:"[(do|does|did|will|have|had|has|got)] (not|#Adverb)+? #Verb",group:0,tag:"Auxiliary",reason:"have-had"},{match:"[about to] #Adverb? #Verb",group:0,tag:["Auxiliary","Verb"],reason:"about-to"},{match:"#Modal (#Adverb|not)+? [be] (#Adverb|not)+? #Verb",group:0,tag:"Auxiliary",reason:"would-be"},{match:"[(#Modal|had|has)] (#Adverb|not)+? [been] (#Adverb|not)+? #Verb",group:0,tag:"Auxiliary",reason:"had-been"},{match:"[(be|being|been)] #Participle",group:0,tag:"Auxiliary",reason:"being-driven"},{match:"[may] #Adverb? #Infinitive",group:0,tag:"Auxiliary",reason:"may-want"},{match:"#Copula (#Adverb|not)+? [(be|being|been)] #Adverb+? #PastTense",group:0,tag:"Auxiliary",reason:"being-walked"},{match:"will [be] #PastTense",group:0,tag:"Auxiliary",reason:"will-be-x"},{match:"[(be|been)] (#Adverb|not)+? #Gerund",group:0,tag:"Auxiliary",reason:"been-walking"},{match:"[used to] #PresentTense",group:0,tag:"Auxiliary",reason:"used-to-walk"},{match:"#Copula (#Adverb|not)+? [going to] #Adverb+? #PresentTense",group:0,tag:"Auxiliary",reason:"going-to-walk"},{match:"#Imperative [(me|him|her)]",group:0,tag:"Reflexive",reason:"tell-him"},{match:"(is|was) #Adverb? [no]",group:0,tag:"Negative",reason:"is-no"},{match:"[(been|had|became|came)] #PastTense",group:0,notIf:"#PhrasalVerb",tag:"Auxiliary",reason:"been-told"},{match:"[(being|having|getting)] #Verb",group:0,tag:"Auxiliary",reason:"being-born"},{match:"[be] #Gerund",group:0,tag:"Auxiliary",reason:"be-walking"},{match:"[better] #PresentTense",group:0,tag:"Modal",notIf:"(#Copula|#Gerund)",reason:"better-go"},{match:"even better",tag:"Adverb #Comparative",reason:"even-better"}],x1=[{match:"(#Verb && @hasHyphen) up",tag:"PhrasalVerb",reason:"foo-up"},{match:"(#Verb && @hasHyphen) off",tag:"PhrasalVerb",reason:"foo-off"},{match:"(#Verb && @hasHyphen) over",tag:"PhrasalVerb",reason:"foo-over"},{match:"(#Verb && @hasHyphen) out",tag:"PhrasalVerb",reason:"foo-out"},{match:"[#Verb (in|out|up|down|off|back)] (on|in)",notIf:"#Copula",tag:"PhrasalVerb Particle",reason:"walk-in-on"},{match:"(lived|went|crept|go) [on] for",group:0,tag:"PhrasalVerb",reason:"went-on"},{match:"#Verb (up|down|in|on|for)$",tag:"PhrasalVerb #Particle",notIf:"#PhrasalVerb",reason:"come-down$"},{match:"help [(stop|end|make|start)]",group:0,tag:"Infinitive",reason:"help-stop"},{match:"#PhrasalVerb (in && #Particle) #Determiner",tag:"#Verb #Preposition #Determiner",unTag:"PhrasalVerb",reason:"work-in-the"},{match:"[(stop|start|finish|help)] #Gerund",group:0,tag:"Infinitive",reason:"start-listening"},{match:"#Verb (him|her|it|us|himself|herself|itself|everything|something) [(up|down)]",group:0,tag:"Adverb",reason:"phrasal-pronoun-advb"}];const vr="(i|we|they)";var C1=[{match:"^do not? [#Infinitive #Particle?]",notIf:vr,group:0,tag:"Imperative",reason:"do-eat"},{match:"^please do? not? [#Infinitive #Particle?]",group:0,tag:"Imperative",reason:"please-go"},{match:"^just do? not? [#Infinitive #Particle?]",group:0,tag:"Imperative",reason:"just-go"},{match:"^[#Infinitive] it #Comparative",notIf:vr,group:0,tag:"Imperative",reason:"do-it-better"},{match:"^[#Infinitive] it (please|now|again|plz)",notIf:vr,group:0,tag:"Imperative",reason:"do-it-please"},{match:"^[#Infinitive] (#Adjective|#Adverb)$",group:0,tag:"Imperative",notIf:"(so|such|rather|enough)",reason:"go-quickly"},{match:"^[#Infinitive] (up|down|over) #Determiner",group:0,tag:"Imperative",reason:"turn-down"},{match:"^[#Infinitive] (your|my|the|a|an|any|each|every|some|more|with|on)",group:0,notIf:"like",tag:"Imperative",reason:"eat-my-shorts"},{match:"^[#Infinitive] (him|her|it|us|me|there)",group:0,tag:"Imperative",reason:"tell-him"},{match:"^[#Infinitive] #Adjective #Noun$",group:0,tag:"Imperative",reason:"avoid-loud-noises"},{match:"^[#Infinitive] (#Adjective|#Adverb)? and #Infinitive",group:0,tag:"Imperative",reason:"call-and-reserve"},{match:"^(go|stop|wait|hurry) please?$",tag:"Imperative",reason:"go"},{match:"^(somebody|everybody) [#Infinitive]",group:0,tag:"Imperative",reason:"somebody-call"},{match:"^let (us|me) [#Infinitive]",group:0,tag:"Imperative",reason:"lets-leave"},{match:"^[(shut|close|open|start|stop|end|keep)] #Determiner #Noun",group:0,tag:"Imperative",reason:"shut-the-door"},{match:"^[#PhrasalVerb #Particle] #Determiner #Noun",group:0,tag:"Imperative",reason:"turn-off-the-light"},{match:"^[go] to .",group:0,tag:"Imperative",reason:"go-to-toronto"},{match:"^#Modal you [#Infinitive]",group:0,tag:"Imperative",reason:"would-you-"},{match:"^never [#Infinitive]",group:0,tag:"Imperative",reason:"never-stop"},{match:"^come #Infinitive",tag:"Imperative",notIf:"on",reason:"come-have"},{match:"^come and? #Infinitive",tag:"Imperative . Imperative",notIf:"#PhrasalVerb",reason:"come-and-have"},{match:"^stay (out|away|back)",tag:"Imperative",reason:"stay-away"},{match:"^[(stay|be|keep)] #Adjective",group:0,tag:"Imperative",reason:"stay-cool"},{match:"^[keep it] #Adjective",group:0,tag:"Imperative",reason:"keep-it-cool"},{match:"^do not [#Infinitive]",group:0,tag:"Imperative",reason:"do-not-be"},{match:"[#Infinitive] (yourself|yourselves)",group:0,tag:"Imperative",reason:"allow-yourself"},{match:"[#Infinitive] what .",group:0,tag:"Imperative",reason:"look-what"},{match:"^[#Infinitive] #Gerund",group:0,tag:"Imperative",reason:"keep-playing"},{match:"^[#Infinitive] (to|for|into|toward|here|there)",group:0,tag:"Imperative",reason:"go-to"},{match:"^[#Infinitive] (and|or) #Infinitive",group:0,tag:"Imperative",reason:"inf-and-inf"},{match:"^[%Noun|Verb%] to",group:0,tag:"Imperative",reason:"commit-to"},{match:"^[#Infinitive] #Adjective? #Singular #Singular",group:0,tag:"Imperative",reason:"maintain-eye-contact"},{match:"do not (forget|omit|neglect) to [#Infinitive]",group:0,tag:"Imperative",reason:"do-not-forget"},{match:"^[(ask|wear|pay|look|help|show|watch|act|fix|kill|stop|start|turn|try|win)] #Noun",group:0,tag:"Imperative",reason:"pay-attention"}],N1=[{match:"(that|which) were [%Adj|Gerund%]",group:0,tag:"Gerund",reason:"that-were-growing"},{match:"#Gerund [#Gerund] #Plural",group:0,tag:"Adjective",reason:"hard-working-fam"}],T1=[{match:"(got|were|was|is|are|am) (#PastTense|#Participle)",tag:"Passive",reason:"got-walked"},{match:"(was|were|is|are|am) being (#PastTense|#Participle)",tag:"Passive",reason:"was-being"},{match:"(had|have|has) been (#PastTense|#Participle)",tag:"Passive",reason:"had-been"},{match:"will be being? (#PastTense|#Participle)",tag:"Passive",reason:"will-be-cleaned"},{match:"#Noun [(#PastTense|#Participle)] by (the|a) #Noun",group:0,tag:"Passive",reason:"suffered-by"}];const S1=[{match:"u r",tag:"#Pronoun #Copula",reason:"u r"},{match:"#Noun [(who|whom)]",group:0,tag:"Determiner",reason:"captain-who"},{match:"[had] #Noun+ #PastTense",group:0,tag:"Condition",reason:"had-he"},{match:"[were] #Noun+ to #Infinitive",group:0,tag:"Condition",reason:"were-he"},{match:"some sort of",tag:"Adjective Noun Conjunction",reason:"some-sort-of"},{match:"of some sort",tag:"Conjunction Adjective Noun",reason:"of-some-sort"},{match:"[such] (a|an|is)? #Noun",group:0,tag:"Determiner",reason:"such-skill"},{match:"[right] (before|after|in|into|to|toward)",group:0,tag:"#Adverb",reason:"right-into"},{match:"#Preposition [about]",group:0,tag:"Adjective",reason:"at-about"},{match:"(are|#Modal|see|do|for) [ya]",group:0,tag:"Pronoun",reason:"are-ya"},{match:"[long live] .",group:0,tag:"#Adjective #Infinitive",reason:"long-live"},{match:"[plenty] of",group:0,tag:"#Uncountable",reason:"plenty-of"},{match:"(always|nearly|barely|practically) [there]",group:0,tag:"Adjective",reason:"always-there"},{match:"[there] (#Adverb|#Pronoun)? #Copula",group:0,tag:"There",reason:"there-is"},{match:"#Copula [there] .",group:0,tag:"There",reason:"is-there"},{match:"#Modal #Adverb? [there]",group:0,tag:"There",reason:"should-there"},{match:"^[do] (you|we|they)",group:0,tag:"QuestionWord",reason:"do-you"},{match:"^[does] (he|she|it|#ProperNoun)",group:0,tag:"QuestionWord",reason:"does-he"},{match:"#Determiner #Noun+ [who] #Verb",group:0,tag:"Preposition",reason:"the-x-who"},{match:"#Determiner #Noun+ [which] #Verb",group:0,tag:"Preposition",reason:"the-x-which"},{match:"a [while]",group:0,tag:"Noun",reason:"a-while"},{match:"guess who",tag:"#Infinitive #QuestionWord",reason:"guess-who"},{match:"[fucking] !#Verb",group:0,tag:"#Gerund",reason:"f-as-gerund"}];var E1=[{match:"university of #Place",tag:"Organization",reason:"university-of-Foo"},{match:"#Noun (&|n) #Noun",tag:"Organization",reason:"Noun-&-Noun"},{match:"#Organization of the? #ProperNoun",tag:"Organization",reason:"org-of-place",safe:!0},{match:"#Organization #Country",tag:"Organization",reason:"org-country"},{match:"#ProperNoun #Organization",tag:"Organization",notIf:"#FirstName",reason:"titlecase-org"},{match:"#ProperNoun (ltd|co|inc|dept|assn|bros)",tag:"Organization",reason:"org-abbrv"},{match:"the [#Acronym]",group:0,tag:"Organization",reason:"the-acronym",safe:!0},{match:"government of the? [#Place+]",tag:"Organization",reason:"government-of-x"},{match:"(health|school|commerce) board",tag:"Organization",reason:"school-board"},{match:"(nominating|special|conference|executive|steering|central|congressional) committee",tag:"Organization",reason:"special-comittee"},{match:"(world|global|international|national|#Demonym) #Organization",tag:"Organization",reason:"global-org"},{match:"#Noun+ (public|private) school",tag:"School",reason:"noun-public-school"},{match:"#Place+ #SportsTeam",tag:"SportsTeam",reason:"place-sportsteam"},{match:"(dc|atlanta|minnesota|manchester|newcastle|sheffield) united",tag:"SportsTeam",reason:"united-sportsteam"},{match:"#Place+ fc",tag:"SportsTeam",reason:"fc-sportsteam"},{match:"#Place+ #Noun{0,2} (club|society|group|team|committee|commission|association|guild|crew)",tag:"Organization",reason:"place-noun-society"}],I1=[{match:"(west|north|south|east|western|northern|southern|eastern)+ #Place",tag:"Region",reason:"west-norfolk"},{match:"#City [(al|ak|az|ar|ca|ct|dc|fl|ga|id|il|nv|nh|nj|ny|oh|pa|sc|tn|tx|ut|vt|pr)]",group:0,tag:"Region",reason:"us-state"},{match:"portland [or]",group:0,tag:"Region",reason:"portland-or"},{match:"#ProperNoun+ (cliff|place|range|pit|place|point|room|grounds|ruins)",tag:"Place",reason:"foo-point"},{match:"in [#ProperNoun] #Place",group:0,tag:"Place",reason:"propernoun-place"},{match:"#Value #Noun (st|street|rd|road|crescent|cr|way|tr|terrace|avenue|ave)",tag:"Address",reason:"address-st"},{match:"(port|mount|mt) #ProperName",tag:"Place",reason:"port-name"}],O1=[{match:"[so] #Noun",group:0,tag:"Conjunction",reason:"so-conj"},{match:"[(who|what|where|why|how|when)] #Noun #Copula #Adverb? (#Verb|#Adjective)",group:0,tag:"Conjunction",reason:"how-he-is-x"},{match:"#Copula [(who|what|where|why|how|when)] #Noun",group:0,tag:"Conjunction",reason:"when-he"},{match:"#Verb [that] #Pronoun",group:0,tag:"Conjunction",reason:"said-that-he"},{match:"#Noun [that] #Copula",group:0,tag:"Conjunction",reason:"that-are"},{match:"#Noun [that] #Verb #Adjective",group:0,tag:"Conjunction",reason:"that-seem"},{match:"#Noun #Copula not? [that] #Adjective",group:0,tag:"Adverb",reason:"that-adj"},{match:"#Verb #Adverb? #Noun [(that|which)]",group:0,tag:"Preposition",reason:"that-prep"},{match:"@hasComma [which] (#Pronoun|#Verb)",group:0,tag:"Preposition",reason:"which-copula"},{match:"#Noun [like] #Noun",group:0,tag:"Preposition",reason:"noun-like"},{match:"^[like] #Determiner",group:0,tag:"Preposition",reason:"like-the"},{match:"a #Noun [like] (#Noun|#Determiner)",group:0,tag:"Preposition",reason:"a-noun-like"},{match:"#Adverb [like]",group:0,tag:"Verb",reason:"really-like"},{match:"(not|nothing|never) [like]",group:0,tag:"Preposition",reason:"nothing-like"},{match:"#Infinitive #Pronoun [like]",group:0,tag:"Preposition",reason:"treat-them-like"},{match:"[#QuestionWord] (#Pronoun|#Determiner)",group:0,tag:"Preposition",reason:"how-he"},{match:"[#QuestionWord] #Participle",group:0,tag:"Preposition",reason:"when-stolen"},{match:"[how] (#Determiner|#Copula|#Modal|#PastTense)",group:0,tag:"QuestionWord",reason:"how-is"},{match:"#Plural [(who|which|when)] .",group:0,tag:"Preposition",reason:"people-who"}],D1=[{match:"holy (shit|fuck|hell)",tag:"Expression",reason:"swears-expression"},{match:"^[(well|so|okay|now)] !#Adjective?",group:0,tag:"Expression",reason:"well-"},{match:"^come on",tag:"Expression",reason:"come-on"},{match:"(say|says|said) [sorry]",group:0,tag:"Expression",reason:"say-sorry"},{match:"^(ok|alright|shoot|hell|anyways)",tag:"Expression",reason:"ok-"},{match:"^(say && @hasComma)",tag:"Expression",reason:"say-"},{match:"^(like && @hasComma)",tag:"Expression",reason:"like-"},{match:"^[(dude|man|girl)] #Pronoun",group:0,tag:"Expression",reason:"dude-i"}];const F1=[].concat(T1,s1,u1,c1,d1,f1,p1,h1,_1,b1,y1,w1,v1,A1,k1,P1,j1,g1,$1,x1,C1,N1,S1,E1,I1,O1,D1);var z1={two:{matches:F1}};let Ar=null;const G1=function(e){const{world:n}=e,{model:t,methods:r}=n;Ar=Ar||r.one.buildNet(t.two.matches,n);const a=r.two.quickSplit(e.document).map(s=>{const l=s[0];return[l.index[0],l.index[1],l.index[1]+s.length]}),i=e.update(a);return i.cache(),i.sweep(Ar),e.uncache(),e.unfreeze(),e},L1=e=>e.compute(["freeze","lexicon","preTagger","postTagger","unfreeze"]);var H1={postTagger:G1,tagger:L1};const V1=e=>Math.round(e*100)/100;function B1(e){e.prototype.confidence=function(){let n=0,t=0;return this.docs.forEach(r=>{r.forEach(o=>{t+=1,n+=o.confidence||1})}),t===0?1:V1(n/t)},e.prototype.tagger=function(){return this.compute(["tagger"])}}const M1={api:B1,compute:H1,model:z1,hooks:["postTagger"]},W1=function(e){return Object.keys(e.hooks).filter(n=>!n.startsWith("#")&&!n.startsWith("%"))},R1=function(e,n){const t=W1(n);if(t.length===0)return e;e._cache||e.cache();const r=e._cache;return e.filter((o,a)=>t.some(i=>r[a].has(i)))},U1=function(e,n){let t=n;typeof n=="string"&&(t=this.buildNet([{match:n}]));const r=this.tokenize(e),o=R1(r,t);return o.found?(o.compute(["index","tagger"]),o.match(n)):r.none()};var J1={lib:{lazy:U1}};const K1=function(e,n){const t=e.methods.two.transform.verb.conjugate,r=t(n,e.model);return e.has("#Gerund")?r.Gerund:e.has("#PastTense")?r.PastTense:e.has("#PresentTense")?r.PresentTense:e.has("#Gerund")?r.Gerund:n},q1=function(e,n){let t=n;return e.forEach(r=>{r.has("#Infinitive")||(t=K1(r,n)),r.replaceWith(t)}),e},Q1=function(e,n){let t=n;if(e.has("#Plural")){const r=e.methods.two.transform.noun.toPlural;t=r(n,e.model)}e.replaceWith(t,{possessives:!0})},Z1=function(e,n){const{toAdverb:t}=e.methods.two.transform.adjective,o=t(n);o&&e.replaceWith(o)},X1=function(e,n){const{toComparative:t,toSuperlative:r}=e.methods.two.transform.adjective;let o=n;e.has("#Comparative")?o=t(o,e.model):e.has("#Superlative")&&(o=r(o,e.model)),o&&e.replaceWith(o)},Y1=function(e,n,t){let r=e.split(/ /g).map(a=>a.toLowerCase().trim());r=r.filter(a=>a),r=r.map(a=>`{${a}}`).join(" ");let o=this.match(r);return t&&(o=o.if(t)),o.has("#Verb")?q1(o,n):o.has("#Noun")?Q1(o,n):o.has("#Adverb")?Z1(o,n):o.has("#Adjective")?X1(o,n):this},eb=function(e){e.prototype.swap=Y1};var nb={api:eb};A.plugin(T0);A.plugin(i1);A.plugin(M1);A.plugin(J1);A.plugin(nb);const Pn=function(e){const{fromComparative:n,fromSuperlative:t}=e.methods.two.transform.adjective,r=e.text("normal");return e.has("#Comparative")?n(r,e.model):e.has("#Superlative")?t(r,e.model):r},tb=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Adjectives"}json(r={}){const{toAdverb:o,toNoun:a,toSuperlative:i,toComparative:s}=this.methods.two.transform.adjective;return r.normal=!0,this.map(l=>{const u=l.toView().json(r)[0]||{},c=Pn(l);return u.adjective={adverb:o(c,this.model),noun:a(c,this.model),superlative:i(c,this.model),comparative:s(c,this.model)},u},[])}adverbs(){return this.before("#Adverb+$").concat(this.after("^#Adverb+"))}conjugate(r){const{toComparative:o,toSuperlative:a,toNoun:i,toAdverb:s}=this.methods.two.transform.adjective;return this.getNth(r).map(l=>{const u=Pn(l);return{Adjective:u,Comparative:o(u,this.model),Superlative:a(u,this.model),Noun:i(u,this.model),Adverb:s(u,this.model)}},[])}toComparative(r){const{toComparative:o}=this.methods.two.transform.adjective;return this.getNth(r).map(a=>{const i=Pn(a),s=o(i,this.model);return a.replaceWith(s)})}toSuperlative(r){const{toSuperlative:o}=this.methods.two.transform.adjective;return this.getNth(r).map(a=>{const i=Pn(a),s=o(i,this.model);return a.replaceWith(s)})}toAdverb(r){const{toAdverb:o}=this.methods.two.transform.adjective;return this.getNth(r).map(a=>{const i=Pn(a),s=o(i,this.model);return a.replaceWith(s)})}toNoun(r){const{toNoun:o}=this.methods.two.transform.adjective;return this.getNth(r).map(a=>{const i=Pn(a),s=o(i,this.model);return a.replaceWith(s)})}}e.prototype.adjectives=function(t){let r=this.match("#Adjective");return r=r.getNth(t),new n(r.document,r.pointer)},e.prototype.superlatives=function(t){let r=this.match("#Superlative");return r=r.getNth(t),new n(r.document,r.pointer)},e.prototype.comparatives=function(t){let r=this.match("#Comparative");return r=r.getNth(t),new n(r.document,r.pointer)}};var rb={api:tb};const ob=function(e){return e.compute("root").text("root")},ab=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Adverbs"}conjugate(r){return this.getNth(r).map(o=>{const a=ob(o);return{Adverb:o.text("normal"),Adjective:a}},[])}json(r={}){const o=this.methods.two.transform.adjective.fromAdverb;return r.normal=!0,this.map(a=>{const i=a.toView().json(r)[0]||{};return i.adverb={adjective:o(i.normal)},i},[])}}e.prototype.adverbs=function(t){let r=this.match("#Adverb");return r=r.getNth(t),new n(r.document,r.pointer)}};var ib={api:ab};const sb=function(e){let n=e.match("@hasComma");return n=n.filter(t=>{if(t.growLeft(".").wordCount()===1||t.growRight(". .").wordCount()===1)return!1;let r=t.grow(".");return r=r.ifNo("@hasComma @hasComma"),r=r.ifNo("@hasComma (and|or) ."),r=r.ifNo("(#City && @hasComma) #Country"),r=r.ifNo("(#WeekDay && @hasComma) #Date"),r=r.ifNo("(#Date+ && @hasComma) #Value"),r=r.ifNo("(#Adjective && @hasComma) #Adjective"),r.found}),e.splitAfter(n)},lb=function(e){let n=e.parentheses();return n=n.filter(t=>t.wordCount()>=3&&t.has("#Verb")&&t.has("#Noun")),e.splitOn(n)},ub=function(e){let n=e.quotations();return n=n.filter(t=>t.wordCount()>=3&&t.has("#Verb")&&t.has("#Noun")),e.splitOn(n)},cb=function(e){let n=this;n=lb(n),n=ub(n),n=sb(n),n=n.splitAfter("(@hasEllipses|@hasSemicolon|@hasDash|@hasColon)"),n=n.splitAfter("^#Pronoun (said|says)"),n=n.splitBefore("(said|says) #ProperNoun$"),n=n.splitBefore(". . if .{4}"),n=n.splitBefore("and while"),n=n.splitBefore("now that"),n=n.splitBefore("ever since"),n=n.splitBefore("(supposing|although)"),n=n.splitBefore("even (while|if|though)"),n=n.splitBefore("(whereas|whose)"),n=n.splitBefore("as (though|if)"),n=n.splitBefore("(til|until)");const t=n.match("#Verb .* [but] .* #Verb",0);t.found&&(n=n.splitBefore(t));const r=n.if("if .{2,9} then .").match("then");return n=n.splitBefore(r),typeof e=="number"&&(n=n.get(e)),n},db=function(e){const n=[];let t=null;return e.clauses().docs.forEach(a=>{a.forEach(i=>{!i.chunk||i.chunk!==t?(t=i.chunk,n.push([i.index[0],i.index[1],i.index[1]+1])):n[n.length-1][2]=i.index[1]+1}),t=null}),e.update(n)},gb=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Chunks"}isVerb(){return this.filter(r=>r.has("<Verb>"))}isNoun(){return this.filter(r=>r.has("<Noun>"))}isAdjective(){return this.filter(r=>r.has("<Adjective>"))}isPivot(){return this.filter(r=>r.has("<Pivot>"))}debug(){return this.toView().debug("chunks"),this}update(r){const o=new n(this.document,r);return o._cache=this._cache,o}}e.prototype.chunks=function(t){let r=db(this);return r=r.getNth(t),new n(this.document,r.pointer)},e.prototype.clauses=cb},$i={this:"Noun",then:"Pivot"},fb=function(e){for(let n=0;n<e.length;n+=1)for(let t=0;t<e[n].length;t+=1){const r=e[n][t];if($i.hasOwnProperty(r.normal)===!0){r.chunk=$i[r.normal];continue}if(r.tags.has("Verb")){r.chunk="Verb";continue}if(r.tags.has("Noun")||r.tags.has("Determiner")){r.chunk="Noun";continue}if(r.tags.has("Value")){r.chunk="Noun";continue}if(r.tags.has("QuestionWord")){r.chunk="Pivot";continue}}},hb=function(e){for(let n=0;n<e.length;n+=1)for(let t=0;t<e[n].length;t+=1){const r=e[n][t];if(r.chunk)continue;const o=e[n][t+1],a=e[n][t-1];if(r.tags.has("Adjective")){if(a&&a.tags.has("Copula")){r.chunk="Adjective";continue}if(a&&a.tags.has("Determiner")){r.chunk="Noun";continue}if(o&&o.tags.has("Noun")){r.chunk="Noun";continue}continue}if(r.tags.has("Adverb")||r.tags.has("Negative")){if(a&&a.tags.has("Adjective")){r.chunk="Adjective";continue}if(a&&a.tags.has("Verb")){r.chunk="Verb";continue}if(o&&o.tags.has("Adjective")){r.chunk="Adjective";continue}if(o&&o.tags.has("Verb")){r.chunk="Verb";continue}}}},pb=[{match:"[that] #Determiner #Noun",group:0,chunk:"Pivot"},{match:"#PastTense [that]",group:0,chunk:"Pivot"},{match:"[so] #Determiner",group:0,chunk:"Pivot"},{match:"#Copula #Adverb+? [#Adjective]",group:0,chunk:"Adjective"},{match:"#Adjective and #Adjective",chunk:"Adjective"},{match:"#Adverb+ and #Adverb #Verb",chunk:"Verb"},{match:"#Gerund #Adjective$",chunk:"Verb"},{match:"#Gerund to #Verb",chunk:"Verb"},{match:"#PresentTense and #PresentTense",chunk:"Verb"},{match:"#Adverb #Negative",chunk:"Verb"},{match:"(want|wants|wanted) to #Infinitive",chunk:"Verb"},{match:"#Verb #Reflexive",chunk:"Verb"},{match:"#Verb [to] #Adverb? #Infinitive",group:0,chunk:"Verb"},{match:"[#Preposition] #Gerund",group:0,chunk:"Verb"},{match:"#Infinitive [that] <Noun>",group:0,chunk:"Verb"},{match:"#Noun of #Determiner? #Noun",chunk:"Noun"},{match:"#Value+ #Adverb? #Adjective",chunk:"Noun"},{match:"the [#Adjective] #Noun",chunk:"Noun"},{match:"#Singular in #Determiner? #Singular",chunk:"Noun"},{match:"#Plural [in] #Determiner? #Noun",group:0,chunk:"Pivot"},{match:"#Noun and #Determiner? #Noun",notIf:"(#Possessive|#Pronoun)",chunk:"Noun"}];let kr=null;const mb=function(e,n,t){const{methods:r}=t;kr=kr||r.one.buildNet(pb,t),e.sweep(kr)};var xi={};const Pr=function(e,n){if((typeof process=="undefined"||!xi?self.env||{}:xi).DEBUG_CHUNKS){const r=(e.normal+"'").padEnd(8);console.log(`  | '${r}  →  \x1B[34m${n.padEnd(12)}\x1B[0m \x1B[2m -fallback- \x1B[0m`)}e.chunk=n},_b=function(e){for(let n=0;n<e.length;n+=1)for(let t=0;t<e[n].length;t+=1){const r=e[n][t];r.chunk===void 0&&(r.tags.has("Conjunction")||r.tags.has("Preposition")?Pr(r,"Pivot"):r.tags.has("Adverb")?Pr(r,"Verb"):r.chunk="Noun")}},bb=function(e){const n=[];let t=null;e.forEach(r=>{for(let o=0;o<r.length;o+=1){const a=r[o];t&&a.chunk===t?n[n.length-1].terms.push(a):(n.push({chunk:a.chunk,terms:[a]}),t=a.chunk)}}),n.forEach(r=>{r.chunk==="Verb"&&(r.terms.find(a=>a.tags.has("Verb"))||r.terms.forEach(a=>a.chunk=null))})},yb=function(e){const{document:n,world:t}=e;fb(n),hb(n),mb(e,n,t),_b(n),bb(n)};var wb={chunks:yb},vb={compute:wb,api:gb,hooks:["chunks"]};const xt=/\./g,Ab=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Acronyms"}strip(){return this.docs.forEach(r=>{r.forEach(o=>{o.text=o.text.replace(xt,""),o.normal=o.normal.replace(xt,"")})}),this}addPeriods(){return this.docs.forEach(r=>{r.forEach(o=>{o.text=o.text.replace(xt,""),o.normal=o.normal.replace(xt,""),o.text=o.text.split("").join(".")+".",o.normal=o.normal.split("").join(".")+"."})}),this}}e.prototype.acronyms=function(t){let r=this.match("#Acronym");return r=r.getNth(t),new n(r.document,r.pointer)}},dl=/\(/,gl=/\)/,kb=function(e,n){for(;n<e.length;n+=1)if(e[n].post&&gl.test(e[n].post)){let[,t]=e[n].index;return t=t||0,t}return null},Pb=function(e){const n=[];return e.docs.forEach(t=>{for(let r=0;r<t.length;r+=1){const o=t[r];if(o.pre&&dl.test(o.pre)){const a=kb(t,r);if(a!==null){const[i,s]=t[r].index;n.push([i,s,a+1,t[r].id]),r=a}}}}),e.update(n)},jb=function(e){return e.docs.forEach(n=>{n[0].pre=n[0].pre.replace(dl,"");const t=n[n.length-1];t.post=t.post.replace(gl,"")}),e},$b=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Possessives"}strip(){return jb(this)}}e.prototype.parentheses=function(t){let r=Pb(this);return r=r.getNth(t),new n(r.document,r.pointer)}},Ci=/'s$/,xb=function(e){let n=e.match("#Possessive+");return n.has("#Person")&&(n=n.growLeft("#Person+")),n.has("#Place")&&(n=n.growLeft("#Place+")),n.has("#Organization")&&(n=n.growLeft("#Organization+")),n},Cb=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Possessives"}strip(){return this.docs.forEach(r=>{r.forEach(o=>{o.text=o.text.replace(Ci,""),o.normal=o.normal.replace(Ci,"")})}),this}}e.prototype.possessives=function(t){let r=xb(this);return r=r.getNth(t),new n(r.document,r.pointer)}},qt={'"':'"',"＂":"＂","'":"'","“":"”","‘":"’","‟":"”","‛":"’","„":"”","⹂":"”","‚":"’","«":"»","‹":"›","‵":"′","‶":"″","‷":"‴","〝":"〞","`":"´","〟":"〞"},jo=RegExp("["+Object.keys(qt).join("")+"]"),Nb=RegExp("["+Object.values(qt).join("")+"]"),Tb=function(e,n){const t=e[n].pre.match(jo)[0]||"";if(!t||!qt[t])return null;const r=qt[t];for(;n<e.length;n+=1)if(e[n].post&&e[n].post.match(r))return n;return null},Sb=function(e){const n=[];return e.docs.forEach(t=>{for(let r=0;r<t.length;r+=1){const o=t[r];if(o.pre&&jo.test(o.pre)){const a=Tb(t,r);if(a!==null){const[i,s]=t[r].index;n.push([i,s,a+1,t[r].id]),r=a}}}}),e.update(n)},Eb=function(e){e.docs.forEach(n=>{n[0].pre=n[0].pre.replace(jo,"");const t=n[n.length-1];t.post=t.post.replace(Nb,"")})},Ib=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Possessives"}strip(){return Eb(this)}}e.prototype.quotations=function(t){let r=Sb(this);return r=r.getNth(t),new n(r.document,r.pointer)}},Ob=function(e){let n=this.splitAfter("@hasComma");return n=n.match("#PhoneNumber+"),n=n.getNth(e),n},Db=[["hyphenated","@hasHyphen ."],["hashTags","#HashTag"],["emails","#Email"],["emoji","#Emoji"],["emoticons","#Emoticon"],["atMentions","#AtMention"],["urls","#Url"],["conjunctions","#Conjunction"],["prepositions","#Preposition"],["abbreviations","#Abbreviation"],["honorifics","#Honorific"]],Fb=[["emojis","emoji"],["atmentions","atMentions"]],zb=function(e){Db.forEach(n=>{e.prototype[n[0]]=function(t){const r=this.match(n[1]);return typeof t=="number"?r.get(t):r}}),e.prototype.phoneNumbers=Ob,Fb.forEach(n=>{e.prototype[n[0]]=e.prototype[n[1]]})},Gb=/\//,Lb=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Slashes"}split(){return this.map(r=>{const a=r.text().split(Gb);return r=r.replaceWith(a.join(" ")),r.growRight("("+a.join("|")+")+")})}}e.prototype.slashes=function(t){let r=this.match("#SlashedTerm");return r=r.getNth(t),new n(r.document,r.pointer)}};var Hb={api:function(e){Ab(e),$b(e),Cb(e),Ib(e),zb(e),Lb(e)}};const Ct=function(e,n){e.docs.forEach(t=>{t.forEach(n)})};var Ni={case:e=>{Ct(e,n=>{n.text=n.text.toLowerCase()})},unicode:e=>{const n=e.world,t=n.methods.one.killUnicode;Ct(e,r=>r.text=t(r.text,n))},whitespace:e=>{Ct(e,n=>{n.post=n.post.replace(/\s+/g," "),n.post=n.post.replace(/\s([.,?!:;])/g,"$1"),n.pre=n.pre.replace(/\s+/g,"")})},punctuation:e=>{Ct(e,r=>{r.post=r.post.replace(/[–—-]/g," "),r.post=r.post.replace(/[,:;]/g,""),r.post=r.post.replace(/\.{2,}/g,""),r.post=r.post.replace(/\?{2,}/g,"?"),r.post=r.post.replace(/!{2,}/g,"!"),r.post=r.post.replace(/\?!+/g,"?")});const n=e.docs,t=n[n.length-1];if(t&&t.length>0){const r=t[t.length-1];r.post=r.post.replace(/ /g,"")}},contractions:e=>{e.contractions().expand()},acronyms:e=>{e.acronyms().strip()},parentheses:e=>{e.parentheses().strip()},possessives:e=>{e.possessives().strip()},quotations:e=>{e.quotations().strip()},emoji:e=>{e.emojis().remove()},honorifics:e=>{e.match("#Honorific+ #Person").honorifics().remove()},adverbs:e=>{e.adverbs().remove()},nouns:e=>{e.nouns().toSingular()},verbs:e=>{e.verbs().toInfinitive()},numbers:e=>{e.numbers().toNumber()},debullet:e=>{const n=/^\s*([-–—*•])\s*$/;return e.docs.forEach(t=>{n.test(t[0].pre)&&(t[0].pre=t[0].pre.replace(n,""))}),e}};const jr=e=>e.split("|").reduce((n,t)=>(n[t]=!0,n),{}),$r="unicode|punctuation|whitespace|acronyms",Ti="|case|contractions|parentheses|quotations|emoji|honorifics|debullet",Vb="|possessives|adverbs|nouns|verbs",Bb={light:jr($r),medium:jr($r+Ti),heavy:jr($r+Ti+Vb)};function Mb(e){e.prototype.normalize=function(n="light"){return typeof n=="string"&&(n=Bb[n]),Object.keys(n).forEach(t=>{Ni.hasOwnProperty(t)&&Ni[t](this,n[t])}),this}}var Wb={api:Mb};const Rb=function(e){let n=e.clauses().match("<Noun>"),t=n.match("@hasComma");return t=t.not("#Place"),t.found&&(n=n.splitAfter(t)),n=n.splitOn("#Expression"),n=n.splitOn("(he|she|we|you|they|i)"),n=n.splitOn("(#Noun|#Adjective) [(he|him|she|it)]",0),n=n.splitOn("[(he|him|she|it)] (#Determiner|#Value)",0),n=n.splitBefore("#Noun [(the|a|an)] #Adjective? #Noun",0),n=n.splitOn("[(here|there)] #Noun",0),n=n.splitOn("[#Noun] (here|there)",0),n=n.splitBefore("(our|my|their|your)"),n=n.splitOn("#Noun [#Determiner]",0),n=n.if("#Noun"),n},Si=["after","although","as if","as long as","as","because","before","even if","even though","ever since","if","in order that","provided that","since","so that","than","that","though","unless","until","what","whatever","when","whenever","where","whereas","wherever","whether","which","whichever","who","whoever","whom","whomever","whose"],Ub=function(e){if(e.before("#Preposition$").found)return!0;if(!e.before().found)return!1;for(let t=0;t<Si.length;t+=1)if(e.has(Si[t]))return!0;return!1},Jb="(#Pronoun|#Place|#Value|#Person|#Uncountable|#Month|#WeekDay|#Holiday|#Possessive)",Kb=function(e,n){if(e.has("#Plural")||e.has("#Noun and #Noun")||e.has("(we|they)"))return!0;if(n.has(Jb)===!0||e.has("#Singular"))return!1;const t=n.text("normal");return t.length>3&&t.endsWith("s")&&!t.endsWith("ss")},qb=function(e){let n=e.clone();return n=n.match("#Noun+"),n=n.remove("(#Adjective|#Preposition|#Determiner|#Value)"),n=n.not("#Possessive"),n=n.first(),n.found?n:e},qe=function(e){const n=qb(e);return{determiner:e.match("#Determiner").eq(0),adjectives:e.match("#Adjective"),number:e.values(),isPlural:Kb(e,n),isSubordinate:Ub(e),root:n}},Ei=e=>e.text(),Qb=e=>e.json({terms:!1,normal:!0}).map(n=>n.normal),Zb=function(e){if(!e.found)return null;const t=e.values(0);return t.found?(t.parse()[0]||{}).num:null},Xb=function(e){const n=qe(e);return{root:Ei(n.root),number:Zb(n.number),determiner:Ei(n.determiner),adjectives:Qb(n.adjectives),isPlural:n.isPlural,isSubordinate:n.isSubordinate}},fl=function(e){return!e.has("^(#Uncountable|#ProperNoun|#Place|#Pronoun|#Acronym)+$")},Yb={tags:!0},ey=function(e,n){if(n.isPlural===!0||(n.root.has("#Possessive")&&(n.root=n.root.possessives().strip()),!fl(n.root)))return e;const{methods:t,model:r}=e.world,{toPlural:o}=t.two.transform.noun,a=n.root.text({keepPunct:!1}),i=o(a,r);e.match(n.root).replaceWith(i,Yb).tag("Plural","toPlural"),n.determiner.has("(a|an)")&&e.remove(n.determiner);const s=n.root.after("not? #Adverb+? [#Copula]",0);return s.found&&(s.has("is")?e.replace(s,"are"):s.has("was")&&e.replace(s,"were")),e},ny={tags:!0},ty=function(e,n){if(n.isPlural===!1)return e;const{methods:t,model:r}=e.world,{toSingular:o}=t.two.transform.noun,a=n.root.text("normal"),i=o(a,r);return e.replace(n.root,i,ny).tag("Singular","toPlural"),e},ry=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Nouns"}parse(r){return this.getNth(r).map(qe)}json(r){const o=typeof r=="object"?r:{};return this.getNth(r).map(a=>{const i=a.toView().json(o)[0]||{};return o&&o.noun!==!1&&(i.noun=Xb(a)),i},[])}conjugate(r){const o=this.world.methods.two.transform.noun;return this.getNth(r).map(a=>{const i=qe(a),s=i.root.compute("root").text("root"),l={Singular:s};return fl(i.root)&&(l.Plural=o.toPlural(s,this.model)),l.Singular===l.Plural&&delete l.Plural,l},[])}isPlural(r){return this.filter(a=>qe(a).isPlural).getNth(r)}isSingular(r){return this.filter(a=>!qe(a).isPlural).getNth(r)}adjectives(r){let o=this.update([]);return this.forEach(a=>{const i=qe(a).adjectives;i.found&&(o=o.concat(i))}),o.getNth(r)}toPlural(r){return this.getNth(r).map(o=>ey(o,qe(o)))}toSingular(r){return this.getNth(r).map(o=>{const a=qe(o);return ty(o,a)})}update(r){const o=new n(this.document,r);return o._cache=this._cache,o}}e.prototype.nouns=function(t){let r=Rb(this);return r=r.getNth(t),new n(this.document,r.pointer)}};var oy={api:ry};const ay=function(e,n){let t=e.match("#Fraction+");return t=t.filter(r=>!r.lookBehind("#Value and$").found),t=t.notIf("#Value seconds"),t},iy=e=>{const n=[{reg:/^(minus|negative)[\s-]/i,mult:-1},{reg:/^(a\s)?half[\s-](of\s)?/i,mult:.5}];for(let t=0;t<n.length;t++)if(n[t].reg.test(e)===!0)return{amount:n[t].mult,str:e.replace(n[t].reg,"")};return{amount:1,str:e}};var W={ones:{zeroth:0,first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9},teens:{tenth:10,eleventh:11,twelfth:12,thirteenth:13,fourteenth:14,fifteenth:15,sixteenth:16,seventeenth:17,eighteenth:18,nineteenth:19,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19},tens:{twentieth:20,thirtieth:30,fortieth:40,fourtieth:40,fiftieth:50,sixtieth:60,seventieth:70,eightieth:80,ninetieth:90,twenty:20,thirty:30,forty:40,fourty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90},multiples:{hundredth:100,thousandth:1e3,millionth:1e6,billionth:1e9,trillionth:1e12,quadrillionth:1e15,quintillionth:1e18,sextillionth:1e21,septillionth:1e24,hundred:100,thousand:1e3,million:1e6,billion:1e9,trillion:1e12,quadrillion:1e15,quintillion:1e18,sextillion:1e21,septillion:1e24,grand:1e3}};const sy=(e,n)=>{if(W.ones.hasOwnProperty(e)){if(n.ones||n.teens)return!1}else if(W.teens.hasOwnProperty(e)){if(n.ones||n.teens||n.tens)return!1}else if(W.tens.hasOwnProperty(e)&&(n.ones||n.teens||n.tens))return!1;return!0},ly=function(e){let n="0.";for(let t=0;t<e.length;t++){const r=e[t];if(W.ones.hasOwnProperty(r)===!0)n+=W.ones[r];else if(W.teens.hasOwnProperty(r)===!0)n+=W.teens[r];else if(W.tens.hasOwnProperty(r)===!0)n+=W.tens[r];else if(/^[0-9]$/.test(r)===!0)n+=r;else return 0}return parseFloat(n)},uy=e=>(e=e.replace(/1st$/,"1"),e=e.replace(/2nd$/,"2"),e=e.replace(/3rd$/,"3"),e=e.replace(/([4567890])r?th$/,"$1"),e=e.replace(/^[$€¥£¢]/,""),e=e.replace(/[%$€¥£¢]$/,""),e=e.replace(/,/g,""),e=e.replace(/([0-9])([a-z\u00C0-\u00FF]{1,2})$/,"$1"),e),cy=/^([0-9,. ]+)\/([0-9,. ]+)$/,Ii={"a few":3,"a couple":2,"a dozen":12,"two dozen":24,zero:0},Nt=e=>Object.keys(e).reduce((n,t)=>(n+=e[t],n),0),oo=function(e){if(Ii.hasOwnProperty(e)===!0)return Ii[e];if(e==="a"||e==="an")return 1;const n=iy(e);e=n.str;let t=null,r={},o=0,a=!1;const i=e.split(/[ -]/);for(let s=0;s<i.length;s++){let l=i[s];if(l=uy(l),!l||l==="and")continue;if(l==="-"||l==="negative"){a=!0;continue}if(l.charAt(0)==="-"&&(a=!0,l=l.substring(1)),l==="point")return o+=Nt(r),o+=ly(i.slice(s+1,i.length)),o*=n.amount,o;const u=l.match(cy);if(u){const c=parseFloat(u[1].replace(/[, ]/g,"")),f=parseFloat(u[2].replace(/[, ]/g,""));f&&(o+=c/f||0);continue}if(W.tens.hasOwnProperty(l)&&r.ones&&Object.keys(r).length===1&&(o=r.ones*100,r={}),sy(l,r)===!1)return null;if(/^[0-9.]+$/.test(l))r.ones=parseFloat(l);else if(W.ones.hasOwnProperty(l)===!0)r.ones=W.ones[l];else if(W.teens.hasOwnProperty(l)===!0)r.teens=W.teens[l];else if(W.tens.hasOwnProperty(l)===!0)r.tens=W.tens[l];else if(W.multiples.hasOwnProperty(l)===!0){let c=W.multiples[l];if(c===t)return null;if(c===100&&i[s+1]!==void 0){const f=i[s+1];W.multiples[f]&&(c*=W.multiples[f],s+=1)}t===null||c<t?(o+=(Nt(r)||1)*c,t=c,r={}):(o+=Nt(r),t=c,o=(o||1)*c,r={})}}return o+=Nt(r),o*=n.amount,o*=a?-1:1,o===0&&Object.keys(r).length===0?null:o},Oi=/s$/,ot=function(e){const n=e.text("reduced");return oo(n)},Qt={half:2,halve:2,quarter:4},dy=function(e){const t=e.text("reduced").match(/^([-+]?[0-9]+)\/([-+]?[0-9]+)(st|nd|rd|th)?s?$/);return t&&t[1]&&t[0]?{numerator:Number(t[1]),denominator:Number(t[2])}:null},gy=function(e){const n=e.match("[<num>#Value+] out of every? [<den>#Value+]");if(n.found!==!0)return null;let{num:t,den:r}=n.groups();return!t||!r||(t=ot(t),r=ot(r),!t||!r)?null:typeof t=="number"&&typeof r=="number"?{numerator:t,denominator:r}:null},fy=function(e){const n=e.match("[<num>(#Cardinal|a)+] [<den>#Fraction+]");if(n.found!==!0)return null;let{num:t,den:r}=n.groups();t.has("a")?t=1:t=ot(t);let o=r.text("reduced");return Oi.test(o)&&(o=o.replace(Oi,""),r=r.replaceWith(o)),Qt.hasOwnProperty(o)?r=Qt[o]:r=ot(r),typeof t=="number"&&typeof r=="number"?{numerator:t,denominator:r}:null},hy=function(e){const n=e.match("^#Ordinal$");return n.found!==!0?null:e.lookAhead("^of .")?{numerator:1,denominator:ot(n)}:null},py=function(e){const n=e.text("reduced");return Qt.hasOwnProperty(n)?{numerator:1,denominator:Qt[n]}:null},my=e=>{const n=Math.round(e*1e3)/1e3;return n===0&&e!==0?e:n},Ge=function(e){e=e.clone();const n=py(e)||dy(e)||gy(e)||fy(e)||hy(e)||null;return n!==null&&n.numerator&&n.denominator&&(n.decimal=n.numerator/n.denominator,n.decimal=my(n.decimal)),n},$o=function(e){if(e<1e6)return String(e);let n;return typeof e=="number"?n=e.toFixed(0):n=e,n.indexOf("e+")===-1?n:n.replace(".","").split("e+").reduce(function(t,r){return t+Array(r-t.length+2).join(0)})},Tt=[["ninety",90],["eighty",80],["seventy",70],["sixty",60],["fifty",50],["forty",40],["thirty",30],["twenty",20]],Di=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],_y=[[1e24,"septillion"],[1e20,"hundred sextillion"],[1e21,"sextillion"],[1e20,"hundred quintillion"],[1e18,"quintillion"],[1e17,"hundred quadrillion"],[1e15,"quadrillion"],[1e14,"hundred trillion"],[1e12,"trillion"],[1e11,"hundred billion"],[1e9,"billion"],[1e8,"hundred million"],[1e6,"million"],[1e5,"hundred thousand"],[1e3,"thousand"],[100,"hundred"],[1,"one"]],by=function(e){let n=e;const t=[];return _y.forEach(r=>{if(e>=r[0]){const o=Math.floor(n/r[0]);n-=o*r[0],o&&t.push({unit:r[1],count:o})}}),t},yy=function(e){const n=[];if(e>100)return n;for(let t=0;t<Tt.length;t++)e>=Tt[t][1]&&(e-=Tt[t][1],n.push(Tt[t][0]));return Di[e]&&n.push(Di[e]),n},wy=e=>{const n=["zero","one","two","three","four","five","six","seven","eight","nine"],t=[],o=$o(e).match(/\.([0-9]+)/);if(!o||!o[0])return t;t.push("point");const a=o[0].split("");for(let i=0;i<a.length;i++)t.push(n[a[i]]);return t},at=function(e){let n=e.num;if(n===0||n==="0")return"zero";n>1e21&&(n=$o(n));let t=[];n<0&&(t.push("minus"),n=Math.abs(n));const r=by(n);for(let o=0;o<r.length;o++){let a=r[o].unit;a==="one"&&(a="",t.length>1&&t.push("and")),t=t.concat(yy(r[o].count)),t.push(a)}return t=t.concat(wy(n)),t=t.filter(o=>o),t.length===0&&(t[0]=""),t.join(" ")},vy=function(e){if(!e.numerator||!e.denominator)return"";const n=at({num:e.numerator}),t=at({num:e.denominator});return`${n} out of ${t}`},Fi={one:"first",two:"second",three:"third",five:"fifth",eight:"eighth",nine:"ninth",twelve:"twelfth",twenty:"twentieth",thirty:"thirtieth",forty:"fortieth",fourty:"fourtieth",fifty:"fiftieth",sixty:"sixtieth",seventy:"seventieth",eighty:"eightieth",ninety:"ninetieth"},hl=e=>{const n=at(e).split(" "),t=n[n.length-1];return Fi.hasOwnProperty(t)?n[n.length-1]=Fi[t]:n[n.length-1]=t.replace(/y$/,"i")+"th",n.join(" ")},Ay=function(e){if(!e.numerator||!e.denominator)return"";const n=at({num:e.numerator});let t=hl({num:e.denominator});return e.denominator===2&&(t="half"),n&&t?(e.numerator!==1&&(t+="s"),`${n} ${t}`):""},ky=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Fractions"}parse(r){return this.getNth(r).map(Ge)}get(r){return this.getNth(r).map(Ge)}json(r){return this.getNth(r).map(o=>{const a=o.toView().json(r)[0],i=Ge(o);return a.fraction=i,a},[])}toDecimal(r){return this.getNth(r).forEach(o=>{const{decimal:a}=Ge(o);o=o.replaceWith(String(a),!0),o.tag("NumericValue"),o.unTag("Fraction")}),this}toFraction(r){return this.getNth(r).forEach(o=>{const a=Ge(o);if(a&&typeof a.numerator=="number"&&typeof a.denominator=="number"){const i=`${a.numerator}/${a.denominator}`;this.replace(o,i)}}),this}toOrdinal(r){return this.getNth(r).forEach(o=>{const a=Ge(o);let i=Ay(a);o.after("^#Noun").found&&(i+=" of"),o.replaceWith(i)}),this}toCardinal(r){return this.getNth(r).forEach(o=>{const a=Ge(o),i=vy(a);o.replaceWith(i)}),this}toPercentage(r){return this.getNth(r).forEach(o=>{const{decimal:a}=Ge(o);let i=a*100;i=Math.round(i*100)/100,o.replaceWith(`${i}%`)}),this}}e.prototype.fractions=function(t){let r=ay(this);return r=r.getNth(t),new n(this.document,r.pointer)}},Py="one|two|three|four|five|six|seven|eight|nine",Je="twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|fourty",jy="eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen",xr=function(e){let n=e.match("#Value+");if(n.has("#NumericValue #NumericValue")&&(n.has("#Value @hasComma #Value")?n.splitAfter("@hasComma"):n.has("#NumericValue #Fraction")?n.splitAfter("#NumericValue #Fraction"):n=n.splitAfter("#NumericValue")),n.has("#Value #Value #Value")&&!n.has("#Multiple")&&n.has("("+Je+") #Cardinal #Cardinal")&&(n=n.splitAfter("("+Je+") #Cardinal")),n.has("#Value #Value")){n.has("#NumericValue #NumericValue")&&(n=n.splitOn("#Year")),n.has("("+Je+") ("+jy+")")&&(n=n.splitAfter("("+Je+")"));const t=n.match("#Cardinal #Cardinal");if(t.found&&!n.has("(point|decimal|#Fraction)")&&!t.has("#Cardinal (#Multiple|point|decimal)")){const r=n.has(`(${Py}) (${Je})`),o=t.has("("+Je+") #Cardinal"),a=t.has("#Multiple #Value");!r&&!o&&!a&&t.terms().forEach(i=>{n=n.splitOn(i)})}n.match("#Ordinal #Ordinal").match("#TextValue").found&&!n.has("#Multiple")&&(n.has("("+Je+") #Ordinal")||(n=n.splitAfter("#Ordinal"))),n=n.splitBefore("#Ordinal [#Cardinal]",0),n.has("#TextValue #NumericValue")&&!n.has("("+Je+"|#Multiple)")&&(n=n.splitBefore("#TextValue #NumericValue"))}return n=n.splitAfter("#NumberRange"),n=n.splitBefore("#Year"),n},$y=function(e,n){e=e.replace(/,/g,"");const t=e.split(/([0-9.,]*)/);let[r,o]=t,a=t.slice(2).join("");return o!==""&&n.length<2?(o=Number(o||e),typeof o!="number"&&(o=null),a=a||"",(a==="st"||a==="nd"||a==="rd"||a==="th")&&(a=""),{prefix:r||"",num:o,suffix:a}):null},X=function(e){if(typeof e=="string")return{num:oo(e)};let n=e.text("reduced");const t=e.growRight("#Unit").match("#Unit$").text("machine"),r=/[0-9],[0-9]/.test(e.text("text"));if(e.terms().length===1&&!e.has("#Multiple")){const s=$y(n,e);if(s!==null)return s.hasComma=r,s.unit=t,s}let o=e.match("#Fraction{2,}$");o=o.found===!1?e.match("^#Fraction$"):o;let a=null;o.found&&(o.has("#Value and #Value #Fraction")&&(o=o.match("and #Value #Fraction")),a=Ge(o),e=e.not(o),e=e.not("and$"),n=e.text("reduced"));let i=0;return n&&(i=oo(n)||0),a&&a.decimal&&(i+=a.decimal),{hasComma:r,prefix:"",num:i,suffix:"",isOrdinal:e.has("#Ordinal"),isText:e.has("#TextValue"),isFraction:e.has("#Fraction"),isMoney:e.has("#Money"),unit:t}},xy=function(e){const n=e.num;if(!n&&n!==0)return null;const t=n%100;if(t>10&&t<20)return String(n)+"th";const r={0:"th",1:"st",2:"nd",3:"rd"};let o=$o(n);const a=o.slice(o.length-1,o.length);return r[a]?o+=r[a]:o+="th",o},zi={"¢":"cents",$:"dollars","£":"pounds","¥":"yen","€":"euros","₡":"colón","฿":"baht","₭":"kip","₩":"won","₹":"rupees","₽":"ruble","₺":"liras"},Gi={"%":"percent","°":"degrees"},Li=function(e){const n={suffix:"",prefix:e.prefix};return zi.hasOwnProperty(e.prefix)&&(n.suffix+=" "+zi[e.prefix],n.prefix=""),Gi.hasOwnProperty(e.suffix)&&(n.suffix+=" "+Gi[e.suffix]),n.suffix&&e.num===1&&(n.suffix=n.suffix.replace(/s$/,"")),!n.suffix&&e.suffix&&(n.suffix+=" "+e.suffix),n},on=function(e,n){if(n==="TextOrdinal"){const{prefix:r,suffix:o}=Li(e);return r+hl(e)+o}if(n==="Ordinal")return e.prefix+xy(e)+e.suffix;if(n==="TextCardinal"){const{prefix:r,suffix:o}=Li(e);return r+at(e)+o}let t=e.num;return e.hasComma&&(t=t.toLocaleString()),e.prefix+String(t)+e.suffix},Cy=e=>Object.prototype.toString.call(e)==="[object Array]",Ny=function(e){if(typeof e=="string"||typeof e=="number"){const n={};return n[e]=!0,n}return Cy(e)?e.reduce((n,t)=>(n[t]=!0,n),{}):e||{}},Ty=function(e,n={}){return n=Ny(n),e.filter(t=>{const{unit:r}=X(t);return!!(r&&n[r]===!0)})},Sy=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Numbers"}parse(r){return this.getNth(r).map(X)}get(r){return this.getNth(r).map(X).map(o=>o.num)}json(r){const o=typeof r=="object"?r:{};return this.getNth(r).map(a=>{const i=a.toView().json(o)[0],s=X(a);return i.number={prefix:s.prefix,num:s.num,suffix:s.suffix,hasComma:s.hasComma,unit:s.unit},i},[])}units(){return this.growRight("#Unit").match("#Unit$")}isUnit(r){return Ty(this,r)}isOrdinal(){return this.if("#Ordinal")}isCardinal(){return this.if("#Cardinal")}toNumber(){const r=this.map(o=>{if(!this.has("#TextValue"))return o;const a=X(o);if(a.num===null)return o;const i=o.has("#Ordinal")?"Ordinal":"Cardinal",s=on(a,i);return o.replaceWith(s,{tags:!0}),o.tag("NumericValue")});return new n(r.document,r.pointer)}toLocaleString(){return this.forEach(o=>{const a=X(o);if(a.num===null)return;let i=a.num.toLocaleString();if(o.has("#Ordinal")){const l=on(a,"Ordinal").match(/[a-z]+$/);l&&(i+=l[0]||"")}o.replaceWith(i,{tags:!0})}),this}toText(){const o=this.map(a=>{if(a.has("#TextValue"))return a;const i=X(a);if(i.num===null)return a;const s=a.has("#Ordinal")?"TextOrdinal":"TextCardinal",l=on(i,s);return a.replaceWith(l,{tags:!0}),a.tag("TextValue"),a});return new n(o.document,o.pointer)}toCardinal(){const o=this.map(a=>{if(!a.has("#Ordinal"))return a;const i=X(a);if(i.num===null)return a;const s=a.has("#TextValue")?"TextCardinal":"Cardinal",l=on(i,s);return a.replaceWith(l,{tags:!0}),a.tag("Cardinal"),a});return new n(o.document,o.pointer)}toOrdinal(){const o=this.map(a=>{if(a.has("#Ordinal"))return a;const i=X(a);if(i.num===null)return a;const s=a.has("#TextValue")?"TextOrdinal":"Ordinal",l=on(i,s);return a.replaceWith(l,{tags:!0}),a.tag("Ordinal"),a});return new n(o.document,o.pointer)}isEqual(r){return this.filter(o=>X(o).num===r)}greaterThan(r){return this.filter(o=>X(o).num>r)}lessThan(r){return this.filter(o=>X(o).num<r)}between(r,o){return this.filter(a=>{const i=X(a).num;return i>r&&i<o})}set(r){if(r===void 0)return this;typeof r=="string"&&(r=X(r).num);const a=this.map(i=>{const s=X(i);if(s.num=r,s.num===null)return i;let l=i.has("#Ordinal")?"Ordinal":"Cardinal";i.has("#TextValue")&&(l=i.has("#Ordinal")?"TextOrdinal":"TextCardinal");let u=on(s,l);return s.hasComma&&l==="Cardinal"&&(u=Number(u).toLocaleString()),i=i.not("#Currency"),i.replaceWith(u,{tags:!0}),i});return new n(a.document,a.pointer)}add(r){if(!r)return this;typeof r=="string"&&(r=X(r).num);const a=this.map(i=>{const s=X(i);if(s.num===null)return i;s.num+=r;let l=i.has("#Ordinal")?"Ordinal":"Cardinal";s.isText&&(l=i.has("#Ordinal")?"TextOrdinal":"TextCardinal");const u=on(s,l);return i.replaceWith(u,{tags:!0}),i});return new n(a.document,a.pointer)}subtract(r,o){return this.add(r*-1,o)}increment(r){return this.add(1,r)}decrement(r){return this.add(-1,r)}update(r){const o=new n(this.document,r);return o._cache=this._cache,o}}n.prototype.toNice=n.prototype.toLocaleString,n.prototype.isBetween=n.prototype.between,n.prototype.minus=n.prototype.subtract,n.prototype.plus=n.prototype.add,n.prototype.equals=n.prototype.isEqual,e.prototype.numbers=function(t){let r=xr(this);return r=r.getNth(t),new n(this.document,r.pointer)},e.prototype.percentages=function(t){let r=xr(this);return r=r.filter(o=>o.has("#Percent")||o.after("^percent")),r=r.getNth(t),new n(this.document,r.pointer)},e.prototype.money=function(t){let r=xr(this);return r=r.filter(o=>o.has("#Money")||o.after("^#Currency")),r=r.getNth(t),new n(this.document,r.pointer)},e.prototype.values=e.prototype.numbers},Ey=function(e){ky(e),Sy(e)};var Iy={api:Ey};const Oy={people:!0,emails:!0,phoneNumbers:!0,places:!0},Dy=function(e={}){return e=Object.assign({},Oy,e),e.people!==!1&&this.people().replaceWith("██████████"),e.emails!==!1&&this.emails().replaceWith("██████████"),e.places!==!1&&this.places().replaceWith("██████████"),e.phoneNumbers!==!1&&this.phoneNumbers().replaceWith("███████"),this},Fy={api:function(e){e.prototype.redact=Dy}},zy=function(e){const n=e.clauses();return/\.\.$/.test(e.out("text"))||e.has("^#QuestionWord")&&e.has("@hasComma")?!1:!!(e.has("or not$")||e.has("^#QuestionWord")||e.has("^(do|does|did|is|was|can|could|will|would|may) #Noun")||e.has("^(have|must) you")||n.has("(do|does|is|was) #Noun+ #Adverb? (#Adjective|#Infinitive)$"))},Gy=function(e){const n=/\?/,{document:t}=e;return e.filter(r=>{const o=r.docs[0]||[],a=o[o.length-1];return!a||t[a.index[0]].length!==o.length?!1:n.test(a.post)?!0:zy(r)})},Ly="(after|although|as|because|before|if|since|than|that|though|when|whenever|where|whereas|wherever|whether|while|why|unless|until|once)",Hy="(that|which|whichever|who|whoever|whom|whose|whomever)",Vy=function(e){let n=e;return n.length===1||(n=n.if("#Verb"),n.length===1)||(n=n.ifNo(Ly),n=n.ifNo("^even (if|though)"),n=n.ifNo("^so that"),n=n.ifNo("^rather than"),n=n.ifNo("^provided that"),n.length===1)||(n=n.ifNo(Hy),n.length===1)||(n=n.ifNo("(^despite|^during|^before|^through|^throughout)"),n.length===1)||(n=n.ifNo("^#Gerund"),n.length===1)?n:(n.length===0&&(n=e),n.eq(0))},By=function(e){let n=null;return e.has("#PastTense")?n="PastTense":e.has("#FutureTense")?n="FutureTense":e.has("#PresentTense")&&(n="PresentTense"),{tense:n}},an=function(e){const n=e.clauses(),r=Vy(n).chunks();let o=e.none(),a=e.none(),i=e.none();return r.forEach((s,l)=>{if(l===0&&!s.has("<Verb>")){o=s;return}if(!a.found&&s.has("<Verb>")){a=s;return}a.found&&(i=i.concat(s))}),a.found&&!o.found&&(o=a.before("<Noun>+").first()),{subj:o,verb:a,pred:i,grammar:By(a)}},My=function(e){let n=e.verbs();const t=n.eq(0);if(t.has("#PastTense"))return e;if(t.toPastTense(),n.length>1){n=n.slice(1),n=n.filter(o=>!o.lookBehind("to$").found),n=n.if("#PresentTense"),n=n.notIf("#Gerund");const r=e.match("to #Verb+ #Conjunction #Verb").terms();n=n.not(r),n.found&&n.verbs().toPastTense()}return e},Wy=function(e){let n=e.verbs();return n.eq(0).toPresentTense(),n.length>1&&(n=n.slice(1),n=n.filter(r=>!r.lookBehind("to$").found),n=n.notIf("#Gerund"),n.found&&n.verbs().toPresentTense()),e},Ry=function(e){let n=e.verbs();if(n.eq(0).toFutureTense(),e=e.fullSentence(),n=e.verbs(),n.length>1){n=n.slice(1);const r=n.filter(o=>o.lookBehind("to$").found?!1:o.has("#Copula #Gerund")?!0:o.has("#Gerund")?!1:o.has("#Copula")?!0:!(o.has("#PresentTense")&&!o.has("#Infinitive")&&o.lookBefore("(he|she|it|that|which)$").found));r.found&&r.forEach(o=>{if(o.has("#Copula")){o.match("was").replaceWith("is"),o.match("is").replaceWith("will be");return}o.toInfinitive()})}return e},Uy=function(e){return e.verbs().first().toNegative().compute("chunks"),e},Jy=function(e){return e.verbs().first().toPositive().compute("chunks"),e},Ky=function(e){return e.verbs().toInfinitive(),e},qy=function(e){class n extends e{constructor(o,a,i){super(o,a,i),this.viewType="Sentences"}json(o={}){return this.map(a=>{const i=a.toView().json(o)[0]||{},{subj:s,verb:l,pred:u,grammar:c}=an(a);return i.sentence={subject:s.text("normal"),verb:l.text("normal"),predicate:u.text("normal"),grammar:c},i},[])}toPastTense(o){return this.getNth(o).map(a=>(an(a),My(a)))}toPresentTense(o){return this.getNth(o).map(a=>(an(a),Wy(a)))}toFutureTense(o){return this.getNth(o).map(a=>(an(a),a=Ry(a),a))}toInfinitive(o){return this.getNth(o).map(a=>(an(a),Ky(a)))}toNegative(o){return this.getNth(o).map(a=>(an(a),Uy(a)))}toPositive(o){return this.getNth(o).map(a=>(an(a),Jy(a)))}isQuestion(o){return this.questions(o)}isExclamation(o){return this.filter(i=>i.lastTerm().has("@hasExclamation")).getNth(o)}isStatement(o){return this.filter(i=>!i.isExclamation().found&&!i.isQuestion().found).getNth(o)}update(o){const a=new n(this.document,o);return a._cache=this._cache,a}}n.prototype.toPresent=n.prototype.toPresentTense,n.prototype.toPast=n.prototype.toPastTense,n.prototype.toFuture=n.prototype.toFutureTense;const t={sentences:function(r){let o=this.map(a=>a.fullSentence());return o=o.getNth(r),new n(this.document,o.pointer)},questions:function(r){return Gy(this).getNth(r)}};Object.assign(e.prototype,t)};var Qy={api:qy};const Zy=function(e){let n=e.splitAfter("@hasComma");n=n.match("#Honorific+? #Person+");const t=n.match("#Possessive").notIf("(his|her)");return n=n.splitAfter(t),n},Hi=function(e){const n={};n.firstName=e.match("#FirstName+"),n.lastName=e.match("#LastName+"),n.honorific=e.match("#Honorific+");const t=n.lastName,r=n.firstName;return(!r.found||!t.found)&&!r.found&&!t.found&&e.has("^#Honorific .$")&&(n.lastName=e.match(".$")),n},me="male",re="female",Vi={mr:me,mrs:re,miss:re,madam:re,king:me,queen:re,duke:me,duchess:re,baron:me,baroness:re,count:me,countess:re,prince:me,princess:re,sire:me,dame:re,lady:re,ayatullah:me,congressman:me,congresswoman:re,"first lady":re,mx:null},Xy=function(e,n){const{firstName:t,honorific:r}=e;if(t.has("#FemaleName"))return re;if(t.has("#MaleName"))return me;if(r.found){let a=r.text("normal");if(a=a.replace(/\./g,""),Vi.hasOwnProperty(a))return Vi[a];if(/^her /.test(a))return re;if(/^his /.test(a))return me}const o=n.after();if(!o.has("#Person")&&o.has("#Pronoun")){const a=o.match("#Pronoun");if(a.has("(they|their)"))return null;const i=a.has("(he|his)"),s=a.has("(she|her|hers)");if(i&&!s)return me;if(s&&!i)return re}return null},Yy=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="People"}parse(r){return this.getNth(r).map(Hi)}json(r){const o=typeof r=="object"?r:{};return this.getNth(r).map(a=>{const i=a.toView().json(o)[0],s=Hi(a);return i.person={firstName:s.firstName.text("normal"),lastName:s.lastName.text("normal"),honorific:s.honorific.text("normal"),presumed_gender:Xy(s,a)},i},[])}presumedMale(){return this.filter(r=>r.has("(#MaleName|mr|mister|sr|jr|king|pope|prince|sir)"))}presumedFemale(){return this.filter(r=>r.has("(#FemaleName|mrs|miss|queen|princess|madam)"))}update(r){const o=new n(this.document,r);return o._cache=this._cache,o}}e.prototype.people=function(t){let r=Zy(this);return r=r.getNth(t),new n(this.document,r.pointer)}},ew=function(e){let n=e.match("(#Place|#Address)+"),t=n.match("@hasComma");return t=t.filter(r=>r.has("(asia|africa|europe|america)$")?!0:!(r.has("(#City|#Region|#ProperNoun)$")&&r.after("^(#Country|#Region)").found)),n=n.splitAfter(t),n},nw=function(e){e.prototype.places=function(n){let t=ew(this);return t=t.getNth(n),new e(this.document,t.pointer)}},tw=function(e){e.prototype.organizations=function(n){return this.match("#Organization+").getNth(n)}},rw=function(e){const n=this.clauses();let t=n.people();return t=t.concat(n.places()),t=t.concat(n.organizations()),t=t.not("(someone|man|woman|mother|brother|sister|father)"),t=t.sort("seq"),t=t.getNth(e),t},ow=function(e){e.prototype.topics=rw},aw=function(e){Yy(e),nw(e),tw(e),ow(e)};var iw={api:aw};const sw=function(e){let n=e.match("<Verb>");return n=n.not("#Conjunction"),n=n.not("#Preposition"),n=n.splitAfter("@hasComma"),n=n.splitAfter("[(do|did|am|was|is|will)] (is|was)",0),n=n.splitBefore("(#Verb && !#Copula) [being] #Verb",0),n=n.splitBefore("#Verb [to be] #Verb",0),n=n.splitAfter("[help] #PresentTense",0),n=n.splitBefore("(#PresentTense|#PastTense) [#Copula]$",0),n=n.splitBefore("(#PresentTense|#PastTense) [will be]$",0),n=n.splitBefore("(#PresentTense|#PastTense) [(had|has)]",0),n=n.not("#Reflexive$"),n=n.not("#Adjective"),n=n.splitAfter("[#PastTense] #PastTense",0),n=n.splitAfter("[#PastTense] #Auxiliary+ #PastTense",0),n=n.splitAfter("#Copula [#Gerund] #PastTense",0),n=n.if("#Verb"),n.has("(#Verb && !#Auxiliary) #Adverb+? #Copula")&&(n=n.splitBefore("#Copula")),n},lw=function(e){let n=e;return e.wordCount()>1&&(n=e.not("(#Negative|#Auxiliary|#Modal|#Adverb|#Prefix)")),n.length>1&&!n.has("#Phrasal #Particle")&&(n=n.last()),n=n.not("(want|wants|wanted) to"),n.found||(n=e.not("#Negative")),n},uw=function(e,n){const t={pre:e.none(),post:e.none()};if(!e.has("#Adverb"))return t;const r=e.splitOn(n);return r.length===3?{pre:r.eq(0).adverbs(),post:r.eq(2).adverbs()}:r.eq(0).isDoc(n)?(t.post=r.eq(1).adverbs(),t):(t.pre=r.eq(0).adverbs(),t)},cw=function(e,n){const t=e.splitBefore(n);if(t.length<=1)return e.none();let r=t.eq(0);return r=r.not("(#Adverb|#Negative|#Prefix)"),r},dw=function(e){return e.match("#Negative")},gw=function(e){if(!e.has("(#Particle|#PhrasalVerb)"))return{verb:e.none(),particle:e.none()};const n=e.match("#Particle$");return{verb:e.not(n),particle:n}},Ae=function(e){const n=e.clone();n.contractions().expand();const t=lw(n);return{root:t,prefix:n.match("#Prefix"),adverbs:uw(n,t),auxiliary:cw(n,t),negative:dw(n),phrasal:gw(t)}},ve={tense:"PresentTense"},St={conditional:!0},ze={tense:"FutureTense"},jn={progressive:!0},q={tense:"PastTense"},$n={complete:!0,progressive:!1},Ke={passive:!0},fw={plural:!0},hw={plural:!1},pw=function(e){const n={};return e.forEach(t=>{Object.assign(n,t)}),n},Bi={imperative:[["#Imperative",[]]],"want-infinitive":[["^(want|wants|wanted) to #Infinitive$",[ve]],["^wanted to #Infinitive$",[q]],["^will want to #Infinitive$",[ze]]],"gerund-phrase":[["^#PastTense #Gerund$",[q]],["^#PresentTense #Gerund$",[ve]],["^#Infinitive #Gerund$",[ve]],["^will #Infinitive #Gerund$",[ze]],["^have #PastTense #Gerund$",[q]],["^will have #PastTense #Gerund$",[q]]],"simple-present":[["^#PresentTense$",[ve]],["^#Infinitive$",[ve]]],"simple-past":[["^#PastTense$",[q]]],"simple-future":[["^will #Adverb? #Infinitive",[ze]]],"present-progressive":[["^(is|are|am) #Gerund$",[ve,jn]]],"past-progressive":[["^(was|were) #Gerund$",[q,jn]]],"future-progressive":[["^will be #Gerund$",[ze,jn]]],"present-perfect":[["^(has|have) #PastTense$",[q,$n]]],"past-perfect":[["^had #PastTense$",[q,$n]],["^had #PastTense to #Infinitive",[q,$n]]],"future-perfect":[["^will have #PastTense$",[ze,$n]]],"present-perfect-progressive":[["^(has|have) been #Gerund$",[q,jn]]],"past-perfect-progressive":[["^had been #Gerund$",[q,jn]]],"future-perfect-progressive":[["^will have been #Gerund$",[ze,jn]]],"passive-past":[["(got|were|was) #Passive",[q,Ke]],["^(was|were) being #Passive",[q,Ke]],["^(had|have) been #Passive",[q,Ke]]],"passive-present":[["^(is|are|am) #Passive",[ve,Ke]],["^(is|are|am) being #Passive",[ve,Ke]],["^has been #Passive",[ve,Ke]]],"passive-future":[["will have been #Passive",[ze,Ke,St]],["will be being? #Passive",[ze,Ke,St]]],"present-conditional":[["would be #PastTense",[ve,St]]],"past-conditional":[["would have been #PastTense",[q,St]]],"auxiliary-future":[["(is|are|am|was) going to (#Infinitive|#PresentTense)",[ze]]],"auxiliary-past":[["^did #Infinitive$",[q,hw]],["^used to #Infinitive$",[q,$n]]],"auxiliary-present":[["^(does|do) #Infinitive$",[ve,$n,fw]]],"modal-past":[["^(could|must|should|shall) have #PastTense$",[q]]],"modal-infinitive":[["^#Modal #Infinitive$",[]]],infinitive:[["^#Infinitive$",[]]]},ao=[];Object.keys(Bi).map(e=>{Bi[e].forEach(n=>{ao.push({name:e,match:n[0],data:pw(n[1])})})});const mw=function(e,n){return e=e.clone(),n.adverbs.post&&n.adverbs.post.found&&e.remove(n.adverbs.post),n.adverbs.pre&&n.adverbs.pre.found&&e.remove(n.adverbs.pre),e.has("#Negative")&&(e=e.remove("#Negative")),e.has("#Prefix")&&(e=e.remove("#Prefix")),n.root.has("#PhrasalVerb #Particle")&&e.remove("#Particle$"),e=e.not("#Adverb"),e},_w=function(e){return!!(e.has("#Infinitive")&&e.growLeft("to").has("^to #Infinitive"))},Le=function(e,n){const t={};e=mw(e,n);for(let r=0;r<ao.length;r+=1){const o=ao[r];if(e.has(o.match)===!0){t.form=o.name,Object.assign(t,o.data);break}}return t.form||e.has("^#Verb$")&&(t.form="infinitive"),t.tense||(t.tense=n.root.has("#PastTense")?"PastTense":"PresentTense"),t.copula=n.root.has("#Copula"),t.isInfinitive=_w(e),t},Mi=function(e){return e.length<=1?!1:(e.parse()[0]||{}).isSubordinate},bw=function(e){let n=e.clauses();return n=n.filter((t,r)=>!(t.has("^(if|unless|while|but|for|per|at|by|that|which|who|from)")||r>0&&t.has("^#Verb . #Noun+$")||r>0&&t.has("^#Adverb"))),n.length===0?e:n},yw=function(e){let n=e.before();n=bw(n);const t=n.nouns();let r=t.last();const o=r.match("(i|he|she|we|you|they)");if(o.found)return o.nouns();let a=t.if("^(that|this|those)");return a.found||t.found===!1&&(a=n.match("^(that|this|those)"),a.found)?a:(r=t.last(),Mi(r)&&(t.remove(r),r=t.last()),Mi(r)&&(t.remove(r),r=t.last()),r)},ww=function(e,n){return n.has("(are|were|does)")||e.has("(those|they|we)")?!0:e.found&&e.isPlural?e.isPlural().found:!1},Se=function(e){const n=yw(e);return{subject:n,plural:ww(n,e)}},D=e=>e,Xn=(e,n)=>{const t=Se(e),r=t.subject;return r.has("i")||r.has("we")?!0:t.plural},vw=(e,n)=>{const{subject:t,plural:r}=Se(e);return r||t.has("we")?"were":"was"},Yn=function(e,n){if(e.has("were"))return"are";const{subject:t,plural:r}=Se(e);return t.has("i")?"am":t.has("we")||r?"are":"is"},xo=function(e,n){const t=Se(e),r=t.subject;return r.has("i")||r.has("we")||t.plural?"do":"does"},ce=function(e){if(e.has("#Infinitive"))return"Infinitive";if(e.has("#Participle"))return"Participle";if(e.has("#PastTense"))return"PastTense";if(e.has("#Gerund"))return"Gerund";if(e.has("#PresentTense"))return"PresentTense"},io=function(e,n){const{toInfinitive:t}=e.methods.two.transform.verb;let r=n.root.text({keepPunct:!1});return r=t(r,e.model,ce(e)),r&&e.replace(n.root,r),e},Wi=e=>e.has("will not")?e.replace("will not","have not"):e.remove("will"),Ri=function(e){if(!e||!e.isView)return[];const n={normal:!0,terms:!1,text:!1};return e.json(n).map(t=>t.normal)},Ui=function(e){return!e||!e.isView?"":e.text("normal")},Aw=function(e){const{toInfinitive:n}=e.methods.two.transform.verb,t=e.text("normal");return n(t,e.model,ce(e))},kw=function(e){const n=Ae(e);e=e.clone().toView();const t=Le(e,n);return{root:n.root.text(),preAdverbs:Ri(n.adverbs.pre),postAdverbs:Ri(n.adverbs.post),auxiliary:Ui(n.auxiliary),negative:n.negative.found,prefix:Ui(n.prefix),infinitive:Aw(n.root),grammar:t}},Pw={tags:!0},jw=function(e,n){const{toInfinitive:t}=e.methods.two.transform.verb,{root:r,auxiliary:o}=n,a=o.terms().harden();let i=r.text("normal");if(i=t(i,e.model,ce(r)),i&&e.replace(r,i,Pw).tag("Verb").firstTerm().tag("Infinitive"),a.found&&e.remove(a),n.negative.found){e.has("not")||e.prepend("not");const s=xo(e);e.prepend(s)}return e.fullSentence().compute(["freeze","lexicon","preTagger","postTagger","unfreeze","chunks"]),e},pe={tags:!0},He={noAux:(e,n)=>(n.auxiliary.found&&(e=e.remove(n.auxiliary)),e),simple:(e,n)=>{const{conjugate:t,toInfinitive:r}=e.methods.two.transform.verb,o=n.root;if(o.has("#Modal"))return e;let a=o.text({keepPunct:!1});return a=r(a,e.model,ce(o)),a=t(a,e.model).PastTense,a=a==="been"?"was":a,a==="was"&&(a=vw(e)),a&&e.replace(o,a,pe),e},both:function(e,n){return n.negative.found?(e.replace("will","did"),e):(e=He.simple(e,n),e=He.noAux(e,n),e)},hasHad:e=>(e.replace("has","had",pe),e),hasParticiple:(e,n)=>{const{conjugate:t,toInfinitive:r}=e.methods.two.transform.verb,o=n.root;let a=o.text("normal");return a=r(a,e.model,ce(o)),t(a,e.model).Participle}},Ji={infinitive:He.simple,"simple-present":He.simple,"simple-past":D,"simple-future":He.both,"present-progressive":e=>(e.replace("are","were",pe),e.replace("(is|are|am)","was",pe),e),"past-progressive":D,"future-progressive":(e,n)=>(e.match(n.root).insertBefore("was"),e.remove("(will|be)"),e),"present-perfect":He.hasHad,"past-perfect":D,"future-perfect":(e,n)=>(e.match(n.root).insertBefore("had"),e.has("will")&&(e=Wi(e)),e.remove("have"),e),"present-perfect-progressive":He.hasHad,"past-perfect-progressive":D,"future-perfect-progressive":e=>(e.remove("will"),e.replace("have","had",pe),e),"passive-past":e=>(e.replace("have","had",pe),e),"passive-present":e=>(e.replace("(is|are)","was",pe),e),"passive-future":(e,n)=>(n.auxiliary.has("will be")&&(e.match(n.root).insertBefore("had been"),e.remove("(will|be)")),n.auxiliary.has("will have been")&&(e.replace("have","had",pe),e.remove("will")),e),"present-conditional":e=>(e.replace("be","have been"),e),"past-conditional":D,"auxiliary-future":e=>(e.replace("(is|are|am)","was",pe),e),"auxiliary-past":D,"auxiliary-present":e=>(e.replace("(do|does)","did",pe),e),"modal-infinitive":(e,n)=>(e.has("can")?e.replace("can","could",pe):(He.simple(e,n),e.match("#Modal").insertAfter("have").tag("Auxiliary")),e),"modal-past":D,"want-infinitive":e=>(e.replace("(want|wants)","wanted",pe),e.remove("will"),e),"gerund-phrase":(e,n)=>(n.root=n.root.not("#Gerund$"),He.simple(e,n),Wi(e),e)},$w=function(e,n,t){return Ji.hasOwnProperty(t)&&(e=Ji[t](e,n),e.fullSentence().compute(["tagger","chunks"])),e},so=function(e,n){const t=Se(e),r=t.subject;return r.has("(i|we|you)")?"have":t.plural===!1||r.has("he")||r.has("she")||r.has("#Person")?"has":"have"},lo=(e,n)=>{const{conjugate:t,toInfinitive:r}=e.methods.two.transform.verb,{root:o,auxiliary:a}=n;if(o.has("#Modal"))return e;let i=o.text({keepPunct:!1});i=r(i,e.model,ce(o));const s=t(i,e.model);if(i=s.Participle||s.PastTense,i){e=e.replace(o,i);const l=so(e);e.prepend(l).match(l).tag("Auxiliary"),e.remove(a)}return e},Ki={infinitive:lo,"simple-present":lo,"simple-future":(e,n)=>e.replace("will",so(e)),"present-perfect":D,"past-perfect":D,"future-perfect":(e,n)=>e.replace("will have",so(e)),"present-perfect-progressive":D,"past-perfect-progressive":D,"future-perfect-progressive":D},xw=function(e,n,t){return Ki.hasOwnProperty(t)?(e=Ki[t](e,n),e.fullSentence().compute(["tagger","chunks"]),e):(e=lo(e,n),e.fullSentence().compute(["tagger","chunks"]),e)},Ve={tags:!0},xn=(e,n)=>{const{conjugate:t,toInfinitive:r}=e.methods.two.transform.verb,o=n.root;let a=o.text("normal");return a=r(a,e.model,ce(o)),Xn(e)===!1&&(a=t(a,e.model).PresentTense),o.has("#Copula")&&(a=Yn(e)),a&&(e=e.replace(o,a,Ve),e.not("#Particle").tag("PresentTense")),e},qi=(e,n)=>{const{conjugate:t,toInfinitive:r}=e.methods.two.transform.verb,o=n.root;let a=o.text("normal");return a=r(a,e.model,ce(o)),Xn(e)===!1&&(a=t(a,e.model).Gerund),a&&(e=e.replace(o,a,Ve),e.not("#Particle").tag("Gerund")),e},Cw=(e,n)=>{const{toInfinitive:t}=e.methods.two.transform.verb,r=n.root;let o=n.root.text("normal");return o=t(o,e.model,ce(r)),o&&(e=e.replace(n.root,o,Ve)),e},Qi={infinitive:xn,"simple-present":(e,n)=>{const{conjugate:t}=e.methods.two.transform.verb,{root:r}=n;if(r.has("#Infinitive")){const a=Se(e).subject;if(Xn(e)||a.has("i"))return e;const i=r.text("normal"),s=t(i,e.model).PresentTense;i!==s&&e.replace(r,s,Ve)}else return xn(e,n);return e},"simple-past":xn,"simple-future":(e,n)=>{const{root:t,auxiliary:r}=n;if(r.has("will")&&t.has("be")){const o=Yn(e);e.replace(t,o),e=e.remove("will"),e.replace("not "+o,o+" not")}else xn(e,n),e=e.remove("will");return e},"present-progressive":D,"past-progressive":(e,n)=>{const t=Yn(e);return e.replace("(were|was)",t,Ve)},"future-progressive":e=>(e.match("will").insertBefore("is"),e.remove("be"),e.remove("will")),"present-perfect":(e,n)=>(xn(e,n),e=e.remove("(have|had|has)"),e),"past-perfect":(e,n)=>{const r=Se(e).subject;return Xn(e)||r.has("i")?(e=io(e,n),e.remove("had"),e):(e.replace("had","has",Ve),e)},"future-perfect":e=>(e.match("will").insertBefore("has"),e.remove("have").remove("will")),"present-perfect-progressive":D,"past-perfect-progressive":e=>e.replace("had","has",Ve),"future-perfect-progressive":e=>(e.match("will").insertBefore("has"),e.remove("have").remove("will")),"passive-past":(e,n)=>{const t=Yn(e);return e.has("(had|have|has)")&&e.has("been")?(e.replace("(had|have|has)",t,Ve),e.replace("been","being"),e):e.replace("(got|was|were)",t)},"passive-present":D,"passive-future":e=>(e.replace("will","is"),e.replace("be","being")),"present-conditional":D,"past-conditional":e=>(e.replace("been","be"),e.remove("have")),"auxiliary-future":(e,n)=>(qi(e,n),e.remove("(going|to)"),e),"auxiliary-past":(e,n)=>{if(n.auxiliary.has("did")){const t=xo(e);return e.replace(n.auxiliary,t),e}return qi(e,n),e.replace(n.auxiliary,"is"),e},"auxiliary-present":D,"modal-infinitive":D,"modal-past":(e,n)=>(Cw(e,n),e.remove("have")),"gerund-phrase":(e,n)=>(n.root=n.root.not("#Gerund$"),xn(e,n),e.remove("(will|have)")),"want-infinitive":(e,n)=>{let t="wants";return Xn(e)&&(t="want"),e.replace("(want|wanted|wants)",t,Ve),e.remove("will"),e}},Nw=function(e,n,t){return Qi.hasOwnProperty(t)&&(e=Qi[t](e,n),e.fullSentence().compute(["tagger","chunks"])),e},pl={tags:!0},Et=(e,n)=>{const{toInfinitive:t}=e.methods.two.transform.verb,{root:r,auxiliary:o}=n;if(r.has("#Modal"))return e;let a=r.text("normal");return a=t(a,e.model,ce(r)),a&&(e=e.replace(r,a,pl),e.not("#Particle").tag("Verb")),e.prepend("will").match("will").tag("Auxiliary"),e.remove(o),e},Zi=(e,n)=>{const{conjugate:t,toInfinitive:r}=e.methods.two.transform.verb,{root:o,auxiliary:a}=n;let i=o.text("normal");return i=r(i,e.model,ce(o)),i&&(i=t(i,e.model).Gerund,e.replace(o,i,pl),e.not("#Particle").tag("PresentTense")),e.remove(a),e.prepend("will be").match("will be").tag("Auxiliary"),e},Xi={infinitive:Et,"simple-present":Et,"simple-past":Et,"simple-future":D,"present-progressive":Zi,"past-progressive":Zi,"future-progressive":D,"present-perfect":e=>(e.match("(have|has)").replaceWith("will have"),e),"past-perfect":e=>e.replace("(had|has)","will have"),"future-perfect":D,"present-perfect-progressive":e=>e.replace("has","will have"),"past-perfect-progressive":e=>e.replace("had","will have"),"future-perfect-progressive":D,"passive-past":e=>e.has("got")?e.replace("got","will get"):e.has("(was|were)")?(e.replace("(was|were)","will be"),e.remove("being")):e.has("(have|has|had) been")?e.replace("(have|has|had) been","will be"):e,"passive-present":e=>(e.replace("being","will be"),e.remove("(is|are|am)"),e),"passive-future":D,"present-conditional":e=>e.replace("would","will"),"past-conditional":e=>e.replace("would","will"),"auxiliary-future":D,"auxiliary-past":e=>e.has("used")&&e.has("to")?(e.replace("used","will"),e.remove("to")):(e.replace("did","will"),e),"auxiliary-present":e=>e.replace("(do|does)","will"),"modal-infinitive":D,"modal-past":D,"gerund-phrase":(e,n)=>(n.root=n.root.not("#Gerund$"),Et(e,n),e.remove("(had|have)")),"want-infinitive":e=>(e.replace("(want|wants|wanted)","will want"),e)},Tw=function(e,n,t){return e.has("will")||e.has("going to")||Xi.hasOwnProperty(t)&&(e=Xi[t](e,n),e.fullSentence().compute(["tagger","chunks"])),e},Sw={tags:!0},Ew=function(e,n){const{toInfinitive:t,conjugate:r}=e.methods.two.transform.verb,{root:o,auxiliary:a}=n;if(e.has("#Gerund"))return e;let i=o.text("normal");i=t(i,e.model,ce(o));const s=r(i,e.model).Gerund;if(s){const l=Yn(e);e.replace(o,s,Sw),e.remove(a),e.prepend(l)}return e.replace("not is","is not"),e.replace("not are","are not"),e.fullSentence().compute(["tagger","chunks"]),e},Yi={tags:!0},Cr=function(e,n){const t=xo(e);return e.prepend(t+" not"),e},Vt=function(e){let n=e.match("be");return n.found?(n.prepend("not"),e):(n=e.match("(is|was|am|are|will|were)"),n.found&&n.append("not"),e)},Bt=e=>e.has("(is|was|am|are|will|were|be)"),es={"simple-present":(e,n)=>Bt(e)===!0?Vt(e):(e=io(e,n),e=Cr(e),e),"simple-past":(e,n)=>Bt(e)===!0?Vt(e):(e=io(e,n),e.prepend("did not"),e),imperative:e=>(e.prepend("do not"),e),infinitive:(e,n)=>Bt(e)===!0?Vt(e):Cr(e),"passive-past":e=>{if(e.has("got"))return e.replace("got","get",Yi),e.prepend("did not"),e;const n=e.match("(was|were|had|have)");return n.found&&n.append("not"),e},"auxiliary-past":e=>{if(e.has("used"))return e.prepend("did not"),e;const n=e.match("(did|does|do)");return n.found&&n.append("not"),e},"want-infinitive":(e,n)=>(e=Cr(e),e=e.replace("wants","want",Yi),e)},Iw=function(e,n,t){if(e.has("#Negative"))return e;if(es.hasOwnProperty(t))return e=es[t](e,n),e;let r=e.matchOne("be");return r.found?(r.prepend("not"),e):Bt(e)===!0?Vt(e):(r=e.matchOne("(will|had|have|has|did|does|do|#Modal)"),r.found&&r.append("not"),e)},Ow=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Verbs"}parse(r){return this.getNth(r).map(Ae)}json(r,o){return this.getNth(o).map(s=>{const l=s.toView().json(r)[0]||{};return l.verb=kw(s),l},[])}subjects(r){return this.getNth(r).map(o=>(Ae(o),Se(o).subject))}adverbs(r){return this.getNth(r).map(o=>o.match("#Adverb"))}isSingular(r){return this.getNth(r).filter(o=>Se(o).plural!==!0)}isPlural(r){return this.getNth(r).filter(o=>Se(o).plural===!0)}isImperative(r){return this.getNth(r).filter(o=>o.has("#Imperative"))}toInfinitive(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return jw(o,a,i.form)})}toPresentTense(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return i.isInfinitive?o:Nw(o,a,i.form)})}toPastTense(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return i.isInfinitive?o:$w(o,a,i.form)})}toFutureTense(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return i.isInfinitive?o:Tw(o,a,i.form)})}toGerund(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return i.isInfinitive?o:Ew(o,a,i.form)})}toPastParticiple(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return i.isInfinitive?o:xw(o,a,i.form)})}conjugate(r){const{conjugate:o,toInfinitive:a}=this.world.methods.two.transform.verb;return this.getNth(r).map(i=>{const s=Ae(i),l=Le(i,s);l.form==="imperative"&&(l.form="simple-present");let u=s.root.text("normal");if(!s.root.has("#Infinitive")){const c=ce(s.root);u=a(u,i.model,c)||u}return o(u,i.model)},[])}isNegative(){return this.if("#Negative")}isPositive(){return this.ifNo("#Negative")}toPositive(){const r=this.match("do not #Verb");return r.found&&r.remove("do not"),this.remove("#Negative")}toNegative(r){return this.getNth(r).map(o=>{const a=Ae(o),i=Le(o,a);return Iw(o,a,i.form)})}update(r){const o=new n(this.document,r);return o._cache=this._cache,o}}n.prototype.toPast=n.prototype.toPastTense,n.prototype.toPresent=n.prototype.toPresentTense,n.prototype.toFuture=n.prototype.toFutureTense,e.prototype.verbs=function(t){let r=sw(this);return r=r.getNth(t),new n(this.document,r.pointer)}};var Dw={api:Ow};const uo=function(e,n){const t=n.match(e);if(t.found){const r=t.pronouns().refersTo();if(r.found)return r}return n.none()},ns=function(e){if(!e.found)return e;const[n]=e.fullPointer[0];return n&&n>0?e.update([[n-1]]):e.none()},Fw=function(e,n){return n==="m"?e.filter(t=>!t.presumedFemale().found):n==="f"?e.filter(t=>!t.presumedMale().found):e},ts=function(e,n){let t=e.people();return t=Fw(t,n),t.found||(t=e.nouns("#Actor"),t.found)?t.last():n==="f"?uo("(she|her|hers)",e):n==="m"?uo("(he|him|his)",e):e.none()},zw=function(e){const n=e.nouns();let t=n.isPlural().notIf("#Pronoun");if(t.found)return t.last();const r=uo("(they|their|theirs)",e);return r.found?r:(t=n.match("(somebody|nobody|everybody|anybody|someone|noone|everyone|anyone)"),t.found?t.last():e.none())},Gw=function(e,n){if(n&&n.found){const t=e.docs[0][0];t.reference=n.ptrs[0]}},Nr=function(e,n){let t=e.before(),r=n(t);return r.found||(t=ns(e),r=n(t),r.found)||(t=ns(t),r=n(t),r.found)?r:e.none()},Lw=function(e){e.pronouns().if("(he|him|his|she|her|hers|they|their|theirs|it|its)").forEach(t=>{let r=null;t.has("(he|him|his)")?r=Nr(t,o=>ts(o,"m")):t.has("(she|her|hers)")?r=Nr(t,o=>ts(o,"f")):t.has("(they|their|theirs)")&&(r=Nr(t,zw)),r&&r.found&&Gw(t,r)})},Hw=function(e){class n extends e{constructor(r,o,a){super(r,o,a),this.viewType="Pronouns"}hasReference(){return this.compute("coreference"),this.filter(r=>r.docs[0][0].reference)}refersTo(){return this.compute("coreference"),this.map(r=>{if(!r.found)return r.none();const o=r.docs[0][0];return o.reference?r.update([o.reference]):r.none()})}update(r){const o=new n(this.document,r);return o._cache=this._cache,o}}e.prototype.pronouns=function(t){let r=this.match("#Pronoun");return r=r.getNth(t),new n(r.document,r.pointer)}};var Vw={compute:{coreference:Lw},api:Hw};A.plugin(rb);A.plugin(ib);A.plugin(vb);A.plugin(Vw);A.plugin(Hb);A.plugin(Wb);A.plugin(oy);A.plugin(Iy);A.plugin(Fy);A.plugin(Qy);A.plugin(iw);A.plugin(Dw);const Bw={mine:"my",yours:"your",hers:"her",ours:"our",theirs:"their"},Mw=new Set(["now","today","tomorrow","tonight","yesterday","forever","too","also","alone","already","and","or","but","because","if","when","while","since","as","to","for","from","by","in","on","at","not","then","that","which","who","is","are","was","were","will"]),Ww=e=>{const n=A(e.toLowerCase());return n.has("#Noun")&&!n.has("#Pronoun")&&!n.has("#Date")},Tr=(e,n)=>/^[A-Z]/.test(e)?n[0].toUpperCase()+n.slice(1):n;function Rw(e){const n=[],t=(u,c,f,p,w="grammar")=>n.push({start:u,end:u+c,kind:w,message:f,suggestions:p});for(const u of e.matchAll(/\b((?:is|are|was|were|it['’]s|that['’]s|with|love|loves|like|likes|loved|liked)[ \t]+)(mine|yours|hers|ours|theirs)[ \t]+([a-z]+)\b/gi)){const[,c,f,p]=u;if(Mw.has(p.toLowerCase())||!Ww(p))continue;const w=Tr(f,Bw[f.toLowerCase()]);t(u.index+c.length,f.length,`Use "${w}" before a noun: "${w} ${p}".`,[w])}for(const u of e.matchAll(/\b(their)[ \t]+(?:going[ \t]+(?:to|home|out|back|away)|trying[ \t]+to|coming[ \t]+(?:to|home|over|back|with)|leaving[ \t]+(?:now|soon|today|tomorrow|tonight)|gonna)\b/gi)){const c=Tr(u[1],"they're");t(u.index,u[1].length,`Use "${c}" (they are) here. "Their" shows that something belongs to them.`,[c])}const r={seen:"saw",done:"did",gone:"went"};for(const u of e.matchAll(/\b(I|he|she|we|they)[ \t]+(seen|done|gone)\b/gi)){if(/(?:\b(?:have|has|had|having)|n['’]t)[ \t]+(?:not[ \t]+)?$/i.test(e.slice(0,u.index)))continue;const c=u[2].toLowerCase(),f=/^(?:he|she)$/i.test(u[1])?"has":"have";t(u.index+u[0].length-c.length,c.length,`"${u[2]}" needs a helper verb here.`,[r[c],`${f} ${c}`])}for(const u of e.matchAll(/\b(there[ \t]+)(is|was)[ \t]+(?:many(?![ \t]+an?\b)|several|numerous|a[ \t]+few)\b/gi)){const c=u[2].toLowerCase()==="is"?"are":"were";t(u.index+u[1].length,u[2].length,`Use "${c}" with more than one thing.`,[c])}for(const u of e.matchAll(/\b((?:better|worse|more|less|rather|bigger|smaller|faster|slower|easier|harder|older|younger|taller|cheaper)[ \t]+)(then)[ \t]+(?:this|that|these|those|the|an?|me|you|him|her|us|them|my|your|his|our|their|before|ever)\b/gi))t(u.index+u[1].length,u[2].length,'Use "than" to compare things. "Then" is about time.',["than"]);for(const u of e.matchAll(/\b(your)[ \t]+(?:the\b(?!-)|welcome(?=[ \t]*(?:[.!?,]|$|to\b)))/gim)){const c=Tr(u[1],"you're");t(u.index,u[1].length,`Use "${c}" (you are) here. "Your" shows that something belongs to you.`,[c])}const o=e.trimEnd(),a=o.slice(o.lastIndexOf(`
`)+1).trim(),i=a.split(/\s+/),s=i.filter(u=>/^[A-Z]/.test(u)).length,l=/[\p{L}\p{N}]+$/u.exec(o);return l&&i.length>=4&&s<=i.length/2&&!/(?:https?:|www\.|@)\S*$/.test(a)&&t(l.index,l[0].length,"The last sentence has no end punctuation.",[`${l[0]}.`],"punctuation"),n}const Uw={us:Mt.American,uk:Mt.British},Jw=["Dashes"];let Bn=null,rs=null;function Kw(){return b(this,null,function*(){const e=yield fetch(ku.url);if(!e.ok)throw new Error(`Engine download failed (${e.status})`);const n=yield e.arrayBuffer(),t=URL.createObjectURL(new Blob([n],{type:"application/wasm"}));try{const r=new du({binary:lu(t,"slim")});return yield r.setup(),r}finally{URL.revokeObjectURL(t)}})}function qw(e){return b(this,null,function*(){Bn!=null||(Bn=Kw());let n;try{n=yield Bn}catch(t){throw Bn=null,t}if(rs!==e){yield n.setDialect(Uw[e]);const t=yield n.getDefaultLintConfig();Jw.forEach(r=>{t[r]=!1}),yield n.setLintConfig(t),rs=e}return n})}const Qw={Spelling:"spelling",Typo:"spelling",Punctuation:"punctuation",Formatting:"punctuation",Capitalization:"punctuation",Readability:"style",Style:"style",Enhancement:"style",Redundancy:"style"};function Zw(e,n){var l;const{start:t,end:r}=e.span(),o=n.slice(t,r);if(/^(?:had\s+had|that\s+that)$/i.test(o)||/^\s+$/.test(o)&&/^\.\d/.test(n.slice(r)))return null;const a=(l=Qw[e.lint_kind()])!=null?l:"grammar";let i=e.message().replace(/`/g,'"');e.lint_kind()==="Spelling"&&/^Did you mean to spell/.test(i)&&(i=/^[A-Z]/.test(o)?`"${o}" is not in the dictionary. If it is a name, ignore this.`:`"${o}" is not in the dictionary.`),/[\p{L}\p{N})]$/u.test(i)&&(i+=".");const s=e.suggestions().slice(0,3).map(u=>{const c=u.get_replacement_text();return u.kind()===is.InsertAfter?o+c:c});return{start:t,end:r,kind:a,message:i,suggestions:s}}function Xw(e,n){return b(this,null,function*(){const r=yield(yield qw(n)).lint(e,{language:"plaintext"}),o=Rw(e),a=(u,c)=>u.start<c.end&&c.start<u.end,i=o.filter(u=>u.kind==="grammar"),s=r.map(u=>Zw(u,e)).filter(u=>u!==null&&!i.some(c=>a(c,u))),l=o.filter(u=>u.kind!=="grammar"&&!s.some(c=>a(u,c)));return[...s,...i,...l].sort((u,c)=>u.start-c.start||u.end-c.end)})}self.onmessage=e=>b(null,null,function*(){const{id:n,text:t,variant:r}=e.data;let o;try{o={id:n,issues:yield Xw(t,r)}}catch(a){o={id:n,error:a instanceof Error?a.message:String(a)}}self.postMessage(o)});
