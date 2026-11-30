// Vercel Serverless Function: baca foto kartu skor woodball dengan Claude.
// Env: ANTHROPIC_API_KEY (wajib), EVENT_CODE (opsional, kode acara untuk peserta), CLAUDE_MODEL (opsional)
module.exports=async(req,res)=>{
 if(req.method!=="POST")return res.status(405).json({error:"POST only"});
 const{image,mode,names=[],code}=req.body||{};
 if(process.env.EVENT_CODE&&code!==process.env.EVENT_CODE)return res.status(403).json({error:"Kode acara salah"});
 if(!image||image.length>4.2e6||!["stroke","fairway"].includes(mode))return res.status(400).json({error:"Foto/mode tidak valid"});
 const rule=mode=="stroke"?"This is a SINGLE STROKE card with up to 4 players. gates = the circled stroke number per gate (lower is better). written_total = handwritten total near the name (sum of strokes)."
  :"This is a FAIRWAY match board with EXACTLY 2 players. gates = the circled stroke number per gate. written_points = handwritten result under each name (number of gates won; the player with the lower stroke at a gate gets 1 point).";
 const prompt=`You read Indonesian Woodball (IWbA) score cards. The photo may be rotated 90 degrees. Each player has a row: handwritten NAME at the start, then 12 GATE columns. Each gate has a column of printed numbers (1 to 9 = stroke count). The scorer CIRCLES or marks the number where the ball got in: that number is the gate score. Under each gate there is a handwritten "SCORE:" with the RUNNING cumulative total; use it to cross-check (gate score = difference from previous running total). ${rule}
Expected players (any order): ${JSON.stringify(names)}. If a handwritten name clearly matches an expected one, return the expected spelling.
Return ONLY JSON, no markdown: {"players":[{"name":"","gates":[12 integers or null],"running_totals":[12 integers or null],"written_total":null,"written_points":null,"flags":["gate 5: circle=4 but running total implies 5"]}],"notes":""}
Use null when unreadable. When circle and running totals disagree, keep the circle reading and add a flag. Never guess silently.`;
 try{
  const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":process.env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01"},
   body:JSON.stringify({model:process.env.CLAUDE_MODEL||"claude-sonnet-5-5",max_tokens:2000,messages:[{role:"user",content:[{type:"image",source:{type:"base64",media_type:"image/jpeg",data:image}},{type:"text",text:prompt}]}]})});
  const j=await r.json();if(!r.ok)return res.status(502).json({error:j.error&&j.error.message||"API error"});
  const t=j.content.map(c=>c.text||"").join("").replace(/```json|```/g,"").trim();
  res.status(200).json(JSON.parse(t));
 }catch(e){res.status(500).json({error:"Gagal membaca foto: "+e.message})}
};
module.exports.config={maxDuration:60};
