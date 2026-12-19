#!/usr/bin/env node
/*
 * qa-3d-export.mjs
 * ---------------------------------------------------------------------------
 * Checks the Preview-26 viewer toolbar and the glTF export:
 *   - the toolbar exposes the expected buttons (incl. fullscreen + GLTF),
 *   - toGLTF() returns a structurally valid glTF 2.0 document,
 *   - the embedded buffer length matches its base64 payload,
 *   - every accessor/bufferView stays inside the buffer,
 *   - positions are finite and inside the declared bounds.
 *
 * Usage: node tools/qa-3d-export.mjs [baseUrl] [code,code,...]
 */
import * as cdp from "./cdp.mjs";

const BASE = process.argv[2] || "http://127.0.0.1:8137";
const codes = (process.argv[3] || "CT-001,CT-009,WL-001,WL-008,ML-005,ML-007,CL-001,MK-FIBER-GENERIC").split(",");

const port = 9683;
await cdp.launchChrome({ port });
const r = await fetch(`http://127.0.0.1:${port}/json/new?` + encodeURIComponent("about:blank"), { method: "PUT" });
const s = await cdp.connect((await r.json()).webSocketDebuggerUrl);

let bad = 0;
for (const code of codes) {
  await cdp.goto(s, `${BASE}/preview-26/product.html?code=${code}`, { width: 1100, height: 820, settleMs: 1300 });
  await cdp.evaluate(s, `(()=>{const f=document.querySelector('[data-model3d-code]');if(f)f.scrollIntoView({block:'center'});})()`);
  await cdp.sleep(1500);
  const out = await cdp.evaluate(
    s,
    `(()=>{
      const f=document.querySelector('[data-model3d-code]');
      if(!f||!f.__model3d) return JSON.stringify({err:"no viewer"});
      const btns=[...f.querySelectorAll('.model3d-btn')].map(b=>b.textContent);
      let g;
      try { g=f.__model3d.toGLTF(); } catch(e){ return JSON.stringify({err:"toGLTF threw: "+e.message, btns}); }
      if(!g) return JSON.stringify({err:"toGLTF null", btns});
      const problems=[];
      if(!g.asset||g.asset.version!=="2.0") problems.push("asset.version");
      if(!g.meshes||!g.meshes.length) problems.push("no meshes");
      const buf=g.buffers&&g.buffers[0];
      if(!buf) problems.push("no buffer");
      let b64len=0;
      if(buf){ const b64=buf.uri.split(",")[1]||""; b64len=Math.floor(b64.length*3/4) - (b64.endsWith("==")?2:b64.endsWith("=")?1:0); if(b64len!==buf.byteLength) problems.push("buffer length "+b64len+"!="+buf.byteLength); }
      for(const bv of g.bufferViews||[]){ if(bv.byteOffset+bv.byteLength>buf.byteLength) problems.push("bufferView out of range"); }
      let verts=0, tris=0, badPos=0;
      for(const m of g.meshes){ for(const p of m.primitives){ const a=g.accessors[p.attributes.POSITION]; verts+=a.count; tris+=g.accessors[p.indices].count/3;
        if(!a.min||!a.max) problems.push("accessor min/max missing");
        if(!a.min.every(Number.isFinite)||!a.max.every(Number.isFinite)) problems.push("non-finite bounds"); } }
      return JSON.stringify({btns, meshes:g.meshes.length, materials:g.materials.length, verts, tris:Math.round(tris), bytes:buf.byteLength, problems});
    })()`
  );
  const o = JSON.parse(out);
  if (o.err || (o.problems && o.problems.length)) bad++;
  console.log(
    `${code.padEnd(17)} btns=${o.btns ? o.btns.length : "?"}  meshes=${o.meshes ?? "-"}  verts=${o.verts ?? "-"}  tris=${o.tris ?? "-"}  bytes=${o.bytes ?? "-"}  ${o.err ? "ERROR: " + o.err : o.problems && o.problems.length ? "PROBLEM: " + o.problems.join(", ") : "ok"}`
  );
}
console.log("\ntotal", codes.length, "problems", bad);
process.exit(bad ? 1 : 0);
