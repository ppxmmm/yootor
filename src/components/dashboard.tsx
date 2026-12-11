'use client';
import Link from 'next/link';
import {
  ArrowRight,
  Plus,
  Home,
  Landmark,
  ShieldCheck,
  Car,
  FolderHeart,
  Clock,
} from 'lucide-react';
const categoryNames: Record<string, string> = {
  property: 'อสังหาริมทรัพย์',
  bank: 'บัญชีธนาคาร',
  insurance: 'กรมธรรม์ประกันชีวิต',
  vehicle: 'ยานพาหนะ',
  investment: 'การลงทุน',
  business: 'ธุรกิจ',
  other: 'ทรัพย์สินอื่น',
};
const categoryIcons: Record<string, typeof Home> = {
  property: Home,
  bank: Landmark,
  insurance: ShieldCheck,
  vehicle: Car,
};
export const baht = (n: number) =>
  new Intl.NumberFormat('th-TH', { maximumFractionDigits: 0 }).format(n);
export function Dashboard({ state }: { state: any }) {
  const {
    assets = [],
    documents = [],
    contacts = [],
    instructions = [],
    profile = {},
    activities = [],
  } = state;
  const incompleteAssets = assets.filter((a: any) => a.status !== 'complete');
  const checks = [
    {
      label: 'ข้อมูลส่วนตัว',
      title: 'ใส่ชื่อของคุณ',
      text: 'เพื่อให้รู้ว่าพื้นที่นี้เป็นของใคร ก่อนเริ่มบันทึกเรื่องอื่น',
      action: 'ไปที่ตั้งค่า',
      done: !!profile.name || !!state.user.name,
      href: 'settings',
    },
    {
      label: 'บันทึกทรัพย์สิน',
      title: incompleteAssets.length
        ? 'เติมข้อมูลทรัพย์สินที่ยังไม่ครบ'
        : 'บันทึกทรัพย์สินรายการแรก',
      text: incompleteAssets.length
        ? `มี ${incompleteAssets.length} รายการที่ยังรอรายละเอียด เปิดแล้วเติมให้ครบก่อนไปเรื่องอื่น`
        : 'เริ่มจากบ้าน บัญชี หรือกรมธรรม์ที่มีอยู่',
      action: 'เปิดทรัพย์สิน',
      done: assets.length > 0 && incompleteAssets.length === 0,
      href: 'assets',
    },
    {
      label: 'บุคคลที่ไว้วางใจ',
      title: 'เลือกคนที่ไว้วางใจหนึ่งคน',
      text: 'ระบุคนที่อยากให้ช่วยดูข้อมูล เมื่อคุณอนุญาตแล้วเท่านั้น',
      action: 'เพิ่มคนที่ไว้วางใจ',
      done: contacts.some(
        (c: any) => c.kind === 'trusted' && c.status === 'active',
      ),
      href: 'contacts',
    },
    {
      label: 'จัดเก็บเอกสารสำคัญ',
      title: 'เก็บเอกสารสำคัญไว้ที่เดียว',
      text: 'เริ่มจากสำเนาหนึ่งฉบับ แล้วค่อยเพิ่มเมื่อพร้อม',
      action: 'เปิดคลังเอกสาร',
      done: documents.length > 0,
      href: 'documents',
    },
    {
      label: 'บันทึกความประสงค์',
      title: 'ฝากความตั้งใจถึงครอบครัว',
      text: 'บันทึกสิ่งที่อยากให้คนข้างหลังรู้ เป็นฉบับร่างสำหรับทบทวน',
      action: 'บันทึกความตั้งใจ',
      done: instructions.length > 0,
      href: 'instructions',
    },
  ];
  const doneCount = checks.filter((c) => c.done).length;
  const next = checks.find((c) => !c.done);
  return (
    <>
      <div className="page-heading">
        <div>
          <div className="date-line">พื้นที่เตรียมความพร้อมของคุณ</div>
          <h1>
            สวัสดี {state.user.name?.startsWith('คุณ') ? '' : 'คุณ'}
            {state.user.name?.split(' ')[0]}{' '}
            <span className="greeting-sun">☀</span>
          </h1>
          <p className="muted">
            ทำทีละเรื่อง แล้วกลับมาเติมเมื่อพร้อม
          </p>
        </div>
      </div>
      <section className="panel next-step">
        <p className="next-step-kicker">
          {next ? 'เรื่องถัดไป' : 'บันทึกในอยู่ต่อ'}
        </p>
        <h2>
          {next ? next.title : 'บันทึกครบทั้ง 5 เรื่องแล้ว'}
        </h2>
        <p>
          {next
            ? next.text
            : 'กลับมาทบทวนได้เมื่อมีข้อมูลใหม่ การบันทึกครบไม่ได้หมายความว่าเอกสารทางกฎหมายเสร็จแล้ว'}
        </p>
        <Link
          className="btn btn-primary"
          href={next ? `/app/${next.href}` : '/app/checklist'}
        >
          {next ? next.action : 'ทบทวนรายการ'}
          <ArrowRight size={16} />
        </Link>
        <div className="next-step-progress">
          <p>บันทึกแล้ว {doneCount} จาก {checks.length} เรื่อง</p>
          <p>นับเฉพาะข้อมูลในอยู่ต่อ ไม่ใช่ความคืบหน้าทางกฎหมายหรือภาษี</p>
        </div>
      </section>
      <div className="overview-bottom">
        <section className="panel asset-preview">
          <div className="panel-head">
            <h2>
              ทรัพย์สินของคุณ <span className="count">{assets.length}</span>
            </h2>
            <Link href="/app/assets" className="text-link">
              ดูทั้งหมด <ArrowRight size={15} />
            </Link>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>รายการทรัพย์สิน</th>
                  <th>มูลค่าโดยประมาณ</th>
                  <th>ข้อมูล</th>
                </tr>
              </thead>
              <tbody>
                {assets.slice(0, 5).map((a: any) => {
                  const Icon = categoryIcons[a.category] || FolderHeart;
                  return (
                    <tr key={a.id}>
                      <td>
                        <Link href="/app/assets" className="asset-cell">
                          <span className={`asset-icon ${a.category}`}>
                            <Icon size={20} />
                          </span>
                          <span>
                            <strong>{a.name}</strong>
                            <small>
                              {categoryNames[a.category] || 'อื่น ๆ'}
                            </small>
                          </span>
                        </Link>
                      </td>
                      <td className="amount">฿ {baht(Number(a.value || 0))}</td>
                      <td>
                        <span
                          className={`status-inline ${a.status === 'complete' ? 'complete' : ''}`}
                        >
                          {a.status === 'complete' ? 'ครบถ้วน' : 'รอข้อมูล'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {assets.length === 0 && (
              <div className="empty">
                <FolderHeart />
                <h3>เริ่มบันทึกทรัพย์สินชิ้นแรก</h3>
                <Link className="text-link" href="/app/assets">
                  เพิ่มทรัพย์สิน <Plus size={16} />
                </Link>
              </div>
            )}
          </div>
          <div className="panel-foot">
            <ShieldCheck size={14} />
            <span>ข้อมูลส่วนตัว แสดงเฉพาะคุณและผู้ที่ได้รับอนุญาต</span>
          </div>
        </section>
      </div>
      <section className="panel activity-panel">
        <div className="panel-head">
          <h2>ความเคลื่อนไหวล่าสุด</h2>
          <Link href="/app/settings" className="text-link">
            ประวัติการใช้งาน <ArrowRight size={15} />
          </Link>
        </div>
        <div className="activity-list">
          {activities.slice(0, 3).map((a: any, i: number) => (
            <div className="activity-item" key={a.id || i}>
              <span className="activity-icon">
                <Clock size={15} />
              </span>
              <span>{a.description || a.message || a.action}</span>
              <time>
                {a.createdAt
                  ? new Intl.DateTimeFormat('th-TH', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                      timeZone: 'Asia/Bangkok',
                    }).format(new Date(a.createdAt))
                  : 'วันนี้'}
              </time>
            </div>
          ))}
          {activities.length === 0 && (
            <p className="muted">
              กิจกรรมของคุณจะแสดงที่นี่เมื่อเริ่มบันทึกข้อมูล
            </p>
          )}
        </div>
      </section>
    </>
  );
}
