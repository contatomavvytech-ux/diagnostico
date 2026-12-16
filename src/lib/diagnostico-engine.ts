// @ts-nocheck — motor de referência do pacote oficial; lógica copiada sem alterações (ver AGENTS.md).
/* Diagnóstico de Aquisição Digital — motor de referência v1.0 */
import questionsData from "../data/questions.json";
import rulesData from "../data/rules.json";
import textsData from "../data/texts.json";

type Level = "sólido" | "atenção" | "frágil";
type Answers = Record<string, number>;
const QUESTIONS:any[]=(questionsData as any).questions;
const RULES:any=rulesData as any;
const TEXTS:any[]=(textsData as any).entries;
const Q:Record<string,any>=Object.fromEntries(QUESTIONS.map(x=>[x.id,x]));
const T:Record<string,any>=Object.fromEntries(TEXTS.map(x=>[x.id,x]));
const NUM:Record<Level,number>={"sólido":0,"atenção":1,"frágil":2};
const OP_ORDER:string[]=RULES.operational_order;
const ST_ORDER=["Oferta","Captação","Gestão"];

function validateAnswers(a:Answers):void {
 const required=["Q1","Q2","Q3","Q4","Q5","Q5B","Q6","Q7","Q8","Q9","Q10a","Q11","Q12","Q13","Q21","Q22a","Q22","Q23","Q24"];
 for(const id of required) if(!(id in a)) throw new Error(`Resposta obrigatória ausente: ${id}`);
 for(const [id,pos] of Object.entries(a)) if(!Q[id]||!Number.isInteger(pos)||pos<1||pos>Q[id].alternatives.length) throw new Error(`Alternativa inválida: ${id}=${pos}`);
 if(a.Q5===3&&("Q14" in a||"Q15" in a)) throw new Error("Q14/Q15 devem ser omitidas quando Q5=3.");
 if(a.Q5!==3&&(!("Q14" in a)||!("Q15" in a))) throw new Error("Q14/Q15 obrigatórias quando Q5=1 ou 2.");
 if(a.Q4===4&&("Q16" in a||"Q20" in a)) throw new Error("Q16/Q20 devem ser omitidas quando Q4=4.");
 if(a.Q4!==4&&(!("Q16" in a)||!("Q20" in a))) throw new Error("Q16/Q20 obrigatórias quando Q4 não é 4.");
 if([1,4].includes(a.Q10a)&&"Q10" in a) throw new Error("Q10 deve ser omitida quando Q10a=1 ou 4.");
 if([2,3].includes(a.Q10a)&&!("Q10" in a)) throw new Error("Q10 obrigatória quando Q10a=2 ou 3.");
}
function effectiveLevels(a:Answers):Record<string,Level|null>{
 const out:Record<string,Level|null>={};
 for(const [id,pos] of Object.entries(a)){const alt=Q[id].alternatives[pos-1];if(Q[id].scored&&alt.level)out[id]=alt.level as Level;}
 if(a.Q10a===1||a.Q10a===4)out.Q10=null; else if(a.Q10a===2)out.Q10="atenção";
 if(a.Q11===5)out.Q11=(a.Q4!==4&&out.Q20==="frágil")?"atenção":"sólido";
 if("Q16" in a){const short=a.Q3===1;out.Q16=a.Q16===1?"sólido":a.Q16===2?(short?"atenção":"sólido"):a.Q16===3?(short?"frágil":"atenção"):a.Q16===4?"frágil":(short?"frágil":"atenção");}
 if(a.Q22===2)out.Q22=(a.Q22a===1||a.Q3===3)?"sólido":"atenção";
 return out;
}
function classify(ids:string[],levels:Record<string,Level|null>,applicable=true){
 if(!applicable)return{status:"não aplicável",indexPercent:null,scoredCount:0,totalWeight:0,numerator:0,questionIds:[]};
 const valid=ids.filter(id=>levels[id]!==null&&levels[id]!==undefined);
 const totalWeight=valid.reduce((s,id)=>s+(RULES.question_weights[id]||0),0);
 const numerator=valid.reduce((s,id)=>s+(RULES.question_weights[id]||0)*NUM[levels[id] as Level],0);
 if(valid.length<RULES.scoring.minimum_scored_questions)return{status:"sem leitura",indexPercent:null,scoredCount:valid.length,totalWeight,numerator,questionIds:valid};
 const denominator=2*totalWeight;
 const hasWeight3=valid.some(id=>RULES.question_weights[id]===3&&levels[id]==="frágil");
 const fragileByIndex=5*numerator>=3*denominator;
 const status=(hasWeight3||fragileByIndex)?"frágil":valid.some(id=>levels[id]!=="sólido")?"atenção":"sólido";
 return{status,indexPercent:Math.round(numerator/denominator*10000)/100,scoredCount:valid.length,totalWeight,numerator,questionIds:valid,fragileByIndex,hasWeight3Fragile:hasWeight3};
}
function firstFragile(ids:string[],levels:Record<string,Level|null>,priority:string[]){return priority.find(id=>ids.includes(id)&&levels[id]==="frágil")??null;}
function answerEvidence(qid:string,pos:number):string|null{return RULES.answer_evidence_variants?.[qid]?.[String(pos)]??null;}
function diagnosticBlock(qid:string):string|null{
 const map:Record<string,string>={Q7:"7.2.block.2",Q9:"7.2.block.1",Q11:"7.2.block.4",Q13:"7.2.block.3",Q14:"7.2.block.5",Q15:"7.2.block.6",Q16:"7.2.block.8",Q17:"7.2.block.10",Q18:"7.2.block.7",Q19:"7.2.block.9",Q20:"7.2.block.11"};
 return map[qid]??null;
}
function riskBlock(category:string,qid:string,a:Answers):string{
 if(category==="Captação"&&qid==="Q10"&&a.Q10===4)return"7.3.block.5";
 if(category==="Oferta"&&qid==="Q6"&&a.Q6===5)return"7.3.block.2";
 const map:any={Oferta:{Q6:"7.3.block.1",Q8:"7.3.block.3"},Captação:{Q10:"7.3.block.4",Q12:"7.3.block.6"},Gestão:{Q21:"7.3.block.7",Q23:"7.3.block.8",Q24:"7.3.block.9",Q22:"7.3.block.10"}};
 return map[category]?.[qid]??"";
}
function attentionText(qid:string,level:Level,pos:number,a?:Answers):string|null{
 if(qid==="Q11"&&a?.Q11===5&&a?.Q4!==4&&a?.Q20!==undefined&&[4,5].includes(a.Q20))return "7.4.row.26";
 if(level==="frágil")return TEXTS.find(x=>x.id.startsWith("7.4B.row.")&&x.question_ids?.includes(qid))?.id??null;
 const byAnswer:Record<string,Record<number,string>>={
  Q6:{2:"7.4.row.1",3:"7.4.row.2"},Q7:{2:"7.4.row.3"},Q8:{3:"7.4.row.4",4:"7.4.row.5"},Q9:{2:"7.4.row.6"},
  Q10:{1:"7.4.row.7",2:"7.4.row.7",3:"7.4.row.7",4:"7.4.row.7"},Q11:{2:"7.4.row.8"},
  Q12:{2:"7.4.row.9",3:"7.4.row.10"},Q13:{2:"7.4.row.11"},Q14:{2:"7.4.row.12"},Q15:{2:"7.4.row.13"},
  Q16:{2:"7.4.row.14",3:"7.4.row.15",5:"7.4.row.15"},Q17:{2:"7.4.row.16"},Q18:{2:"7.4.row.17"},Q19:{2:"7.4.row.18"},
  Q20:{3:"7.4.row.19"},Q21:{2:"7.4.row.20",3:"7.4.row.21"},Q22:{2:"7.4.row.22"},Q23:{2:"7.4.row.23"},Q24:{2:"7.4.row.25",3:"7.4.row.24"}
 };
 if(qid==="Q10"&&a?.Q10a===2)return "7.4.row.7";
 if(qid==="Q10"&&pos===2&&a?.Q10a===3)return "7.4.row.27";
 if(qid==="Q16"&&pos===2&&a?.Q3!==1)return null;
 return byAnswer[qid]?.[pos]??null;
}
function fieldText(id:string|null,needle:string):string{
 if(!id||!T[id])return "";const f=T[id].fields?.find((x:any)=>String(x.label).toLowerCase().includes(needle.toLowerCase()));return String(f?.content_markdown??"").replace(/^\*\*[^*]+\*\*:?\s*/,"").trim();
}
function plainText(id:string):string{const e=T[id];if(!e)return id;const raw=String(e.text??"");const m=raw.match(/:\s*"([\s\S]*)"\s*$/);return m?m[1]:raw.replace(/^"|"$/g,"");}
function firstActionFromBlock(id:string|null):string{
 if(!id||!T[id])return"Confira o dado indicado e registre a próxima ação.";
 const f=T[id].fields?.find((x:any)=>String(x.label).toLowerCase().includes("por onde começar")||String(x.label).toLowerCase().includes("como reduzir"));
 const body=String(f?.content_markdown??"");
 const match=body.match(/\n1\.\s*([^\n]+)/);
 if(match)return match[1].replace(/\*\*/g,"").trim();
 const txt=String(T[id].text??"").replace(/^"|"$/g,"");
 const vale=txt.match(/Vale ([^.]+\.)/i);return vale?vale[1]:txt;
}
function candidateList(defs:any,order:string[],layers:any,levels:Record<string,Level|null>,excluded:Set<string>,structural:boolean,answers:Answers){
 const out:any[]=[];
 for(const layer of order){
  if(layers[layer]?.status==="sem leitura"||layers[layer]?.status==="não aplicável")continue;
  for(const qid of defs[layer] as string[]){
  if(excluded.has(qid)||!levels[qid]||levels[qid]==="sólido")continue;
  out.push({questionId:qid,layer,level:levels[qid],weight:RULES.question_weights[qid],indexPercent:layers[layer]?.indexPercent??-1,textId:attentionText(qid,levels[qid] as Level,answers[qid],answers),evidence:answerEvidence(qid,answers[qid])});
  }
 }
 const priority=(layer:string)=>structural?RULES.structural_subcause_order[layer]:RULES.operational_subcause_order[layer];
 out.sort((x,y)=>y.weight-x.weight||(y.indexPercent??-1)-(x.indexPercent??-1)||order.indexOf(x.layer)-order.indexOf(y.layer)||priority(x.layer).indexOf(x.questionId)-priority(y.layer).indexOf(y.questionId)||x.questionId.localeCompare(y.questionId));
 return out;
}
export function getAnswerEvidence(questionId:string,position:number){return answerEvidence(questionId,position);}
export function resolveBlock(blockId:string,answers:Answers){
 const entry=T[blockId];if(!entry)return null;
 const qidByBlock:Record<string,string>={"7.2.block.1":"Q9","7.2.block.2":"Q7","7.2.block.3":"Q13","7.2.block.4":"Q11","7.2.block.5":"Q14","7.2.block.6":"Q15","7.2.block.7":"Q18","7.2.block.8":"Q16","7.2.block.9":"Q19","7.2.block.10":"Q17","7.2.block.11":"Q20","7.3.block.1":"Q6","7.3.block.2":"Q6","7.3.block.3":"Q8","7.3.block.4":"Q10","7.3.block.5":"Q10","7.3.block.6":"Q12","7.3.block.7":"Q21","7.3.block.8":"Q23","7.3.block.9":"Q24","7.3.block.10":"Q22"};
 const qid=qidByBlock[blockId];
 const fields=(entry.fields??[]).map((f:any)=>{
  let content=String(f.content_markdown??"");
  const isEvidence=/evidências|o que as respostas mostram/i.test(String(f.label??""));
  if(isEvidence&&qid){
   let evidence=answerEvidence(qid,answers[qid])??content;
   if(qid==="Q18"&&answers.Q4===4)evidence=answers.Q18===4?"Você não sabe quantas compras iniciadas ficaram sem conclusão.":"Você não acompanha as compras iniciadas que não foram finalizadas.";
   if(qid==="Q10"&&answers.Q10===3)evidence=`A origem mais citada concentra 80% ou mais dos clientes que fecharam nos ${answers.Q3===3?"últimos seis meses":"últimos três meses"}.`;
   if(qid==="Q10"&&answers.Q10===4)evidence=`Você não sabe de onde vieram os clientes que fecharam nos ${answers.Q3===3?"últimos seis meses":"últimos três meses"}.`;
   const prefix=content.match(/^(\*\*[^*]+\*\*:\s*)/)?.[1]??"";
   content=prefix+evidence;
  }
  if(blockId==="7.3.block.3"){
   const scope=({1:"no bairro ou na cidade onde atua",2:"em uma região com várias cidades",3:"em todo o país, de forma remota ou por envio",4:"em mais de um país"} as any)[answers.Q5B]??"no escopo informado";
   content=content.replace("[escopo Q5B]",scope).replace(/Seus clientes estão \[[^\]]+\]/,`Seus clientes estão ${scope}`);
  }
  if(blockId==="7.3.block.7")content=content.replace("[faixa de ticket Q2]",answers.Q2===5?"o ticket varia e deve ser analisado venda a venda":Q.Q2.alternatives[answers.Q2-1].text);
  if(blockId==="7.3.block.4"||blockId==="7.3.block.5")content=content.replace("período considerado",answers.Q3===3?"últimos seis meses":"últimos três meses");
  return {...f,content_markdown:content};
 });
 return {...entry,fields};
}
export function getQuestionPrompt(questionId:string,answers:Partial<Answers>):string{
 const q=Q[questionId];if(!q)return "";
 if(questionId==="Q10"||questionId==="Q10a"){const period=answers.Q3===3?"nos últimos seis meses":"nos últimos três meses";return String(q.prompt).replace("no período considerado",period).replace("do período considerado",`do período ${period.replace(/^nos /,"")}`);}
 return String(q.prompt);
}
export function getQuestionnaireRoute(answers:Partial<Answers>){
 return QUESTIONS.filter(q=>{
  if(["Q14","Q15"].includes(q.id))return answers.Q5!==3;
  if(["Q16","Q20"].includes(q.id))return answers.Q4!==4;
  if(q.id==="Q10")return ![1,4].includes(Number(answers.Q10a));
  return true;
 });
}

