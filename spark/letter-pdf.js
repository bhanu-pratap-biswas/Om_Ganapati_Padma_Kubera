// Capture the complete letter and fit it proportionally on one A4 page.
async function saveLetter(letter, filename) {
  const buttons = document.querySelectorAll('#downloadButton,#topDownloadBtn');
  if (Array.from(buttons).some(b => b.disabled)) return;
  buttons.forEach(b => b.disabled = true);
  const original = letter.getAttribute('style') || '';
  try {
    await document.fonts.ready;
    await Promise.all(Array.from(letter.querySelectorAll('img'), img => img.decode()));
    for (const [prop, val] of Object.entries({
      height:'auto','min-height':'1123px','max-height':'none',overflow:'visible',width:'794px','max-width':'none'
    })) letter.style.setProperty(prop,val,'important');
    const height = Math.max(1123, letter.scrollHeight, letter.querySelector('.letter-inner').scrollHeight);
    letter.style.setProperty('height',height+'px','important');
    const canvas = await html2pdf().set({
      margin:0, pagebreak:{mode:[]},
      html2canvas:{scale:2,useCORS:true,backgroundColor:'#fff',scrollY:0,windowWidth:1200,logging:false},
      jsPDF:{unit:'pt',format:'a4',orientation:'portrait'}
    }).from(letter).toCanvas().get('canvas');
    if (!canvas.width || !canvas.height) throw new Error("Empty PDF preview");
    const pdf = new window.jspdf.jsPDF({unit:'pt',format:'a4',orientation:'portrait'});
    const w = pdf.internal.pageSize.getWidth(), h = pdf.internal.pageSize.getHeight();
    const scale = Math.min(w / canvas.width, h / canvas.height);
    const pw = canvas.width * scale, ph = canvas.height * scale;
    pdf.addImage(canvas.toDataURL('image/jpeg',0.97),'JPEG',(w-pw)/2,(h-ph)/2,pw,ph);
    pdf.save(filename);
  } catch {
    alert('PDF generation failed. Check that the letter images have loaded and try again.');
  } finally {
    letter.setAttribute('style',original);
    buttons.forEach(b => b.disabled = false);
  }
}
