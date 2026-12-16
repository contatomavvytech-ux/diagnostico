// @ts-nocheck — suíte oficial do pacote (engine.test.ts), lógica e expectativas copiadas sem alterações.
// @vitest-environment node
import { describe, expect, it } from "vitest";
import { diagnose, resolveBlock, buildReport, getQuestionPrompt } from "../lib/diagnostico-engine";
import vectors from "../data/test-vectors.json";
import texts from "../data/texts.json";

const results: { id: string; ok: boolean; detail?: unknown }[] = [];
const console = {
  log: (_: string, id: string) => results.push({ id, ok: true }),
  error: (_: string, id: string, detail?: unknown) => results.push({ id, ok: false, detail }),
};
const cases=(vectors as any).cases;let failed=0;
function eq(a:any,b:any){return JSON.stringify(a)===JSON.stringify(b)}
for(const c of cases){
 try{
  const out=diagnose(c.answers),e=c.expected||{},bad:any[]=[];
  const check=(got:any,want:any,label:string)=>{if(!eq(got,want))bad.push({label,got,want});};
  if("primary_bottleneck" in e)check(out.primaryBottleneck?.layer??null,e.primary_bottleneck,"primary_bottleneck");
  if("primary_question_id" in e)check(out.primaryBottleneck?.questionId??null,e.primary_question_id,"primary_question_id");
  if("today_label" in e)check(out.today.label,e.today_label,"today_label");
  if("today_question_id" in e)check(out.today.questionId,e.today_question_id,"today_question_id");
  if("today_text_id" in e)check(out.today.textId,e.today_text_id,"today_text_id");
  if("layer_levels" in e)for(const [k,v] of Object.entries(e.layer_levels))check(out.layers.operational[k]?.status??out.layers.structural[k]?.status,v,`layer_${k}`);
  if("operational_layer_levels" in e)for(const [k,v] of Object.entries(e.operational_layer_levels))check(out.layers.operational[k]?.status,v,`op_layer_${k}`);
  if("structural_layer_levels" in e)for(const [k,v] of Object.entries(e.structural_layer_levels))check(out.layers.structural[k]?.status,v,`st_layer_${k}`);
  if("effective_levels" in e)for(const [k,v] of Object.entries(e.effective_levels))check(out.effectiveLevels[k]??null,v,`level_${k}`);
  if("structural_risk_categories" in e)check(out.structuralRisks.map((x:any)=>x.category),e.structural_risk_categories,"risk_categories");
  if("structural_risk_question_ids" in e)check(out.structuralRisks.map((x:any)=>x.questionId),e.structural_risk_question_ids,"risk_question_ids");
  if("structural_risk_category" in e)check(out.structuralRisks[0]?.category??null,e.structural_risk_category,"risk_category");
  if("structural_risk_text_id" in e)check(out.structuralRisks[0]?.textId??null,e.structural_risk_text_id,"risk_text_id");
  if("structural_attention_question_id" in e)check(out.structuralAttention?.questionId??null,e.structural_attention_question_id,"structural_attention_question_id");
  if("structural_attention_text_id" in e)check(out.structuralAttention?.textId??null,e.structural_attention_text_id,"structural_attention_text_id");
  if("structural_attention_absent" in e)check(out.structuralAttention??null,null,"structural_attention_absent");
  if("structural_risk_categories" in e)check(out.structuralRisks.map((x:any)=>x.category),e.structural_risk_categories,"risk_categories");
  if("other_attention_excludes" in e)check(e.other_attention_excludes.every((id:string)=>!out.otherAttention.some((x:any)=>x.questionId===id)),true,"other_attention_excludes");
  if("symptom_layers" in e)check(out.symptoms.map((x:any)=>x.layer),e.symptom_layers,"symptom_layers");
  if("secondary_question_ids" in e)check(out.operationalSecondaries.map((x:any)=>x.questionId),e.secondary_question_ids,"secondaries");
  if("consistency_warning_ids" in e)check(out.consistencyWarnings,e.consistency_warning_ids,"warnings");
  if("step_3" in e)check(out.nextSteps.step3,e.step_3,"step_3");
  if("not_applicable_question_ids" in e)check(e.not_applicable_question_ids.every((id:string)=>!(id in c.answers)),true,"route_skip");
  if("conversion_scored_count" in e)check(out.layers.operational["Conversão"].scoredCount,e.conversion_scored_count,"conversion_count");
  if("missing_data" in e)check(out.missingData,e.missing_data,"missing_data");
  if("evidence_contains" in e){const ev=out.today.evidence??out.structuralAttention?.evidence??out.otherAttention.find((x:any)=>x.questionId==="Q23"||x.questionId==="Q24")?.evidence??"";check(String(ev).toLowerCase().includes(e.evidence_contains.toLowerCase()),true,"evidence_contains");}
  if(bad.length){failed++;console.error("FAIL",c.id,bad);}else console.log("PASS",c.id);
 }catch(err){failed++;console.error("ERROR",c.id,err);}
}