export function resolveText(textId:string,answers:Answers,questionId?:string|null,result?:any):string{
 const entry=T[textId];if(!entry)return textId;
 if(textId==="7.1.row.2"||textId==="7.1.row.3"||textId==="7.1.row.4"){
  const qid=questionId??result?.today?.questionId;const ev=qid?answerEvidence(qid,answers[qid]):null;
  const lead=textId==="7.1.row.2"?"Hoje, o ponto que mais pesa está na captação: ":textId==="7.1.row.3"?"Hoje, o ponto que mais pesa está na presença digital: ":"Hoje, o ponto que mais pesa está depois do primeiro contato: ";
  return lead+(ev??"há um ponto que precisa ser revisado nas respostas.");
 }
 if(textId==="7.1.row.7")return `Não há gargalo operacional grave. Ponto de atenção: ${result?.today?.textId?resolveText(result.today.textId,answers,result.today.questionId,result):"revise o ponto indicado nas respostas."}`;
 if(textId==="7.6.item.1"&&result){const sym=result.symptoms?.find((x:any)=>x.layer===questionId)||result.symptoms?.[0];return sym?`Parte do que aparece em ${sym.layer} pode ser consequência de ${sym.upstreamLayer}: ${sym.evidence??"a etapa anterior precisa ser conferida"}. Antes de ajustar essa etapa, vale revisar a etapa anterior, porque o resultado depende do que chega.`:"";}
 if(textId==="7.4.row.26")return String(entry.text??"").replace(/^"|"$/g,"");
 if(textId==="7.4.row.7"&&answers.Q10a===2){const ev=answerEvidence("Q10",answers.Q10)??"Você ainda não tem uma leitura conclusiva da origem dos clientes.";return `${ev} Com apenas três ou quatro fechamentos, ainda não há base suficiente para concluir se existe dependência de uma origem. Vale registrar a origem de cada novo contato por duas semanas.`;}
 if(textId==="7.4.row.27")return"Uma origem concentra de metade a menos de 80% dos clientes que fecharam. Vale registrar a origem de cada novo contato por duas semanas para conferir se o padrão se repete.";
 let raw=String(entry.text??"").replace(/^"|"$/g,"");
 const qid=questionId??entry.question_ids?.[0];
 const pos=qid?answers[qid]:undefined;
 if(entry.answer_variants&&pos&&entry.answer_variants[String(pos)])return String(entry.answer_variants[String(pos)]).replace(/^"|"$/g,"");
 if(qid&&pos){const ev=answerEvidence(qid,pos);if(ev&&textId.startsWith("7.4")){const action=raw.match(/Vale [^.]+\./i)?.[0];return action&&!ev.includes("Vale ")?`${ev} ${action}`:ev;}}
 return raw;
}
export function buildReport(answers:Answers){
 const result=diagnose(answers);
 return {
  ...result,
  rendered:{
   today:resolveText(result.today.textId,answers,result.today.questionId,result),
   primaryBlock:result.today.diagnosticBlockId?resolveBlock(result.today.diagnosticBlockId,answers):null,
   operationalSecondaries:result.operationalSecondaries.map((x:any)=>({...x,summary:`Secundário — ${x.layer}: ${x.evidence??x.questionId}. Primeiro passo: ${x.firstAction}. Detalhes no bloco principal.`})),
   symptoms:result.symptoms.map((x:any)=>({...x,text:resolveText(x.textId,answers,x.layer,result)})),
   structuralRisks:result.structuralRisks.map((x:any)=>({...x,block:resolveBlock(x.textId,answers)})),
   structuralAttention:result.structuralAttention?{...result.structuralAttention,text:resolveText(result.structuralAttention.textId,answers,result.structuralAttention.questionId,result)}:null,
   otherAttention:result.otherAttention.map((x:any)=>({...x,text:resolveText(x.textId,answers,x.questionId,result)})),
   consistencyWarnings:result.consistencyWarnings.map((id:string)=>plainText(id)),
   connectionMessages:result.connectionMessages.map((id:string)=>plainText(id))
  }
 };
}

