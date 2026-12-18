// Generates a clean, valid single-page PDF 1.4 Blob client-side so the
// placeholder resume download works offline without any backend or external API.

function escapePdfText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

export function downloadPlaceholderResumePdf(): void {
  const lines: Array<{ text: string; size: number; y: number; bold?: boolean }> = [
    { text: 'DIMPAL KHAMBAYAT', size: 18, y: 748, bold: true },
    {
      text: 'First Year B.Tech Computer Engineering Student | Creative Learner | Aspiring Developer',
      size: 10,
      y: 728,
    },
    {
      text: 'Email: khambayatdimpal@gmail.com  |  LinkedIn: linkedin.com/in/dimpal-khambayat-590531432',
      size: 9,
      y: 712,
    },
    {
      text: 'GitHub: github.com/DimpalKhambayat  |  Instagram: @dimpal_creative_verse',
      size: 9,
      y: 698,
    },

    { text: 'EDUCATION', size: 12, y: 668, bold: true },
    {
      text: 'B.Tech in Computer Engineering (First Year)',
      size: 10,
      y: 650,
      bold: true,
    },
    {
      text: 'Dr. D. Y. Patil College of Engineering and Innovation, Varale, Talegaon, Pune',
      size: 10,
      y: 635,
    },

    { text: 'TECHNICAL & CREATIVE SKILLS', size: 12, y: 604, bold: true },
    {
      text: '- Programming & Web (Learning): C Programming (Beginner), HTML, CSS, JavaScript',
      size: 10,
      y: 586,
    },
    {
      text: '- Creative & Digital: Graphic Design, Video Editing, AI Tools, Social Media Content Creation',
      size: 10,
      y: 571,
    },

    { text: 'PROJECTS & CONCEPTS', size: 12, y: 540, bold: true },
    {
      text: '1. HERGUARD - Women Safety App Concept (Emergency alerts & live location sharing)',
      size: 10,
      y: 522,
    },
    {
      text: '2. GUI Application - Combining Menus, Dialogs and Widgets in One Application',
      size: 10,
      y: 507,
    },
    {
      text: '3. Scratch Game - Space-themed interactive game project',
      size: 10,
      y: 492,
    },

    { text: 'CERTIFICATIONS (PHYSICS WALLAH x N.S.D.C - 01 Oct 2026)', size: 12, y: 460, bold: true },
    { text: '- Mobile Graphic Designing (Cert No: 000602)', size: 10, y: 442 },
    { text: '- AI & ChatGPT (Cert No: 000603)', size: 10, y: 427 },
    { text: '- Mobile Video Editing (Cert No: 000604)', size: 10, y: 412 },
    { text: '- YouTube Content Creation (Cert No: 000605)', size: 10, y: 397 },
    { text: '- Instagram & Social Media (Cert No: 002B62)', size: 10, y: 382 },

    { text: 'GOALS & INTERESTS', size: 12, y: 350, bold: true },
    {
      text: 'Interested in software development, emerging technology, visual creativity, and',
      size: 10,
      y: 332,
    },
    {
      text: 'continuous learning through hands-on academic and personal projects.',
      size: 10,
      y: 317,
    },
  ];

  const streamCommands = [
    'BT',
    ...lines.map((line) => {
      const font = line.bold ? '/F2' : '/F1';
      return `${font} ${line.size} Tf 1 0 0 1 54 ${line.y} Tm (${escapePdfText(line.text)}) Tj`;
    }),
    'ET',
  ].join('\n');

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n'
  );
  objects.push(
    `4 0 obj\n<< /Length ${streamCommands.length} >>\nstream\n${streamCommands}\nendstream\nendobj\n`
  );
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    const offsetStr = String(offsets[i]).padStart(10, '0');
    pdf += `${offsetStr} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Dimpal_Khambayat_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