// Dynamic rendering checks: ensure the report never shows invented values or unresolved placeholders.
const byId:any=Object.fromEntries(cases.map((c:any)=>[c.id,c]));
const renderingChecks:[string,()=>boolean][]=[
 ["R1 Q8 geographic scope",()=>{const a={...byId.T22.answers,Q5B:4};const b=resolveBlock("7.3.block.3",a);const shown=(b.fields??[]).map((f:any)=>f.content_markdown).join(" ");return shown.includes("em mais de um país")&&!shown.includes("[escopo Q5B]");}],
 ["R2 Q21 ticket context",()=>{const a={...byId.T2.answers,Q2:5,Q21:4};const b=resolveBlock("7.3.block.7",a);const shown=(b.fields??[]).map((f:any)=>f.content_markdown).join(" ");return shown.includes("o ticket varia e deve ser analisado venda a venda")&&!shown.includes("[faixa de ticket Q2]");}],
 ["R3 Q10 six-month window",()=>{const a={...byId.T2.answers,Q3:3,Q10a:3,Q10:3};const b=resolveBlock("7.3.block.4",a);const shown=(b.fields??[]).map((f:any)=>f.content_markdown).join(" ");return shown.includes("últimos seis meses")&&!shown.includes("[n]")&&!shown.includes("[parte]");}],
 ["R4 self-service purchase follow-up",()=>{const a={...byId.T5.answers,Q4:4,Q18:4};const b=resolveBlock("7.2.block.7",a);return JSON.stringify(b).includes("compras iniciadas")&&!JSON.stringify(b).includes("atendente");}],
 ["R5 Q16 cycle-sensitive evidence",()=>{const a={...byId.T14a.answers,Q3:1,Q16:3};const b=resolveBlock("7.2.block.8",a);return JSON.stringify(b).includes("ciclo curto");}],
 ["R6 no review markers",()=>!JSON.stringify((texts as any).entries).includes("novo, para revisão")],
 ["R7 Q12 risk evidence only describes planning",()=>{const a={...byId.T13.answers,Q10a:2,Q10:3,Q12:4};const b=resolveBlock("7.3.block.6",a);const shown=(b.fields??[]).map((f:any)=>f.content_markdown).join(" ");return shown.includes("ações para atrair clientes acontecem pontualmente")&&!shown.includes("queda")&&!shown.includes("Q13");}],
 ["R8 buildReport produces display-ready report",()=>{const out=buildReport(byId.T6.answers);return !!out.rendered.today&&!!out.rendered.primaryBlock&&!!out.nextSteps.step1&&!!out.nextSteps.step2&&!!out.nextSteps.step3;}],
 ["R9 Q10 prompt uses six-month window for long cycle",()=>getQuestionPrompt("Q10",{Q3:3}).includes("últimos seis meses")],
 ["R10 Q10a prompt uses three-month window for short cycle",()=>getQuestionPrompt("Q10a",{Q3:1}).includes("últimos três meses")],
 ["R11 all diagnostic blocks resolve displayed placeholders",()=>{
  const ids=(texts as any).entries.filter((x:any)=>/^7\\.[23]\\.block\\./.test(x.id)).map((x:any)=>x.id);
  const a={...byId.T1.answers,Q3:3,Q4:1,Q5:1,Q5B:4,Q6:4,Q7:3,Q8:5,Q9:3,Q10a:3,Q10:3,Q11:3,Q12:4,Q13:4,Q14:3,Q15:3,Q16:4,Q17:3,Q18:3,Q19:3,Q20:4,Q21:4,Q22a:2,Q22:4,Q23:3,Q24:4};
  return ids.every((id:string)=>{const b=resolveBlock(id,a);const shown=(b?.fields??[]).map((f:any)=>f.content_markdown??"").join(" ");return !/\\[[^\\]]+\\]/.test(shown);});
 }]
];
for(const [id,fn] of renderingChecks){try{if(fn())console.log("PASS",id);else{failed++;console.error("FAIL",id);}}catch(e){failed++;console.error("ERROR",id,e);}}


describe("Suíte oficial do motor de diagnóstico", () => {
  it("executa os 49 casos do pacote", () => {
    expect(results).toHaveLength(49);
  });
  it.each(results.map(r => [r.id, r] as const))("%s", (_id, r) => {
    expect(r.detail ?? null).toBeNull();
    expect(r.ok).toBe(true);
  });
});
