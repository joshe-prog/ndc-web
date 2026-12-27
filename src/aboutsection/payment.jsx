import { useState } from "react";
import {
  Menu, Search, Megaphone, MessagesSquare, Bell, Presentation, Maximize,
  Gauge, CircleUserRound, KeyRound, CalendarDays, ShieldHalf, CreditCard, ChevronDown,
} from "lucide-react";

/* ADD YOUR IMAGES HERE: a URL, or an import such as:
   import photo from "./photo.jpg";  then  const PROFILE_IMAGE = photo; */
const PROFILE_IMAGE = "";
const LOGO_IMAGE = "";

const STUDENT = { name: "OKOBI Joseph", matric: "23120101056", programme: "Degree (Full-Time)" };

// [payment type, total, amount paid, balance option]
const FEES = [
  ["Degree (Full-Time) Administrative Charges", "₦150,000", null, "100% (₦150,000)"],
  ["College Levy", "₦1,000", "0", "100% (₦1,000)"],
  ["Departmental Levy", "₦1,500", "0", "100% (₦1,500)"],
  ["College Association Dues", "₦1,000", "0", "100% (₦1,000)"],
  ["Departmental Association Dues", "₦1,000", "0", "100% (₦0)"],
  ["Project Binding", "₦10,000", "0", "100% (₦10,000)"],
];

const css = `
@import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&display=swap');
/* Sizes match your 1890px screenshot; zoom scales them to normal browser size */
.ep{zoom:.6667;display:flex;min-height:150vh;background:#f4f6f9;color:#212529;font-family:'Source Sans 3','Source Sans Pro',sans-serif;}
.ep *{box-sizing:border-box;margin:0;padding:0;}
.ep-side{width:375px;flex-shrink:0;background:#0f172a;color:#cbd5e1;box-shadow:0 0 30px rgba(0,0,0,.35);z-index:2;transition:margin .3s;}
.ep-side.closed{margin-left:-375px;}
.ep-brand{height:92px;display:flex;align-items:center;gap:27px;padding-left:43px;border-bottom:1px solid #243049;color:#fff;font-size:25px;font-weight:700;}
.ep-logo{width:50px;height:50px;border-radius:50%;background:#fff;border:3px solid #14533f;color:#111;display:grid;place-items:center;overflow:hidden;font-size:26px;}
.ep-user{display:flex;gap:30px;margin:0 13px;padding:28px 0 24px 41px;border-bottom:1px solid #243049;}
.ep-photo{position:relative;width:77px;height:77px;flex-shrink:0;border:4px solid #14785a;background:#334155;cursor:pointer;display:grid;place-items:center;font-size:14px;text-align:center;}
.ep-photo img,.ep-logo img{width:100%;height:100%;object-fit:cover;}
.ep-dot{position:absolute;right:-1px;bottom:-1px;width:16px;height:16px;border-radius:50%;background:#22c55e;border:2px solid #fff;}
.ep-user b{display:block;color:#fff;font-size:20px;margin:6px 0 9px;white-space:nowrap;}
.ep-badge{display:inline-block;padding:4px 13px;border-radius:20px;background:#0c3b35;border:1px solid #146c55;color:#34d399;font-size:14px;font-weight:700;letter-spacing:1px;}
.ep-search{display:flex;margin:0 33px;height:60px;border:1px solid #26324a;border-radius:12px;background:#141d31;overflow:hidden;}
.ep-search input{width:235px;background:none;border:0;color:#fff;padding-left:18px;font:19px inherit;}
.ep-search span{flex:1;display:grid;place-items:center;border-left:1px solid #26324a;}
.ep-link{display:flex;align-items:center;gap:21px;height:71px;padding-left:54px;font-size:20px;font-weight:700;cursor:pointer;}
.ep-link:hover{color:#fff;}
.ep-head{color:#34d399;font-size:15px;font-weight:700;letter-spacing:2px;padding:28px 0 12px 42px;border-top:1px solid #243049;margin:11px 12px 0 0;}
.ep-link.active{margin:0 0 0 28px;height:62px;padding-left:26px;background:#10262f;border-left:4px solid #10b981;border-radius:12px 0 0 12px;color:#fff;}
.ep-link.active svg:first-child{color:#34d399;}
.ep-link.active .chev{margin-left:auto;margin-right:16px;color:#34d399;}
.ep-main{flex:1;min-width:0;}
.ep-top{height:87px;background:#fff;border-bottom:1px solid #dee2e6;display:flex;align-items:center;padding:0 30px 0 35px;color:#7d838a;font-size:23px;}
.ep-top .nav{margin-left:47px;cursor:pointer;}
.ep-top .nav+.nav{margin-left:49px;}
.ep-icons{margin-left:auto;display:flex;align-items:center;gap:49px;}
.ep-title{display:flex;justify-content:space-between;align-items:center;height:108px;padding:0 16px 8px 24px;}
.ep-title h1{font-size:42px;font-weight:400;}
.ep-crumb{font-size:23px;color:#6c757d;}
.ep-crumb a{color:#007bff;text-decoration:none;margin-right:12px;}
.ep-crumb i{font-style:normal;margin-right:12px;}
.ep-card{margin:0 15px 20px 22px;background:#fff;border:1px solid #dcdfe3;border-radius:7px;box-shadow:0 0 3px rgba(0,0,0,.1);}
.ep-card h2{font-size:25px;font-weight:400;padding:0 30px;height:69px;line-height:68px;border-bottom:1px solid #dee2e6;}
.ep-card h2 b{color:#f00;}
.ep-wrap{padding:30px;overflow-x:auto;}
.ep table{width:100%;min-width:1100px;border-collapse:collapse;table-layout:fixed;font-size:16px;line-height:24px;}
.ep th,.ep td{border:1px solid #dee2e6;padding:18px 18px;text-align:left;vertical-align:top;}
.ep th{vertical-align:bottom;height:87px;border-bottom-width:3px;padding-bottom:20px;}
.ep td{height:86.5px;}
.ep tbody tr:nth-child(odd){background:#f2f2f2;}
.ep tbody tr:hover{background:#ececec;}
.ep select{height:25px;border:1px solid #555;border-radius:4px;background:#fff;padding:0 4px;font:16px 'Source Sans 3',sans-serif;}
.ep-pay{display:inline-flex;align-items:center;gap:6px;width:129px;height:46px;justify-content:center;background:#dc3545;color:#fff;border:0;border-radius:6px;font:20px 'Source Sans 3',sans-serif;cursor:pointer;}
.ep-pay:hover{background:#c82333;}
@media(max-width:700px){.ep-side{display:none;}.ep-icons{gap:14px;}.ep-icons svg,.ep-crumb{display:none;}}
`;

