const categories: Record<string, string> = {
  property: 'อสังหาริมทรัพย์',
  bank: 'บัญชีธนาคาร',
  insurance: 'กรมธรรม์ประกันชีวิต',
  vehicle: 'ยานพาหนะ',
  investment: 'การลงทุน',
  business: 'ธุรกิจ',
  other: 'ทรัพย์สินอื่น',
};

type Row = Record<string, unknown>;

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

function money(value: unknown) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return '';
  return new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(
    amount,
  );
}

function section(title: string, rows: string[]) {
  const body = rows.length ? rows.join('\n\n') : 'ยังไม่มีรายการ';
  return `${title}\n${body}`;
}

export function exportCopy(state: Row) {
  const user = (state.user || {}) as Row;
  const profile = (state.profile || {}) as Row;
  const assets = Array.isArray(state.assets) ? (state.assets as Row[]) : [];
  const contacts = Array.isArray(state.contacts) ? (state.contacts as Row[]) : [];
  const documents = Array.isArray(state.documents)
    ? (state.documents as Row[])
    : [];
  const instructions = Array.isArray(state.instructions)
    ? (state.instructions as Row[])
    : [];
  const when = new Intl.DateTimeFormat('th-TH', {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone: 'Asia/Bangkok',
  }).format(new Date());

  const intro = [
    'สำเนาข้อมูลอยู่ต่อ',
    `จัดทำเมื่อ ${when}`,
    user.demo ? 'บัญชีทดลอง ข้อมูลนี้เป็นข้อมูลสมมติ' : '',
    'สำเนานี้ใช้เก็บไว้ส่วนตัว ไม่ใช่เอกสารทางกฎหมายหรือภาษี',
    'ไฟล์เอกสารที่อัปโหลดไว้ต้องดาวน์โหลดแยกจากคลังเอกสาร',
  ].filter(Boolean);

  return [
    intro.join('\n'),
    '',
    section('ข้อมูลส่วนตัว', [
      [
        text(profile.name) || text(user.name),
        text(user.email),
        text(profile.phone),
      ]
        .filter(Boolean)
        .join('\n') || 'ยังไม่ได้บันทึกชื่อ',
    ]),
    '',
    section(
      'ทรัพย์สิน',
      assets.map((asset) => {
        const value = money(asset.value);
        return [
          text(asset.name) || 'ไม่ได้ตั้งชื่อ',
          categories[text(asset.category)] || text(asset.category),
          value ? `${value} บาท` : '',
          text(asset.reference),
          text(asset.notes),
          asset.status === 'complete' ? 'บันทึกครบ' : 'ยังกรอกไม่ครบ',
        ]
          .filter(Boolean)
          .join('\n');
      }),
    ),
    '',
    section(
      'บุคคลที่ไว้วางใจ',
      contacts.map((contact) =>
        [
          text(contact.name) || 'ไม่ได้ตั้งชื่อ',
          text(contact.relationship),
          text(contact.email),
          text(contact.phone),
          contact.kind === 'trusted' ? 'ผู้ที่ไว้วางใจ' : text(contact.kind),
        ]
          .filter(Boolean)
          .join('\n'),
      ),
    ),
    '',
    section(
      'เอกสาร',
      documents.map((document) =>
        [text(document.name) || text(document.fileName) || 'ไม่มีชื่อไฟล์', text(document.category)]
          .filter(Boolean)
          .join('\n'),
      ),
    ),
    '',
    section(
      'ความประสงค์',
      instructions.map((item) =>
        [text(item.title) || 'ไม่ได้ตั้งชื่อ', text(item.content)]
          .filter(Boolean)
          .join('\n'),
      ),
    ),
    '',
  ].join('\n');
}
