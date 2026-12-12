// Offline barcode desk: print Code 39 labels and use a browser camera scanner where supported.
const code39 = {
  '0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn',
  'A':'wnnnnwnnw','B':'nnwnnwnnw','C':'wnwnnwnnn','D':'nnnnwwnnw','E':'wnnnwwnnn','F':'nnwnwwnnn','G':'nnnnnwwnw','H':'wnnnnwwnn','I':'nnwnnwwnn','J':'nnnnwwwnn',
  'K':'wnnnnnnww','L':'nnwnnnnww','M':'wnwnnnnwn','N':'nnnnwnnww','O':'wnnnwnnwn','P':'nnwnwnnwn','Q':'nnnnnnwww','R':'wnnnnnwwn','S':'nnwnnnwwn','T':'nnnnwnwwn',
  'U':'wwnnnnnnw','V':'nwwnnnnnw','W':'wwwnnnnnn','X':'nwnnwnnnw','Y':'wwnnwnnnn','Z':'nwwnwnnnn','-':'nwnnnnwnw','.':'wwnnnnwnn',' ':'nwwnnnwnn','$':'nwnwnwnnn','/':'nwnwnnnwn','+':'nwnnnwnwn','%':'nnnwnwnwn','*':'nwnnwnwnn'
};
function barcodeSvg(raw, esc){
  const value=String(raw||'').toUpperCase().replace(/[^0-9A-Z .\-$/+%]/g,'-').slice(0,40);
  const encoded=`*${value}*`; let x=5; const bars=[];
  for(const char of encoded){for(const [index,width] of [...code39[char]].entries()){const size=width==='w'?3:1;if(index%2===0)bars.push(`<rect x="${x}" y="2" width="${size}" height="48"/>`);x+=size;}x+=1;}
  return `<svg class="barcode-svg" viewBox="0 0 ${x+4} 68" role="img" aria-label="Code 39 ${esc(value)}"><g fill="#111">${bars.join('')}</g><text x="50%" y="65" text-anchor="middle" font-size="12" font-family="monospace">${esc(value)}</text></svg>`;
}
export function render({data,esc,heading,canWriteModule}){
  const products=(data.products||[]).filter(row=>row.status!=='Inactive').map(row=>({name:row.name,code:row.barcode||row.sku,type:'Product'}));
  const variants=(data.product_variants||[]).filter(row=>row.status!=='Inactive').map(row=>({name:row.name,code:row.barcode||row.sku,type:'Variant'}));
  const shipments=(data.shipments||[]).map(row=>({name:row.reference||row.name,code:row.trackingNumber,type:'Shipment'}));
  const labels=[...products,...variants,...shipments].filter(row=>row.code&&/^[0-9A-Z .\-$/+%]+$/i.test(row.code));
  const scans=data.barcode_scans||[];
  return `${heading('Barcode desk','Print local Code 39 labels or scan a product, variant or shipment with a compatible device camera.',canWriteModule('barcode_scans')?'<button class="button" data-action="print-barcodes">Print labels</button>':'')}
    <section class="screen-card"><div class="toolbar"><strong>Scan a code</strong><span class="record-count">${labels.length} printable labels</span></div>
      <form id="barcode-scan-form" class="barcode-scan-form"><input id="barcode-input" aria-label="Barcode" placeholder="Scan or type a barcode" autocomplete="off" required /><button class="button primary">Find code</button><button class="button" type="button" data-action="start-barcode-camera">Use camera</button><button class="button" type="button" data-action="stop-barcode-camera" hidden>Stop camera</button></form>
      <video id="barcode-camera" playsinline muted hidden style="max-width:420px;width:100%;border-radius:12px;margin-top:12px"></video><p id="barcode-result" class="muted-note" aria-live="polite">Camera scanning needs a browser with BarcodeDetector and local camera permission.</p></section>
    <section class="screen-card gap-top"><div class="toolbar"><strong>Local labels</strong><span class="record-count">${labels.length} codes</span></div><div class="barcode-label-grid" id="barcode-label-grid">${labels.length?labels.map(row=>`<article class="barcode-label"><small>${esc(row.type)}</small><b>${esc(row.name)}</b>${barcodeSvg(row.code,esc)}<span>${esc(row.code)}</span></article>`).join(''):'<p class="muted-note">Add a product, variant or shipment to generate a local label.</p>'}</div></section>
    <section class="screen-card gap-top"><div class="toolbar"><strong>Recent scans</strong><span class="record-count">${scans.length} saved</span></div><div class="mini-list">${scans.slice(0,10).map(row=>`<div class="mini-row"><span><b>${esc(row.barcode)}</b><small>${esc(row.name)} · ${esc(row.createdAt||'')}</small></span><span class="status ${row.status==='Matched'?'green':'orange'}">${esc(row.status||'')}</span></div>`).join('')||'<p class="muted-note">Scans will appear here.</p>'}</div></section>`;
}