export default function PaymentPage() {
  const [open, setOpen] = useState(true);
  const [photo, setPhoto] = useState(PROFILE_IMAGE);

  const pickPhoto = (e) => {
    const file = e.target.files[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };

  const link = (Icon, label) => (
    <div className="ep-link"><Icon size={30} />{label}</div>
  );

  return (
    <div className="ep">
      <style>{css}</style>

      <aside className={`ep-side ${open ? "" : "closed"}`}>
        <div className="ep-brand">
          <span className="ep-logo">{LOGO_IMAGE ? <img src={LOGO_IMAGE} alt="Logo" /> : "A"}</span>
          EDU-PORTAL v1.0.0
        </div>

        <div className="ep-user">
          <label className="ep-photo" title="Click to add image">
            {photo ? <img src={photo} alt="Student" /> : "Add image"}
            <span className="ep-dot" />
            <input type="file" accept="image/*" hidden onChange={pickPhoto} />
          </label>
          <div>
            <b>{STUDENT.name}</b>
            <span className="ep-badge">STUDENT</span>
          </div>
        </div>

        <div className="ep-search" style={{ marginTop: 0 }}>
          <input placeholder="Search menu..." />
          <span><Search size={26} /></span>
        </div>

        <div style={{ paddingTop: 26, paddingBottom: 12 }}>{link(Gauge, "Dashboard")}</div>
        <div className="ep-head">PERSONAL</div>
        {link(CircleUserRound, "My Profile")}
        {link(KeyRound, "Change Password")}
        {link(CalendarDays, "Academic Calendar")}
        {link(ShieldHalf, "Security & 2FA")}
        <div className="ep-head">FINANCE</div>
        <div className="ep-link active">
          <CreditCard size={30} />Payments<ChevronDown className="chev" size={22} />
        </div>
      </aside>

      <main className="ep-main">
        <header className="ep-top">
          <Menu size={28} style={{ cursor: "pointer" }} onClick={() => setOpen(!open)} />
          <span className="nav">Home</span>
          <span className="nav">Make Payment</span>
          <div className="ep-icons">
            {[Search, Megaphone, MessagesSquare, Bell, Presentation, Maximize].map((Icon, i) => (
              <Icon key={i} size={26} />
            ))}
            <span><sup>y</sup>({STUDENT.matric})</span>
          </div>
        </header>

        <div className="ep-title">
          <h1>Payment</h1>
          <div className="ep-crumb"><a href="#home">Home</a><i>/</i>Payment</div>
        </div>

        <section className="ep-card">
          <h2>PAYMENT FOR <b>{STUDENT.programme} - {STUDENT.matric}</b></h2>
          <div className="ep-wrap">
            <table>
              <colgroup>
                {[265, 147, 94, 123, 149, 183, 454].map((w, i) => (
                  <col key={i} style={{ width: `${(w / 1415) * 100}%` }} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  {["Payment Type", "Academic Session", "Level", "Total Amount", "Amount Paid", "Balance", "Action"].map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEES.map(([type, total, paid, balance]) => (
                  <tr key={type}>
                    <td>{type}</td>
                    <td>2026/2027</td>
                    <td>400-<br />Level</td>
                    <td>{total}</td>
                    <td>{paid ?? <>₦0 =&gt;<b>(0%)</b></>}</td>
                    <td><select><option>{balance}</option></select></td>
                    <td><button className="ep-pay"><CreditCard size={24} />Pay Now</button> -</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}