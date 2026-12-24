// Writes the Word versions of the vendor form from devices/vendor-form*.md. Run it after a change of either page:
//   npm run vendor-form
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AlignmentType, BorderStyle, Document, Footer, HeadingLevel, HeightRule, LevelFormat, Packer, PageNumber, Paragraph, ShadingType, Table, TableCell, TableLayoutType, TableRow, TextRun, VerticalAlign, WidthType } from 'docx';

const devices = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../devices');
const WIDTH = 9638; // A4 with 20 mm at the sides, in twentieths of a point
const COLUMNS = { 2: [3900, 5738], 4: [3400, 2838, 1900, 1500] };
const LANGUAGES = {
  'vendor-form.md': { from: '填写说明：', until: '收到填好的表之后', font: 'Microsoft YaHei', page: ['第 ', ' 页，共 ', ' 页'], subject: 'OUSIF 设备接入' },
  'vendor-form.en.md': { from: 'How to fill it in:', until: 'When the completed form comes back', font: 'Arial', page: ['Page ', ' of ', ''], subject: 'OUSIF device integration' },
};

const line = { style: BorderStyle.SINGLE, size: 4, color: '9AA3B5' };
const borders = { top: line, bottom: line, left: line, right: line };
const runs = (text, options = {}) => text.split(/(\*\*[^*]+\*\*)/).filter(Boolean).map((part) => new TextRun({ text: part.replace(/^\*\*|\*\*$/g, ''), bold: part.startsWith('**') || options.bold, ...options.run }));
const cell = (text, width, head) => new TableCell({
  width: { size: width, type: WidthType.DXA }, borders, verticalAlign: VerticalAlign.CENTER, margins: { top: 70, bottom: 70, left: 110, right: 110 },
  ...(head ? { shading: { type: ShadingType.CLEAR, color: 'auto', fill: 'E8ECF5' } } : {}),
  children: [new Paragraph({ spacing: { before: 0, after: 0 }, children: runs(text, { bold: head }) })],
});

for (const [name, language] of Object.entries(LANGUAGES)) {
  const text = fs.readFileSync(path.join(devices, name), 'utf8');
  const title = text.match(/^# (.+)$/m)[1];
  const lines = text.slice(text.indexOf(language.from), text.indexOf(language.until)).split('\n');
  const children = [new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun(title)] })];
  for (let i = 0; i < lines.length; i += 1) {
    const current = lines[i].trim();
    if (!current) continue;
    if (current.startsWith('## ')) children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(current.slice(3))] }));
    else if (current.startsWith('- [ ] ')) children.push(new Paragraph({ spacing: { after: 60 }, children: runs(`☐  ${current.slice(6)}`) }));
    else if (current.startsWith('- ')) children.push(new Paragraph({ numbering: { reference: 'points', level: 0 }, spacing: { after: 40 }, children: runs(current.slice(2)) }));
    else if (current.startsWith('|')) {
      const rows = [];
      for (; lines[i]?.trim().startsWith('|'); i += 1) rows.push(lines[i].trim().slice(1, -1).split('|').map((part) => part.trim()));
      const widths = COLUMNS[rows[0].length];
      children.push(new Table({
        width: { size: WIDTH, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED,
        rows: [rows[0], ...rows.slice(2)].map((row, index) => new TableRow({
          tableHeader: index === 0, cantSplit: true, ...(index ? { height: { value: 620, rule: HeightRule.ATLEAST } } : {}),
          children: row.map((part, column) => cell(part, widths[column], index === 0)),
        })),
      }));
    } else children.push(new Paragraph({ spacing: { after: 80 }, children: runs(current) }));
  }
  const [before, middle, after] = language.page;
  const heading = (size, space) => ({ run: { font: language.font, size, bold: true, color: '192350' }, paragraph: { spacing: space, keepNext: true } });
  const document = new Document({
    title, subject: language.subject, creator: 'OUSIF', description: `devices/${name}`,
    styles: { default: { document: { run: { font: language.font, size: 21 } }, title: heading(36, { before: 0, after: 200 }), heading1: heading(26, { before: 300, after: 120 }) } },
    numbering: { config: [{ reference: 'points', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] }] },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ size: 18, color: '5B6472', children: [`${language.subject}    ${before}`, PageNumber.CURRENT, middle, PageNumber.TOTAL_PAGES, after] })] })] }) },
      children,
    }],
  });
  const file = path.join(devices, name.replace(/\.md$/, '.docx'));
  fs.writeFileSync(file, await Packer.toBuffer(document));
  console.log(`Written devices/${path.basename(file)}`);
}