export function diagnose(answers:Answers){
 validateAnswers(answers);
 const levels=effectiveLevels(answers);
 const operational:any={},structural:any={};
 for(const [name,ids] of Object.entries(RULES.layers.operacional))operational[name]=classify(ids as string[],levels,name!=="Presença digital"||answers.Q5!==3);
 for(const [name,ids] of Object.entries(RULES.layers.estrutural))structural[name]=classify(ids as string[],levels,true);
 const primaryLayer=OP_ORDER.find(name=>operational[name].status==="frágil")??null;
 const primaryQuestion=primaryLayer?firstFragile(RULES.layers.operacional[primaryLayer],levels,RULES.operational_subcause_order[primaryLayer]):null;
 const secondaries=primaryLayer?RULES.operational_subcause_order[primaryLayer].filter((id:string)=>id!==primaryQuestion&&levels[id]==="frágil").slice(0,RULES.limits.operational_secondaries):[];
 const symptoms=primaryLayer?OP_ORDER.slice(OP_ORDER.indexOf(primaryLayer)+1).filter(name=>operational[name].status==="frágil"):[];
 const riskCandidates:any[]=[];
 for(const category of ST_ORDER){
  if(structural[category].status!=="frágil")continue;
  let sub=firstFragile(RULES.layers.estrutural[category],levels,RULES.structural_subcause_order[category]);
  if(category==="Captação"&&answers.Q10a===2&&sub==="Q10")sub=levels.Q12==="frágil"?"Q12":null;
  if(!sub)continue;
  const fragileWeights=RULES.layers.estrutural[category].filter((id:string)=>levels[id]==="frágil").map((id:string)=>RULES.question_weights[id]);
  riskCandidates.push({category,questionId:sub,indexPercent:structural[category].indexPercent,maxFragileWeight:Math.max(...fragileWeights),textId:riskBlock(category,sub,answers)});
 }
 riskCandidates.sort((x,y)=>y.maxFragileWeight-x.maxFragileWeight||y.indexPercent-x.indexPercent||ST_ORDER.indexOf(x.category)-ST_ORDER.indexOf(y.category));
 const structuralRisks=riskCandidates.slice(0,RULES.limits.structural_risk_categories);
 const riskIds=new Set(structuralRisks.map(x=>x.questionId));
 const structuralAttention=candidateList(RULES.layers.estrutural,ST_ORDER,structural,levels,riskIds,true,answers)[0]??null;
 let today:any;
 if(primaryLayer)today={label:"gargalo",layer:primaryLayer,questionId:primaryQuestion,evidence:primaryQuestion?answerEvidence(primaryQuestion,answers[primaryQuestion]):null,secondaryQuestionIds:secondaries,textId:primaryQuestion==="Q7"?"7.1.row.19":primaryLayer==="Oferta"?"7.1.row.1":primaryLayer==="Captação"?"7.1.row.2":primaryLayer==="Presença digital"?"7.1.row.3":"7.1.row.4",diagnosticBlockId:diagnosticBlock(primaryQuestion??"")};
 else{
  const top=candidateList(RULES.layers.operacional,OP_ORDER,operational,levels,new Set(),false,answers)[0]??null;
  today=top?{label:"atenção",layer:top.layer,questionId:top.questionId,textId:attentionText(top.questionId,top.level,answers[top.questionId],answers),evidence:answerEvidence(top.questionId,answers[top.questionId]),diagnosticBlockId:diagnosticBlock(top.questionId)}:{label:"nenhum",layer:null,questionId:null,textId:"7.1.row.6",diagnosticBlockId:null};
 }
 const used=new Set<string>();
 if(primaryQuestion)used.add(primaryQuestion);
 if(!primaryLayer&&today.label==="atenção"&&today.questionId)used.add(today.questionId);
 secondaries.forEach((x:string)=>used.add(x));
 symptoms.forEach((name:string)=>RULES.layers.operacional[name].filter((id:string)=>levels[id]==="frágil").forEach((id:string)=>used.add(id)));
 structuralRisks.forEach((x:any)=>used.add(x.questionId));if(structuralAttention)used.add(structuralAttention.questionId);
 const otherOp=candidateList(RULES.layers.operacional,OP_ORDER,operational,levels,used,false,answers);
 const otherSt=candidateList(RULES.layers.estrutural,ST_ORDER,structural,levels,used,true,answers);
 const otherAttention=[...otherOp,...otherSt].slice(0,RULES.limits.other_attention_points);
 const consistencyWarnings:string[]=[];
 if(answers.Q10===4&&answers.Q23===1)consistencyWarnings.push("7.7.item.1");
 if(answers.Q21===1&&answers.Q23===4)consistencyWarnings.push("7.7.item.2");
 const connectionMessages=levels.Q23==="frágil"?["7.7.item.3"]:[];
 const missingData=levels.Q10===null?["Q10"]:[];
 const uncertainties=[...consistencyWarnings];
 if(levels.Q10===null)uncertainties.push("7.7.item.4");
 else if(answers.Q10===4)uncertainties.push("7.3.block.5");
 if([2,3,4].includes(answers.Q21))uncertainties.push("7.3.block.7");
 if([3,4].includes(answers.Q23))uncertainties.push("7.3.block.8");
 if(answers.Q22a===3&&answers.Q22===2)uncertainties.push("7.7.item.5");
 if(answers.Q2===5)uncertainties.push("O ticket varia; analise o custo de aquisição venda a venda, em vez de usar uma média única.");
 const knownUnknowns=[
  {id:"Q6",pos:5,weight:3},{id:"Q18",pos:4,weight:3},{id:"Q19",pos:4,weight:3},
  {id:"Q8",pos:5,weight:2},{id:"Q9",pos:4,weight:2},{id:"Q11",pos:4,weight:2},{id:"Q13",pos:4,weight:2},
  {id:"Q14",pos:4,weight:2},{id:"Q15",pos:4,weight:2},{id:"Q17",pos:4,weight:2},{id:"Q20",pos:5,weight:2},{id:"Q24",pos:5,weight:2},{id:"Q7",pos:4,weight:1}
 ].filter(x=>answers[x.id]===x.pos).sort((x,y)=>y.weight-x.weight||x.id.localeCompare(y.id));
 if(knownUnknowns.length)uncertainties.push(answerEvidence(knownUnknowns[0].id,knownUnknowns[0].pos)??`Confira a resposta ${knownUnknowns[0].id}.`);
 if(!uncertainties.length)uncertainties.push("Confira o número de contatos e de vendas do último mês.");
 let step1="Por um mês, registre cada contato novo: de onde veio e se virou venda.";
 if(today.label==="gargalo")step1=firstActionFromBlock(today.diagnosticBlockId);
 else if(today.label==="atenção")step1=firstActionFromBlock(today.textId);
 else if(structuralRisks.length)step1=firstActionFromBlock(structuralRisks[0].textId);
 else if(structuralAttention)step1=firstActionFromBlock(structuralAttention.textId);
 else if(otherAttention.length)step1=firstActionFromBlock(otherAttention[0].textId);
 let step3="Mantenha o que está funcionando e repita esta revisão em 30 dias.";
 if(today.label==="gargalo"&&today.diagnosticBlockId)step3=fieldText(today.diagnosticBlockId,"O que não fazer ainda");
 else if(structuralRisks.length)step3=fieldText(structuralRisks[0].textId,"O que não fazer ainda");
 let step2=uncertainties[0]==="7.7.item.5"?plainText("7.7.item.5"):uncertainties[0].startsWith("O ticket varia")?uncertainties[0]:uncertainties[0].startsWith("Você ")||uncertainties[0].startsWith("Os ")?uncertainties[0]:plainText(uncertainties[0]);
 if(uncertainties[0]==="7.3.block.5")step2=fieldText("7.3.block.5","O que precisa ser confirmado");
 if(uncertainties[0]==="7.3.block.7")step2=fieldText("7.3.block.7","O que precisa ser confirmado");
 if(uncertainties[0]==="7.3.block.8")step2=fieldText("7.3.block.8","O que precisa ser confirmado");
 const q10Period=answers.Q3===3?"últimos seis meses":"últimos três meses";
 const profileIntro=RULES.profile_personalization.variants[String(answers.Q1)];
 return {
  version:"1.0",answers,effectiveLevels:levels,
  layers:{operational,structural},
  primaryBottleneck:primaryLayer?{layer:primaryLayer,questionId:primaryQuestion,textId:today.textId,diagnosticBlockId:today.diagnosticBlockId}:null,
  operationalSecondaries:secondaries.map((id:string)=>({questionId:id,layer:primaryLayer,evidence:answerEvidence(id,answers[id]),textId:attentionText(id,"frágil",answers[id]),firstAction:firstActionFromBlock(diagnosticBlock(id))})),
  symptoms:symptoms.map((layer:string)=>{const qid=firstFragile(RULES.layers.operacional[layer],levels,RULES.operational_subcause_order[layer]);return{layer,textId:"7.6.item.1",upstreamLayer:primaryLayer,questionId:qid,evidence:qid?answerEvidence(qid,answers[qid]):null};}),structuralRisks,structuralAttention,otherAttention,
  today,consistencyWarnings,connectionMessages,missingData,
  dynamicContext:{q10Period,q5bScope:({1:"no bairro ou na cidade onde atua",2:"em uma região com várias cidades",3:"em todo o país, de forma remota ou por envio",4:"em mais de um país"} as any)[answers.Q5B],q2TicketBand:answers.Q2===5?"o ticket varia e deve ser analisado venda a venda":Q.Q2.alternatives[answers.Q2-1].text},
  profileIntro,
  nextSteps:{step1,step2,step2SourceId:uncertainties[0],step3},
  selectedBlockIds:[...(primaryQuestion?[diagnosticBlock(primaryQuestion)]:[]),...structuralRisks.map((x:any)=>x.textId),...(structuralAttention?[structuralAttention.textId]:[]),...otherAttention.map((x:any)=>x.textId)].filter(Boolean),
  validationNote:"Resultado baseado em respostas autodeclaradas e parâmetros provisórios. Não é validação científica nem garantia de resultado."
 };
}
