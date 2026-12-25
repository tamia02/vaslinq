import { PDFDocument } from "pdf-lib";
import type { Plan } from "./gemini";

// Use the browser's shaping and fallback fonts for Hindi, Arabic and mixed scripts.
// Nothing from the conversation needs to be sent to a document service.
export async function planPdf(plan: Plan, locale: string) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(plan.title);
  pdf.setAuthor("Vaslix AI");
  pdf.setLanguage(locale);
  const canvas = document.createElement("canvas");
  const width = 794, height = 1123, scale = 2;
  canvas.width = width*scale;
  canvas.height = height*scale;
  const ctx = canvas.getContext("2d",{alpha:false})!;
  ctx.scale(scale,scale);
  const hi = /\p{Script=Devanagari}/u.test(plan.goal+" "+plan.next);
  const rtl = /^(ar|fa|ur|he)\b/.test(locale);
  const ink = "#211743", violet = "#5635d9", slate = "#4a4763";
  const font = (size:number, bold=false) =>
    `${bold ? 700 : 450} ${size}px Inter, "Noto Sans Devanagari", "Noto Sans Arabic", sans-serif`;
  const sample = JSON.stringify(plan);
  await Promise.allSettled([document.fonts.load(font(18),sample),document.fonts.load(font(21,true),sample)]);
  const date = new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
  const graphemes = new Intl.Segmenter(locale,{granularity:"grapheme"});
  function wrap(value:string, limit:number) {
    const lines:string[] = [];
    let line = "";
    for (const word of value.trim().split(/\s+/u)) {
      const combined = line ? line+" "+word : word;
      if (ctx.measureText(combined).width <= limit) { line = combined; continue; }
      if (line) lines.push(line);
      line = "";
      for (const {segment} of graphemes.segment(word)) {
        if (line && ctx.measureText(line+segment).width > limit) { lines.push(line); line = ""; }
        line += segment;
      }
    }
    if (line) lines.push(line);
    return lines;
  }
  function label(text:string,x:number,y:number,size:number,color:string,bold=false,right=false) {
    ctx.fillStyle = color;
    ctx.font = font(size,bold);
    ctx.textAlign = right ? "right" : "left";
    ctx.direction = right && rtl ? "rtl" : "ltr";
    ctx.fillText(text,x,y);
  }
  let cursor = 0;
  function startPage() {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0,0,width,height);
    ctx.fillStyle = violet;
    ctx.fillRect(0,0,width,8);
    label("Vaslix",57,69,31,ink,true);
    label(hi ? "प्रोजेक्ट प्लान   /   ड्राफ़्ट" : "PROJECT PLAN   /   DRAFT",175,67,14,violet,true);
    label(date,737,67,15,slate,false,true);
    ctx.fillStyle = "#e3def0";
    ctx.fillRect(57,93,680,1);
    ctx.fillRect(57,1040,680,1);
    label("vaslix.com     /     tasmiya@vaslix.com",57,1080,15,ink,true);
    label("Vaslix AI    •    "+String(pdf.getPageCount()+1).padStart(2,"0"),737,1080,14,slate,false,true);
    cursor = 138;
  }
  async function finishPage() {
    const image = await pdf.embedJpg(canvas.toDataURL("image/jpeg",.95));
    const page = pdf.addPage([595.28,841.89]);
    page.drawImage(image,{x:0,y:0,width:page.getWidth(),height:page.getHeight()});
  }
  startPage();
  ctx.font = font(34,true);
  for (const line of wrap(plan.title,680)) {
    label(line,rtl?737:57,cursor,34,ink,true,rtl);
    cursor += 46;
  }
  ctx.font = font(18);
  for (const line of wrap(plan.goal,680)) {
    label(line,rtl?737:57,cursor,18,slate,false,rtl);
    cursor += 28;
  }
  cursor += 12;
  const blocks = [...plan.steps,{name:hi?"अगला कदम":"Next step",detail:plan.next}];
  for (const [i,block] of blocks.entries()) {
    const last = i === blocks.length-1;
    ctx.font = font(20,true);
    const titles = wrap(block.name.replace(/^\d+[.)]\s*/,""),572);
    ctx.font = font(17);
    const body = wrap(block.detail,572);
    const size = 39 + titles.length*29 + body.length*26;
    if (cursor + size > 1018) { await finishPage(); startPage(); cursor = 113; }
    ctx.fillStyle = last ? "#e3f7ee" : "#f6f4fc";
    ctx.beginPath();
    ctx.roundRect(57,cursor,680,size,16);
    ctx.fill();
    label(last ? "→" : String(i+1).padStart(2,"0"),rtl?680:77,cursor+34,19,last?"#156047":violet,true);
    const x = rtl ? 664 : 130;
    let y = cursor+34;
    for (const line of titles) {label(line,x,y,20,ink,true,rtl); y+=29;}
    for (const line of body) {label(line,x,y,17,slate,false,rtl); y+=26;}
    cursor += size+12;
  }
  await finishPage();
  return new Blob([new Uint8Array(await pdf.save())],{type:"application/pdf"});
}
