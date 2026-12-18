import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { automaticArrearsDue } from '../../shared/receipt-allocation.js'
import {
  Bell, BookOpen, CalendarDays, ChevronRight, ClipboardCheck, Clock3,
  Eye, EyeOff, FileText, GraduationCap, LayoutDashboard, LineChart, LockKeyhole, Mail, Menu, Printer,
  MessageSquare, Search, ShieldCheck, UserRound, Users, X
} from 'lucide-react'
import './styles.css'
import './additions.css'
import './finance.css'
import './defaulters.css'
import './account-audit.css'
import './sponsorships.css'
import './sponsorship-admin.css'
import './sponsorship-persistence.css'
import './secretary.css'
import './office-pages.css'
import './sms-search.css'
import './sms-status.css'
import './sms-stk-preview.css'
import './sms-wallet-status.css'
import './school-staff.css'
import './datetime.css'
import './leadership.css'
import './stk.css'
import './parent.css'
import './back-to-top.css'
import './admissions-office.css'
import './learner-records.css'
import './residency-batch.css'
import './signin-watermark.css'
import './social-footer.css'
import './teacher-tools.css'
import './teacher-attendance.css'
import './teacher-assessments.css'
import './subject-catalog.css'
import './teacher-dashboard.css'
import './headteacher-dashboard.css'
import './account-security.css'
import './admission-interviews.css'
import { activatePortalAccount, attendanceWorkbookUrl, boarderRegisterPdfUrl, changePortalPassword, classListPdfUrl, classListWorkbookUrl, createAdmission, createAssessment, createBankDeposit, createCalendarEvent, createCashbookEntry, createDocument, createFeeAdjustment, createFeeStructure, createInternalMessage, createLeaveRequest, createLessonPlan, createMpesaTransaction, createNotice, createParentMessage, createParentPaymentReport, createParentPortal, createPortalAccount, createPromotion, createReceipt, createSchoolClass, createSmsMessage, createSmsTopup, createStaff, createSubject, createTeacherAssignment, createTimetableEntry, decideFinanceApproval, defaulterListPdfUrl, deletePortalAccount, deleteSchoolClass, expensesPdfUrl, expensesWorkbookUrl, feeStatementPdfUrl, feeStatementsBulkUrl, feeStatementsWorkbookUrl, financeOperationsWorkbookUrl, getAcademics, getAdmissions, getAssessmentMarks, getAttendance, getBankDeposits, getBudgetSummary, getCalendarEvents, getCashbook, getClassPlacements, getDefaulters, getDocuments, getFeeAdjustments, getFeeStatement, getFeeStructures, getFinanceApprovalRequests, getFinanceAudit, getFinanceLearners, getFinanceReport, getGoLivePreview, getHeadteacherAttendance, getHeadteacherDashboard, getInternalMessages, getLessonPlans, getMpesaTransactions, getNotices, getParentLearners, getParentMessages, getPortalAccounts, getPortalSession, getPromotions, getReceipts, getSchoolClasses, getSmsMessages, getSmsWallet, getSponsorshipSettings, getAdminSponsorshipSettings, saveAdminSponsorshipSettings, getStaff, getStaffAttendance, getSystemAdminOverview, getTeacherDashboard, getWebsiteNotices, receiptPdfUrl, reverseFeeAdjustment, sponsorshipWorkbookUrl, updatePortalAccountRole, loginPortal, logoutPortal, reconcileMpesaTransaction, resetPortalAccount, runGoLiveReset, saveAssessmentMarks, saveAttendance, saveClassPlacement, saveStaffAttendance, setPortalAccountStatus, staffListWorkbookUrl, updateAdmission, updateLessonPlan, updateNotice, updateSchoolClass, updateSubject } from './api'

import { decideLeaveRequest, getHeadteacherAcademics, getHeadteacherLearners, getLeaveRequests } from './api'
import { createAdmissionInterview, getAdmissionInterviews, updateAdmissionInterview } from './api'
import { updateLearnerBalanceComponents } from './api'
import { touchPortalSession } from './api'
import { getSystemLogs } from './api'
import { getSystemBackupStatus, systemBackupDownloadUrl } from './api'
import { getAdminWebsiteSettings, getWebsiteSettings, saveAdminWebsiteSettings } from './api'
import { previewLearnerImport, commitLearnerImport } from './api'
import { previewTeacherImport, commitTeacherImport } from './api'
import { getSecretaryFeeLookup, getSecretaryLearnerRecords, learnerRecordPdfUrl, updateLearnerResidencyBatch } from './api'
import { autoPlaceLearners, getManualPlacementAdvice, getPlacementSuggestions } from './api'
import { activateAdminAcademicPeriod, getAcademicPeriod, getAdminAcademicPeriod } from './api'
import { getAdminReceiptVoteHeads, getReceiptVoteHeads, saveAdminReceiptVoteHeads } from './api'
import { exitLearner, getAttendanceWatchlist, saveAttendanceFollowUp } from './api'
import './academic-period.css'
import './learner-lifecycle.css'
import './smart-manual-placement.css'

const navItems = [
  ['Dashboard', LayoutDashboard], ['Admission interviews', UserRound], ['Learners', Users], ['Classes & subjects', GraduationCap],
  ['Learner attendance', ClipboardCheck], ['Academics', BookOpen], ['Lesson-plan review', FileText],
  ['Staff', Users], ['Staff attendance & leave', ClipboardCheck], ['Communication', MessageSquare],
  ['School reports', LineChart], ['School calendar', CalendarDays]
]

function formatAdmissionCreatedAt(value) {
  const date = new Date(value)
  if (!value || Number.isNaN(date.getTime())) return 'Creation time unavailable'
  return new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Africa/Nairobi' }).format(date)
}

function Crest() {
  return <img className="crest" src="/assets/st-dorothy-crest-refined.png" alt="St. Dorothy's School Massimo crest" />
}

function SocialIcon({ platform }) {
  const paths = {
    facebook: 'M24 12.073C24 5.446 18.627.073 12 .073S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.47H7.078v-3.384h3.047V9.496c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.925-1.956 1.874v2.184h3.328l-.532 3.384h-2.796v8.47C19.612 23.027 24 18.062 24 12.073Z',
    instagram: 'M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.35-2.65a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z',
    youtube: 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.6 3.8-6.6 3.8Z',
    tiktok: 'M14.5 2.5c.6 3.1 2.8 5.2 5.9 5.4v3.6a10.3 10.3 0 0 1-5.9-2v6.8a6.5 6.5 0 1 1-5.8-6.5v3.6a3 3 0 1 0 2.2 2.9V2.5h3.6Z'
  }
  return <svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[platform]} /></svg>
}

function Landing({ onLogin, onParentLogin, onAdmissions }) {
  const [websiteNotices,setWebsiteNotices]=useState([]); const [websiteSettings,setWebsiteSettings]=useState({socialLinks:{},gallery:[]})
  useEffect(()=>{getWebsiteNotices().then(setWebsiteNotices).catch(()=>{});getWebsiteSettings().then(setWebsiteSettings).catch(()=>{})},[])
  useEffect(()=>{const urls=['facebook','instagram','youtube','tiktok'].map(key=>websiteSettings.socialLinks?.[key]||'#contact');document.querySelectorAll('.footer-socials a').forEach((link,index)=>{link.href=urls[index];link.target=urls[index]==='#contact'?'':'_blank';link.rel=urls[index]==='#contact'?'':'noreferrer'})},[websiteSettings])
  return <div className="site">
    <div className="utility"><a href="tel:+254722841569">+254 722 841 569</a><a href="mailto:stdorothysschoolmassimo@gmail.com">stdorothysschoolmassimo@gmail.com</a><span>P.O. Box 36-60607, Mikinduri, Meru, Kenya</span><LiveDateTime/></div>
    <header className="public-header">
      <a className="brand" href="#home"><Crest/><span><strong>St. Dorothy School</strong><small>We lead by example</small></span></a>
      <nav><a href="#about">About</a><a href="#academics">Academics</a><a href="#admissions" onClick={event=>{event.preventDefault();onAdmissions()}}>Admissions</a><a href="#notices">Notices</a><a href="#contact">Contact</a></nav>
      <button className="portal-button" onClick={onLogin}>Portal login <ChevronRight size={16}/></button>
    </header>
    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">A parish-owned school community</p>
          <h1>Growing in faith,<br/>knowledge and character.</h1>
          <p>St. Dorothy School provides a caring, values-led learning environment from primary through Grade 9.</p>
          <div className="hero-actions"><button className="primary-action hover-hint" data-hint="View admission requirements and begin an application" onClick={onAdmissions}>Apply for admission <ChevronRight size={16}/></button><button className="secondary-action hover-hint" data-hint="Sign in to your child’s secure school portal" onClick={onParentLogin}>Parent portal <ChevronRight size={16}/></button></div>
        </div>
        <div className="hero-card"><GraduationCap size={44}/><span>Quality education</span><strong>Primary to Grade 9</strong><div className="card-rule"/><span>Faith • Excellence • Service</span></div>
      </section>
      <section className="quick-links"><a href="#admissions" onClick={event=>{event.preventDefault();onAdmissions()}}><Users/>Admissions<ChevronRight/></a><a href="#calendar"><CalendarDays/>School calendar<ChevronRight/></a><a href="#notices"><Bell/>Latest notices<ChevronRight/></a><a href="#contact"><Mail/>Contact school<ChevronRight/></a></section>
      <div className="welcome-scene"><section className="welcome" id="about"><div><p className="eyebrow">Welcome to St. Dorothy</p><h2>A school where every learner is known.</h2></div><p>We partner with families and the parish to nurture responsible, confident learners who are ready for the next stage of life.</p></section><section className="pillars" id="academics"><article><BookOpen/><h3>Meaningful learning</h3><p>A strong curriculum with thoughtful support for every learner.</p></article><article><ShieldCheck/><h3>Faith and values</h3><p>Compassion, integrity and service shape our school community.</p></article><article><Users/><h3>A caring community</h3><p>Teachers, parents and the parish work together for each child.</p></article></section></div>
      <section className="notice-section" id="notices"><div><p className="eyebrow">Important school notices</p><h2>Stay connected with school life.</h2><small>Only notices approved by the school office are shown here.</small></div><div className="notice-list">{websiteNotices.length?websiteNotices.map(notice=><p key={notice.id}><span>{calendarDate(notice.publishDate).toUpperCase()}</span>{notice.title}<ChevronRight size={18}/></p>):<p><span>NOTICE</span>No public notices at the moment.</p>}</div></section>
      {websiteSettings.gallery?.length>0&&<section className="school-gallery" aria-label="School gallery"><div><p className="eyebrow">Life at St. Dorothy</p><h2>Our school in pictures.</h2></div><div className="school-gallery-grid">{websiteSettings.gallery.map((image,index)=><img key={image} src={image} alt={`St. Dorothy School activity ${index+1}`} loading="lazy"/>)}</div></section>}
    </main>
    <footer id="contact"><div className="brand"><Crest/><strong>St. Dorothy School</strong></div><div className="footer-contacts"><a href="tel:+254722841569">+254 722 841 569</a><a href="mailto:stdorothysschoolmassimo@gmail.com">stdorothysschoolmassimo@gmail.com</a><span>P.O. Box 36-60607, Mikinduri, Meru, Kenya</span></div><div className="footer-socials"><span>Follow St. Dorothy</span><div><a href="#contact" aria-label="Facebook — official page to be added" title="Facebook"><SocialIcon platform="facebook"/></a><a href="#contact" aria-label="Instagram — official page to be added" title="Instagram"><SocialIcon platform="instagram"/></a><a href="#contact" aria-label="YouTube — official page to be added" title="YouTube"><SocialIcon platform="youtube"/></a><a href="#contact" aria-label="TikTok — official page to be added" title="TikTok"><SocialIcon platform="tiktok"/></a></div></div><span>© 2026 St. Dorothy School</span><span>Privacy & safeguarding</span><button className="back-to-top" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑ Back to top</button></footer>
  </div>
}

function AdmissionsPage({ onBack }){return <main className="admissions-page"><header className="admissions-header"><button onClick={onBack}>← Back to homepage</button><div className="brand"><Crest/><span><strong>St. Dorothy School</strong><small>Admissions · Primary to Grade 9</small></span></div></header><section className="admissions-hero"><p className="eyebrow">Admissions procedure</p><h1>Begin your child’s journey at St. Dorothy.</h1><p>Applications are reviewed by the school office before an interview or assessment is scheduled.</p></section><section className="admissions-content"><div className="admissions-steps"><p className="eyebrow">How to apply</p><h2>Four simple steps</h2>{[['1','Make an enquiry','Visit or contact the school office to confirm the available grade and intake dates.'],['2','Submit the application','Complete the admission form and provide the required documents.'],['3','Assessment or interview','The school will contact you with a suitable date where required.'],['4','Acceptance and placement','Receive the outcome, pay the required fees, and complete class placement.']].map(([number,title,description])=><article key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div><aside className="admission-checklist"><p className="eyebrow">Bring with you</p><h2>Required documents</h2><ul><li>Child’s birth certificate copy</li><li>Parent or guardian contact details</li><li>Latest report form or transfer letter, where applicable</li><li>Medical or allergy information</li><li>Two passport-size photographs</li></ul><div><strong>Need help?</strong><p>Call <a href="tel:+254722841569">+254 722 841 569</a> or email <a href="mailto:stdorothysschoolmassimo@gmail.com">the school office</a>.</p></div><button onClick={()=>alert('Please contact the school office to begin your application. Online application submission will be added when the live school system is connected.')}>Request an application form <ChevronRight size={17}/></button></aside></section></main>}

function PortalLogin({ onBack, onEnter, onActivate, parentOnly = false, systemAdmin = false }) {
  const rememberKey=`st_dorothy_remembered_${systemAdmin?'system_admin':parentOnly?'parent':'staff'}_identifier`
  const [identifier,setIdentifier]=useState(()=>window.localStorage.getItem(rememberKey)||'')
  const [password,setPassword]=useState('')
  const [showPassword,setShowPassword]=useState(false)
  const [rememberMe,setRememberMe]=useState(()=>Boolean(window.localStorage.getItem(rememberKey)))
  const [status,setStatus]=useState('')
  const [signingIn,setSigningIn]=useState(false)
  useEffect(()=>{const clearPassword=()=>{setPassword('');setShowPassword(false)};const clearWhenHidden=()=>{if(document.visibilityState==='hidden')clearPassword()};window.addEventListener('pagehide',clearPassword);document.addEventListener('visibilitychange',clearWhenHidden);return()=>{window.removeEventListener('pagehide',clearPassword);document.removeEventListener('visibilitychange',clearWhenHidden)}},[])
  const submit=async(event)=>{event.preventDefault();setSigningIn(true);setStatus('');try{const account=await loginPortal({portal:systemAdmin?'system-admin':parentOnly?'parent':'staff',identifier,password});if(rememberMe)window.localStorage.setItem(rememberKey,identifier.trim());else window.localStorage.removeItem(rememberKey);onEnter(account)}catch(error){setStatus(error.message)}finally{setPassword('');setShowPassword(false);setSigningIn(false)}}
  const portalName=systemAdmin?'System administration':parentOnly?'Parent portal':'Staff portal'; const signInName=systemAdmin?'System administrator sign in':parentOnly?'Parent sign in':'Staff sign in'
  return <main className="login-page"><button className="back-home" onClick={onBack}>← Back to school website</button><section className="login-card"><div className="login-brand"><Crest/><div><strong>St. Dorothy School</strong><span>Secure school portal</span></div></div><div className="login-intro"><p className="eyebrow">{portalName}</p><h1>{signInName}</h1><p>{systemAdmin?'Use your dedicated technical-administration email and password. This portal cannot open learner, discipline, or finance pages.':parentOnly?'Use the mobile number registered during admission and your portal password.':'Use your school email and password. Your account determines the pages you can access.'}</p></div><form onSubmit={submit} autoComplete="off"><label className="login-field">{parentOnly?'Guardian mobile number':'School email address'}<input type={parentOnly?'tel':'email'} value={identifier} onChange={event=>setIdentifier(event.target.value)} placeholder={parentOnly?'2547XXXXXXXX':'name@stdorothyschool.ac.ke'} autoComplete={parentOnly?'tel':'username'} required/></label><label className="login-field"><span>Password</span><div className="password-input"><input type={showPassword?'text':'password'} value={password} onChange={event=>setPassword(event.target.value)} placeholder="••••••••" autoComplete="new-password" data-lpignore="true" data-1p-ignore="true" required/><button type="button" onClick={()=>setShowPassword(value=>!value)} aria-label={showPassword?'Hide password':'Show password'} title={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label><label className="remember-login"><input type="checkbox" checked={rememberMe} onChange={event=>setRememberMe(event.target.checked)}/><span>Remember my {parentOnly?'phone number':'email'} on this device</span></label>{status&&<p className="login-error">{status}</p>}<button className="login-submit" type="submit" disabled={signingIn}>{signingIn?'Signing in…':systemAdmin?'Enter system administration':parentOnly?'Enter parent portal':'Enter staff portal'} <ChevronRight size={18}/></button></form><button type="button" className="activation-link" onClick={onActivate}>First time here or given a reset code? Activate your account</button><p className="login-help"><LockKeyhole size={14}/> {systemAdmin?'System access is only for authorised technical administration.':'Your role is assigned by the school office after your credentials are verified.'}</p></section></main>
}

function ActivatePortalPage({ onBack, onEnter }) {
  const [identifier, setIdentifier] = useState(''); const [code, setCode] = useState(''); const [newPassword, setNewPassword] = useState(''); const [confirmPassword, setConfirmPassword] = useState(''); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false)
  const submit = async event => { event.preventDefault(); if (newPassword !== confirmPassword) return setStatus('The new password and confirmation do not match.'); setSaving(true); setStatus(''); try { const account = await activatePortalAccount({ identifier, code, newPassword }); onEnter(account) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  return <main className="login-page"><button className="back-home" onClick={onBack}>← Back to sign in</button><section className="login-card"><div className="login-brand"><Crest/><div><strong>St. Dorothy School</strong><span>Account activation</span></div></div><div className="login-intro"><p className="eyebrow">One-time setup</p><h1>Activate your account</h1><p>Enter the work email or guardian phone number and one-time code provided privately by the school office.</p></div><form onSubmit={submit}><label className="login-field">Email or guardian mobile number<input value={identifier} onChange={event=>setIdentifier(event.target.value)} placeholder="name@school.ac.ke or 2547XXXXXXXX" required/></label><label className="login-field">Activation code<input inputMode="numeric" value={code} onChange={event=>setCode(event.target.value)} placeholder="8-digit code" maxLength="8" required/></label><label className="login-field">Create password<input type="password" value={newPassword} onChange={event=>setNewPassword(event.target.value)} minLength="12" required/></label><label className="login-field">Confirm password<input type="password" value={confirmPassword} onChange={event=>setConfirmPassword(event.target.value)} minLength="12" required/></label><small className="password-rules">Use at least 12 characters, including upper- and lower-case letters, a number, and a symbol.</small>{status&&<p className="login-error">{status}</p>}<button className="login-submit" type="submit" disabled={saving}>{saving?'Activating…':'Activate account'} <ChevronRight size={18}/></button></form></section></main>
}

function ChangePasswordPage({ onComplete, onExit }) {
  const [currentPassword, setCurrentPassword] = useState(''); const [newPassword, setNewPassword] = useState(''); const [confirmPassword, setConfirmPassword] = useState(''); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false)
  const submit = async event => { event.preventDefault(); if (newPassword !== confirmPassword) return setStatus('The new password and confirmation do not match.'); setSaving(true); setStatus(''); try { await changePortalPassword({ currentPassword, newPassword }); onComplete() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  return <main className="login-page"><button className="back-home" onClick={onExit}>← Sign out</button><section className="login-card"><div className="login-brand"><Crest/><div><strong>St. Dorothy School</strong><span>Account security</span></div></div><div className="login-intro"><p className="eyebrow">Password required</p><h1>Set your private password</h1><p>Your temporary password must be changed before you can access the school portal.</p></div><form onSubmit={submit}><label className="login-field">Current temporary password<input type="password" value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} required/></label><label className="login-field">New password<input type="password" value={newPassword} onChange={event => setNewPassword(event.target.value)} minLength="12" required/></label><label className="login-field">Confirm new password<input type="password" value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} minLength="12" required/></label><small className="password-rules">Use at least 12 characters, including upper- and lower-case letters, a number, and a symbol.</small>{status && <p className="login-error">{status}</p>}<button className="login-submit" type="submit" disabled={saving}>{saving ? 'Updating password…' : 'Save secure password'} <ChevronRight size={18}/></button></form></section></main>
}

function Metric({ icon: Icon, label, value, detail, tone = 'blue', onClick }) { const action=label==='Guardian contacts pending'?['Update contacts','Contact updates']:label==='Birth documents pending'?['Update documents','Documents']:label==='Registered learners'?['Review repeated numbers','Repeated numbers']:null; const content=<><div className={`metric-icon ${tone}`}><Icon size={26}/></div><div><p>{label}</p><strong>{value}</strong><small>{detail}</small>{action&&<button className="metric-update" type="button" onClick={()=>window.dispatchEvent(new CustomEvent('st-dorothy-navigate',{detail:action[1]}))}>{action[0]} <ChevronRight size={14}/></button>}</div></>; return onClick?<button type="button" className="metric metric-action" onClick={onClick}>{content}</button>:<article className="metric">{content}</article> }
function LiveDateTime(){const [now,setNow]=useState(()=>new Date());useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(timer)},[]);return <span className="live-datetime"><CalendarDays size={14}/>{new Intl.DateTimeFormat('en-KE',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now)} <b>•</b> {new Intl.DateTimeFormat('en-KE',{hour:'numeric',minute:'2-digit',second:'2-digit'}).format(now)}</span>}
const defaultCalendarEvents=[{id:'meeting',date:'2026-05-30',title:'Parents’ Meeting — Grade 7',detail:'2:00 PM · School hall'},{id:'break',date:'2026-06-06',title:'Mid-term Break begins',detail:'School closes at 3:30 PM'},{id:'mass',date:'2026-06-23',title:'Whole School Mass',detail:'8:00 AM · Parish church'},{id:'briefing',date:'2026-06-27',title:'Grade 9 assessment briefing',detail:'10:00 AM · Multipurpose room'}]
const calendarDate=(date)=>new Intl.DateTimeFormat('en-KE',{day:'numeric',month:'short'}).format(new Date(`${date}T12:00:00`))
function CalendarOverlay({ onClose, events, period }){return <div className="calendar-overlay" role="dialog" aria-modal="true" aria-label="School calendar"><section className="calendar-dialog"><div className="calendar-dialog-heading"><div><p className="eyebrow">School calendar</p><h2>{period.term} · {period.academicYear}</h2><span>Important dates for the St. Dorothy community.</span></div><button onClick={onClose} aria-label="Close calendar"><X size={20}/></button></div><div className="calendar-events">{events.map(event=><article key={event.id}><time>{calendarDate(event.date)}</time><div><strong>{event.title}</strong><span>{event.detail}</span></div></article>)}</div><button className="calendar-close" onClick={onClose}>Back to dashboard</button></section></div>}
const notificationSets={headteacher:[{id:'head-attendance',title:'Grade 8 attendance needs review',detail:'89% recorded today',target:'Attendance'},{id:'head-placement',title:'Six class placements await approval',detail:'Submitted by the school office',target:'Learners'},{id:'head-report',title:'Grade 9 assessment report is ready',detail:'Academic review required',target:'Reports'}],teacher:[{id:'teacher-attendance',title:'Grade 7B attendance is due',detail:'24 of 26 learners marked',target:'Attendance'},{id:'teacher-marks',title:'CAT 2 marks deadline is Friday',detail:'18 entries remaining',target:'Assessments'},{id:'teacher-message',title:'New parent message',detail:'Grade 7A class discussion',target:'Messages'}],bursar:[{id:'bursar-balance',title:'Fee statements are ready to send',detail:'Review learner accounts with balances',target:'Fee plan'},{id:'bursar-reports',title:'Account audit report available',detail:'Review collections and expenses by account',target:'Finance reports'}],secretary:[{id:'secretary-admission',title:'Three new admissions need review',detail:'Applications received today',target:'Admissions'},{id:'secretary-document',title:'12 learner documents are missing',detail:'Birth certificates and medical forms',target:'Documents'},{id:'secretary-sms',title:'Parent SMS delivery report ready',detail:'Review delivery results',target:'SMS to parents'},{id:'secretary-calendar',title:'Calendar reminder',detail:'Parents’ meeting is tomorrow',target:'School calendar'}],parent:[{id:'parent-fee',title:'Fee balance reminder',detail:'Mary Wanjiku has KES 4,500 outstanding',target:'Fees & payments'},{id:'parent-attendance',title:'Attendance marked present',detail:'Both children are at school today',target:'Attendance'},{id:'parent-notice',title:'New school notice',detail:'Parents’ meeting this Friday',target:'Notices'}]}
function NotificationCentre({ notifications, readIds, onMarkRead, onMarkAllRead, onNavigate }){const unread=notifications.filter(item=>!readIds.includes(item.id)).length;return <div className="notification-centre" role="dialog" aria-label="Notifications"><div className="notification-heading"><div><strong>Notifications</strong><span>{unread?`${unread} unread`:'You are all caught up'}</span></div>{unread>0&&<button onClick={onMarkAllRead}>Mark all read</button>}</div><div className="notification-list">{notifications.map(item=>{const isRead=readIds.includes(item.id);return <button className={isRead?'read':'unread'} key={item.id} onClick={()=>{onMarkRead(item.id);onNavigate(item.target)}}><Bell size={17}/><span><strong>{item.title}</strong><small>{item.detail}</small></span>{!isRead&&<i/>}</button>})}</div><p>Choose an item to open the related page.</p></div>}
Object.keys(notificationSets).forEach(role => { notificationSets[role] = [] })

function Dashboard({ onExit, onSwitchRole, role = 'headteacher', profile, calendarEvents, onAddCalendarEvent, parentPhone }) {
  const pageStorageKey=`st_dorothy_active_page_${role}`
  const [active, setActive] = useState(()=>window.sessionStorage.getItem(pageStorageKey)||'Dashboard'); const [menuOpen, setMenuOpen] = useState(false); const [calendarOpen,setCalendarOpen]=useState(false); const [notificationsOpen,setNotificationsOpen]=useState(false); const [readNotifications,setReadNotifications]=useState([]); const [navigationSearch,setNavigationSearch]=useState(''); const [visibleNotices,setVisibleNotices]=useState([]); const [paymentLearnerId,setPaymentLearnerId]=useState('')
  const [academicPeriod,setAcademicPeriod]=useState({academicYear:'2026',term:'Term 2'})
  const isTeacher = role === 'teacher'
  const isBursar = role === 'bursar'
  const isSecretary = role === 'secretary'
  const isParent = role === 'parent'
  const teacherNav = [['Dashboard', LayoutDashboard], ['My class', Users], ['Attendance', ClipboardCheck], ['Assessments', FileText], ['Lesson plans', BookOpen], ['Class reports', LineChart], ['Parent communication', MessageSquare], ['School calendar', CalendarDays]]
  const bursarNav = [['Dashboard', LayoutDashboard], ['Fee plan', Users], ['Sponsorships', GraduationCap], ['Budget vs collection', LineChart], ['Defaulters', Users], ['Expenses', BookOpen], ['Bank deposits', FileText], ['Fee statements', FileText], ['Payments & receipts', ClipboardCheck], ['Finance reports', BookOpen]]
const secretaryNav = [['Dashboard', LayoutDashboard], ['Admission interviews', ClipboardCheck], ['Admissions', UserRound], ['Learner records', Users], ['Learner exits', UserRound], ['Attendance follow-up', ClipboardCheck], ['Boarding update', GraduationCap], ['Payment updates', ClipboardCheck], ['Repeated numbers', FileText], ['Contact updates', UserRound], ['Class setup', GraduationCap], ['Class placement', GraduationCap], ['Class lists', FileText], ['School staff', Users], ['Documents', FileText], ['School calendar', CalendarDays], ['SMS to parents', MessageSquare]]
  const parentNav = [['Dashboard', LayoutDashboard], ['My children', Users], ['Fees & payments', FileText], ['Attendance', ClipboardCheck], ['Results', GraduationCap], ['Notices', Bell], ['Messages', MessageSquare]]
  const items = isTeacher ? teacherNav : isBursar ? bursarNav : isSecretary ? secretaryNav : isParent ? parentNav : navItems
  useEffect(()=>{const allowed=new Set(items.map(([name])=>name));if(isSecretary)allowed.add('Fee lookup');if(!allowed.has(active)){setActive('Dashboard');window.sessionStorage.setItem(pageStorageKey,'Dashboard');return}window.sessionStorage.setItem(pageStorageKey,active)},[active,role])
  const fallbackIdentity = isTeacher ? { name:'Teacher', title:'Teacher' } : isBursar ? { name:'Bursar', title:'Bursar' } : isSecretary ? { name:'Secretary', title:'School Secretary' } : isParent ? { name:'Parent', title:'Parent / Guardian' } : { name:'Headteacher', title:'Headteacher' }
  const identity = { ...fallbackIdentity, ...(profile || {}) }; identity.initials = identity.name.split(/\s+/).filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase() || 'SD'
  const switchableRoles = (profile?.roles || [profile?.role]).filter(item => ['headteacher','secretary','bursar'].includes(item) && item !== role)
  const navigationMatches = navigationSearch.trim() ? items.filter(([name]) => name.toLowerCase().includes(navigationSearch.trim().toLowerCase())).slice(0, 5) : []
  const openFromSearch = target => { setActive(target); setNavigationSearch('') }
  useEffect(()=>{const navigate=event=>setActive(event.detail);window.addEventListener('st-dorothy-navigate',navigate);return()=>window.removeEventListener('st-dorothy-navigate',navigate)},[])
  const submitNavigation = event => { event.preventDefault(); if (navigationMatches[0]) return openFromSearch(navigationMatches[0][0]); if(isSecretary&&navigationSearch.trim()){window.sessionStorage.setItem('st_dorothy_fee_lookup_query',navigationSearch.trim());setActive('Fee lookup');setNavigationSearch('')} }
  useEffect(()=>{Promise.all([getNotices(),isParent?getParentLearners(parentPhone):Promise.resolve([])]).then(([items,learners])=>{const parentGrades=new Set(learners.map(learner=>learner.grade));const allowed=isSecretary?items.filter(item=>item.status==='Published'):items.filter(item=>item.status==='Published'&&(isParent?item.audience==='All parents and guardians'||item.audience==='All portal users'||(item.audience==='Specific grade parents and guardians'&&parentGrades.has(item.targetGrade)):item.audience==='All staff'||item.audience==='All portal users'));setVisibleNotices(allowed)}).catch(()=>setVisibleNotices([]))},[role,parentPhone])
  useEffect(()=>{getAcademicPeriod().then(setAcademicPeriod).catch(()=>{})},[role])
  const noticeTarget=isParent||isSecretary?'Notices':'Dashboard';const notifications=[...(notificationSets[role]??notificationSets.headteacher),...visibleNotices.map(item=>({id:`published-${item.id}`,title:item.title,detail:item.message,target:noticeTarget}))];const unreadCount=notifications.filter(item=>!readNotifications.includes(item.id)).length;const openNotification=(target)=>{setActive(target);setNotificationsOpen(false)}
  useEffect(()=>{if(unreadCount===0)setNotificationsOpen(false)},[readNotifications])
  return <div className="app-shell">
    <aside className={menuOpen ? 'sidebar open' : 'sidebar'}><div className="sidebar-brand"><Crest/><div><strong>St. Dorothy</strong><small>School portal</small></div></div><button className="mobile-close" onClick={()=>setMenuOpen(false)}><X/></button><div className="side-nav">{items.map(([name, Icon])=><button key={name} className={active===name?'active':''} onClick={()=>{setActive(name);setMenuOpen(false)}}><Icon size={19}/><span>{name}</span></button>)}</div><div className="side-motto">We lead by example</div></aside>
    <main className="dashboard-main"><header className="dashboard-top"><button className="hamburger" onClick={()=>setMenuOpen(true)}><Menu/></button><form className="search global-nav-search" onSubmit={submitNavigation}><Search size={20}/><input value={navigationSearch} onChange={event=>setNavigationSearch(event.target.value)} placeholder="Go to a page…" aria-label="Global navigation search"/>{navigationMatches.length>0&&<div className="global-nav-results">{navigationMatches.map(([name, Icon])=><button type="button" key={name} onClick={()=>openFromSearch(name)}><Icon size={16}/><span>{name}</span><ChevronRight size={15}/></button>)}</div>}</form><div className="top-actions"><button className="notification" aria-label="Open notifications" onClick={()=>setNotificationsOpen(open=>!open)}><Bell size={21}/>{unreadCount>0&&<i>{unreadCount}</i>}</button>{notificationsOpen&&<NotificationCentre notifications={notifications} readIds={readNotifications} onMarkRead={id=>setReadNotifications(ids=>ids.includes(id)?ids:[...ids,id])} onMarkAllRead={()=>setReadNotifications(notifications.map(item=>item.id))} onNavigate={openNotification}/>}<div className="avatar">{identity.initials}</div><div className="user"><strong>{identity.name}</strong><small>{identity.title}</small></div>{switchableRoles.map(nextRole=><button key={nextRole} className="signout role-switch" onClick={()=>onSwitchRole(nextRole)}>Open {nextRole==='headteacher'?'headteacher':nextRole==='secretary'?'office':'finance'}</button>)}<button className="signout" onClick={onExit}>Log out</button></div></header>
      <section className="dashboard-content"><div className="page-title"><div><p className="eyebrow">{isTeacher?'Teacher workspace':isBursar?'Restricted finance workspace':isSecretary?'School office workspace':isParent?'Parent portal':'Headteacher overview'}</p><h1>{new Date().getHours()<12?'Good morning':new Date().getHours()<17?'Good afternoon':'Good evening'}, {identity.name.split(' ')[0]}</h1><div className="date-row"><span>{academicPeriod.term} · {academicPeriod.academicYear}</span><LiveDateTime/></div></div><button className="outline-action" onClick={()=>setCalendarOpen(true)}><CalendarDays size={18}/> View calendar</button></div>
      {calendarOpen&&<CalendarOverlay events={calendarEvents} period={academicPeriod} onClose={()=>setCalendarOpen(false)}/>}
      {!isSecretary&&visibleNotices.length>0&&<section className="portal-important-notices"><div><Bell size={18}/><span>Important notices</span></div>{visibleNotices.slice(0,3).map(notice=><article key={notice.id}><strong>{notice.title}</strong><small>{notice.message}</small></article>)}</section>}
      {isTeacher ? active === 'Attendance' ? <TeacherAttendancePage/> : active === 'Assessments' ? <TeacherAssessmentPage/> : active === 'Lesson plans' ? <TeacherLessonPlansPage/> : active === 'Parent communication' ? <TeacherMessagesPage/> : <TeacherLiveWorkspace page={active} onNavigate={setActive} calendarEvents={calendarEvents}/> : isBursar ? active === 'Fee plan' ? <BursarFeeManagementPage/> : active === 'Sponsorships' ? <BursaryAdjustmentsPage/> : active === 'Budget vs collection' ? <BudgetCollectionPage/> : active === 'Finance audit log' ? <FinanceAuditPage/> : active === 'Defaulters' ? <DefaultersPage/> : active === 'Expenses' ? <CashbookPage/> : active === 'Bank deposits' ? <BankDepositsPage/> : active === 'Fee statements' ? <><FeeStatementsPage/><FeeStatementsBulkDownload/></> : active === 'Payments & receipts' ? <ManualPaymentsPage/> : <BursarContent page={active} onNavigate={setActive}/> : isSecretary ? active === 'Admission interviews' ? <AdmissionInterviewsPage role="secretary"/> : active === 'Payment updates' ? <ManualPaymentsPage secretary/> : <SecretaryContent page={active} onNavigate={setActive} calendarEvents={calendarEvents} onAddCalendarEvent={onAddCalendarEvent}/> : isParent ? active === 'Fees & payments' ? <ParentLiveFeesPage parentPhone={parentPhone} selectedLearnerId={paymentLearnerId}/> : active === 'Attendance' ? <ParentProgressPage parentPhone={parentPhone} mode="attendance"/> : active === 'Results' ? <ParentProgressPage parentPhone={parentPhone} mode="results"/> : <ParentContent page={active} onNavigate={setActive} parentPhone={parentPhone} onPayNow={learnerId=>{setPaymentLearnerId(learnerId);setActive('Fees & payments')}}/> : active === 'Admission interviews' ? <AdmissionInterviewsPage role="headteacher"/> : <HeadteacherContent page={active} onNavigate={setActive} calendarEvents={calendarEvents}/>}
      {/* Legacy inline dashboard moved to HeadteacherContent.
      <section className="panel performance"><div className="panel-heading"><h2>Academic performance</h2><span>Average competency progress</span></div><div className="bars">{[['G4',78],['G5',82],['G6',76],['G7',71],['G8',66],['G9',63]].map(([grade,score])=><div className="bar-group" key={grade}><span>{score}%</span><i style={{height:`${score}%`}}/><b>{grade}</b></div>)}</div></section>
      <section className="panel tasks"><div className="panel-heading"><h2>Today’s tasks</h2><a>View all <ChevronRight size={16}/></a></div>{['Review staff attendance','Approve leave requests','Review Grade 8 assessment reports','Parent meeting (Grade 7)'].map((task,index)=><div className="task" key={task}><button aria-label={`Complete ${task}`}/><span>{task}</span><time>{['9:00 AM','10:30 AM','12:00 PM','2:00 PM'][index]}</time></div>)}</section>
      <section className="panel class-attendance"><div className="panel-heading"><h2>Class attendance today</h2><a>Open register <ChevronRight size={16}/></a></div><div className="class-list">{[96,95,94,93,92,93,90,89,88].map((attendance,index)=><div key={index}><span>Grade {index+1}</span><strong>{attendance}%</strong><small className={attendance<90?'fair':''}>{attendance<90?'Fair':'Good'}</small></div>)}</div></section>
      */}</section>
    </main>
  </div>
}
function TeacherContent(){return <><div className="metrics teacher-metrics"><Metric icon={Users} label="My learners" value="72" detail="Across 3 assigned classes"/><Metric icon={ClipboardCheck} label="Attendance due" value="2" detail="Grade 7B and Grade 8A" tone="green"/><Metric icon={FileText} label="Marks to enter" value="18" detail="Mathematics CAT 2" tone="purple"/><Metric icon={Clock3} label="Next lesson" value="10:40" detail="Grade 7A · Mathematics"/></div><div className="teacher-grid"><section className="panel my-classes"><div className="panel-heading"><h2>My classes today</h2><a>View timetable <ChevronRight size={16}/></a></div>{[['8:00 AM','Grade 7A','Mathematics','Completed'],['9:20 AM','Grade 7B','Mathematics','Take attendance'],['10:40 AM','Grade 8A','Mathematics','Upcoming']].map(([time,grade,subject,status])=><div className="lesson" key={time}><time>{time}</time><div><strong>{grade}</strong><span>{subject}</span></div><button className={status==='Completed'?'done':''}>{status}</button></div>)}</section><section className="panel action-list"><div className="panel-heading"><h2>My priorities</h2><span>Today</span></div>{['Mark Grade 7B attendance','Enter Mathematics CAT 2 marks','Upload Grade 8 revision work','Message absent learners’ parents'].map((item,index)=><div className="task" key={item}><button aria-label={`Complete ${item}`}/><span>{item}</span><time>{index<2?'Due today':'This week'}</time></div>)}</section><section className="panel class-overview"><div className="panel-heading"><h2>Class attendance</h2><span>Today</span></div>{[['Grade 7A',98],['Grade 7B',92],['Grade 8A',95]].map(([grade,percent])=><div className="class-row" key={grade}><span>{grade}</span><div><i style={{width:`${percent}%`}}/></div><strong>{percent}%</strong></div>)}</section><section className="panel teacher-notices"><div className="panel-heading"><h2>Staff notices</h2><a>View all <ChevronRight size={16}/></a></div><div className="notice"><Bell size={18}/><div><strong>Academic review meeting</strong><p>Thursday at 3:30 PM — staffroom.</p></div></div><div className="notice"><BookOpen size={18}/><div><strong>Grade 8 assessment window</strong><p>Marks entry closes on Friday.</p></div></div></section></div></>}
function TeacherMessagesPageLegacy(){const [internalMessages,setInternalMessages]=useState([]);const [parentMessages,setParentMessages]=useState([]);const [replyTo,setReplyTo]=useState(null);const [subject,setSubject]=useState('');const [body,setBody]=useState('');const [saving,setSaving]=useState(false);const [status,setStatus]=useState('');const load=()=>Promise.all([getInternalMessages(),getParentMessages()]).then(([staff,parent])=>{setInternalMessages(staff);setParentMessages(parent.filter(message=>message.recipient==='Class teacher'))}).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const instructions=internalMessages.filter(message=>message.senderRole==='Headteacher'&&['All staff','All teaching staff','Grade 7 teachers','Teachers'].includes(message.recipient));const openReply=message=>{setReplyTo(message);setSubject(`Re: ${message.subject}`);setBody('')};const sendReply=async event=>{event.preventDefault();setSaving(true);try{const saved=await createInternalMessage({senderName:'John Otieno',senderRole:'Teacher',recipient:'Headteacher',subject,body,replyToId:replyTo?.id||''});setInternalMessages(items=>[saved,...items]);setStatus('Your internal reply has been sent to the Headteacher.');setReplyTo(null);setSubject('');setBody('')}catch(error){setStatus(error.message)}finally{setSaving(false)}};return <div className="office-page teacher-page teacher-message-page"><div className="office-page-heading"><div><p className="eyebrow">Teaching workspace · Connected</p><h2>Messages</h2><span>Headteacher instructions, internal replies, and parent messages for your class.</span></div><button onClick={()=>openReply(null)}>Message Headteacher <ChevronRight size={16}/></button></div>{replyTo!==null&&<section className="panel teacher-reply-form"><div className="panel-heading"><div><h2>{replyTo?'Reply to Headteacher':'New internal message'}</h2><span>{replyTo?replyTo.subject:'Send a message directly to the Headteacher.'}</span></div><button onClick={()=>setReplyTo(null)}>Close</button></div><form onSubmit={sendReply}><label>Subject<input value={subject} onChange={event=>setSubject(event.target.value)} maxLength="120" required/></label><label>Message<textarea value={body} onChange={event=>setBody(event.target.value)} maxLength="1000" placeholder="Write your reply or update…" required/></label><button type="submit" disabled={saving}>{saving?'Sending…':'Send internal reply'} <ChevronRight size={17}/></button></form></section>}<div className="teacher-message-grid"><section className="panel parent-message-history"><div className="panel-heading"><div><h2>Headteacher messages</h2><span>{instructions.length} instruction{instructions.length===1?'':'s'} for you</span></div><button onClick={load}>Refresh</button></div>{instructions.length?instructions.map(message=><article key={message.id}><MessageSquare size={19}/><div><strong>{message.subject}</strong><small>From: {message.senderName} · To: {message.recipient} · {formatAdmissionCreatedAt(message.createdAt)}</small><p>{message.body}</p></div><button className="teacher-reply-button" onClick={()=>openReply(message)}>Reply</button></article>):<div className="admissions-empty"><MessageSquare size={25}/><strong>No headteacher messages</strong><span>New staff instructions addressed to your teaching group will appear here.</span></div>}</section><section className="panel parent-message-history"><div className="panel-heading"><div><h2>Parent messages</h2><span>{parentMessages.length} message{parentMessages.length===1?'':'s'} for class teachers</span></div><button onClick={load}>Refresh</button></div>{parentMessages.length?parentMessages.map(message=><article key={message.id}><Users size={19}/><div><strong>{message.subject}</strong><small>{message.guardianName} · {message.learnerName} · {message.className} · {formatAdmissionCreatedAt(message.createdAt)}</small><p>{message.body}</p></div><span>{message.status}</span></article>):<div className="admissions-empty"><Users size={25}/><strong>No parent messages</strong><span>Messages parents send to their child’s class teacher will appear here.</span></div>}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}

function TeacherInteractiveContent({ page, onNavigate }){const [notice,setNotice]=useState('');const feedback=(message)=>setNotice(message);if(page==='My classes')return <TeacherPage title="My classes" action="Add class note"><section className="panel full-panel"><OfficeTable headers={['Class','Subject','Next lesson','Learners']} rows={[["Grade 7A","Mathematics","Tomorrow · 8:00 AM","24 learners"],["Grade 7B","Mathematics","Today · 9:20 AM","26 learners"],["Grade 8A","Mathematics","Today · 10:40 AM","22 learners"]]}/></section></TeacherPage>;if(page==='Attendance')return <TeacherPage title="Attendance" action="Open attendance register"><section className="panel full-panel"><OfficeTable headers={['Class','Date','Present','Status']} rows={[["Grade 7A","Today","24 / 24","Completed"],["Grade 7B","Today","24 / 26","Ready to mark"],["Grade 8A","Today","22 / 22","Completed"]]}/></section></TeacherPage>;if(page==='Assessments')return <TeacherPage title="Assessments" action="Create assessment"><section className="panel full-panel"><OfficeTable headers={['Assessment','Class','Deadline','Status']} rows={[["Mathematics CAT 2","Grade 7A","Friday","Ready for marks"],["Mathematics CAT 2","Grade 7B","Friday","18 entries pending"],["End-term practice","Grade 8A","Next week","Draft"]]}/></section></TeacherPage>;if(page==='Lesson plans')return <TeacherPage title="Lesson plans" action="Create lesson plan"><section className="panel full-panel"><OfficeTable headers={['Lesson','Class','Week','Status']} rows={[["Fractions revision","Grade 7A","Week 8","Published"],["Algebra foundations","Grade 7B","Week 8","Published"],["Geometry practice","Grade 8A","Week 8","Draft"]]}/></section></TeacherPage>;if(page==='Messages')return <TeacherMessagesPage/>;return <><div className="metrics teacher-metrics"><Metric icon={Users} label="My learners" value="72" detail="Across 3 assigned classes"/><Metric icon={ClipboardCheck} label="Attendance due" value="2" detail="Grade 7B and Grade 8A" tone="green"/><Metric icon={FileText} label="Marks to enter" value="18" detail="Mathematics CAT 2" tone="purple"/><Metric icon={Clock3} label="Next lesson" value="10:40" detail="Grade 7A · Mathematics"/></div><div className="teacher-grid"><section className="panel my-classes"><div className="panel-heading"><h2>My classes today</h2><a onClick={()=>onNavigate('My classes')}>View timetable <ChevronRight size={16}/></a></div>{[['8:00 AM','Grade 7A','Mathematics','Completed'],['9:20 AM','Grade 7B','Mathematics','Take attendance'],['10:40 AM','Grade 8A','Mathematics','Upcoming']].map(([time,grade,subject,status])=><div className="lesson" key={time}><time>{time}</time><div><strong>{grade}</strong><span>{subject}</span></div><button className={status==='Completed'?'done':''} onClick={()=>status==='Take attendance'?onNavigate('Attendance'):feedback(`${grade} ${status.toLowerCase()}.`)}>{status}</button></div>)}</section><section className="panel action-list"><div className="panel-heading"><h2>My priorities</h2><span>Today</span></div>{['Mark Grade 7B attendance','Enter Mathematics CAT 2 marks','Upload Grade 8 revision work','Message absent learners’ parents'].map((item,index)=><div className="task" key={item}><button aria-label={`Complete ${item}`} onClick={()=>feedback(`${item} marked as in progress.`)}/><span>{item}</span><time>{index<2?'Due today':'This week'}</time></div>)}</section><section className="panel class-overview"><div className="panel-heading"><h2>Class attendance</h2><span>Today</span></div>{[['Grade 7A',98],['Grade 7B',92],['Grade 8A',95]].map(([grade,percent])=><div className="class-row" key={grade}><span>{grade}</span><div><i style={{width:`${percent}%`}}/></div><strong>{percent}%</strong></div>)}</section><section className="panel teacher-notices"><div className="panel-heading"><h2>Staff notices</h2><a onClick={()=>onNavigate('Messages')}>View all <ChevronRight size={16}/></a></div><div className="notice"><Bell size={18}/><div><strong>Academic review meeting</strong><p>Thursday at 3:30 PM — staffroom.</p></div></div><div className="notice"><BookOpen size={18}/><div><strong>Grade 8 assessment window</strong><p>Marks entry closes on Friday.</p></div></div></section></div>{notice&&<button className="parent-toast" onClick={()=>setNotice('')}><ClipboardCheck size={17}/><span>{notice}</span><b>×</b></button>}</>}
function TeacherLiveWorkspace({ page, onNavigate, calendarEvents = [] }) {
  const [data, setData] = useState(null); const [status, setStatus] = useState('')
  const load = () => getTeacherDashboard().then(setData).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const classes = data?.classes || []; const learners = data?.learners || []; const attendance = data?.attendance || []; const assessments = data?.assessments || []
  const attendanceDue = attendance.filter(item => item.status !== 'Submitted').length
  const marksPending = assessments.reduce((total, item) => total + Number(item.pending || 0), 0)
  const todaysLessons = (data?.timetable || []).filter(item => item.day === data?.day)
  const nextLesson = todaysLessons[0]
  if (page === 'My class') return <TeacherPage title="My class" action=""><div className="teacher-class-cards">{classes.map(schoolClass => { const classLearners = learners.filter(item => item.className === schoolClass.className); const boarders = classLearners.filter(item => /board/i.test(item.residency)).length; return <article className="panel teacher-class-card" key={schoolClass.id}><div className="teacher-class-card-head"><span><GraduationCap size={19}/></span><div><h3>{schoolClass.className}</h3><p>{schoolClass.subjects?.join(' · ') || 'Class teacher assignment'}</p></div><b>{classLearners.length}</b></div><div className="teacher-class-facts"><span><strong>{classLearners.length - boarders}</strong> Day scholars</span><span><strong>{boarders}</strong> Boarders</span><span><strong>{schoolClass.capacity || '—'}</strong> Capacity</span></div></article> })}</div><section className="panel teacher-roster"><div className="panel-heading"><div><h2>Assigned learner register</h2><span>{learners.length} learner{learners.length === 1 ? '' : 's'} across your assigned classes</span></div></div>{learners.length ? <OfficeTable headers={['Learner','Admission no.','Class','Category','Contact status']} rows={learners.map(item => [item.learnerName,item.admissionNumber || 'Pending',item.className,item.residency,item.guardianPhone ? 'Recorded' : 'Missing'])}/> : <div className="admissions-empty"><Users size={25}/><strong>No learners assigned yet</strong><span>Ask the school office to assign you to a class or subject.</span></div>}</section></TeacherPage>
  if (page === 'Class reports') return <TeacherPage title="Class reports" action=""><section className="panel teacher-report-panel"><div className="panel-heading"><div><h2>Live class summary</h2><span>Attendance and marks are calculated only from saved school records.</span></div><button onClick={load}>Refresh</button></div>{classes.length ? <OfficeTable headers={['Class','Learners','Attendance today','Assessments','Marks pending']} rows={classes.map(item => { const row = attendance.find(entry => entry.className === item.className); const classAssessments = assessments.filter(entry => entry.className === item.className); return [item.className,learners.filter(learner => learner.className === item.className).length,row?.status || 'Not started',classAssessments.length,classAssessments.reduce((sum, entry) => sum + Number(entry.pending || 0), 0)] })}/> : <div className="admissions-empty"><LineChart size={25}/><strong>No class reports available</strong><span>Reports appear after classes and subjects are assigned to your profile.</span></div>}</section></TeacherPage>
  if (page === 'School calendar') return <TeacherPage title="School calendar" action=""><section className="panel teacher-calendar-panel"><div className="panel-heading"><div><h2>Upcoming school events</h2><span>Published dates from the school office.</span></div></div>{calendarEvents.length ? <div className="teacher-calendar-list">{calendarEvents.slice().sort((a,b)=>a.date.localeCompare(b.date)).map(event => <article key={event.id}><time>{calendarDate(event.date)}</time><div><strong>{event.title}</strong><span>{event.detail || 'School event'}</span></div></article>)}</div> : <div className="admissions-empty"><CalendarDays size={25}/><strong>No calendar events published</strong><span>The school office has not added any upcoming dates.</span></div>}</section></TeacherPage>
  return <div className="teacher-live-dashboard"><div className="metrics teacher-metrics"><Metric icon={Users} label="My learners" value={data ? learners.length : '…'} detail={classes.length ? `Across ${classes.length} assigned class${classes.length === 1 ? '' : 'es'}` : 'No classes assigned'}/><Metric icon={ClipboardCheck} label="Attendance due" value={data ? attendanceDue : '…'} detail={attendanceDue ? 'Registers requiring action' : 'All assigned registers complete'} tone="green"/><Metric icon={FileText} label="Marks to enter" value={data ? marksPending : '…'} detail={assessments.length ? `Across ${assessments.length} assessment${assessments.length === 1 ? '' : 's'}` : 'No assessments created'} tone="purple"/><Metric icon={Clock3} label="Next lesson" value={nextLesson?.time || '—'} detail={nextLesson ? `${nextLesson.className} · ${nextLesson.subjectName}` : 'Timetable not configured'}/></div><div className="teacher-modern-grid"><section className="panel teacher-today-panel"><div className="panel-heading"><div><h2>Today’s work</h2><span>{data?.day || 'Today'} · live assigned records</span></div><button onClick={load}>Refresh</button></div>{classes.length ? attendance.map(item => <article className="teacher-action-row" key={item.classId}><span className={`teacher-action-icon ${item.status === 'Submitted' ? 'complete' : ''}`}><ClipboardCheck size={18}/></span><div><strong>{item.className} attendance</strong><small>{item.marked}/{item.enrolled} learners marked · {item.status}</small></div><button onClick={() => onNavigate('Attendance')}>{item.status === 'Submitted' ? 'View register' : 'Take attendance'} <ChevronRight size={15}/></button></article>) : <div className="admissions-empty"><GraduationCap size={25}/><strong>No class assignment found</strong><span>The Headteacher must assign your staff profile to a class and subject before work appears here.</span></div>}</section><section className="panel teacher-priority-panel"><div className="panel-heading"><div><h2>Priority actions</h2><span>Generated from incomplete records</span></div></div>{attendanceDue > 0 && <button onClick={() => onNavigate('Attendance')}><ClipboardCheck size={18}/><span><strong>Complete attendance</strong><small>{attendanceDue} register{attendanceDue === 1 ? '' : 's'} awaiting submission</small></span><ChevronRight size={16}/></button>}{marksPending > 0 && <button onClick={() => onNavigate('Assessments')}><FileText size={18}/><span><strong>Enter assessment marks</strong><small>{marksPending} learner mark{marksPending === 1 ? '' : 's'} missing</small></span><ChevronRight size={16}/></button>}{attendanceDue === 0 && marksPending === 0 && <div className="teacher-all-clear"><ClipboardCheck size={24}/><strong>You are up to date</strong><span>No incomplete attendance or assessment records.</span></div>}</section><section className="panel teacher-timetable-panel"><div className="panel-heading"><div><h2>Today’s timetable</h2><span>{todaysLessons.length ? `${todaysLessons.length} scheduled lesson${todaysLessons.length === 1 ? '' : 's'}` : 'Timetable not configured'}</span></div></div>{todaysLessons.length ? todaysLessons.map(item => <article key={item.id}><time>{item.time}</time><div><strong>{item.className}</strong><span>{item.subjectName}{item.room ? ` · ${item.room}` : ''}</span></div></article>) : <div className="admissions-empty compact"><Clock3 size={23}/><strong>No lessons scheduled today</strong><span>The timetable will appear after it is configured by the Headteacher.</span></div>}</section><section className="panel teacher-attention-panel"><div className="panel-heading"><div><h2>Learners needing attention</h2><span>Operational follow-up only</span></div></div>{learners.filter(item => !item.guardianPhone || item.medicalNotes).slice(0,6).map(item => <article key={item.id}><div><strong>{item.learnerName}</strong><small>{item.className} · {item.admissionNumber}</small></div><span>{item.medicalNotes ? 'Medical note' : 'Guardian contact missing'}</span></article>)}{!learners.some(item => !item.guardianPhone || item.medicalNotes) && <div className="teacher-all-clear"><Users size={24}/><strong>No follow-up flags</strong><span>Assigned learner records have no current operational alerts.</span></div>}</section></div>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function TeacherMessagesPage(){const [internalMessages,setInternalMessages]=useState([]);const [parentMessages,setParentMessages]=useState([]);const [assignedClasses,setAssignedClasses]=useState([]);const [composerOpen,setComposerOpen]=useState(false);const [replyTo,setReplyTo]=useState(null);const [subject,setSubject]=useState('');const [body,setBody]=useState('');const [saving,setSaving]=useState(false);const [status,setStatus]=useState('');const load=()=>Promise.all([getInternalMessages(),getParentMessages(),getTeacherDashboard()]).then(([staff,parent,dashboard])=>{const classNames=dashboard.classes.map(item=>item.className);setAssignedClasses(classNames);setInternalMessages(staff);setParentMessages(parent.filter(message=>message.recipient==='Class teacher'&&classNames.includes(message.className)))}).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const instructions=internalMessages.filter(message=>message.senderRole==='Headteacher'&&['All staff','All teaching staff','Grade 7 teachers','Teachers'].includes(message.recipient));const openComposer=message=>{setReplyTo(message||null);setSubject(message?`Re: ${message.subject}`:'');setBody('');setComposerOpen(true)};const sendReply=async event=>{event.preventDefault();setSaving(true);try{const saved=await createInternalMessage({senderRole:'Teacher',recipient:'Headteacher',subject,body,replyToId:replyTo?.id||''});setInternalMessages(items=>[saved,...items]);setStatus('Your internal message has been sent to the Headteacher.');setComposerOpen(false);setReplyTo(null);setSubject('');setBody('')}catch(error){setStatus(error.message)}finally{setSaving(false)}};return <div className="office-page teacher-page teacher-message-page"><div className="office-page-heading"><div><p className="eyebrow">Teaching workspace · Parent communication</p><h2>Parent communication</h2><span>Messages relating only to your {assignedClasses.length ? 'assigned classes' : 'class assignments'}.</span></div><button onClick={()=>openComposer(null)}>Message Headteacher <ChevronRight size={16}/></button></div>{composerOpen&&<section className="panel teacher-reply-form"><div className="panel-heading"><div><h2>{replyTo?'Reply to Headteacher':'New internal message'}</h2><span>{replyTo?replyTo.subject:'Send a message directly to the Headteacher.'}</span></div><button onClick={()=>setComposerOpen(false)}>Close</button></div><form onSubmit={sendReply}><label>Subject<input value={subject} onChange={event=>setSubject(event.target.value)} maxLength="120" required/></label><label>Message<textarea value={body} onChange={event=>setBody(event.target.value)} maxLength="1000" placeholder="Write your reply or update…" required/></label><button type="submit" disabled={saving}>{saving?'Sending…':'Send internal message'} <ChevronRight size={17}/></button></form></section>}<div className="teacher-message-grid"><section className="panel parent-message-history"><div className="panel-heading"><div><h2>Headteacher messages</h2><span>{instructions.length} instruction{instructions.length===1?'':'s'} for you</span></div><button onClick={load}>Refresh</button></div>{instructions.length?instructions.map(message=><article key={message.id}><MessageSquare size={19}/><div><strong>{message.subject}</strong><small>From: {message.senderName} · {formatAdmissionCreatedAt(message.createdAt)}</small><p>{message.body}</p></div><button className="teacher-reply-button" onClick={()=>openComposer(message)}>Reply</button></article>):<div className="admissions-empty"><MessageSquare size={25}/><strong>No headteacher messages</strong><span>New staff instructions addressed to your teaching group will appear here.</span></div>}</section><section className="panel parent-message-history"><div className="panel-heading"><div><h2>Parent messages</h2><span>{parentMessages.length} message{parentMessages.length===1?'':'s'} for your classes</span></div><button onClick={load}>Refresh</button></div>{parentMessages.length?parentMessages.map(message=><article key={message.id}><Users size={19}/><div><strong>{message.subject}</strong><small>{message.guardianName} · {message.learnerName} · {message.className} · {formatAdmissionCreatedAt(message.createdAt)}</small><p>{message.body}</p></div><span>{message.status}</span></article>):<div className="admissions-empty"><Users size={25}/><strong>No parent messages</strong><span>Messages parents send to your assigned class will appear here.</span></div>}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}

function normaliseGuardianPhone(value) {
  return String(value || '').replace(/\D/g, '').replace(/^0(?=7\d{8}$)/, '254')
}

function MpesaTransactionCard({ transaction, learners, onReconcile, saving }) {
  const suggested = learners.find(learner => normaliseGuardianPhone(learner.guardianPhone) === normaliseGuardianPhone(transaction.senderPhone))
  const [admissionId, setAdmissionId] = useState(transaction.admissionId || suggested?.id || learners[0]?.id || '')
  if (transaction.status === 'Matched') return <article className="mpesa-transaction matched"><div><strong>{transaction.transactionCode}</strong><small>{transaction.senderPhone} · {formatAdmissionCreatedAt(transaction.receivedAt)}</small></div><div><b>KES {Number(transaction.amount).toLocaleString('en-KE')}</b><span>{transaction.learnerName} · {transaction.className}</span></div><em>Matched · {transaction.admissionNumber}</em></article>
  return <article className="mpesa-transaction"><div><strong>{transaction.transactionCode}</strong><small>{transaction.senderPhone} · {formatAdmissionCreatedAt(transaction.receivedAt)}</small>{transaction.source === 'Parent report' && <small className="match-suggestion">Reported by parent for {transaction.learnerName} · awaiting bursar verification</small>}</div><b>KES {Number(transaction.amount).toLocaleString('en-KE')}</b><form onSubmit={event => { event.preventDefault(); onReconcile(transaction.id, admissionId) }}><label>Match learner<select value={admissionId} onChange={event => setAdmissionId(event.target.value)}>{learners.map(learner => <option key={learner.id} value={learner.id}>{learner.learnerName} · {learner.admissionNumber}</option>)}</select></label>{suggested && <small className="match-suggestion">Suggested from guardian phone: {suggested.learnerName}</small>}<button type="submit" disabled={saving || !admissionId}>{saving ? 'Reconciling…' : 'Verify, match & issue receipt'}</button></form></article>
}

function MpesaReconciliationPage() {
  const receivingAccounts=['Equity Bank Meru · A/C 0140296813439','DTB Bank Meru · A/C 0259364001','Trans Nation SACCO · A/C 68260900048201','Dhabiti Sacco · A/C 491850206268','Transport · Trans Nation Paybill 507900 · A/C 9000425']
  const [transactions, setTransactions] = useState([])
  const [learners, setLearners] = useState([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState('')
  const [status, setStatus] = useState('')
  const load = () => {
    setLoading(true)
    return Promise.all([getMpesaTransactions(), getFinanceLearners()]).then(([payments, accounts]) => { setTransactions(payments); setLearners(accounts) }).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])
  const record = async event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSavingId('new')
    try {
      const transaction = await createMpesaTransaction({ transactionCode: String(form.get('transactionCode')).trim(), senderPhone: String(form.get('senderPhone')).trim(), amount: Number(form.get('amount')), receivedAccount: String(form.get('receivedAccount')) })
      setTransactions(items => [transaction, ...items])
      setStatus(`${transaction.transactionCode} is ready to be matched to a learner account.`)
      event.currentTarget.reset()
    } catch (error) { setStatus(error.message) } finally { setSavingId('') }
  }
  const reconcile = async (id, admissionId) => {
    setSavingId(id)
    try {
      const saved = await reconcileMpesaTransaction(id, { admissionId })
      setTransactions(items => items.map(item => item.id === id ? saved.transaction : item))
      setStatus(`${saved.transaction.transactionCode} matched to ${saved.transaction.learnerName}. Receipt ${saved.receipt.receiptNumber} was issued.`)
    } catch (error) { setStatus(error.message) } finally { setSavingId('') }
  }
  const awaiting = transactions.filter(transaction => transaction.status !== 'Matched')
  return <FinancePage title="M-Pesa reconciliation" action="Refresh matches"><div className="mpesa-reconciliation-layout"><section className="panel mpesa-capture"><div className="panel-heading"><h2>Record M-Pesa confirmation</h2><span>From bank statement or Daraja callback</span></div><form onSubmit={record}><label>M-Pesa transaction code<input name="transactionCode" placeholder="e.g. QHG2K6X9" required/></label><label>Sender M-Pesa number<input name="senderPhone" type="tel" placeholder="2547XXXXXXXX" required/></label><label>Receiving school account<select name="receivedAccount" defaultValue="" required><option value="" disabled>Select receiving account</option>{receivingAccounts.map(account=><option key={account}>{account}</option>)}</select></label><label>Amount received (KES)<input name="amount" type="number" min="1" placeholder="e.g. 5000" required/></label><button type="submit" disabled={savingId === 'new'}>{savingId === 'new' ? 'Saving confirmation…' : 'Add payment confirmation'} <ChevronRight size={17}/></button></form><p><LockKeyhole size={14}/> Never treat an STK request as paid. Reconcile only after the M-Pesa confirmation or callback is received.</p></section><section className="panel mpesa-match-list"><div className="panel-heading"><div><h2>Transactions awaiting match</h2><span>{loading ? 'Loading…' : `${awaiting.length} payment${awaiting.length === 1 ? '' : 's'} to review`}</span></div><button onClick={load}>Refresh</button></div>{awaiting.length ? awaiting.map(transaction => <MpesaTransactionCard key={transaction.id} transaction={transaction} learners={learners} onReconcile={reconcile} saving={savingId === transaction.id}/>) : !loading && <div className="admissions-empty"><ClipboardCheck size={25}/><strong>All M-Pesa payments are matched</strong><span>New confirmed transactions will appear here for learner matching.</span></div>}</section></div><section className="panel matched-payments"><div className="panel-heading"><h2>Reconciled M-Pesa payments</h2><span>{loading ? 'Loading…' : `${transactions.filter(transaction => transaction.status === 'Matched').length} matched`}</span></div>{transactions.filter(transaction => transaction.status === 'Matched').length ? transactions.filter(transaction => transaction.status === 'Matched').map(transaction => <div className="mpesa-transaction matched" key={transaction.id}><div><strong>{transaction.transactionCode}</strong><small>{transaction.learnerName} · {transaction.admissionNumber} · {transaction.className}</small></div><b>KES {Number(transaction.amount).toLocaleString('en-KE')}</b><em>Receipt issued</em></div>) : !loading && <div className="admissions-empty"><FileText size={25}/><strong>No reconciled payments yet</strong><span>Matching a confirmation creates the learner receipt automatically.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function BursarLearnerAccountsPage() {
  const [learners, setLearners] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const load = () => {
    setLoading(true)
    return getFinanceLearners().then(setLearners).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])
  const search = query.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  const accounts = learners.filter(learner => !search || [learner.learnerName, learner.admissionNumber, learner.className, learner.guardianName, learner.guardianPhone].some(value => String(value || '').toLowerCase().includes(search)))
  return <FinancePage title="Fee accounts" action="Create invoice"><section className="panel finance-learners-panel"><div className="panel-heading"><div><h2>Admission-linked learner accounts</h2><span>{loading ? 'Loading…' : `${accounts.length} learner account${accounts.length === 1 ? '' : 's'}`}</span></div><button onClick={load}>Refresh</button></div><label className="finance-search">Search learner, admission number, guardian or phone<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search school learner accounts"/></label>{accounts.length ? accounts.map(learner => <article className="finance-learner" key={learner.id}><span className="payment-avatar">{learner.learnerName.split(' ').map(name => name[0]).join('').slice(0, 2)}</span><div><strong>{learner.learnerName}</strong><small>{learner.admissionNumber} · {learner.className || learner.grade}</small><small>{learner.guardianName} · {learner.guardianPhone}</small></div><em>{learner.placementStatus}</em></article>) : !loading && <div className="admissions-empty"><Users size={25}/><strong>No learner accounts found</strong><span>Admissions will appear here automatically for finance processing.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function ManualPaymentsPage({ secretary = false }) {
  const [voteHeads,setVoteHeads]=useState([])
  const receivingAccounts=['School Cash','Equity Bank Meru · A/C 0140296813439','DTB Bank Meru · A/C 0259364001','Trans Nation SACCO · A/C 68260900048201','Dhabiti Sacco · A/C 491850206268','Transport · Trans Nation Paybill 507900 · A/C 9000425']
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Nairobi'}).format(new Date());const [learners,setLearners]=useState([]);const [receipts,setReceipts]=useState([]);const [query,setQuery]=useState('');const [selectedId,setSelectedId]=useState('');const [issued,setIssued]=useState(null);const [saving,setSaving]=useState(false);const [status,setStatus]=useState('');const [amount,setAmount]=useState('');const [allocations,setAllocations]=useState({});const [otherNote]=useState('');const [paymentDate,setPaymentDate]=useState(today);const [activePeriod,setActivePeriod]=useState({academicYear:String(new Date().getFullYear()),term:'Term 1'})
  const load=()=>Promise.all([getFinanceLearners(),getReceipts(),getReceiptVoteHeads(),getAcademicPeriod()]).then(([accounts,saved,heads,period])=>{setLearners(accounts);setReceipts(saved);setVoteHeads(heads);setActivePeriod(period)}).catch(error=>setStatus(error.message))
  useEffect(()=>{load()},[])
  useEffect(()=>{
    const accountSelect=document.querySelector('.vote-head-payment-form select[name="receivedAccount"]')
    if(accountSelect){ accountSelect.required=false; accountSelect.value='School Cash' }
    const paymentSelect=document.querySelector('.vote-head-payment-form select[name="paymentMethod"]')
    if(paymentSelect&&![...paymentSelect.options].some(option=>option.value==='Dhabiti Sacco')){
      const option=document.createElement('option');option.value='Dhabiti Sacco';option.textContent='Dhabiti Sacco';paymentSelect.add(option)
    }
    const cashOption=[...(paymentSelect?.options||[])].find(option=>option.value==='Cash')
    if(cashOption)cashOption.remove()
    if(paymentSelect?.value==='Cash')paymentSelect.value='Equity Bank'
  },[selectedId])
  const normalise=value=>String(value||'').replace(/\s+/g,'').toLowerCase();const matches=query.trim()?learners.filter(item=>[item.learnerName,item.admissionNumber,item.guardianPhone,item.guardianName].some(value=>normalise(value).includes(normalise(query)))).slice(0,8):[];const learner=learners.find(item=>item.id===selectedId);const choose=item=>{setSelectedId(item.id);setQuery(`${item.learnerName} · ${item.admissionNumber}`);setAmount('');setAllocations({});setStatus('')}
  const received=Number(amount||0);const outstandingBalance=Math.max(0,Number(learner?.finance?.balance||0));const creditAmount=Math.max(0,Math.round((received-outstandingBalance)*100)/100);const feePaymentAmount=Math.max(0,received-creditAmount);const arrearsDue=automaticArrearsDue(learner?.finance?.balance,learner?.finance?.currentPlanAmount);const arrearsApplied=Math.min(feePaymentAmount,arrearsDue);const manuallyAllocated=Object.values(allocations).reduce((sum,value)=>sum+Number(value||0),0);const remaining=Math.max(0,Math.round((received-creditAmount-arrearsApplied-manuallyAllocated)*100)/100)
  useEffect(()=>{const tuition=voteHeads.find(voteHead=>/bes|tuition/i.test(voteHead));if(!learner||!tuition)return;const available=Math.max(0,Math.round((feePaymentAmount-arrearsApplied)*100)/100);const value=available>0?String(available):'';setAllocations(current=>current[tuition]===value&&Object.keys(current).length===(value?1:0)?current:(value?{[tuition]:value}:{}))},[selectedId,amount,feePaymentAmount,arrearsApplied,voteHeads])
  useEffect(()=>{setStatus(current=>creditAmount>0?`Overpayment detected: KES ${creditAmount.toLocaleString('en-KE')} will be retained as learner credit for the next fee period.`:current.startsWith('Overpayment detected:')?'':current)},[creditAmount])
  const paymentMonth=Number(paymentDate.slice(5,7));const paymentPeriod={academicYear:paymentDate.slice(0,4),term:paymentMonth<=4?'Term 1':paymentMonth<=8?'Term 2':'Term 3'};const periodOrder=period=>Number(period.academicYear)*3+Number(String(period.term).match(/\d+/)?.[0]||1);const lateReported=periodOrder(paymentPeriod)<periodOrder(activePeriod)
  const submit=async event=>{event.preventDefault();if(!learner)return setStatus('Find and select the learner before confirming a payment.');if(remaining>0)return setStatus(`Allocate the remaining KES ${remaining.toLocaleString('en-KE')} to a vote head.`);if(manuallyAllocated>Math.max(0,feePaymentAmount-arrearsApplied))return setStatus('Vote-head allocations are greater than the learner fee amount available after arrears.');const form=new FormData(event.currentTarget);setSaving(true);try{const allocationRows=voteHeads.filter(voteHead=>Number(allocations[voteHead]||0)>0).map(voteHead=>({voteHead,amount:Number(allocations[voteHead])}));const receipt=await createReceipt({admissionId:learner.id,amount:received,allocations:allocationRows,paymentMethod:String(form.get('paymentMethod')),receivedAccount:String(form.get('receivedAccount')),paymentReference:String(form.get('paymentReference')).trim(),paymentDate,lateEntryReason:String(form.get('lateEntryReason')||'').trim()});setReceipts(items=>[receipt,...items]);setIssued(receipt);setStatus(`${receipt.receiptNumber} confirmed for ${receipt.learnerName}${receipt.creditAmount?` with KES ${Number(receipt.creditAmount).toLocaleString('en-KE')} carried forward as learner credit`:''}.`);event.currentTarget.reset();setPaymentDate(today);setAmount('');setAllocations({});await load()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  const openReceipt=async(receipt,download=false)=>{const page=download?null:window.open('','_blank');try{const response=await fetch(receiptPdfUrl(receipt.id,download),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The branded receipt could not be prepared.')}const blob=await response.blob();const url=URL.createObjectURL(blob);if(download){const link=document.createElement('a');link.href=url;link.download=`st_dorothy_receipt_${receipt.receiptNumber||receipt.id}.pdf`;document.body.appendChild(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000)}else if(page){page.location.href=url;setStatus('Print-ready receipt opened. Use the PDF print button or press Ctrl+P.')}else{URL.revokeObjectURL(url);setStatus('Allow pop-ups for this site, then choose Print again.')}}catch(error){if(page)page.close();setStatus(error.message)}}
  const actions=receipt=><div className="receipt-payment-actions"><button type="button" onClick={()=>openReceipt(receipt,true)} title="Download branded receipt">Download <FileText size={14}/></button><button type="button" onClick={()=>openReceipt(receipt,false)} title="Open print-ready receipt">Print <Printer size={14}/></button></div>
  const content=<><section className="panel manual-payment-panel"><div className="panel-heading"><div><h2>Confirm a school payment</h2><span>Only the balance above KES 20,800 is arrears. Clear that amount first, then allocate the remaining payment to vote heads.</span></div><button type="button" onClick={load}>Refresh</button></div><div className="manual-payment-search"><label>Find learner by name, admission number, or guardian phone<input value={query} onChange={event=>{setQuery(event.target.value);setSelectedId('');setAmount('');setAllocations({})}} placeholder="e.g. Allan Murithi, 2342, or 2547…" autoComplete="off"/></label>{query&&!learner&&<div className="statement-matches">{matches.length?matches.map(item=><button type="button" key={item.id} onClick={()=>choose(item)}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · {item.className||item.grade} · {item.guardianPhone||'No guardian phone'}</span><b>Balance {item.finance.balance===null?'Pending fee plan':`KES ${Number(item.finance.balance||0).toLocaleString('en-KE')}`}</b></button>):<p>No learner matches that search.</p>}</div>}</div>{learner&&<><div className="manual-payment-learner"><div><strong>{learner.learnerName}</strong><span>{learner.admissionNumber} · {learner.className||learner.grade}</span></div><div><small>{learner.finance.importedBalance?'Historical arrears':'Current balance'}</small><b>{learner.finance.balance===null?'Fee plan pending':`KES ${Number(learner.finance.balance||0).toLocaleString('en-KE')}`}</b></div><button type="button" onClick={()=>{setSelectedId('');setQuery('');setAmount('');setAllocations({})}}>Change learner</button></div><form className="manual-payment-form vote-head-payment-form" onSubmit={submit}><label>Payment date<input name="paymentDate" type="date" value={paymentDate} max={today} onChange={event=>setPaymentDate(event.target.value)} required/><small>Use the date the school actually received the money.</small></label>{lateReported&&<label className="late-payment-reason"><span>Late-reported payment · {paymentPeriod.term} {paymentPeriod.academicYear}</span><input name="lateEntryReason" maxLength="200" placeholder="Why is this earlier payment being recorded now?" required/></label>}<label>Payment channel<select name="paymentMethod" defaultValue="Equity Bank"><option>Equity Bank</option><option>DTB Bank</option><option>Trans Nation SACCO</option><option>Cash</option></select></label><label>Received into school account<select name="receivedAccount" defaultValue="" required><option value="" disabled>Select receiving account</option>{receivingAccounts.map(account=><option key={account}>{account}</option>)}</select></label><label>Amount confirmed (KES)<input name="amount" type="number" min="1" step="1" value={amount} onChange={event=>setAmount(event.target.value)} placeholder="e.g. 5000" required/></label><label>Payment reference<input name="paymentReference" maxLength="80" placeholder="e.g. QHG2K6X9 or deposit slip" required/></label><section className="vote-head-allocation"><header><div><strong>Payment allocation</strong><span>Only the balance above KES 20,800 goes to arrears automatically. Allocate the remaining payment to vote heads.</span></div><b>KES {received.toLocaleString('en-KE')}</b></header>{arrearsApplied>0&&<div className="automatic-arrears"><span><LockKeyhole size={15}/> Arrears — automatic first allocation</span><strong>KES {arrearsApplied.toLocaleString('en-KE')}</strong></div>}<div className="vote-head-grid">{voteHeads.map(voteHead=><label key={voteHead}><span>{voteHead}</span><input type="number" min="0" max={Math.max(0,received-arrearsApplied)} step="1" value={allocations[voteHead]||''} onChange={event=>setAllocations(current=>({...current,[voteHead]:event.target.value}))} placeholder="0" disabled={!received||remaining===0&&Number(allocations[voteHead]||0)===0}/></label>)}</div>{Number(allocations['Other approved charge']||0)>0&&<label className="other-charge-note">Explain other approved charge<input value={otherNote} onChange={event=>setOtherNote(event.target.value)} maxLength="100" required/></label>}<footer><span>Still to allocate</span><strong className={remaining===0?'complete':''}>KES {remaining.toLocaleString('en-KE')}</strong></footer></section><button type="submit" disabled={saving||!received||remaining!==0}>{saving?'Confirming payment…':'Confirm payment & issue receipt'} <ChevronRight size={17}/></button></form><p className="manual-payment-note"><LockKeyhole size={15}/> Receipt numbers are generated automatically. Payment references are checked for duplicates and every allocation is retained in the finance audit record.</p>{issued&&<section className="payment-receipt-ready"><div><small>Payment confirmed</small><strong>{issued.receiptNumber}</strong><span>{issued.learnerName} · KES {Number(issued.amount).toLocaleString('en-KE')}</span></div>{actions(issued)}</section>}</>}</section><section className="panel full-panel payment-table"><div className="panel-heading"><div><h2>Confirmed payments</h2><span>Only saved, verified school payment notifications appear here. Download or reprint any receipt.</span></div></div>{receipts.length?<OfficeTable headers={['Date','Learner','Channel','Reference','Vote heads','Amount','Receipt']} rows={receipts.slice(0,12).map(item=>[item.paymentDate||String(item.issuedAt||'').slice(0,10),`${item.learnerName} · ${item.admissionNumber}`,item.paymentMethod,item.paymentReference,(item.allocations||[]).map(allocation=>allocation.voteHead).join(', ')||'School fees',`KES ${Number(item.amount||0).toLocaleString('en-KE')}`,actions(item)])}/>:<div className="admissions-empty"><ClipboardCheck size={25}/><strong>No confirmed payments yet</strong><span>Confirm the first verified school payment to update a learner balance.</span></div>}</section></>
  if(secretary)return <div className="office-page finance-page manual-payment-office"><div className="office-page-heading"><div><p className="eyebrow">School office · confirmed payments</p><h2>Payment updates</h2><span>Confirm an individual learner payment from an official school notification. Online integrations can be enabled later.</span></div></div>{content}{status&&<button className={`parent-toast${status.startsWith('Overpayment detected:')?' payment-warning':''}`} onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
  return <FinancePage title="Payments & receipts" action="Refresh payments" onAction={load}>{content}{status&&<button className={`parent-toast${status.startsWith('Overpayment detected:')?' payment-warning':''}`} onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function ManualPaymentsPageLegacy({ secretary = false }) {
  const [learners, setLearners] = useState([]); const [receipts, setReceipts] = useState([]); const [query, setQuery] = useState(''); const [selectedId, setSelectedId] = useState(''); const [issued, setIssued] = useState(null); const [saving, setSaving] = useState(false); const [status, setStatus] = useState('')
  const load = () => Promise.all([getFinanceLearners(), getReceipts()]).then(([accounts, saved]) => { setLearners(accounts); setReceipts(saved) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const normalise = value => String(value || '').replace(/\s+/g, '').toLowerCase()
  const matches = query.trim() ? learners.filter(item => [item.learnerName, item.admissionNumber, item.guardianPhone, item.guardianName].some(value => normalise(value).includes(normalise(query)))).slice(0, 8) : []
  const learner = learners.find(item => item.id === selectedId)
  const choose = item => { setSelectedId(item.id); setQuery(`${item.learnerName} · ${item.admissionNumber}`); setStatus('') }
  const submit = async event => { event.preventDefault(); if (!learner) return setStatus('Find and select the learner before confirming a payment.'); const form = new FormData(event.currentTarget); setSaving(true); try { const receipt = await createReceipt({ admissionId: learner.id, amount: Number(form.get('amount')), paymentMethod: String(form.get('paymentMethod')), paymentReference: String(form.get('paymentReference')).trim(), paymentDate: String(form.get('paymentDate')) }); setReceipts(items => [receipt, ...items]); setIssued(receipt); setStatus(`${receipt.receiptNumber} confirmed for ${receipt.learnerName}. The learner balance and fee statement have been updated.`); event.currentTarget.reset(); await load() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const content = <><section className="panel manual-payment-panel"><div className="panel-heading"><div><h2>Confirm a school payment</h2><span>Record only a payment verified from the school’s bank, SACCO, M-Pesa, or cash notification.</span></div><button type="button" onClick={load}>Refresh</button></div><div className="manual-payment-search"><label>Find learner by name, admission number, or guardian phone<input value={query} onChange={event => { setQuery(event.target.value); setSelectedId('') }} placeholder="e.g. Allan Murithi, 2342, or 2547…" autoComplete="off"/></label>{query && !learner && <div className="statement-matches">{matches.length ? matches.map(item => <button type="button" key={item.id} onClick={() => choose(item)}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · {item.className || item.grade} · {item.guardianPhone || 'No guardian phone'}</span><b>Balance {item.finance.balance === null ? 'Pending fee plan' : `KES ${Number(item.finance.balance || 0).toLocaleString('en-KE')}`}</b></button>) : <p>No learner matches that search.</p>}</div>}</div>{learner && <><div className="manual-payment-learner"><div><strong>{learner.learnerName}</strong><span>{learner.admissionNumber} · {learner.className || learner.grade}</span></div><div><small>Current balance</small><b>{learner.finance.balance === null ? 'Fee plan pending' : `KES ${Number(learner.finance.balance || 0).toLocaleString('en-KE')}`}</b></div><button type="button" onClick={() => { setSelectedId(''); setQuery('') }}>Change learner</button></div><form className="manual-payment-form" onSubmit={submit}><label>Notification date<input name="paymentDate" type="date" defaultValue={new Date().toISOString().slice(0, 10)} required/></label><label>Payment channel<select name="paymentMethod" defaultValue="M-Pesa"><option>M-Pesa</option><option>Equity Bank</option><option>DTB Bank</option><option>Trans Nation SACCO</option><option>Cash</option></select></label><label>Amount confirmed (KES)<input name="amount" type="number" min="1" step="1" placeholder="e.g. 5000" required/></label><label>Payment reference<input name="paymentReference" maxLength="80" placeholder="e.g. QHG2K6X9 or deposit slip" required/></label><button type="submit" disabled={saving}>{saving ? 'Confirming payment…' : 'Confirm payment & update balance'} <ChevronRight size={17}/></button></form><p className="manual-payment-note"><LockKeyhole size={15}/> The payment reference is checked against previously confirmed payments to prevent duplicate credits. Every confirmation is retained in the finance audit log.</p>{issued && <section className="payment-receipt-ready"><div><small>Payment confirmed</small><strong>{issued.receiptNumber}</strong><span>{issued.learnerName} · KES {Number(issued.amount).toLocaleString('en-KE')}</span></div><a href={receiptPdfUrl(issued.id)} target="_blank" rel="noreferrer">Open branded receipt <FileText size={16}/></a></section>}</>}</section><section className="panel full-panel payment-table"><div className="panel-heading"><div><h2>Confirmed payments</h2><span>Only saved, verified school payment notifications appear here.</span></div></div>{receipts.length ? <OfficeTable headers={['Date', 'Learner', 'Channel', 'Reference', 'Amount']} rows={receipts.slice(0, 12).map(item => [item.paymentDate || String(item.issuedAt || '').slice(0, 10), `${item.learnerName} · ${item.admissionNumber}`, item.paymentMethod, item.paymentReference, `KES ${Number(item.amount || 0).toLocaleString('en-KE')}`])}/> : <div className="admissions-empty"><ClipboardCheck size={25}/><strong>No confirmed payments yet</strong><span>Confirm the first verified school payment to update a learner balance.</span></div>}</section></>
  if (secretary) return <div className="office-page finance-page manual-payment-office"><div className="office-page-heading"><div><p className="eyebrow">School office · confirmed payments</p><h2>Payment updates</h2><span>Confirm an individual learner payment from an official school notification. Online integrations can be enabled later.</span></div></div>{content}{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
  return <FinancePage title="Payments & receipts" action="Refresh payments">{content}{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function BursarReceiptsPage() {
  const [learners, setLearners] = useState([])
  const [receipts, setReceipts] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [issued, setIssued] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const load = () => {
    setLoading(true)
    return Promise.all([getFinanceLearners(), getReceipts()]).then(([accounts, savedReceipts]) => { setLearners(accounts); setReceipts(savedReceipts); setSelectedId(current => accounts.some(account => account.id === current) ? current : accounts[0]?.id || '') }).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])
  const selectedLearner = learners.find(learner => learner.id === selectedId)
  const submit = async event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setSaving(true)
    try {
      const receipt = await createReceipt({ admissionId: selectedId, amount: Number(form.get('amount')), paymentMethod: String(form.get('paymentMethod')), paymentReference: String(form.get('paymentReference')).trim() })
      setReceipts(items => [receipt, ...items])
      setIssued(receipt)
      setStatus(`Receipt ${receipt.receiptNumber} has been issued and saved.`)
      event.currentTarget.reset()
    } catch (error) { setStatus(error.message) } finally { setSaving(false) }
  }
  const receipt = issued || receipts[0]
  return <FinancePage title="Receipts" action="Issue receipt"><div className="receipt-layout"><section className="panel receipt-form"><div className="panel-heading"><h2>Issue payment receipt</h2><span>Admission-linked details</span></div>{learners.length ? <form onSubmit={submit}><label>Learner account<select value={selectedId} onChange={event => setSelectedId(event.target.value)}>{learners.map(learner => <option key={learner.id} value={learner.id}>{learner.learnerName} · {learner.admissionNumber}</option>)}</select></label>{selectedLearner && <div className="receipt-learner-summary"><strong>{selectedLearner.learnerName}</strong><span>{selectedLearner.admissionNumber} · {selectedLearner.className || selectedLearner.grade}</span><small>{selectedLearner.guardianName} · {selectedLearner.guardianPhone}</small></div>}<label>Amount received (KES)<input name="amount" type="number" min="1" placeholder="e.g. 5000" required/></label><label>Payment method<select name="paymentMethod" defaultValue="M-Pesa"><option>M-Pesa</option><option>Bank</option><option>Cash</option></select></label><label className="receipt-reference">Payment reference<input name="paymentReference" placeholder="e.g. M-Pesa confirmation code" required/></label><button type="submit" disabled={saving}>{saving ? 'Issuing receipt…' : 'Issue receipt'} <ChevronRight size={17}/></button></form> : !loading && <div className="admissions-empty"><Users size={25}/><strong>No learner accounts available</strong><span>Admissions will appear here automatically.</span></div>}</section><section className="panel official-receipt"><div className="panel-heading"><div><h2>Payment receipt</h2><span>{receipt ? receipt.receiptNumber : 'Issue a receipt to preview it'}</span></div>{receipt && <button onClick={() => window.print()}>Print receipt</button>}</div>{receipt ? <div className="receipt-paper"><header className="receipt-letterhead"><img src="/assets/st-dorothy-crest-refined.png" alt="St. Dorothy School Massimo crest"/><div><strong>ST. DOROTHY'S SCHOOL MASSIMO</strong><span>We lead by example</span><small>P.O. Box 36-60607, Mikinduri, Meru · +254 722 841 569 · stdorothysschoolmassimo@gmail.com</small></div><b>OFFICIAL PAYMENT RECEIPT<br/><small>{receipt.receiptNumber}</small></b></header><div><span>Received from</span><strong>{receipt.guardianName}</strong><small>{receipt.guardianPhone}</small></div><div><span>Learner</span><strong>{receipt.learnerName}</strong><small>{receipt.admissionNumber} · {receipt.className}</small></div><div><span>Amount received</span><strong>KES {Number(receipt.amount).toLocaleString('en-KE')}</strong></div><div><span>Payment</span><strong>{receipt.paymentMethod}</strong><small>{receipt.paymentReference}</small></div><div><span>Issued</span><strong>{formatAdmissionCreatedAt(receipt.issuedAt)}</strong></div><footer className="receipt-footer">Computer-generated receipt · Keep this receipt for school-fee verification.</footer></div> : <div className="admissions-empty"><FileText size={25}/><strong>No receipt selected</strong><span>Issue a receipt to generate its printable learner details.</span></div>}</section></div><section className="panel finance-receipt-history"><div className="panel-heading"><h2>Saved receipts</h2><span>{loading ? 'Loading…' : `${receipts.length} receipt${receipts.length === 1 ? '' : 's'}`}</span></div>{receipts.length ? <OfficeTable headers={['Receipt', 'Learner', 'Class', 'Amount', 'Issued']} rows={receipts.map(item => [item.receiptNumber, item.learnerName, item.className, `KES ${Number(item.amount).toLocaleString('en-KE')}`, formatAdmissionCreatedAt(item.issuedAt)])}/> : !loading && <div className="admissions-empty"><FileText size={25}/><strong>No saved receipts yet</strong><span>Issued receipts are retained here for the Bursar.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function FinanceReportsPage() {
  const [start, setStart] = useState('2026-01-01')
  const [end, setEnd] = useState('2026-12-31')
  const [report, setReport] = useState(null)
  const [selectedAccount, setSelectedAccount] = useState('All accounts')
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const load = (periodStart = start, periodEnd = end) => {
    setLoading(true)
    return getFinanceReport({ start: periodStart, end: periodEnd }).then(setReport).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])
  const submit = event => { event.preventDefault(); load() }
  const currency = amount => `KES ${Number(amount || 0).toLocaleString('en-KE')}`
  const download = () => {
    if (!report) return
    const base = ['localhost', '127.0.0.1'].includes(window.location.hostname) ? 'http://127.0.0.1:8787' : ''
    window.location.assign(`${base}/api/finance/report-workbook`)
  }
  const ledger = report?.accountLedger?.filter(item => selectedAccount === 'All accounts' || item.account === selectedAccount) || []
  return <div className="office-page finance-page finance-reports-page">
    <div className="office-page-heading"><div><p className="eyebrow">Restricted finance area</p><h2>Finance reports & account audit</h2><span>Review verified learner income, account expenses and the expected net movement for each school account.</span></div><button onClick={download} disabled={!report}>Download Excel report <ChevronRight size={16}/></button></div>
    <section className="panel report-period"><form onSubmit={submit}><label>From<input type="date" value={start} onChange={event => setStart(event.target.value)} required/></label><label>To<input type="date" value={end} onChange={event => setEnd(event.target.value)} required/></label><button type="submit" disabled={loading}>{loading ? 'Loading report…' : 'Run report'}</button></form><p><LockKeyhole size={14}/> Expected movement equals confirmed learner payments less recorded expenses. Historical receipts without an account remain clearly marked “Account not assigned”.</p></section>
    {report && <><div className="finance-report-metrics account-audit-metrics"><article><span>Confirmed collection</span><strong>{currency(report.totalCollected)}</strong><small>{report.receiptCount} issued receipt{report.receiptCount === 1 ? '' : 's'}</small></article><article><span>Recorded expenses</span><strong>{currency(report.totalExpenses)}</strong><small>{report.expenseCount} expense{report.expenseCount === 1 ? '' : 's'}</small></article><article><span>Expected net movement</span><strong>{currency(report.netMovement)}</strong><small>Collections less recorded expenses</small></article><article><span>Accounts tracked</span><strong>{report.accountSummaries.length}</strong><small>School accounts with audit positions</small></article></div>
    <section className="panel account-audit-summary"><div className="panel-heading"><div><h2>School account position</h2><span>Expected movement for {start} to {end}</span></div></div><div className="account-audit-cards">{report.accountSummaries.map(item => <article key={item.account} className={item.account === 'Account not assigned' ? 'unassigned' : ''}><header><strong>{item.account}</strong><small>{item.receiptCount} receipts · {item.expenseCount} expenses</small></header><dl><div><dt>Collected</dt><dd>{currency(item.collected)}</dd></div><div><dt>Expenses</dt><dd>{currency(item.expenses)}</dd></div><div><dt>Expected movement</dt><dd>{currency(item.netMovement)}</dd></div></dl></article>)}</div></section>
    <section className="panel account-ledger"><div className="panel-heading"><div><h2>Account transaction audit</h2><span>Income and expenses recorded during the selected period</span></div><label>Account<select value={selectedAccount} onChange={event => setSelectedAccount(event.target.value)}><option>All accounts</option>{report.accountSummaries.map(item => <option key={item.account}>{item.account}</option>)}</select></label></div>{ledger.length ? <OfficeTable headers={['Date','Account','Transaction','Learner / payee','Reference','Money in','Money out']} rows={ledger.map(item => [item.date,item.account,item.type,item.party,item.reference,item.moneyIn ? currency(item.moneyIn) : '—',item.moneyOut ? currency(item.moneyOut) : '—'])}/> : <div className="admissions-empty"><FileText size={25}/><strong>No account transactions</strong><span>No recorded income or expenses match this account and reporting period.</span></div>}</section>
    <div className="finance-report-grid"><section className="panel report-methods"><div className="panel-heading"><h2>Collection by payment channel</h2><span>Confirmed receipts only</span></div>{report.byMethod.map(item => <div className="report-method-row" key={item.method}><span>{item.method}</span><div><i style={{ width: `${report.totalCollected ? item.total / report.totalCollected * 100 : 0}%` }}/></div><strong>{currency(item.total)}</strong><small>{item.count} receipt{item.count === 1 ? '' : 's'}</small></div>)}</section><section className="panel report-classes"><div className="panel-heading"><h2>Collection by class</h2><span>Based on learner placement</span></div>{report.byClass.length ? report.byClass.map(item => <div className="report-class-row" key={item.className}><div><strong>{item.className}</strong><small>{item.count} receipt{item.count === 1 ? '' : 's'}</small></div><b>{currency(item.total)}</b></div>) : <div className="admissions-empty"><FileText size={25}/><strong>No collections in this period</strong><span>Confirmed receipts will be grouped by learner class here.</span></div>}</section></div></>}
    {status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}
  </div>
}

function FeeStatementsPage(){
  const [learners,setLearners]=useState([]); const [query,setQuery]=useState(''); const [selected,setSelected]=useState(null); const [downloading,setDownloading]=useState(false); const [status,setStatus]=useState('')
  useEffect(()=>{getFinanceLearners().then(setLearners).catch(error=>setStatus(error.message))},[])
  const normalise=value=>String(value||'').replace(/\s+/g,'').toLowerCase()
  const matches=learners.filter(item=>{const needle=normalise(query);return !needle||[item.admissionNumber,item.guardianPhone,item.learnerName,item.guardianName].some(value=>normalise(value).includes(needle))}).slice(0,8)
  const select=item=>{setSelected(item);setQuery(`${item.learnerName} · ${item.admissionNumber}`);setStatus('')}
  const openPdf=async()=>{if(!selected)return;const page=window.open('','_blank');setDownloading(true);try{const response=await fetch(feeStatementPdfUrl(selected.id),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The branded statement could not be prepared.')}const url=URL.createObjectURL(await response.blob());if(page)page.location.href=url;else setStatus('Allow pop-ups to open the statement in a separate print window.');setStatus('Branded PDF opened in a separate tab. Press Ctrl+P to print.')}catch(error){if(page)page.close();setStatus(error.message)}finally{setDownloading(false)}}
  return <FinancePage title="Fee statements"><section className="panel statement-panel"><div className="panel-heading"><div><h2>Individual learner statement</h2><span>Search by admission number, parent phone, learner, or guardian name.</span></div></div><label className="statement-search">Find learner <span><Search size={17}/><input value={query} onChange={event=>{setQuery(event.target.value);setSelected(null)}} placeholder="e.g. SD-2026-001 or 2547…" autoComplete="off"/></span></label>{query&&!selected&&<div className="statement-matches">{matches.length?matches.map(item=><button type="button" key={item.id} onClick={()=>select(item)}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · {item.className} · {item.guardianPhone}</span><b>Balance {item.finance.balance===null?'Pending':`KES ${Number(item.finance.balance).toLocaleString('en-KE')}`}</b></button>):<p>No learner matches that admission number or parent phone.</p>}</div>}{selected&&<section className="statement-preview"><strong>{selected.learnerName}</strong><span>{selected.admissionNumber} · {selected.className} · {selected.guardianPhone}</span><b>Current balance: {selected.finance.balance===null?'Fee plan pending':`KES ${Number(selected.finance.balance).toLocaleString('en-KE')}`}</b><button onClick={openPdf} disabled={downloading}>{downloading?'Preparing branded PDF…':'Open branded PDF'} <FileText size={17}/></button></section>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function LegacyFeeStatementsPage(){
  const [learners,setLearners]=useState([]); const [query,setQuery]=useState(''); const [selected,setSelected]=useState(null); const [statement,setStatement]=useState(null); const [status,setStatus]=useState(''); const [loading,setLoading]=useState(false)
  useEffect(()=>{getFinanceLearners().then(setLearners).catch(error=>setStatus(error.message))},[])
  const normalise=value=>String(value||'').replace(/\s+/g,'').toLowerCase()
  const matches=learners.filter(item=>{const needle=normalise(query); return !needle || [item.admissionNumber,item.guardianPhone,item.learnerName,item.guardianName].some(value=>normalise(value).includes(needle))}).slice(0,8)
  const currency=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`
  const selectLearner=item=>{setSelected(item);setQuery(`${item.learnerName} · ${item.admissionNumber}`);setStatement(null);setStatus('')}
  const load=async()=>{if(!selected)return;setLoading(true);setStatus('');try{setStatement(await getFeeStatement(selected.id))}catch(error){setStatus(error.message)}finally{setLoading(false)}}
  const print=()=>{if(!statement)return; const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); const currency=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`; const rows=statement.receipts.map(item=>`<tr><td>${escape(item.issuedAt.slice(0,10))}</td><td>${escape(item.receiptNumber)}</td><td>${escape(item.paymentMethod)}</td><td>${currency(item.amount)}</td></tr>`).join('')||'<tr><td colspan="4">No confirmed payments recorded.</td></tr>'; const page=window.open('','_blank'); if(!page){setStatus('Allow pop-ups to print the statement.');return}; page.document.write(`<html><head><title>Fee statement - ${escape(statement.learner.admissionNumber)}</title><style>body{font-family:Arial;margin:34px;color:#173662}header{border-bottom:3px solid #173662;padding-bottom:13px}h1{margin:0;font-size:23px}small{color:#536b84}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0}.box{background:#f3f7fb;padding:11px}table{width:100%;border-collapse:collapse;margin-top:20px}th{background:#1d5eaa;color:#fff}th,td{padding:9px;border:1px solid #d6e0eb;text-align:left}.balance{font-size:22px;color:#9a3434;font-weight:bold}footer{margin-top:25px;font-size:11px;color:#536b84}</style></head><body><header><h1>ST. DOROTHY'S SCHOOL MASSIMO</h1><small>P.O. Box 36-60607, Mikinduri, Meru, Kenya · +254 722 841 569 · stdorothysschoolmassimo@gmail.com</small><h2>Fee Statement</h2><small>${escape(statement.statementNumber)} · Generated ${new Date(statement.generatedAt).toLocaleString('en-KE')}</small></header><section class="grid"><div class="box"><b>Learner</b><br>${escape(statement.learner.learnerName)}<br>${escape(statement.learner.admissionNumber)} · ${escape(statement.learner.className)}</div><div class="box"><b>Parent / Guardian</b><br>${escape(statement.learner.guardianName)}<br>${escape(statement.learner.guardianPhone)}</div></section><section class="grid"><div class="box">Fee due: <b>${statement.finance.feeDue===null?'Fee plan pending':currency(statement.finance.feeDue)}</b><br>Paid: <b>${currency(statement.finance.totalPaid)}</b></div><div class="box">Outstanding balance:<div class="balance">${statement.finance.balance===null?'Pending':currency(statement.finance.balance)}</div></div></section><table><thead><tr><th>Date</th><th>Receipt</th><th>Method</th><th>Amount</th></tr></thead><tbody>${rows}</tbody></table><footer>This is a computer-generated school fee statement. Please present it to the bursar with any payment query.</footer><script>window.print()</script></body></html>`);page.document.close()}
  return <FinancePage title="Fee statements" action="Prepare statement"><section className="panel statement-panel"><div className="panel-heading"><div><h2>Print learner fee statement</h2><span>Search by admission number, parent phone, learner, or guardian name.</span></div></div><label className="statement-search">Find learner <span><Search size={17}/><input value={query} onChange={event=>{setQuery(event.target.value);setSelected(null);setStatement(null)}} placeholder="e.g. SD-2026-001 or 2547…" autoComplete="off"/></span></label>{query&&!selected&&<div className="statement-matches">{matches.length?matches.map(item=><button type="button" key={item.id} onClick={()=>selectLearner(item)}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · {item.className} · {item.guardianPhone}</span><b>Balance {item.finance.balance===null?'Pending':currency(item.finance.balance)}</b></button>):<p>No learner matches that admission number or parent phone.</p>}</div>}{selected&&<section className="statement-preview"><strong>{selected.learnerName}</strong><span>{selected.admissionNumber} · {selected.className} · {selected.guardianPhone}</span><b>Current balance: {selected.finance.balance===null?'Fee plan pending':currency(selected.finance.balance)}</b><button onClick={load} disabled={loading}>{loading?'Preparing…':'Prepare statement'} <ChevronRight size={17}/></button></section>}{statement&&<section className="statement-ready"><span>Statement {statement.statementNumber} is ready.</span><button onClick={print}>Print or save as PDF <FileText size={16}/></button></section>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function FeeStatementsBulkDownload(){
  const [learners,setLearners]=useState([]); const [className,setClassName]=useState(''); const [downloading,setDownloading]=useState(false); const [status,setStatus]=useState('')
  useEffect(()=>{getFinanceLearners().then(setLearners).catch(error=>setStatus(error.message))},[])
  const classes=[...new Set(learners.map(item=>item.className||item.grade).filter(Boolean))].sort()
  const download=async()=>{setDownloading(true);try{const response=await fetch(feeStatementsBulkUrl(className),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The statement pack could not be prepared.')}const file=await response.blob();const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download='st_dorothy_fee_statements.zip';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);setStatus('Private PDF statement pack downloaded, with the bursar delivery register included.')}catch(error){setStatus(error.message)}finally{setDownloading(false)}}
  return <section className="panel statements-bulk"><div><FileText size={27}/><div><h2>Bulk private statements</h2><p>Choose a grade or class. The ZIP contains one PDF per learner with an outstanding balance, plus an internal Excel delivery register.</p></div></div><label>Grade or class<select value={className} onChange={event=>setClassName(event.target.value)}><option value="">All grades/classes with balances</option>{classes.map(item=><option key={item} value={item}>{item}</option>)}</select></label><div className="statements-bulk-actions"><button onClick={download} disabled={downloading}>{downloading?'Preparing private PDFs…':'Download statement ZIP'} <FileText size={16}/></button></div>{status&&<p className="statement-bulk-status"><ClipboardCheck size={16}/>{status}</p>}</section>
}

async function downloadFinanceWorkbook(className,report,fileName,filters={}){const response=await fetch(financeOperationsWorkbookUrl(className,report,filters),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The Excel report could not be prepared.')}const file=await response.blob();const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download=fileName;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url)}
function DefaultersPage(){
  const [items,setItems]=useState([]);const [status,setStatus]=useState('');const [className,setClassName]=useState('');const [paymentFilter,setPaymentFilter]=useState('all');const [minimumBalance,setMinimumBalance]=useState(0);const [sortBy,setSortBy]=useState('balance-desc')
  const load=()=>getDefaulters().then(setItems).catch(error=>setStatus(error.message));useEffect(()=>{load()},[])
  const classes=[...new Set(items.map(item=>item.className).filter(Boolean))].sort();const scoped=items.filter(item=>!className||item.className===className);const attempted=scoped.filter(item=>Number(item.finance.totalPaid||0)>0).length;const notAttempted=scoped.length-attempted;const highBalance=scoped.filter(item=>Number(item.finance.balance||0)>=15000).length
  const shown=scoped.filter(item=>paymentFilter==='all'||(paymentFilter==='attempted'?Number(item.finance.totalPaid||0)>0:Number(item.finance.totalPaid||0)===0)).filter(item=>Number(item.finance.balance||0)>=Number(minimumBalance||0)).sort((a,b)=>sortBy==='balance-asc'?Number(a.finance.balance)-Number(b.finance.balance):sortBy==='paid-desc'?Number(b.finance.totalPaid||0)-Number(a.finance.totalPaid||0)||Number(b.finance.balance)-Number(a.finance.balance):sortBy==='name'?a.learnerName.localeCompare(b.learnerName):Number(b.finance.balance)-Number(a.finance.balance))
  const exportFilters={paymentFilter,minimumBalance:String(minimumBalance),sortBy};const total=shown.reduce((sum,item)=>sum+Number(item.finance.balance||0),0);const download=async()=>{try{await downloadFinanceWorkbook(className,'defaulters','st_dorothy_filtered_defaulters.xlsx',exportFilters);setStatus(`Downloaded ${shown.length} filtered learner${shown.length===1?'':'s'} in the current order.`)}catch(error){setStatus(error.message)}};const preview=()=>{const previewWindow=window.open(defaulterListPdfUrl(className,exportFilters),'_blank');if(!previewWindow)return setStatus('Your browser blocked the preview window. Allow pop-ups for this site, then try again.');setStatus(`Opening a print-ready register with ${shown.length} filtered learner${shown.length===1?'':'s'}.`)}
  return <FinancePage title="Defaulter dashboard" action="Refresh" onAction={load}><section className="panel class-list-download defaulter-register-tools"><div><FileText size={28}/><div><h3>Official defaulter register</h3><p>Review the entire school or one class. Rank balances, identify families that have attempted payment, and isolate high-risk accounts for follow-up.</p></div></div><div className="class-list-actions"><label>School scope<select value={className} onChange={e=>setClassName(e.target.value)}><option value="">Entire school</option>{classes.map(item=><option key={item}>{item}</option>)}</select></label><div className="class-list-button-group"><button type="button" className="class-list-preview" onClick={preview}>Preview & print <Printer size={17}/></button><button type="button" onClick={download}>Download Excel <FileText size={17}/></button></div></div><small>PDF and Excel follow the selected school/class scope. The analysis filters below update the live list.</small></section><section className="defaulter-summary"><button className={paymentFilter==='all'&&!minimumBalance?'active':''} onClick={()=>{setPaymentFilter('all');setMinimumBalance(0)}}><span>Outstanding accounts</span><strong>{scoped.length}</strong></button><button className={paymentFilter==='attempted'&&!minimumBalance?'active':''} onClick={()=>{setPaymentFilter('attempted');setMinimumBalance(0)}}><span>Payment attempted</span><strong>{attempted}</strong></button><button className={paymentFilter==='none'?'active':''} onClick={()=>{setPaymentFilter('none');setMinimumBalance(0)}}><span>No payment attempt</span><strong>{notAttempted}</strong></button><button className={paymentFilter==='attempted'&&Number(minimumBalance)===15000?'active':''} onClick={()=>{setPaymentFilter('attempted');setMinimumBalance(15000);setSortBy('balance-desc')}}><span>Attempted · KES 15,000+</span><strong>{scoped.filter(item=>Number(item.finance.totalPaid||0)>0&&Number(item.finance.balance||0)>=15000).length}</strong></button><button className={paymentFilter==='all'&&Number(minimumBalance)===15000?'active':''} onClick={()=>{setPaymentFilter('all');setMinimumBalance(15000);setSortBy('balance-desc')}}><span>All KES 15,000+</span><strong>{highBalance}</strong></button></section><section className="panel defaulter-filter-panel"><label>Payment effort<select value={paymentFilter} onChange={event=>setPaymentFilter(event.target.value)}><option value="all">All learners</option><option value="attempted">Payment attempted</option><option value="none">No payment attempted</option></select></label><label>Minimum balance<select value={minimumBalance} onChange={event=>setMinimumBalance(Number(event.target.value))}><option value="0">Any outstanding balance</option><option value="10000">KES 10,000 and above</option><option value="15000">KES 15,000 and above</option><option value="20000">KES 20,000 and above</option></select></label><label>Sort list<select value={sortBy} onChange={event=>setSortBy(event.target.value)}><option value="balance-desc">Largest balance first</option><option value="balance-asc">Lowest balance first</option><option value="paid-desc">Most paid first</option><option value="name">Learner name A–Z</option></select></label><button type="button" onClick={()=>{setPaymentFilter('all');setMinimumBalance(0);setSortBy('balance-desc')}}>Reset filters</button></section><section className="panel full-panel"><div className="panel-heading"><div><h2>Outstanding fee balances</h2><span>{shown.length===1?'1 learner matches':`${shown.length} learners match`} · <strong>Total outstanding: KES {total.toLocaleString('en-KE')}</strong></span></div><span>{className||'Entire school'} · {sortBy==='balance-desc'?'Highest first':sortBy==='balance-asc'?'Lowest first':sortBy==='paid-desc'?'Most paid first':'A–Z'}</span></div>{shown.length?<OfficeTable headers={['Learner','Admission','Class','Guardian phone','Paid','Payment effort','Balance']} rows={shown.map(item=>[item.learnerName,item.admissionNumber,item.className,item.guardianPhone,`KES ${Number(item.finance.totalPaid||0).toLocaleString('en-KE')}`,Number(item.finance.totalPaid||0)>0?'Attempted':'Not attempted',`KES ${Number(item.finance.balance).toLocaleString('en-KE')}`])}/>:<div className="admissions-empty"><Search size={25}/><strong>No learners match these filters</strong><span>Reduce the minimum balance or reset the payment-effort filter.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}
function CashbookPage() {
  const [entries, setEntries] = useState([]);
  const [status, setStatus] = useState("");
  const [method, setMethod] = useState("Cash");
  const schoolAccounts = [
    "School Cash",
    "Equity Bank Meru · A/C 0140296813439",
    "DTB Bank Meru · A/C 0259364001",
    "Trans Nation SACCO · A/C 68260900048201",
    "Dhabiti Sacco · A/C 491850206268",
    "Transport · Trans Nation Paybill 507900 · A/C 9000425",
  ];
  const expenseCategories = [
    "Salaries",
    "Kitchen",
    "Drugs / Medical",
    "Electricity",
    "Repairs & Maintenance",
    "Fuel / Insurance",
    "School Activities",
    "Examinations",
    "Equipment Purchase",
    "Stationery",
    "Facilitation",
    "Remedials",
    "Education Day",
    "Chickens",
    "Farm",
    "Other",
  ];
  const load = () =>
    getCashbook()
      .then(setEntries)
      .catch((error) => setStatus(error.message));
  useEffect(() => {
    load();
  }, []);
  const save = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    try {
      await createCashbookEntry({ ...values, paymentMethod: method });
      form.reset();
      setMethod("Cash");
      setStatus("Expense recorded and added to the finance audit log.");
      load();
    } catch (error) {
      setStatus(error.message);
    }
  };
  const download = async () => {
    try {
      const response = await fetch(expensesWorkbookUrl(), {
        credentials: "include",
        headers: {
          "X-Portal-Role":
            window.sessionStorage.getItem("st_dorothy_portal_role") || "",
        },
      });
      if (!response.ok)
        throw new Error(
          "The Excel expenditure register could not be prepared.",
        );
      const file = await response.blob();
      const url = URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = url;
      link.download = "st_dorothy_expenditure_register.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setStatus("Branded expenditure register downloaded.");
    } catch (error) {
      setStatus(error.message);
    }
  };
  const preview = () => {
    const reportWindow = window.open(expensesPdfUrl(), "_blank");
    if (!reportWindow)
      return setStatus(
        "Your browser blocked the preview window. Allow pop-ups for this site, then try again.",
      );
    setStatus(
      "Opening the print-ready expenditure register in a new tab. Use its print icon, or press Ctrl+P.",
    );
  };
  const expenses = entries.filter((item) => item.type === "Cash out");
  return (
    <FinancePage title="Expenses" action="Record expense">
      <section className="panel class-list-download">
        <div>
          <FileText size={28} />
          <div>
            <h3>Official expenditure register</h3>
            <p>
              Record cash, bank-transfer and cheque expenses with the reference needed
              for reconciliation. Preview a branded PDF or download Excel when
              needed.
            </p>
          </div>
        </div>
        <div className="class-list-actions">
          <div className="class-list-button-group">
            <button
              type="button"
              className="class-list-preview"
              onClick={preview}
            >
              Preview & print <Printer size={17} />
            </button>
            <button type="button" onClick={download}>
              Download Excel <FileText size={17} />
            </button>
          </div>
        </div>
      </section>
      <section className="panel expense-entry-panel">
        <div className="panel-heading">
          <div>
            <h2>Record an expense</h2>
            <span>
              Every entry is logged with the user and time for audit purposes.
            </span>
          </div>
        </div>
        <form onSubmit={save}>
          <label>
            Date
            <input
              name="date"
              type="date"
              defaultValue={new Date().toISOString().slice(0, 10)}
              required
            />
          </label>
          <label>
            Payment method
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>Cash</option>
              <option>Bank transfer</option>
              <option>Cheque</option>
            </select>
          </label>
          <label>
            Paid from school account
            <select name="sourceAccount" defaultValue="School Cash" required>
              {schoolAccounts.map((account) => (
                <option key={account}>{account}</option>
              ))}
            </select>
          </label>
          <label>
            Expense category
            <select name="category" defaultValue="Salaries">
              {expenseCategories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
          <label>
            Payee / supplier
            <input
              name="payee"
              placeholder="Who received the payment?"
              required
            />
          </label>
          <label>
            Amount (KES)
            <input
              name="amount"
              type="number"
              min="1"
              placeholder="0"
              required
            />
          </label>
          <label className="expense-description">
            Description
            <input
              name="description"
              placeholder="What was paid for?"
              required
            />
          </label>
          {method === "Cash" && (
            <label>
              Cash voucher / receipt no.
              <input name="reference" placeholder="Optional reference" />
            </label>
          )}
          {method === "Bank transfer" && (
            <label>
              Bank transaction reference
              <input
                name="reference"
                placeholder="e.g. transfer or deposit reference"
                required
              />
            </label>
          )}
          {method === "Cheque" && (
            <>
              <label>
                Cheque bank
                <select name="bank" required>
                  <option value="">Select bank</option>
                  <option>Equity Bank Meru</option>
                  <option>DTB Bank Meru</option>
                  <option>Trans Nation SACCO</option>
                  <option>Other bank</option>
                </select>
              </label>
              <label>
                Cheque number
                <input name="chequeNumber" required />
              </label>
            </>
          )}
          <button>
            Save expense <ChevronRight size={17} />
          </button>
        </form>
      </section>
      <section className="panel full-panel">
        <div className="panel-heading">
          <div>
            <h2>Recorded expenses</h2>
            <span>
              {expenses.length} expense{expenses.length === 1 ? "" : "s"} ·
              total KES{" "}
              {expenses
                .reduce((sum, item) => sum + Number(item.amount || 0), 0)
                .toLocaleString("en-KE")}
            </span>
          </div>
          <button className="expense-register-refresh" onClick={load}>
            Refresh expenses <ChevronRight size={15} />
          </button>
        </div>
        <OfficeTable
          headers={[
            "Date",
            "Payee",
            "Category",
            "Method",
            "Paid from",
            "Reference",
            "Amount",
          ]}
          rows={expenses.map((item) => [
            item.date,
            item.payee || item.description,
            item.category || "Other",
            item.paymentMethod || "Cash",
            item.sourceAccount || "Not recorded",
            item.paymentMethod === "Cheque"
              ? `${item.bank || "—"} · ${item.chequeNumber || item.reference || "—"}`
              : item.mpesaReference || item.reference || "—",
            `KES ${Number(item.amount).toLocaleString("en-KE")}`,
          ])}
        />
      </section>
      {status && (
        <button className="parent-toast" onClick={() => setStatus("")}>
          <ClipboardCheck size={17} />
          <span>{status}</span>
          <b>×</b>
        </button>
      )}
    </FinancePage>
  );
}
function BankDepositsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const load = () =>
    getBankDeposits()
      .then(setItems)
      .catch((error) => setStatus(error.message));
  useEffect(() => {
    load();
  }, []);
  const save = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    try {
      await createBankDeposit(Object.fromEntries(f));
      form.reset();
      setStatus("Bank deposit recorded.");
      load();
    } catch (error) {
      setStatus(error.message);
    }
  };
  const download = async () => {
    try {
      await downloadFinanceWorkbook(
        "",
        "deposits",
        "st_dorothy_bank_deposits.xlsx",
      );
      setStatus("Bank deposits downloaded as a branded Excel workbook.");
    } catch (error) {
      setStatus(error.message);
    }
  };
  return (
    <FinancePage title="Bank deposits" action="Record deposit">
      <section className="panel class-list-download">
        <div>
          <FileText size={28} />
          <div>
            <h3>Download bank deposits</h3>
            <p>
              Export all recorded deposits, deposit slips and dates with school
              letterhead and logo.
            </p>
          </div>
        </div>
        <div className="class-list-actions">
          <button type="button" onClick={download}>
            Download Excel <FileText size={17} />
          </button>
        </div>
      </section>
      <section className="panel report-period bank-deposit-form">
        <form onSubmit={save}>
          <label>
            Deposit date
            <input
              name="depositDate"
              type="date"
              defaultValue={new Date().toISOString().slice(0, 10)}
              required
            />
          </label>
          <label>
            Bank
            <input name="bank" placeholder="e.g. Equity Bank" required />
          </label>
          <label>
            Deposit slip no.
            <input name="slipNumber" required />
          </label>
          <label>
            Amount (KES)
            <input name="amount" type="number" min="1" required />
          </label>
          <label>
            Notes
            <input name="notes" />
          </label>
          <button>Record deposit</button>
        </form>
      </section>
      <section className="panel full-panel">
        <OfficeTable
          headers={["Date", "Bank", "Deposit slip", "Amount", "Notes"]}
          rows={items.map((item) => [
            item.depositDate,
            item.bank,
            item.slipNumber,
            `KES ${Number(item.amount).toLocaleString("en-KE")}`,
            item.notes,
          ])}
        />
      </section>
      {status && (
        <button className="parent-toast" onClick={() => setStatus("")}>
          <ClipboardCheck size={17} />
          <span>{status}</span>
          <b>×</b>
        </button>
      )}
    </FinancePage>
  );
}

function BudgetCollectionPage() {
  const [rows, setRows] = useState([]);
  const [status, setStatus] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [term, setTerm] = useState("");
  const load = () =>
    getBudgetSummary()
      .then((result) => {
        setRows(result);
        const years = [
          ...new Set(
            result.map((row) => String(row.academicYear || "")).filter(Boolean),
          ),
        ].sort();
        setAcademicYear((current) => current || years.at(-1) || "");
      })
      .catch((error) => setStatus(error.message));
  useEffect(() => {
    load();
  }, []);
  const money = (value) => `KES ${Number(value || 0).toLocaleString("en-KE")}`;
  const years = [
    ...new Set(
      rows.map((row) => String(row.academicYear || "")).filter(Boolean),
    ),
  ].sort();
  const yearRows = rows.filter(
    (row) => !academicYear || String(row.academicYear) === academicYear,
  );
  const terms = [...new Set(yearRows.map((row) => row.term).filter(Boolean))];
  const scoped = yearRows.filter((row) => !term || row.term === term);
  const totals = scoped.reduce(
    (a, row) => ({
      gross: a.gross + row.grossExpected,
      sponsorship: a.sponsorship + Number(row.bursaryImpact || 0),
      collected: a.collected + row.collected,
      arrears: a.arrears + row.arrears,
      learners: a.learners + row.learnerCount,
    }),
    { gross: 0, sponsorship: 0, collected: 0, arrears: 0, learners: 0 },
  );
  const selectedPeriod = `${academicYear || "Selected year"}${term ? ` · ${term}` : ""}`;
  return (
    <FinancePage title="Budget vs collection" action="Refresh">
      <section className="panel report-period budget-period">
        <form onSubmit={(event) => event.preventDefault()}>
          <label>
            Academic year
            <select
              value={academicYear}
              onChange={(event) => {
                setAcademicYear(event.target.value);
                setTerm("");
              }}
            >
              {years.map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>
          </label>
          <label>
            Term
            <select
              value={term}
              onChange={(event) => setTerm(event.target.value)}
            >
              <option value="">All terms</option>
              {terms.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <p>
            <b>How this works:</b> fee plan × active learners = gross fees.
            School sponsorships reduce the family obligation, then confirmed payments reduce the outstanding balance.
          </p>
        </form>
      </section>
      <section className="panel finance-report-metrics">
        <article>
          <span>1 · Expected income</span>
          <strong>{money(totals.gross)}</strong>
          <small>
            {totals.learners} active learners · {selectedPeriod}
          </small>
        </article>
        <article>
          <span>2 · School sponsorships</span>
          <strong>{money(totals.sponsorship)}</strong>
          <small>Approved school support for the selected period</small>
        </article>
        <article>
          <span>3 · Confirmed payments</span>
          <strong>{money(totals.collected)}</strong>
          <small>Only verified receipts are included</small>
        </article>
        <article>
          <span>4 · Current outstanding</span>
          <strong>{money(totals.arrears)}</strong>
          <small>Balances currently due; includes imported balances</small>
        </article>
      </section>
      <section className="panel full-panel budget-breakdown">
        <div className="panel-heading">
          <div>
            <h2>Expected income by grade</h2>
            <span>
              Each row shows one learner group. Grades without active learners
              are hidden.
            </span>
          </div>
          <button onClick={load}>Refresh</button>
        </div>
        <div className="budget-flow">
          <span>Fee plan per learner</span>
          <ChevronRight size={16} />
          <span>× active learners</span>
          <ChevronRight size={16} />
          <b>Gross fees</b>
          <ChevronRight size={16} />
          <span>− sponsorships</span>
          <ChevronRight size={16} />
          <span>− confirmed payments</span>
          <ChevronRight size={16} />
          <b>Current outstanding</b>
        </div>
        {scoped.length ? (
          <div className="budget-table-wrap">
            <table className="budget-table">
              <thead>
                <tr>
                  <th>Grade & category</th>
                  <th>Active learners</th>
                  <th>Fee plan / learner</th>
                  <th>Gross fees</th>
                  <th>Sponsorships</th>
                  <th>Confirmed paid</th>
                  <th>Current outstanding</th>
                </tr>
              </thead>
              <tbody>
                {scoped.map((row) => (
                  <tr key={row.id}>
                    <td>
                      <strong>{row.grade}</strong>
                      <span
                        className={
                          row.residency === "Boarder"
                            ? "budget-category boarder"
                            : "budget-category"
                        }
                      >
                        {row.residency || "Day scholar"}
                      </span>
                    </td>
                    <td>{row.learnerCount}</td>
                    <td>{money(row.feePerLearner)}</td>
                    <td>
                      <b>{money(row.grossExpected)}</b>
                    </td>
                    <td>{money(row.bursaryImpact)}</td>
                    <td>{money(row.collected)}</td>
                    <td className="budget-arrears">{money(row.arrears)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>Total</td>
                  <td>{totals.learners}</td>
                  <td>—</td>
                  <td>{money(totals.gross)}</td>
                  <td>{money(totals.sponsorship)}</td>
                  <td>{money(totals.collected)}</td>
                  <td>{money(totals.arrears)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        ) : (
          <div className="admissions-empty">
            <FileText size={25} />
            <strong>No active placements in this period</strong>
            <span>
              Choose another term or place learners into active classes before
              reviewing the budget.
            </span>
          </div>
        )}
      </section>
      {status && (
        <button className="parent-toast" onClick={() => setStatus("")}>
          <ClipboardCheck size={17} />
          <span>{status}</span>
          <b>×</b>
        </button>
      )}
    </FinancePage>
  );
}
function BursaryAdjustmentsPage() {
  const [learners,setLearners]=useState([])
  const [adjustments,setAdjustments]=useState([])
  const [query,setQuery]=useState('')
  const [selectedId,setSelectedId]=useState('')
  const [standardAmount,setStandardAmount]=useState(2000)
  const [period,setPeriod]=useState('all')
  const [status,setStatus]=useState('')
  const [saving,setSaving]=useState(false)
  const load=()=>Promise.all([getFinanceLearners(),getFeeAdjustments(),getSponsorshipSettings()]).then(([items,records,settings])=>{setLearners(items);setAdjustments(records);setStandardAmount(Number(settings.standardAmount||2000))}).catch(error=>setStatus(error.message))
  useEffect(()=>{load()},[])
  const normalise=value=>String(value||'').replace(/\s+/g,'').toLowerCase()
  const money=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`
  const selected=learners.find(item=>item.id===selectedId)
  const matches=query.trim()?learners.filter(item=>[item.learnerName,item.admissionNumber,item.guardianPhone,item.className].some(value=>normalise(value).includes(normalise(query)))).slice(0,8):[]
  const choose=item=>{setSelectedId(item.id);setQuery(`${item.learnerName} · ${item.admissionNumber}`);setStatus('')}
  const submit=async event=>{event.preventDefault();if(!selected)return setStatus('Find and select a learner first.');const form=new FormData(event.currentTarget);setSaving(true);try{const saved=await createFeeAdjustment({admissionId:selected.id,reason:String(form.get('reason'))});setStatus(`${saved.learnerName} now has a continuing ${money(saved.amount)} sponsorship through Grade 9 unless it is reversed.`);setSelectedId('');setQuery('');event.currentTarget.reset();await load()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  const reverse=async item=>{const reason=window.prompt(`Reason for ending ${item.learnerName}'s continuing sponsorship:`);if(!reason?.trim())return;try{await reverseFeeAdjustment(item.id,reason.trim());setStatus(`Sponsorship for ${item.learnerName} ended and the fee balance recalculated.`);await load()}catch(error){setStatus(error.message)}}
  const download=async()=>{try{const response=await fetch(sponsorshipWorkbookUrl(),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok)throw new Error('The sponsorship register could not be prepared.');const blob=await response.blob();const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='st_dorothy_sponsorship_register.xlsx';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);setStatus('Sponsorship register downloaded.')}catch(error){setStatus(error.message)}}
  const active=adjustments.filter(item=>item.status!=='Reversed')
  const periods=[...new Set(adjustments.map(item=>`${item.term} ${item.academicYear}`))]
  const shown=period==='all'?adjustments:adjustments.filter(item=>`${item.term} ${item.academicYear}`===period)
  const gross=selected?.finance?.grossFeeDue
  const existing=Number(selected?.finance?.sponsorshipAmount||0)
  const familyDue=gross===null||gross===undefined?null:Math.max(0,Number(gross)-existing-standardAmount)
  return <FinancePage title="School sponsorships"><div className="sponsorship-summary"><article><Users size={20}/><span>Active sponsored learners</span><strong>{active.length}</strong><small>Continuing through Grade 9</small></article><article><GraduationCap size={20}/><span>Active sponsorship value</span><strong>{money(active.reduce((sum,item)=>sum+Number(item.amount||0),0))}</strong><small>Applied to every current fee period</small></article><article><ClipboardCheck size={20}/><span>Standard sponsorship</span><strong>{money(standardAmount)}</strong><small>Changed only by System Administration</small></article></div><section className="panel sponsorship-entry"><div className="panel-heading"><div><span className="sponsorship-heading-icon"><GraduationCap size={20}/></span><div><h2>Apply continuing learner sponsorship</h2><span>Once applied, sponsorship continues through Grade 9 unless it is ended.</span></div></div><div className="sponsorship-steps"><b className={selected?'done':'active'}>1</b><span>Select learner</span><i/><b className={selected?'active':''}>2</b><span>Review amount</span><i/><b>3</b><span>Apply</span></div></div><div className="sponsorship-search"><label>Find learner by name, admission number, class or guardian phone<div><Search size={19}/><input value={query} onChange={event=>{setQuery(event.target.value);setSelectedId('')}} placeholder="Start typing a learner name or admission number" autoComplete="off"/></div></label>{query&&!selected&&<div className="statement-matches">{matches.length?matches.map(item=><button type="button" key={item.id} onClick={()=>choose(item)}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · {item.className||item.grade}</span><b>Balance {item.finance.balance===null?'Pending fee plan':money(item.finance.balance)}</b></button>):<p>No learner matches that search.</p>}</div>}</div>{selected&&<><div className="sponsorship-selected"><div><strong>{selected.learnerName}</strong><span>{selected.admissionNumber} · {selected.className||selected.grade} · continuing to Grade 9</span></div><button type="button" onClick={()=>{setSelectedId('');setQuery('')}}>Change learner</button></div><div className="sponsorship-preview"><div><span>Gross fee plan</span><strong>{gross===null||gross===undefined?'Fee plan pending':money(gross)}</strong></div><ChevronRight size={18}/><div><span>Existing sponsorship</span><strong>{money(existing)}</strong></div><ChevronRight size={18}/><div className="highlight"><span>New sponsorship</span><strong>{money(standardAmount)}</strong></div><ChevronRight size={18}/><div className="result"><span>Family obligation</span><strong>{familyDue===null?'Fee plan pending':money(familyDue)}</strong></div></div><form onSubmit={submit}><label>Sponsorship amount (KES)<div className="sponsorship-fixed-amount">{money(standardAmount)}<LockKeyhole size={16}/></div><small className="sponsorship-fixed-note">Fixed by System Administration</small></label><label>Sponsorship reason<select name="reason" defaultValue="School-sponsored learner"><option>School-sponsored learner</option><option>Financial hardship</option><option>Staff-approved assistance</option><option>Other approved sponsorship</option></select></label><button disabled={saving}>{saving?'Applying sponsorship…':'Apply continuing sponsorship'} <ChevronRight size={16}/></button></form></>}</section><section className="panel full-panel sponsorship-register"><div className="panel-heading"><div><h2>Continuing sponsorship register</h2><span>{shown.length} record{shown.length===1?'':'s'} shown · active sponsorships persist through Grade 9</span></div><div className="sponsorship-register-actions"><select aria-label="Filter by starting period" value={period} onChange={event=>setPeriod(event.target.value)}><option value="all">All starting periods</option>{periods.map(item=><option key={item}>{item}</option>)}</select><button disabled={!adjustments.length} onClick={()=>window.print()}>Print <Printer size={15}/></button><button disabled={!adjustments.length} onClick={download}>Download Excel <FileText size={15}/></button></div></div>{shown.length?<OfficeTable headers={['Learner','Current class','Started','Amount','Reason','Status','Recorded by','Action']} rows={shown.map(item=>[item.learnerName+' · '+item.admissionNumber,learners.find(learner=>learner.id===item.admissionId)?.className||item.className,`${item.term} ${item.academicYear}`,money(item.amount),item.reason,item.status||'Active',item.createdBy,item.status==='Reversed'?<small key={item.id}>{item.reversalReason} · {item.reversedBy}</small>:<button key={item.id} className="account-remove" onClick={()=>reverse(item)}>End sponsorship</button>])}/>:<div className="sponsorship-empty"><span><GraduationCap size={31}/></span><strong>{adjustments.length?'No sponsorships started in this period':'No sponsorships recorded yet'}</strong><p>{adjustments.length?'Choose another starting period to view its records.':'Find a learner above to record the school’s first continuing sponsorship.'}</p>{!adjustments.length&&<button onClick={()=>document.querySelector('.sponsorship-search input')?.focus()}>Find a learner <ChevronRight size={15}/></button>}</div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function FinanceAuditPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const load = () =>
    getFinanceAudit()
      .then(setItems)
      .catch((error) => setStatus(error.message));
  useEffect(() => {
    load();
  }, []);
  return (
    <FinancePage title="Finance audit log" action="Refresh">
      <section className="panel full-panel">
        <div className="panel-heading">
          <div>
            <h2>Protected financial activity</h2>
            <span>
              Records who created, changed, reconciled, or later reverses a
              finance record.
            </span>
          </div>
          <button onClick={load}>Refresh</button>
        </div>
        {items.length ? (
          <OfficeTable
            headers={["Time", "Action", "Record", "Details", "By"]}
            rows={items.map((item) => [
              formatAdmissionCreatedAt(item.createdAt),
              item.action,
              item.recordType,
              item.detail,
              `${item.by} · ${item.role}`,
            ])}
          />
        ) : (
          <div className="admissions-empty">
            <ClipboardCheck size={25} />
            <strong>No finance actions logged yet</strong>
            <span>New financial entries will appear here automatically.</span>
          </div>
        )}
      </section>
      {status && <p>{status}</p>}
    </FinancePage>
  );
}
function SystemLogsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("");
  const load = () =>
    getSystemLogs()
      .then(setItems)
      .catch((error) => setStatus(error.message));
  useEffect(() => {
    load();
  }, []);
  return (
    <section className="system-logs-page">
      <section className="system-integration-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Protected activity history</p>
            <h2>System logs</h2>
            <span>
              Recent sign-ins, account changes, financial records, payments,
              expenses and SMS activity.
            </span>
          </div>
          <button onClick={load}>Refresh</button>
        </div>
        <div className="system-log-summary">
          <span>{items.length} recent events</span>
          <small>System Administrators only · newest first</small>
        </div>
      </section>
      <section className="panel full-panel system-log-table">
        {items.length ? (
          <OfficeTable
            headers={["Time", "Area", "Activity", "Details", "By"]}
            rows={items.map((item) => [
              formatAdmissionCreatedAt(item.createdAt),
              item.area,
              item.action,
              item.detail || "—",
              item.by || "System",
            ])}
          />
        ) : (
          <div className="admissions-empty">
            <ClipboardCheck size={25} />
            <strong>No activity logged yet</strong>
            <span>
              New account and finance activity will be recorded here
              automatically.
            </span>
          </div>
        )}
      </section>
      {status && (
        <button className="parent-toast" onClick={() => setStatus("")}>
          <ClipboardCheck size={17} />
          <span>{status}</span>
          <b>×</b>
        </button>
      )}
    </section>
  );
}
function BursarLiveDashboard({onOpenFeePlan}){const [data,setData]=useState({learners:[],defaulters:[],receipts:[],deposits:[],cashbook:[]});const [status,setStatus]=useState('');const [loading,setLoading]=useState(true);const load=()=>{setLoading(true);return Promise.all([getFinanceLearners(),getDefaulters(),getReceipts(),getBankDeposits(),getCashbook()]).then(([learners,defaulters,receipts,deposits,cashbook])=>setData({learners,defaulters,receipts,deposits,cashbook})).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))};useEffect(()=>{load()},[]);const money=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`;const collected=data.learners.reduce((sum,item)=>sum+Number(item.finance?.totalPaid||0),0);const outstanding=data.defaulters.reduce((sum,item)=>sum+Number(item.finance?.balance||0),0);const today=new Date().toISOString().slice(0,10);const receiptsToday=data.receipts.filter(item=>String(item.issuedAt||'').slice(0,10)===today);const deposits=data.deposits.reduce((sum,item)=>sum+Number(item.amount||0),0);const expenses=data.cashbook.filter(item=>item.type==='Cash out').reduce((sum,item)=>sum+Number(item.amount||0),0);const recent=data.receipts.slice().sort((a,b)=>String(b.issuedAt||'').localeCompare(String(a.issuedAt||''))).slice(0,5);return <><div className="metrics bursar-metrics"><Metric icon={FileText} label="Fees collected" value={loading?'…':money(collected)} detail={`${data.receipts.length} confirmed receipt${data.receipts.length===1?'':'s'}`} tone="green"/><Metric icon={Users} label="Outstanding balances" value={loading?'…':money(outstanding)} detail={`${data.defaulters.length} learner account${data.defaulters.length===1?'':'s'}`}/><Metric icon={ClipboardCheck} label="School accounts" value={loading?'…':new Set(data.receipts.map(item=>item.receivedAccount).filter(Boolean)).size} detail="Receiving accounts used by confirmed receipts" tone="purple"/><Metric icon={Clock3} label="Receipts issued today" value={loading?'…':receiptsToday.length} detail={receiptsToday.length?`Total ${money(receiptsToday.reduce((sum,item)=>sum+Number(item.amount||0),0))}`:'No receipts issued today'}/></div><BursarBalanceLookup onOpen={onOpenFeePlan}/><div className="finance-grid"><section className="panel collection"><div className="panel-heading"><h2>Live fee collection</h2><button onClick={load}>Refresh</button></div><div className="collection-amount"><strong>{money(collected)}</strong><span>confirmed collections recorded in the system</span></div><div className="collection-summary"><span>{data.learners.length} learner account{data.learners.length===1?'':'s'}</span><span>{money(outstanding)} outstanding</span></div></section><section className="panel action-list"><div className="panel-heading"><h2>Today’s finance position</h2><span>Live records</span></div><div className="task"><span>Bank deposits recorded</span><time>{money(deposits)}</time></div><div className="task"><span>Cashbook expenses</span><time>{money(expenses)}</time></div><div className="task"><span>Confirmed receipts recorded</span><time>{data.receipts.length}</time></div></section><section className="panel recent-payments"><div className="panel-heading"><h2>Recent payments</h2><span>{loading?'Loading…':`${recent.length} shown`}</span></div>{recent.length?recent.map(item=><div className="payment-row" key={item.id}><span className="payment-avatar">{String(item.learnerName||'?').split(' ').map(n=>n[0]).join('').slice(0,2)}</span><div><strong>{item.learnerName}</strong><small>{item.className} · {item.paymentMethod}</small></div><b>{money(item.amount)}</b></div>):!loading&&<div className="admissions-empty"><FileText size={25}/><strong>No confirmed payments yet</strong><span>Issued and verified school receipts will appear here.</span></div>}</section><section className="panel finance-notice"><div className="panel-heading"><h2>Restricted access</h2></div><LockKeyhole size={24}/><p>Finance data is visible only to authorised bursar and finance-administrator accounts. All payment changes are recorded in the audit log.</p></section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</>}
function BursarContent({ page, onNavigate }){
  const [stkStatus, setStkStatus] = useState('')
  if(page==='Dashboard') return <BursarLiveDashboard onOpenFeePlan={()=>onNavigate?.('Fee plan')}/>
  if(page==='Fee plan') return <BursarLearnerAccountsPage/>
  if(page==='Payments') return <ManualPaymentsPage/>
  if(page==='Receipts') return <BursarReceiptsPage/>
  if(page==='Finance reports') return <FinanceReportsPage/>
  return <><div className="metrics bursar-metrics"><Metric icon={FileText} label="Fees collected" value="KES 1.84M" detail="18% above target" tone="green"/><Metric icon={Users} label="Outstanding balances" value="KES 326K" detail="94 learner accounts"/><Metric icon={ClipboardCheck} label="Payments to reconcile" value="14" detail="M-Pesa confirmations pending" tone="purple"/><Metric icon={Clock3} label="Receipts issued today" value="38" detail="Last payment at 10:24 AM"/></div><div className="finance-grid"><section className="panel collection"><div className="panel-heading"><h2>Term collection progress</h2><span>Term 2 target</span></div><div className="collection-amount"><strong>KES 1.84M</strong><span>of KES 2.16M target</span></div><div className="collection-bar"><i/></div><div className="collection-summary"><span>85% collected</span><span>KES 320K remaining</span></div></section><section className="panel action-list"><div className="panel-heading"><h2>Finance priorities</h2><span>Today</span></div>{['Reconcile 14 M-Pesa payments','Review fee waiver requests','Send approved fee statements','Close daily cashbook'].map((item,index)=><div className="task" key={item}><button aria-label={`Complete ${item}`}/><span>{item}</span><time>{index<2?'Due today':'Before 5 PM'}</time></div>)}</section><section className="panel recent-payments"><div className="panel-heading"><h2>Recent payments</h2><a>View all <ChevronRight size={16}/></a></div>{[['Mary Wanjiku','Grade 7A','KES 12,000','M-Pesa'],['Peter Mwangi','Grade 4B','KES 8,500','M-Pesa'],['Jane Atieno','Grade 8A','KES 15,000','Bank']].map(([name,grade,amount,method])=><div className="payment-row" key={name}><span className="payment-avatar">{name.split(' ').map(n=>n[0]).join('')}</span><div><strong>{name}</strong><small>{grade} · {method}</small></div><b>{amount}</b></div>)}</section><section className="panel finance-notice"><div className="panel-heading"><h2>Restricted access</h2></div><LockKeyhole size={24}/><p>Finance data is visible only to authorised bursar and finance-administrator accounts. All payment changes are recorded in the audit log.</p></section></div></>
}

function BursarBalanceLookup({ onOpen, actionLabel = 'Open fee accounts' }) {
  const secretaryOnly=window.sessionStorage.getItem('st_dorothy_portal_role')==='secretary'; const [learners, setLearners] = useState([]); const [query, setQuery] = useState(''); const [submitted, setSubmitted] = useState(''); const [loading, setLoading] = useState(!secretaryOnly); const [error, setError] = useState('')
  const load = () => { setLoading(true); setError(''); return getFinanceLearners().then(setLearners).catch(error => setError(error.message)).finally(() => setLoading(false)) }
  useEffect(() => { if(!secretaryOnly)load() }, [])
  const search = submitted.replace(/\s+/g, '').toLowerCase()
  const matches = secretaryOnly?learners:(search ? learners.filter(item => [item.admissionNumber, item.guardianPhone, item.guardianName, item.learnerName].some(value => String(value || '').replace(/\s+/g, '').toLowerCase().includes(search))).slice(0, 3) : [])
  const currency = amount => `KES ${Number(amount || 0).toLocaleString('en-KE')}`
  const submit = async event => { event.preventDefault(); const value=query.trim(); if(!value)return; setSubmitted(value); if(secretaryOnly){setLoading(true);setError('');try{setLearners(await getSecretaryFeeLookup(value))}catch(error){setError(error.message)}finally{setLoading(false)}} }
  return <section className="panel dashboard-balance-lookup"><div className="panel-heading"><div><h2>Fee balance lookup</h2><span>Search by learner name, admission number or guardian phone</span></div><button onClick={onOpen}>{secretaryOnly?'Open learner records':actionLabel} <ChevronRight size={16}/></button></div><form onSubmit={submit}><label><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Learner name, admission no. or guardian phone"/></label><button type="submit" disabled={!query.trim() || loading}>Check balance</button></form>{loading ? <p>{secretaryOnly?'Searching learner balances…':'Loading learner accounts…'}</p> : error ? <p>{error}</p> : submitted && (matches.length ? <div>{matches.map(item => <article key={item.id}><div><strong>{item.learnerName}</strong><small>{item.admissionNumber} · {item.guardianPhone}</small></div><div><span>Balance</span><b>{item.finance.balance === null ? 'Fee plan pending' : currency(item.finance.balance)}</b></div></article>)}</div> : <p>No matching learner account. Check the learner name, admission number or guardian phone.</p>)}</section>
}
function SecretaryCalendarPage({ events, onAdd }){const [status,setStatus]=useState('');const submit=(event)=>{event.preventDefault();const form=new FormData(event.currentTarget);const title=String(form.get('title')||'').trim();const date=String(form.get('date')||'');const detail=String(form.get('detail')||'').trim();if(!title||!date||!detail)return;onAdd({id:`event-${Date.now()}`,title,date,detail});setStatus(`“${title}” has been added to the shared school calendar.`);event.currentTarget.reset()};return <div className="office-page calendar-editor"><div className="office-page-heading"><div><p className="eyebrow">School office</p><h2>School calendar</h2><span>Published events appear in the calendar for all logged-in portal roles.</span></div></div><div className="calendar-editor-grid"><section className="panel"><div className="panel-heading"><h2>Add calendar event</h2><span>Visible to all users</span></div><form onSubmit={submit}><label>Event title<input name="title" placeholder="e.g. Parents’ meeting" required/></label><label>Date<input name="date" type="date" defaultValue="2026-06-30" required/></label><label>Time and location<input name="detail" placeholder="e.g. 2:00 PM · School hall" required/></label><button type="submit">Publish to calendar <ChevronRight size={17}/></button></form></section><section className="panel calendar-event-list"><div className="panel-heading"><h2>Published events</h2><span>{events.length} events</span></div>{events.map(event=><div className="managed-notice" key={event.id}><CalendarDays size={19}/><div><strong>{event.title}</strong><small>{calendarDate(event.date)} · {event.detail}</small></div><span>Published</span></div>)}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function SecretarySmsPage(){const [audience,setAudience]=useState('all');const [message,setMessage]=useState('');const [status,setStatus]=useState('');const [history,setHistory]=useState([]);const recipients={all:612,grade1:68,grade7:72,grade9:54};const audienceLabels={all:'All parents and guardians',grade1:'Grade 1 parents and guardians',grade7:'Grade 7 parents and guardians',grade9:'Grade 9 parents and guardians'};const send=(event)=>{event.preventDefault();const text=message.trim();if(!text)return;const entry={id:Date.now(),audience:audienceLabels[audience],count:recipients[audience],text};setHistory(items=>[entry,...items]);setStatus(`SMS delivery request prepared for ${entry.count} recipients. No message is sent until the school’s approved SMS gateway is connected.`);setMessage('')};return <div className="office-page sms-page"><div className="office-page-heading"><div><p className="eyebrow">School office</p><h2>SMS to parents</h2><span>Send school notices to verified parent and guardian contacts.</span></div></div><div className="sms-grid"><section className="panel sms-compose"><div className="panel-heading"><h2>Compose SMS</h2><span>{recipients[audience]} recipients</span></div><form onSubmit={send}><label>Send to<select value={audience} onChange={event=>setAudience(event.target.value)}><option value="all">All parents and guardians · 612</option><option value="grade1">Grade 1 parents · 68</option><option value="grade7">Grade 7 parents · 72</option><option value="grade9">Grade 9 parents · 54</option></select></label><label>Message<textarea value={message} onChange={event=>setMessage(event.target.value)} maxLength="160" placeholder="Type a clear school notice for parents…" required/></label><div className="sms-counter"><span>{message.length}/160 characters</span><span>Standard SMS</span></div><button type="submit">Send SMS to {recipients[audience]} recipients <ChevronRight size={17}/></button></form><p className="sms-demo"><LockKeyhole size={14}/> Demonstration only — connect the school’s approved SMS gateway before real messages can be delivered.</p></section><section className="panel sms-history"><div className="panel-heading"><h2>Recent SMS activity</h2><span>{history.length?'This session':'No sends yet'}</span></div>{filteredHistory.length?pagedHistory.map(item=><div className="managed-notice" key={item.id}><MessageSquare size={19}/><div><strong>{item.audience}</strong><small>{item.text}</small></div><span>Prepared</span></div>):<div className="sms-empty"><MessageSquare size={25}/><strong>No messages sent yet</strong><span>Your delivery activity will appear here.</span></div>}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function ConnectedSecretaryCalendarPage({ events, onAdd }){const [status,setStatus]=useState('');const [saving,setSaving]=useState(false);const submit=async(event)=>{event.preventDefault();const form=new FormData(event.currentTarget);const draft={title:String(form.get('title')||'').trim(),date:String(form.get('date')||''),detail:String(form.get('detail')||'').trim()};if(!draft.title||!draft.date||!draft.detail)return;setSaving(true);try{const saved=await onAdd(draft);setStatus(`“${saved.title}” has been saved to the shared school calendar.`);event.currentTarget.reset()}catch(error){setStatus(error.message)}finally{setSaving(false)}};return <div className="office-page calendar-editor"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>School calendar</h2><span>Published events are saved by the local school portal server and appear to every logged-in role.</span></div></div><div className="calendar-editor-grid"><section className="panel"><div className="panel-heading"><h2>Add calendar event</h2><span>Visible to all users</span></div><form onSubmit={submit}><label>Event title<input name="title" placeholder="e.g. Parents’ meeting" required/></label><label>Date<input name="date" type="date" defaultValue="2026-06-30" required/></label><label>Time and location<input name="detail" placeholder="e.g. 2:00 PM · School hall" required/></label><button type="submit" disabled={saving}>{saving?'Saving event…':'Publish to calendar'} <ChevronRight size={17}/></button></form></section><section className="panel calendar-event-list"><div className="panel-heading"><h2>Published events</h2><span>{events.length} saved events</span></div>{events.map(event=><div className="managed-notice" key={event.id}><CalendarDays size={19}/><div><strong>{event.title}</strong><small>{calendarDate(event.date)} · {event.detail}</small></div><span>Published</span></div>)}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function ConnectedSecretarySmsPage(){
  const [audience,setAudience]=useState('all'); const [grade,setGrade]=useState(''); const [admissionId,setAdmissionId]=useState(''); const [learnerQuery,setLearnerQuery]=useState(''); const [customPhone,setCustomPhone]=useState(''); const [message,setMessage]=useState(''); const [status,setStatus]=useState(''); const [history,setHistory]=useState([]); const [learners,setLearners]=useState([]); const [wallet,setWallet]=useState(null); const [loading,setLoading]=useState(true); const [sending,setSending]=useState(false); const [toppingUp,setToppingUp]=useState(false); const [historyFilter,setHistoryFilter]=useState('all'); const [historyQuery,setHistoryQuery]=useState(''); const [historyPeriod,setHistoryPeriod]=useState('30'); const [historyPage,setHistoryPage]=useState(1); const paymentPollRef=useRef(null)
  const load=()=>Promise.all([getSmsMessages(),getSmsWallet(),getAdmissions()]).then(([saved,walletData,admissions])=>{setHistory(saved);setWallet(walletData);setLearners(admissions)}).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))
  useEffect(()=>{load();const deliveryPoll=setInterval(()=>getSmsMessages().then(setHistory).catch(()=>{}),10000);return()=>{clearInterval(deliveryPoll);if(paymentPollRef.current)clearInterval(paymentPollRef.current)}},[])
  const gradeOrder=['Baby Class','PP1','PP2',...Array.from({length:9},(_,index)=>`Grade ${index+1}`)]
  const grades=[...gradeOrder,...learners.map(item=>item.grade).filter(item=>item&&!gradeOrder.includes(item))]
  const selectedLearner=learners.find(item=>item.id===admissionId)
  const learnerMatches=learnerQuery.trim()?learners.filter(item=>`${item.learnerName} ${item.admissionNumber}`.toLowerCase().includes(learnerQuery.trim().toLowerCase())).slice(0,8):[]
  const contactsFor=items=>new Set(items.flatMap(item=>(Array.isArray(item.guardians)&&item.guardians.length?item.guardians:[{phone:item.guardianPhone}]).map(guardian=>String(guardian.phone||'').replace(/\D/g,'').replace(/^0(?=7\d{8}$)/,'254')).filter(phone=>/^2547\d{8}$/.test(phone)))).size
  const normalisedCustomPhone=String(customPhone||'').replace(/\D/g,'').replace(/^0(?=[17]\d{8}$)/,'254'); const customPhoneValid=/^254[17]\d{8}$/.test(normalisedCustomPhone)
  const recipientCount=audience==='custom'?(customPhoneValid?1:0):audience==='learner'?contactsFor(selectedLearner?[selectedLearner]:[]):audience==='grade'?contactsFor(learners.filter(item=>item.grade===grade)):contactsFor(learners)
  const audienceOptions=[{value:'all',label:'Whole school',detail:'All recorded parents'},{value:'grade',label:'One grade',detail:'Parents in a selected grade'},{value:'learner',label:'One learner',detail:'Both recorded parents'},{value:'custom',label:'Custom number',detail:'One specific phone'}]
  const deliveryLabel=item=>{if(item.status==='Delivered'||item.status==='Delivery failed'||item.status==='Delivery in progress')return item.status;const age=Date.now()-Date.parse(item.updatedAt||item.createdAt||0);return age>3*60*1000?'Provider report delayed':'Accepted · awaiting report'}
  const historyStatus=item=>{const label=deliveryLabel(item);return label==='Delivered'?'delivered':label==='Delivery failed'?'failed':'pending'}
  const historyCounts={all:history.length,delivered:history.filter(item=>historyStatus(item)==='delivered').length,pending:history.filter(item=>historyStatus(item)==='pending').length,failed:history.filter(item=>historyStatus(item)==='failed').length}
  const historyCutoff=historyPeriod==='all'?0:Date.now()-Number(historyPeriod)*86400000
  const filteredHistory=history.filter(item=>(historyFilter==='all'||historyStatus(item)===historyFilter)&&(!historyCutoff||Date.parse(item.createdAt||0)>=historyCutoff)&&(!historyQuery.trim()||`${item.audience} ${item.text}`.toLowerCase().includes(historyQuery.trim().toLowerCase())))
  const historyPages=Math.max(1,Math.ceil(filteredHistory.length/10)); const safeHistoryPage=Math.min(historyPage,historyPages); const pagedHistory=filteredHistory.slice((safeHistoryPage-1)*10,safeHistoryPage*10)
  useEffect(()=>setHistoryPage(1),[historyFilter,historyQuery,historyPeriod])
  const gsm=/^[\x00-\x7F]*$/.test(message); const segments=message?Math.max(1,Math.ceil(message.length/(message.length<=(gsm?160:70)?(gsm?160:70):(gsm?153:67)))):0; const credits=segments*recipientCount
  const sendButtonLabel=audience==='custom'?'Send SMS to custom number':audience==='learner'?'Send to selected learner’s parents':`Send to ${recipientCount} parent contact${recipientCount===1?'':'s'}`
  const send=async(event)=>{event.preventDefault();if(!message.trim())return;setSending(true);try{const saved=await createSmsMessage({audience,grade,admissionId,phoneNumber:normalisedCustomPhone,text:message.trim()});setHistory(items=>[saved,...items]);setStatus(`Message accepted for ${saved.accepted||saved.count} contact${(saved.accepted||saved.count)===1?'':'s'}. Provider acceptance is recorded; handset delivery is confirmed separately by the provider.`);setMessage('');if(audience==='custom')setCustomPhone('');await load()}catch(error){setStatus(error.message)}finally{setSending(false)}}
  const watchTopup=(topupId)=>{if(paymentPollRef.current)clearInterval(paymentPollRef.current);const started=Date.now();paymentPollRef.current=setInterval(async()=>{try{const nextWallet=await getSmsWallet();setWallet(nextWallet);const current=nextWallet.topups?.find(item=>item.id===topupId);if(!current)return;if(current.status==='Paid'){clearInterval(paymentPollRef.current);paymentPollRef.current=null;setStatus(`Payment confirmed. ${current.credits} SMS credits have been added${current.mpesaReceiptNumber?` · M-Pesa receipt ${current.mpesaReceiptNumber}`:''}.`)}else if(['Failed','Cancelled','Review required'].includes(current.status)){clearInterval(paymentPollRef.current);paymentPollRef.current=null;setStatus(current.status==='Cancelled'?'M-Pesa payment was cancelled. No credits were added.':`M-Pesa payment ${current.status.toLowerCase()}. No credits were added.`)}else if(Date.now()-started>120000){clearInterval(paymentPollRef.current);paymentPollRef.current=null;setStatus('Payment confirmation is taking longer than expected. Use Refresh to check again; do not pay twice.')}}catch(error){if(Date.now()-started>120000){clearInterval(paymentPollRef.current);paymentPollRef.current=null;setStatus(error.message)}}},2500)}
  const topUp=async(event)=>{event.preventDefault();const formElement=event.currentTarget;const form=new FormData(formElement);setToppingUp(true);try{const result=await createSmsTopup({credits:Number(form.get('credits')),phoneNumber:String(form.get('phoneNumber')).trim()});setWallet(current=>({...current,topups:[result.topup,...(current?.topups||[])]}));setStatus(`STK prompt sent to ${result.topup.payerPhone}. Enter the M-Pesa PIN; this page will confirm payment automatically.`);formElement.reset();watchTopup(result.topup.id)}catch(error){setStatus(error.message)}finally{setToppingUp(false)}}
  return <div className="office-page sms-page"><div className="office-page-heading"><div><p className="eyebrow">School office · parent communication</p><h2>SMS to parents</h2><span>Top up school SMS credits, then notify all recorded fathers and mothers, both parents in a selected grade, both parents for one learner, or one custom number. A shared phone receives one SMS.</span></div><button onClick={load}>Refresh</button></div><div className="sms-grid"><section className="panel sms-compose"><div className="panel-heading"><div><h2>Compose school SMS</h2><span>{recipientCount} verified recipient{recipientCount===1?'':'s'} · {credits} credit{credits===1?'':'s'} estimated</span></div></div><form onSubmit={send}><fieldset className="sms-audience-picker"><legend>Send to</legend><div>{audienceOptions.map(option=><button type="button" key={option.value} className={audience===option.value?'active':''} aria-pressed={audience===option.value} onClick={()=>setAudience(option.value)}><span>{option.label}</span><small>{option.detail}</small></button>)}</div></fieldset>{audience==='grade'&&<label>Grade<select value={grade} onChange={event=>setGrade(event.target.value)} required><option value="">Select grade</option>{grades.map(item=><option key={item}>{item}</option>)}</select></label>}{audience==='custom'&&<label className="sms-custom-number">Recipient phone number<input value={customPhone} onChange={event=>setCustomPhone(event.target.value)} type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0712 345 678" required/><small>{customPhone&&!customPhoneValid?'Enter a valid Kenyan Safaricom or Airtel number.':'One SMS will be sent to this number.'}</small></label>}
{audience==='learner'&&<label className="sms-learner-search">Find learner by name or admission number<input value={learnerQuery} onChange={event=>{setLearnerQuery(event.target.value);setAdmissionId('')}} placeholder="Start typing a learner name or admission number" autoComplete="off"/>{learnerQuery&&!selectedLearner&&<div className="sms-learner-matches">{learnerMatches.length?learnerMatches.map(item=><button type="button" key={item.id} onClick={()=>{setAdmissionId(item.id);setLearnerQuery(`${item.learnerName} · ${item.admissionNumber}`)}}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · choose learner</span></button>):<small>No learner matches that search.</small>}</div>}{selectedLearner&&<span className="sms-selected-learner"><strong>{selectedLearner.learnerName}</strong><small>{selectedLearner.admissionNumber} · both recorded parents selected</small><button type="button" onClick={()=>{setAdmissionId('');setLearnerQuery('')}}>Change</button></span>}</label>}
<label>Message<textarea value={message} onChange={event=>setMessage(event.target.value)} maxLength="480" placeholder={audience==='custom'?'Type a message for this number…':'Type a clear school notice for parents…'} required/></label><div className="sms-counter"><span>{message.length}/480 characters · {segments||0} SMS part{segments===1?'':'s'}</span><span>{wallet?`${wallet.balance} credits available`:'Loading credits…'}</span></div><button type="submit" disabled={sending||!recipientCount||!wallet?.gatewayConfigured||Number(wallet?.balance||0)<credits}>{sending?'Sending SMS…':!wallet?.gatewayConfigured?'SMS service not ready':Number(wallet?.balance||0)<credits?'Top up SMS credits first':sendButtonLabel} <ChevronRight size={17}/></button></form><p className="sms-demo"><LockKeyhole size={14}/> {wallet?.gatewayConfigured?`The school SMS service is ready. Credits are reserved only for messages accepted by the gateway.`:'The SMS service will be ready once the school Sender ID and SMS account setup are complete.'}</p></section><section className="panel sms-history"><div className="panel-heading"><div><h2>SMS credit wallet</h2><span>{wallet?.gatewayConfigured?'Service ready':'Service setup pending'}</span></div></div><div className={`sms-wallet-balance ${Number(wallet?.balance||0)>0?'funded':'empty'}`}><strong>{wallet?.balance??'—'}</strong><span>SMS credits available</span><small>KES {Number(wallet?.pricePerCreditKes||0.8).toFixed(2)} per credit</small></div>
<form className="sms-stk-purchase" onSubmit={topUp}><div className="sms-stk-fields"><label>Credit pack<select name="credits" defaultValue="500"><option value="100">100 credits · KES 80</option><option value="500">500 credits · KES 400</option><option value="1000">1,000 credits · KES 800</option><option value="2000">2,000 credits · KES 1,600</option><option value="5000">5,000 credits · KES 4,000</option></select></label><label>M-Pesa number<input name="phoneNumber" type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 0712 345 678" required/></label></div><button disabled={toppingUp||!wallet?.stkConfigured}>{toppingUp?'Sending STK prompt…':wallet?.stkConfigured?'Pay with M-Pesa':'M-Pesa setup pending'} <ChevronRight size={16}/></button></form>
<div className="sms-stk-explainer"><span><strong>Buy credits with M-Pesa</strong><small>Use any authorised staff number. Credits appear after Safaricom confirms payment to the service Till.</small></span><b className={wallet?.stkConfigured?'ready':'pending'}>{wallet?.stkConfigured?'STK ready':'Setup pending'}</b></div><small className="sms-topup-note"><LockKeyhole size={14}/> Never enter an M-Pesa PIN here—enter it only in the secure phone prompt.</small>
{wallet?.topups?.length>0&&<div className="sms-topup-history">{wallet.topups.slice(0,5).map(item=><p key={item.id}><strong>{item.status==='Paid'?`+${item.credits} credits`:item.status}</strong><span>{item.payerPhone||'M-Pesa'} · KES {Number(item.amountKes||0).toLocaleString('en-KE')}{item.mpesaReceiptNumber?` · ${item.mpesaReceiptNumber}`:''}</span></p>)}</div>}</section></div><section className="panel sms-history sms-delivery-history"><div className="panel-heading"><div><h2>Recent SMS activity</h2><small>Delivery reports refresh automatically</small></div><span>{loading?'Loading…':`${filteredHistory.length} of ${history.length} messages`}</span></div><div className="sms-history-summary">{[['all','All',historyCounts.all],['delivered','Delivered',historyCounts.delivered],['pending','Pending / delayed',historyCounts.pending],['failed','Failed',historyCounts.failed]].map(([value,label,count])=><button type="button" key={value} className={historyFilter===value?'active':''} onClick={()=>setHistoryFilter(value)}><span>{label}</span><strong>{count}</strong></button>)}</div><div className="sms-history-tools"><label>Search<input value={historyQuery} onChange={event=>setHistoryQuery(event.target.value)} placeholder="Message or masked number"/></label><label>Period<select value={historyPeriod} onChange={event=>setHistoryPeriod(event.target.value)}><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="all">All history</option></select></label></div><p className="sms-delivery-guidance"><LockKeyhole size={14}/> “Accepted” confirms submission to BlessedTexts. “Delivered” appears only after BlessedTexts returns the handset delivery report.</p>{filteredHistory.length?pagedHistory.map(item=>{const label=deliveryLabel(item);return <article className="sms-delivery-item" key={item.id}><MessageSquare size={19}/><div className="sms-delivery-copy"><strong>{item.audience} · {item.count} contact{item.count===1?'':'s'}</strong><small>{item.text}</small><div className="sms-delivery-counts"><b className="accepted">{Number(item.accepted||0)} accepted</b><b className="delivered">{Number(item.delivered||0)} delivered</b><b className="failed">{Number(item.deliveryFailed??item.failed??0)} failed</b></div></div><span className={`sms-delivery-state ${label==='Delivered'?'delivered':label==='Delivery failed'?'failed':label==='Provider report delayed'?'delayed':'pending'}`}>{label}</span></article>}):<div className="sms-empty"><MessageSquare size={25}/><strong>No messages match these filters</strong><span>Change the status, period, or search filter to view other delivery records.</span></div>}{filteredHistory.length>10&&<div className="sms-history-pagination"><button type="button" disabled={safeHistoryPage===1} onClick={()=>setHistoryPage(page=>Math.max(1,page-1))}>Previous</button><span>Page {safeHistoryPage} of {historyPages}</span><button type="button" disabled={safeHistoryPage===historyPages} onClick={()=>setHistoryPage(page=>Math.min(historyPages,page+1))}>Next</button></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function ConnectedSecretaryAdmissionsPage() {
  const [applications, setApplications] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    getAdmissions()
      .then(setApplications)
      .catch((error) => setStatus(error.message))
      .finally(() => setLoading(false));
  }, []);
  const submit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const application = {
      learnerName: String(form.get("learnerName") || "").trim(),
      grade: String(form.get("grade") || ""),
      guardianName: String(form.get("guardianName") || "").trim(),
      guardianPhone: String(form.get("guardianPhone") || "").trim(),
      relationship: String(form.get("relationship") || ""),
      formerSchool: String(form.get("formerSchool") || "").trim(),
      medicalNotes: String(form.get("medicalNotes") || "").trim(),
      birthCertificateProvided: form.get("birthCertificateProvided") === "on",
    };
    setSaving(true);
    try {
      const saved = await createAdmission(application);
      setApplications((items) => [saved, ...items]);
      setStatus(`${saved.learnerName}'s admission application has been saved.`);
      setFormOpen(false);
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="office-page admissions-manager">
      <div className="office-page-heading">
        <div>
          <p className="eyebrow">School office · Connected</p>
          <h2>Admissions</h2>
          <span>
            Capture and review applications in the school portal database.
          </span>
        </div>
        <button onClick={() => setFormOpen((open) => !open)}>
          {formOpen ? "Close form" : "New application"}{" "}
          <ChevronRight size={16} />
        </button>
      </div>
      {formOpen && (
        <section className="panel admission-form-panel">
          <div className="panel-heading">
            <h2>New admission application</h2>
            <span>Fields marked * are required</span>
          </div>
          <form onSubmit={submit}>
            <label>
              Learner full name *
              <input
                name="learnerName"
                placeholder="Child’s full name"
                required
              />
            </label>
            <label>
              Applying for *
              <select name="grade" defaultValue="">
                <option value="" disabled>
                  Select grade
                </option>
                {[
                  "Pre-Primary",
                  "Grade 1",
                  "Grade 2",
                  "Grade 3",
                  "Grade 4",
                  "Grade 5",
                  "Grade 6",
                  "Grade 7",
                  "Grade 8",
                  "Grade 9",
                ].map((grade) => (
                  <option key={grade}>{grade}</option>
                ))}
              </select>
            </label>
            <label>
              Parent or guardian name *
              <input name="guardianName" placeholder="Full name" required />
            </label>
            <label>
              Guardian phone *
              <input
                name="guardianPhone"
                type="tel"
                placeholder="2547XXXXXXXX"
                required
              />
            </label>
            <label>
              Relationship to learner
              <select name="relationship" defaultValue="Parent">
                <option>Parent</option>
                <option>Guardian</option>
                <option>Other family member</option>
              </select>
            </label>
            <label>
              Former school
              <input
                name="formerSchool"
                placeholder="Optional for new admissions"
              />
            </label>
            <label className="admission-notes">
              Medical or allergy notes
              <textarea
                name="medicalNotes"
                placeholder="Optional — restricted to authorised staff"
              />
            </label>
            <label className="admission-check">
              <input name="birthCertificateProvided" type="checkbox" />
              <span>Birth certificate copy received</span>
            </label>
            <button type="submit" disabled={saving}>
              {saving ? "Saving application…" : "Save admission application"}{" "}
              <ChevronRight size={17} />
            </button>
          </form>
        </section>
      )}
      <section className="panel full-panel admissions-table">
        <div className="panel-heading">
          <h2>Saved applications</h2>
          <span>
            {loading
              ? "Loading…"
              : `${applications.length} application${applications.length === 1 ? "" : "s"}`}
          </span>
        </div>
        {applications.length ? (
          <OfficeTable
            headers={["Applicant", "Applying for", "Guardian", "Status"]}
            rows={applications.map((application) => [
              application.learnerName,
              application.grade,
              application.guardianName,
              application.status,
            ])}
          />
        ) : (
          !loading && (
            <div className="admissions-empty">
              <UserRound size={25} />
              <strong>No saved applications yet</strong>
              <span>
                Use “New application” to capture the first admission record.
              </span>
            </div>
          )
        )}
      </section>
      {status && (
        <button className="parent-toast" onClick={() => setStatus("")}>
          <ClipboardCheck size={17} />
          <span>{status}</span>
          <b>×</b>
        </button>
      )}
    </div>
  );
}
function AdmissionInterviewsPage({ role }) {
  const secretary = role === "secretary";
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [tab, setTab] = useState("All");
  const [actionId, setActionId] = useState("");
  const [saving, setSaving] = useState(false);
  const load = () => {
    setLoading(true);
    return getAdmissionInterviews()
      .then(setCandidates)
      .catch((error) => setStatus(error.message))
      .finally(() => setLoading(false));
  };
  useEffect(() => {
    load();
  }, []);
  const register = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaving(true);
    try {
      const saved = await createAdmissionInterview({
        learnerName: String(form.get("learnerName") || "").trim(),
        grade: String(form.get("grade") || ""),
        dateOfBirth: String(form.get("dateOfBirth") || ""),
        gender: String(form.get("gender") || ""),
        formerSchool: String(form.get("formerSchool") || "").trim(),
        fatherName: String(form.get("fatherName") || "").trim(),
        fatherPhone: String(form.get("fatherPhone") || "").trim(),
        motherName: String(form.get("motherName") || "").trim(),
        motherPhone: String(form.get("motherPhone") || "").trim(),
        interviewDate: String(form.get("interviewDate") || ""),
      });
      setCandidates((items) => [saved, ...items]);
      setStatus(
        `${saved.candidateNumber} registered. Confirm the KES ${saved.feeAmount.toLocaleString("en-KE")} interview fee before assessment.`,
      );
      setFormOpen(false);
      event.currentTarget.reset();
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  const confirmPayment = async (event, candidate) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaving(true);
    try {
      const saved = await updateAdmissionInterview(candidate.id, {
        action: "confirm-payment",
        amount: Number(form.get("amount")),
        paymentMethod: String(form.get("paymentMethod")),
        paymentReference: String(form.get("paymentReference")).trim(),
      });
      setCandidates((items) =>
        items.map((item) => (item.id === saved.id ? saved : item)),
      );
      setActionId("");
      setStatus(
        `Interview fee confirmed. Receipt ${saved.receiptNumber} has been issued.`,
      );
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  const recordResult = async (event, candidate) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setSaving(true);
    try {
      const saved = await updateAdmissionInterview(candidate.id, {
        action: "record-result",
        score: Number(form.get("score")),
        decision: String(form.get("decision")),
        remarks: String(form.get("remarks")).trim(),
      });
      setCandidates((items) =>
        items.map((item) => (item.id === saved.id ? saved : item)),
      );
      setActionId("");
      setStatus(`${saved.learnerName} has been marked ${saved.decision}.`);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  const admit = async (candidate) => {
    setSaving(true);
    try {
      const saved = await updateAdmissionInterview(candidate.id, {
        action: "admit",
      });
      setCandidates((items) =>
        items.map((item) => (item.id === saved.id ? saved : item)),
      );
      setStatus(
        `${saved.learnerName} has moved to Admissions as ${saved.admissionNumber}.`,
      );
    } catch (error) {
      setStatus(error.message);
    } finally {
      setSaving(false);
    }
  };
  const tabs = [
    "All",
    "Awaiting payment",
    "Scheduled",
    "Passed",
    "Review",
    "Unsuccessful",
    "Admitted",
  ];
  const filtered =
    tab === "All"
      ? candidates
      : candidates.filter((item) => item.status === tab);
  const counts = {
    unpaid: candidates.filter((item) => item.feeStatus !== "Paid").length,
    scheduled: candidates.filter((item) => item.status === "Scheduled").length,
    passed: candidates.filter(
      (item) => item.decision === "Passed" && !item.admissionId,
    ).length,
  };
  return (
    <div
      className={`office-page interview-workspace ${secretary ? "secretary-interviews" : "leadership-page"}`}
    >
      <div className="office-page-heading">
        <div>
          <p className="eyebrow">
            {secretary
              ? "School office · Admissions"
              : "School leadership · Candidate assessment"}
          </p>
          <h2>Admission interviews</h2>
          <span>
            {secretary
              ? "Register candidates, confirm non-refundable fees, and transfer successful learners to admissions."
              : "Assess paid candidates and record the final admission recommendation."}
          </span>
        </div>
        {secretary && (
          <button onClick={() => setFormOpen((open) => !open)}>
            {formOpen ? "Close form" : "Register candidate"}{" "}
            <ChevronRight size={16} />
          </button>
        )}
      </div>
      <section className="interview-metrics">
        <article>
          <span>
            <Users size={19} />
          </span>
          <div>
            <small>Total candidates</small>
            <strong>{loading ? "…" : candidates.length}</strong>
          </div>
        </article>
        <article>
          <span className="amber">
            <Clock3 size={19} />
          </span>
          <div>
            <small>Awaiting payment</small>
            <strong>{loading ? "…" : counts.unpaid}</strong>
          </div>
        </article>
        <article>
          <span className="purple">
            <ClipboardCheck size={19} />
          </span>
          <div>
            <small>Ready for interview</small>
            <strong>{loading ? "…" : counts.scheduled}</strong>
          </div>
        </article>
        <article>
          <span className="green">
            <GraduationCap size={19} />
          </span>
          <div>
            <small>Admission ready</small>
            <strong>{loading ? "…" : counts.passed}</strong>
          </div>
        </article>
      </section>
      {formOpen && secretary && (
        <section className="panel interview-registration">
          <div className="panel-heading">
            <div>
              <h2>Register interview candidate</h2>
              <span>
                Enter both parents where available. At least one complete
                parent name and phone number is required.
              </span>
            </div>
          </div>
          <form onSubmit={register}>
            <label>
              Learner full name
              <input name="learnerName" required />
            </label>
            <label>
              Applying for
              <select name="grade" defaultValue="" required>
                <option value="" disabled>
                  Select grade
                </option>
                {[
                  "Baby Class",
                  "Grade 1",
                  "Grade 2",
                  "Grade 3",
                  "Grade 4",
                  "Grade 5",
                  "Grade 6",
                  "Grade 7",
                  "Grade 8",
                  "Grade 9",
                ].map((grade) => (
                  <option key={grade}>{grade}</option>
                ))}
              </select>
            </label>
            <label>
              Date of birth
              <input name="dateOfBirth" type="date" />
            </label>
            <label>
              Gender
              <select name="gender" defaultValue="">
                <option value="">Not specified</option>
                <option>Female</option>
                <option>Male</option>
              </select>
            </label>
            <label>
              Father's name
              <input name="fatherName" />
            </label>
            <label>
              Father's phone
              <input name="fatherPhone" type="tel" placeholder="2547XXXXXXXX" />
            </label>
            <label>
              Mother's name
              <input name="motherName" />
            </label>
            <label>
              Mother's phone
              <input name="motherPhone" type="tel" placeholder="2547XXXXXXXX" />
            </label>
            <label>
              Former school
              <input name="formerSchool" placeholder="Optional" />
            </label>
            <label>
              Interview date
              <input name="interviewDate" type="date" required />
            </label>
            <button type="submit" disabled={saving}>
              {saving ? "Registering…" : "Register candidate"}{" "}
              <ChevronRight size={17} />
            </button>
          </form>
        </section>
      )}
      <section className="panel interview-register">
        <div className="interview-tabs">
          {tabs.map((item) => (
            <button
              className={tab === item ? "active" : ""}
              onClick={() => setTab(item)}
              key={item}
            >
              {item}
              <span>
                {item === "All"
                  ? candidates.length
                  : candidates.filter((candidate) => candidate.status === item)
                      .length}
              </span>
            </button>
          ))}
        </div>
        {filtered.length ? (
          <div className="interview-cards">
            {filtered.map((candidate) => (
              <article className="interview-card" key={candidate.id}>
                <header>
                  <div className="candidate-avatar">
                    {candidate.learnerName
                      .split(/\s+/)
                      .map((name) => name[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <small>{candidate.candidateNumber}</small>
                    <h3>{candidate.learnerName}</h3>
                    <p>
                      {candidate.grade} · Interview {candidate.interviewDate}
                    </p>
                  </div>
                  <span
                    className={`interview-status ${candidate.status.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {candidate.status}
                  </span>
                </header>
                <div className="candidate-facts">
                  <div>
                    <small>Father</small>
                    <strong>{candidate.fatherName || "Not recorded"}</strong>
                    <span>{candidate.fatherPhone || "No phone recorded"}</span>
                  </div>
                  <div>
                    <small>Mother</small>
                    <strong>
                      {candidate.motherName || candidate.guardianName || "Not recorded"}
                    </strong>
                    <span>
                      {candidate.motherPhone || candidate.guardianPhone || "No phone recorded"}
                    </span>
                  </div>
                  <div>
                    <small>Interview fee</small>
                    <strong>
                      KES {Number(candidate.feeAmount).toLocaleString("en-KE")}
                    </strong>
                    <span
                      className={
                        candidate.feeStatus === "Paid" ? "paid" : "unpaid"
                      }
                    >
                      {candidate.feeStatus}
                      {candidate.receiptNumber
                        ? ` · ${candidate.receiptNumber}`
                        : ""}
                    </span>
                  </div>
                  <div>
                    <small>Interview result</small>
                    <strong>
                      {candidate.score === null || candidate.score === undefined
                        ? "Not recorded"
                        : `${candidate.score}%`}
                    </strong>
                    <span>
                      {candidate.decisionBy
                        ? `${candidate.decision} · ${candidate.decisionBy}`
                        : candidate.decision}
                    </span>
                  </div>
                </div>
                {candidate.remarks && (
                  <p className="candidate-remarks">
                    <strong>Interview remarks:</strong> {candidate.remarks}
                  </p>
                )}
                <footer>
                  {secretary && candidate.feeStatus !== "Paid" && (
                    <button
                      onClick={() =>
                        setActionId(
                          actionId === candidate.id ? "" : candidate.id,
                        )
                      }
                    >
                      Confirm payment
                    </button>
                  )}
                  {!secretary &&
                    candidate.feeStatus === "Paid" &&
                    candidate.status !== "Admitted" && (
                      <button
                        onClick={() =>
                          setActionId(
                            actionId === candidate.id ? "" : candidate.id,
                          )
                        }
                      >
                        {candidate.decision === "Pending"
                          ? "Record result"
                          : "Update result"}
                      </button>
                    )}
                  {secretary &&
                    candidate.decision === "Passed" &&
                    !candidate.admissionId && (
                      <button
                        className="primary"
                        onClick={() => admit(candidate)}
                        disabled={saving}
                      >
                        Proceed to admission <ChevronRight size={15} />
                      </button>
                    )}
                  {candidate.status === "Admitted" && (
                    <span className="admitted-note">
                      <ClipboardCheck size={15} /> Admitted as{" "}
                      {candidate.admissionNumber}
                    </span>
                  )}
                  {candidate.status === "Unsuccessful" && (
                    <span className="unsuccessful-note">
                      Application closed and retained for reference
                    </span>
                  )}
                </footer>
                {actionId === candidate.id &&
                  secretary &&
                  candidate.feeStatus !== "Paid" && (
                    <form
                      className="interview-action-form"
                      onSubmit={(event) => confirmPayment(event, candidate)}
                    >
                      <label>
                        Amount
                        <input
                          name="amount"
                          type="number"
                          value={candidate.feeAmount}
                          readOnly
                        />
                      </label>
                      <label>
                        Payment channel
                        <select name="paymentMethod" defaultValue="M-Pesa">
                          <option>M-Pesa</option>
                          <option>Cash</option>
                          <option>Bank</option>
                        </select>
                      </label>
                      <label>
                        Payment reference
                        <input name="paymentReference" required />
                      </label>
                      <button disabled={saving}>
                        {saving ? "Confirming…" : "Confirm fee & issue receipt"}
                      </button>
                    </form>
                  )}
                {actionId === candidate.id &&
                  !secretary &&
                  candidate.feeStatus === "Paid" && (
                    <form
                      className="interview-action-form result"
                      onSubmit={(event) => recordResult(event, candidate)}
                    >
                      <label>
                        Score out of 100
                        <input
                          name="score"
                          type="number"
                          min="0"
                          max="100"
                          defaultValue={candidate.score ?? ""}
                          required
                        />
                      </label>
                      <label>
                        Decision
                        <select
                          name="decision"
                          defaultValue={
                            candidate.decision === "Pending"
                              ? "Passed"
                              : candidate.decision
                          }
                        >
                          <option>Passed</option>
                          <option>Review</option>
                          <option>Unsuccessful</option>
                        </select>
                      </label>
                      <label className="remarks">
                        Assessment remarks
                        <textarea
                          name="remarks"
                          defaultValue={candidate.remarks}
                          required
                        />
                      </label>
                      <button disabled={saving}>
                        {saving ? "Saving…" : "Save interview decision"}
                      </button>
                    </form>
                  )}
              </article>
            ))}
          </div>
        ) : (
          !loading && (
            <div className="admissions-empty">
              <UserRound size={25} />
              <strong>No candidates in this stage</strong>
              <span>
                Candidate records will appear here as they move through the
                interview workflow.
              </span>
            </div>
          )
        )}
      </section>
      {status && (
        <button className="parent-toast" onClick={() => setStatus("")}>
          <ClipboardCheck size={17} />
          <span>{status}</span>
          <b>×</b>
        </button>
      )}
    </div>
  );
}

function ConnectedSecretaryDocumentsPage(){
  const [applications,setApplications]=useState([]);const [documents,setDocuments]=useState([]);const [formOpen,setFormOpen]=useState(false);const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [status,setStatus]=useState('');const [lookup,setLookup]=useState('');const [selectedAdmissionId,setSelectedAdmissionId]=useState('')
  const load=()=>Promise.all([getAdmissions(),getDocuments()]).then(([savedApplications,savedDocuments])=>{setApplications(savedApplications);setDocuments(savedDocuments)}).catch(error=>setStatus(error.message)).finally(()=>setLoading(false));useEffect(()=>{load()},[])
  const normalise=value=>String(value||'').replace(/\D/g,'')
  const matches=lookup.trim()?applications.filter(application=>{const query=lookup.trim().toLowerCase();const digits=normalise(lookup);return String(application.admissionNumber||'').toLowerCase().includes(query)||(digits.length>=4&&normalise(application.guardianPhone).includes(digits))}):[]
  const selectLearner=application=>{setSelectedAdmissionId(application.id);setLookup(application.admissionNumber||application.guardianPhone||'');setStatus(`${application.learnerName} selected for this document.`)}
  const submit=async(event)=>{event.preventDefault();const form=new FormData(event.currentTarget);const file=form.get('file');if(!(file instanceof File)||!file.size){setStatus('Choose a PDF, JPG, or PNG file to upload.');return}if(file.size>5*1024*1024){setStatus('The selected file is larger than the 5 MB upload limit.');return}setSaving(true);try{const content=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('The selected file could not be read.'));reader.readAsDataURL(file)});const saved=await createDocument({admissionId:selectedAdmissionId,documentType:String(form.get('documentType')||''),receivedDate:String(form.get('receivedDate')||''),fileName:file.name,content});setDocuments(items=>[saved,...items]);setStatus(`${saved.documentType} for ${saved.learnerName} has been uploaded and saved.`);setSelectedAdmissionId('');setLookup('');setFormOpen(false);event.currentTarget.reset()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <div className="office-page document-manager"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>Learner documents</h2><span>Upload and keep verified learner documents with the relevant admission record.</span></div><button onClick={()=>setFormOpen(open=>!open)}>{formOpen?'Close form':'Upload document'} <ChevronRight size={16}/></button></div>{formOpen&&<section className="panel document-upload-panel"><div className="panel-heading"><h2>Upload learner document</h2><span>PDF, JPG or PNG · maximum 5 MB</span></div>{applications.length?<form onSubmit={submit}><label className="document-lookup">Find learner by admission number or parent phone<input value={lookup} onChange={event=>{setLookup(event.target.value);setSelectedAdmissionId('')}} placeholder="e.g. STD-2026-0001 or 2547XXXXXXXX" autoComplete="off"/>{lookup&&<div className="document-lookup-results">{matches.length?matches.slice(0,6).map(application=><button type="button" key={application.id} onClick={()=>selectLearner(application)}><strong>{application.learnerName}</strong><span>{application.admissionNumber||'No admission number'} · {application.guardianPhone||'Parent phone pending'}</span></button>):<small>No learner found with that admission number or parent phone.</small>}</div>}</label><label>Learner *<select name="admissionId" value={selectedAdmissionId} onChange={event=>setSelectedAdmissionId(event.target.value)} required><option value="" disabled>{lookup?'Select a result above, or choose from the list':'Select learner'}</option>{applications.map(application=><option key={application.id} value={application.id}>{application.learnerName} · {application.admissionNumber||application.grade}</option>)}</select></label><label>Document type *<select name="documentType" defaultValue="" required><option value="" disabled>Select document</option>{['Birth certificate','Transfer letter','Medical form','Passport photograph','Admission form','Other supporting document'].map(type=><option key={type}>{type}</option>)}</select></label><label>Date received *<input name="receivedDate" type="date" defaultValue={new Date().toISOString().slice(0,10)} required/></label><label className="document-file-field">Choose file *<input name="file" type="file" accept="application/pdf,image/jpeg,image/png,.pdf,.jpg,.jpeg,.png" required/><small>The actual document is stored locally with the learner record.</small></label><button type="submit" disabled={saving||!selectedAdmissionId}>{saving?'Uploading document…':'Save uploaded document'} <ChevronRight size={17}/></button></form>:<div className="admissions-empty"><UserRound size={25}/><strong>Add a learner first</strong><span>Create an admission application before attaching documents.</span></div>}</section>}<section className="panel documents-records"><div className="panel-heading"><h2>Saved learner documents</h2><span>{loading?'Loading…':`${documents.length} document${documents.length===1?'':'s'}`}</span></div>{documents.length?documents.map(document=><article className="document-record" key={document.id}><FileText size={21}/><div><strong>{document.documentType}</strong><small>{document.learnerName} · {document.admissionNumber||'Admission number pending'}</small><small>{document.fileName} · Received {document.receivedDate}</small></div><span>{document.status}</span><a href={document.downloadUrl} target="_blank" rel="noreferrer">Open</a></article>):!loading&&<div className="admissions-empty"><FileText size={25}/><strong>No learner documents saved yet</strong><span>Use “Upload document” to attach the first document to a learner record.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function ConnectedSecretaryNoticesPage(){const [notices,setNotices]=useState([]);const [editing,setEditing]=useState(null);const [loading,setLoading]=useState(true);const [saving,setSaving]=useState(false);const [status,setStatus]=useState('');const grades=['Pre-Primary','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9'];const load=()=>{setLoading(true);return getNotices().then(setNotices).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))};useEffect(()=>{load()},[]);const startNew=()=>setEditing({title:'',message:'',audience:'All parents and guardians',targetGrade:'',publishDate:new Date().toISOString().slice(0,10),status:'Draft',showOnWebsite:false});const save=async(event)=>{event.preventDefault();if(!editing)return;const form=new FormData(event.currentTarget);const details={title:String(form.get('title')||'').trim(),message:String(form.get('message')||'').trim(),audience:String(form.get('audience')||''),targetGrade:String(form.get('targetGrade')||''),publishDate:String(form.get('publishDate')||''),status:String(form.get('status')||''),showOnWebsite:form.get('showOnWebsite')==='on'};setSaving(true);try{const saved=editing.id?await updateNotice(editing.id,details):await createNotice(details);setNotices(items=>editing.id?items.map(item=>item.id===saved.id?saved:item):[saved,...items]);setStatus(saved.status==='Published'?`“${saved.title}” has been published.`:`“${saved.title}” has been saved as a draft.`);setEditing(null)}catch(error){setStatus(error.message)}finally{setSaving(false)}};const publish=async(notice)=>{setSaving(true);try{const saved=await updateNotice(notice.id,{...notice,status:'Published'});setNotices(items=>items.map(item=>item.id===saved.id?saved:item));setStatus(`“${saved.title}” has been published.`)}catch(error){setStatus(error.message)}finally{setSaving(false)}};return <div className="office-page notices-manager"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>School notices</h2><span>Create notices for parents, a separate grade, staff, or all portal users.</span></div><button onClick={startNew}>New notice <ChevronRight size={16}/></button></div>{editing&&<section className="panel admission-form-panel notice-form-panel"><div className="panel-heading"><h2>{editing.id?'Edit school notice':'New school notice'}</h2><button className="form-cancel" type="button" onClick={()=>setEditing(null)}>Cancel</button></div><form key={editing.id||'new'} onSubmit={save}><label>Notice title *<input name="title" defaultValue={editing.title} placeholder="e.g. Grade 8 educational trip" required/></label><label>Audience *<select name="audience" defaultValue={editing.audience} required><option>All parents and guardians</option><option>Specific grade parents and guardians</option><option>All staff</option><option>All portal users</option></select></label><label>Target grade<select name="targetGrade" defaultValue={editing.targetGrade||''}><option value="">Choose grade when targeting one grade</option>{grades.map(grade=><option key={grade}>{grade}</option>)}</select></label><label>Notice date *<input name="publishDate" type="date" defaultValue={editing.publishDate} required/></label><label>Status *<select name="status" defaultValue={editing.status} required><option>Draft</option><option>Published</option></select></label><label className="admission-notes">Notice message *<textarea name="message" defaultValue={editing.message} placeholder="Write a clear notice for the selected audience…" required/></label><label className="admission-check"><input name="showOnWebsite" type="checkbox" defaultChecked={editing.showOnWebsite}/><span>Show this published notice on the public school website</span></label><button type="submit" disabled={saving}>{saving?'Saving notice…':editing.id?'Save notice changes':'Save notice'} <ChevronRight size={17}/></button></form></section>}<section className="panel notice-manager saved-notices"><div className="panel-heading"><h2>Saved notices</h2><span>{loading?'Loading…':`${notices.length} notice${notices.length===1?'':'s'}`}</span></div>{notices.length?notices.map(notice=><div className="managed-notice" key={notice.id}><Bell size={19}/><div><strong>{notice.title}</strong><small>{notice.publishDate} · {notice.audience}{notice.targetGrade?` · ${notice.targetGrade}`:''}</small><small>{notice.message}</small>{notice.showOnWebsite&&<small>Visible on public website</small>}</div><span className={notice.status==='Draft'?'draft':''}>{notice.status}</span><button onClick={()=>setEditing(notice)}>Edit</button>{notice.status==='Draft'&&<button onClick={()=>publish(notice)} disabled={saving}>Publish</button>}</div>):!loading&&<div className="admissions-empty"><Bell size={25}/><strong>No saved notices yet</strong><span>Use “New notice” to create the first school notice.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function EditableSecretaryAdmissionsPage(){
  const [applications,setApplications]=useState([]),[editing,setEditing]=useState(null),[status,setStatus]=useState(''),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false)
  const load=()=>{setLoading(true);return getAdmissions().then(setApplications).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))}
  useEffect(()=>{load()},[])
  useEffect(()=>{if(!editing)return;const timer=window.setTimeout(()=>document.querySelectorAll('select[name="grade"]').forEach(select=>{if(![...select.options].some(option=>option.value==='Baby Class')){const option=document.createElement('option');option.value='Baby Class';option.textContent='Baby Class';select.insertBefore(option,select.options[0])}}),0);return()=>window.clearTimeout(timer)},[editing])
  const nextNumber=()=>{const numbers=applications.map(item=>String(item.admissionNumber||'')).filter(value=>/^\d+$/.test(value)).map(Number);return String(numbers.length?Math.max(...numbers)+1:1)}
  const startNew=()=>setEditing({learnerName:'',grade:'',fatherName:'',fatherPhone:'',motherName:'',motherPhone:'',medicalNotes:'',birthCertificateProvided:false,admissionNumber:nextNumber()})
  const save=async(event)=>{event.preventDefault();if(!editing)return;const form=new FormData(event.currentTarget);const details={learnerName:String(form.get('learnerName')||'').trim(),grade:String(form.get('grade')||''),residency:String(form.get('residency')||'Day scholar'),fatherName:String(form.get('fatherName')||'').trim(),fatherPhone:String(form.get('fatherPhone')||'').trim(),motherName:String(form.get('motherName')||'').trim(),motherPhone:String(form.get('motherPhone')||'').trim(),medicalNotes:String(form.get('medicalNotes')||'').trim(),birthCertificateProvided:form.get('birthCertificateProvided')==='on'};setSaving(true);try{const saved=editing.id?await updateAdmission(editing.id,details):await createAdmission(details);setApplications(items=>editing.id?items.map(item=>item.id===saved.id?saved:item):[saved,...items]);setStatus(editing.id?`${saved.learnerName}'s admission has been updated.`:`${saved.learnerName}'s admission has been saved as ${saved.admissionNumber}.`);setEditing(null)}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <div className="office-page admissions-manager"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>Admissions</h2><span>Create, review, and edit application details stored in the school portal database.</span></div><button onClick={startNew}>New application <ChevronRight size={16}/></button></div>{editing&&<section className="panel admission-form-panel"><div className="panel-heading"><h2>{editing.id?'Edit admission application':'New admission application'}</h2><button className="form-cancel" type="button" onClick={()=>setEditing(null)}>Cancel</button></div>{!editing.id&&<div className="admission-number-preview"><span>Admission number to be issued</span><strong>{editing.admissionNumber}</strong><small>Next number after the last issued school admission number.</small></div>}<form key={editing.id||'new'} onSubmit={save}><label>Learner full name *<input name="learnerName" defaultValue={editing.learnerName} required/></label><label>Applying for *<select name="grade" defaultValue={editing.grade} required><option value="" disabled>Select grade</option>{['PP1','PP2','Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9'].map(grade=><option key={grade}>{grade}</option>)}</select></label><label>Learner category *<select name="residency" defaultValue={editing.residency||'Day scholar'} required><option>Day scholar</option><option>Boarder</option></select></label><label>Father's full name<input name="fatherName" defaultValue={editing.fatherName||''}/></label><label>Father's phone number<input name="fatherPhone" type="tel" defaultValue={editing.fatherPhone||''} placeholder="e.g. 2547XXXXXXXX"/></label><label>Mother / guardian full name<input name="motherName" defaultValue={editing.motherName||''}/></label><label>Mother / guardian phone number<input name="motherPhone" type="tel" defaultValue={editing.motherPhone||''} placeholder="e.g. 2547XXXXXXXX"/></label><label className="admission-notes">Medical or allergy notes<textarea name="medicalNotes" defaultValue={editing.medicalNotes}/></label><label className="admission-check"><input name="birthCertificateProvided" type="checkbox" defaultChecked={editing.birthCertificateProvided}/><span>Birth certificate copy received</span></label><button type="submit" disabled={saving}>{saving?'Saving…':editing.id?'Save changes':'Save admission application'} <ChevronRight size={17}/></button></form></section>}<section className="panel admissions-records"><div className="panel-heading"><h2>Saved applications</h2><span>{loading?'Loading…':`${applications.length} application${applications.length===1?'':'s'}`}</span></div>{applications.length?applications.map(application=><article className="admission-record" key={application.id}><span className="admission-initials">{application.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><div><strong>{application.learnerName}</strong><small className="admission-number">Admission no. {application.admissionNumber||'Being issued'}</small><small>{application.grade} · {application.residency||'Day scholar'} · {application.guardianName} · {application.guardianPhone}</small><small className="admission-created">Created {formatAdmissionCreatedAt(application.createdAt)}</small><em>{application.status}</em></div><button onClick={()=>setEditing(application)}>Edit admission</button></article>):!loading&&<div className="admissions-empty"><UserRound size={25}/><strong>No saved applications yet</strong><span>Use “New application” to capture the first admission record.</span><button onClick={load}>Reload applications</button></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function ConnectedLearnerRecordsPage({ onNavigate }) {
  const [applications, setApplications] = useState([]), [query, setQuery] = useState(''), [expandedId, setExpandedId] = useState(null), [editingId, setEditingId] = useState(null), [numberFilter, setNumberFilter] = useState('all'), [editingNumber, setEditingNumber] = useState(null), [newNumber, setNewNumber] = useState(''), [saving, setSaving] = useState(false), [loading, setLoading] = useState(true), [status, setStatus] = useState('')
  const contactsOnly = window.sessionStorage.getItem('st_dorothy_contacts_pending') === '1'
  const load = () => { setLoading(true); return getSecretaryLearnerRecords().then(setApplications).catch(error => setStatus(error.message)).finally(() => setLoading(false)) }
  useEffect(() => { window.sessionStorage.removeItem('st_dorothy_contacts_pending'); load() }, [])
  const person = (application, kind, field) => application[field] || application.guardians?.find(item => new RegExp(kind, 'i').test(item.relationship || ''))?.[field.endsWith('Phone') ? 'phone' : 'name'] || ''
  const search = query.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  const systemIssued = application => Boolean(application.importedAt && !application.admissionNumberVerified && (!application.sourceAdmissionNumber || application.sourceAdmissionNumber !== application.admissionNumber))
  const reviewCount = applications.filter(systemIssued).length
  const records = applications.filter(application => (numberFilter !== 'system' || systemIssued(application)) && (!contactsOnly || !(application.guardianPhone || application.motherPhone || application.fatherPhone)) && (!search || [application.learnerName, application.admissionNumber, application.grade, application.guardianName, application.guardianPhone, application.fatherName, application.fatherPhone, application.motherName, application.motherPhone].some(value => String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '').includes(search))))
  const suggestedNumber = () => { const numbers = applications.map(item => String(item.admissionNumber || '').trim()).filter(value => /^\d+$/.test(value)).map(Number).filter(value => Number.isSafeInteger(value) && value > 0); if (!numbers.length) return '1'; const used = new Set(numbers), first = Math.min(...numbers), highest = Math.max(...numbers); for (let number = first; number <= highest; number += 1) if (!used.has(number)) return String(number); return String(highest + 1) }
  const saveNumber = async application => { const admissionNumber = newNumber.trim(); if (!admissionNumber) return setStatus('Enter the school admission number before saving.'); setSaving(true); try { const saved = await updateAdmission(application.id, { ...application, admissionNumber }); setApplications(items => items.map(item => item.id === saved.id ? { ...saved, finance: item.finance } : item)); setEditingNumber(null); setStatus(`${saved.learnerName}'s admission number has been updated.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const saveProfile = async (event, application) => { event.preventDefault(); const form = new FormData(event.currentTarget); const details = { ...application, learnerName: String(form.get('learnerName') || '').trim(), grade: String(form.get('grade') || ''), residency: String(form.get('residency') || 'Day scholar'), fatherName: String(form.get('fatherName') || '').trim(), fatherPhone: String(form.get('fatherPhone') || '').trim(), motherName: String(form.get('motherName') || '').trim(), motherPhone: String(form.get('motherPhone') || '').trim(), medicalNotes: String(form.get('medicalNotes') || '').trim(), birthCertificateProvided: application.birthCertificateProvided }; setSaving(true); try { const saved = await updateAdmission(application.id, details); setApplications(items => items.map(item => item.id === saved.id ? saved : item)); setEditingId(null); setStatus(saved.feePlanChange?`${saved.learnerName}: ${saved.feePlanChange.oldResidency} fee KES ${Number(saved.feePlanChange.oldAmount).toLocaleString('en-KE')} changed to ${saved.feePlanChange.newResidency} fee KES ${Number(saved.feePlanChange.newAmount).toLocaleString('en-KE')}. Balance updated automatically.`:`${saved.learnerName}'s learner record has been updated.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const printRecord = application => { const previewWindow = window.open(learnerRecordPdfUrl(application.id), '_blank'); if (!previewWindow) setStatus('Your browser blocked the print preview. Allow pop-ups for this site, then try again.') }
  const grades = ['Baby Class', 'PP1', 'PP2', ...Array.from({ length: 9 }, (_, index) => `Grade ${index + 1}`)]
  return <div className="office-page learner-records-page"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>Learner records</h2><span>Keep learner, parent contact, residency, and fee details accurate. Documents are managed only from the Documents sidebar.</span></div><button onClick={() => onNavigate('Admissions')}>New admission <ChevronRight size={16}/></button></div><section className="panel learner-records-panel"><div className="panel-heading"><div><h2>Registered learner profiles</h2><span>{loading ? 'Loading…' : `${records.length} learner record${records.length === 1 ? '' : 's'}`}</span></div><button className="records-reload" onClick={load}>Refresh</button></div><div className="learner-record-tools"><label className="learner-search">Search learner, admission number, parent or phone<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search learner profiles"/></label><button className={numberFilter === 'system' ? 'number-review-button active' : 'number-review-button'} onClick={() => setNumberFilter(filter => filter === 'system' ? 'all' : 'system')}>{numberFilter === 'system' ? 'Show all learner records' : 'Show system-issued numbers'} <b>{reviewCount}</b></button></div>{numberFilter === 'system' && <p className="number-review-note">These records need school-approved admission numbers. Duplicates remain protected.</p>}{records.length ? <div className="learner-record-list">{records.map(application => { const fatherName = person(application, 'father', 'fatherName'), fatherPhone = person(application, 'father', 'fatherPhone'), motherName = person(application, 'mother|guardian', 'motherName') || application.guardianName, motherPhone = person(application, 'mother|guardian', 'motherPhone') || application.guardianPhone; const finance = application.finance || {}; return <article className="learner-record" key={application.id}><div className="learner-record-top"><span className="admission-initials">{application.learnerName.split(' ').map(name => name[0]).join('').slice(0, 2)}</span><div><strong>{application.learnerName}</strong><small className="admission-number">Admission no. {application.admissionNumber || 'Being issued'} {systemIssued(application) && <em>System-issued</em>}</small><small>{application.placement?.className || application.grade} · {application.residency || 'Day scholar'}</small></div><div className="learner-record-actions"><button className="print-learner-record" title="Preview and print learner record" onClick={() => printRecord(application)}><Printer size={16}/> Print</button><button onClick={() => setExpandedId(id => id === application.id ? null : application.id)}>{expandedId === application.id ? 'Hide details' : 'View record'}</button></div></div>{expandedId === application.id && <><section className="learner-finance-summary"><div><span>Current fee balance</span><strong>{finance.balance === null || finance.balance === undefined ? 'Fee plan pending' : `KES ${Number(finance.balance).toLocaleString('en-KE')}`}</strong><small>{finance.term || 'No fee period set'}</small></div><div><span>Fee due</span><strong>{finance.feeDue === null || finance.feeDue === undefined ? '—' : `KES ${Number(finance.feeDue).toLocaleString('en-KE')}`}</strong><small>Payments: KES {Number(finance.totalPaid || 0).toLocaleString('en-KE')}</small></div><div><span>Learner category</span><strong>{application.residency || 'Day scholar'}</strong><small>{application.placement?.className || application.grade}</small></div></section><dl className="learner-record-details"><div><dt>Father</dt><dd>{fatherName || 'Not recorded'}<small>{fatherPhone || 'No phone recorded'}</small></dd></div><div><dt>Mother / guardian</dt><dd>{motherName || 'Not recorded'}<small>{motherPhone || 'No phone recorded'}</small></dd></div><div><dt>Date of birth</dt><dd>{application.dateOfBirth || 'Not recorded'}</dd></div><div><dt>Medical / allergy notes</dt><dd>{application.medicalNotes || 'No notes recorded'}</dd></div><div><dt>Admission created</dt><dd>{formatAdmissionCreatedAt(application.createdAt)}</dd></div>{application.updatedAt && <div><dt>Last updated</dt><dd>{formatAdmissionCreatedAt(application.updatedAt)}</dd></div>}</dl><div className="learner-record-management"><button onClick={() => setEditingId(id => id === application.id ? null : application.id)}>{editingId === application.id ? 'Close editing' : 'Edit learner record'} <ChevronRight size={16}/></button><small>Upload or edit learner documents only in Documents.</small></div>{editingId === application.id && <form className="learner-profile-editor" onSubmit={event => saveProfile(event, application)}><label>Learner full name<input name="learnerName" defaultValue={application.learnerName} required/></label><label>Grade<select name="grade" defaultValue={application.grade}>{grades.map(grade => <option key={grade}>{grade}</option>)}</select></label><label>Category<select name="residency" defaultValue={application.residency || 'Day scholar'}><option>Day scholar</option><option>Boarder</option></select></label><label>Father's name<input name="fatherName" defaultValue={fatherName}/></label><label>Father's phone<input name="fatherPhone" type="tel" defaultValue={fatherPhone} placeholder="2547XXXXXXXX"/></label><label>Mother / guardian name<input name="motherName" defaultValue={motherName}/></label><label>Mother / guardian phone<input name="motherPhone" type="tel" defaultValue={motherPhone} placeholder="2547XXXXXXXX"/></label><label className="learner-profile-wide">Medical or allergy notes<textarea name="medicalNotes" defaultValue={application.medicalNotes || ''}/></label><button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save learner record'} <ChevronRight size={16}/></button></form>}{systemIssued(application) && <div className="admission-number-editor"><strong>Replace system-issued number</strong><span>Original register number: {application.sourceAdmissionNumber || 'Not provided'}</span><span className="number-suggestion">Suggested available school number: <b>{suggestedNumber()}</b> <button type="button" onClick={() => { setEditingNumber(application.id); setNewNumber(suggestedNumber()) }}>Use suggestion</button></span><input value={editingNumber === application.id ? newNumber : application.admissionNumber} onChange={event => { setEditingNumber(application.id); setNewNumber(event.target.value) }} onFocus={() => { setEditingNumber(application.id); setNewNumber(application.admissionNumber) }} placeholder="e.g. 2342" inputMode="numeric"/><button onClick={() => saveNumber(application)} disabled={saving || editingNumber !== application.id}>{saving ? 'Saving…' : 'Save school number'}</button></div>}</>}</article>})}</div> : !loading && <div className="admissions-empty"><Users size={25}/><strong>{query || numberFilter === 'system' ? 'No matching learner records' : 'No learner records yet'}</strong><span>{query || numberFilter === 'system' ? 'Try another search term or return to all learner records.' : 'Save an admission application to automatically create the first learner record.'}</span>{!query && numberFilter !== 'system' && <button onClick={() => onNavigate('Admissions')}>Open admissions</button>}</div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function LearnerExitPage(){
  const [learners,setLearners]=useState([]),[query,setQuery]=useState(''),[selectedId,setSelectedId]=useState(''),[status,setStatus]=useState(''),[saving,setSaving]=useState(false)
  const load=()=>getSecretaryLearnerRecords().then(setLearners).catch(error=>setStatus(error.message));useEffect(()=>{load()},[])
  const active=learners.filter(item=>item.exit?.status!=='Exited'), exited=learners.filter(item=>item.exit?.status==='Exited')
  const needle=query.trim().toLowerCase(), matches=needle?active.filter(item=>[item.learnerName,item.admissionNumber,item.placement?.className,item.grade,item.guardianPhone].some(value=>String(value||'').toLowerCase().includes(needle))).slice(0,8):[]
  const selected=active.find(item=>item.id===selectedId)
  const submit=async event=>{event.preventDefault();if(!selected)return;const form=new FormData(event.currentTarget);if(!window.confirm(`Confirm that ${selected.learnerName} has left the school? Future attendance and fee-plan charges will stop. The closing balance and history will remain.`))return;setSaving(true);try{const saved=await exitLearner(selected.id,Object.fromEntries(form.entries()));setStatus(`${saved.learnerName} is now in the exited learners register. Closing balance: KES ${Number(saved.finance?.balance||0).toLocaleString('en-KE')}.`);setSelectedId('');setQuery('');await load()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <div className="office-page learner-exit-page"><div className="office-page-heading"><div><p className="eyebrow">School office · learner lifecycle</p><h2>Learner exits</h2><span>Stop future fees and operational activity without deleting balances, receipts, attendance or admission history.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel exit-workflow"><div className="panel-heading"><div><h2>Record an exit or transfer</h2><span>Search and review the closing financial position before confirming.</span></div></div><label className="learner-search">Find active learner<input value={query} onChange={event=>{setQuery(event.target.value);setSelectedId('')}} placeholder="Learner name, admission number, class or phone"/></label>{query&&!selected&&<div className="exit-search-results">{matches.length?matches.map(item=><button key={item.id} onClick={()=>{setSelectedId(item.id);setQuery(`${item.learnerName} · ${item.admissionNumber}`)}}><strong>{item.learnerName}</strong><span>{item.admissionNumber} · {item.placement?.className||item.grade}</span><b>KES {Number(item.finance?.balance||0).toLocaleString('en-KE')}</b></button>):<small>No active learner matches the search.</small>}</div>}{selected&&<div className="exit-selected"><header><div><strong>{selected.learnerName}</strong><span>{selected.admissionNumber} · {selected.placement?.className||selected.grade}</span></div><div><small>Closing balance before exit</small><b>KES {Number(selected.finance?.balance||0).toLocaleString('en-KE')}</b></div><button onClick={()=>{setSelectedId('');setQuery('')}}>Change learner</button></header><form onSubmit={submit}><label>Effective exit date<input name="effectiveDate" type="date" defaultValue={new Date().toISOString().slice(0,10)} required/></label><label>Reason<select name="reason" defaultValue="Transferred" required><option>Transferred</option><option>Graduated</option><option>Withdrawn</option><option>Deceased</option><option>Other</option></select></label><label>Last attendance date<input name="lastAttendanceDate" type="date"/></label><label>Destination school<input name="destinationSchool" placeholder="Optional"/></label><label className="exit-notes">Office notes<textarea name="notes" placeholder="Optional reason or follow-up note"/></label><button disabled={saving}>{saving?'Recording exit…':'Confirm learner exit'} <ChevronRight size={16}/></button></form></div>}</section><section className="panel exited-register"><div className="panel-heading"><div><h2>Exited learners register</h2><span>{exited.length} historical learner{exited.length===1?'':'s'} · balances remain auditable</span></div></div>{exited.length?<div>{exited.slice().sort((a,b)=>String(b.exit?.effectiveDate).localeCompare(String(a.exit?.effectiveDate))).map(item=><article key={item.id}><div><strong>{item.learnerName}</strong><small>{item.admissionNumber} · {item.placement?.className||item.grade}</small></div><span>{item.exit.reason}<small>Effective {item.exit.effectiveDate}</small></span><b>KES {Number(item.finance?.balance||0).toLocaleString('en-KE')}<small>remaining</small></b></article>)}</div>:<div className="admissions-empty"><UserRound size={25}/><strong>No learner exits recorded</strong><span>Confirmed transfers and withdrawals will appear here without being deleted.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function ResidencyBatchUpdatePage(){
  const [learners,setLearners]=useState([]),[selectedIds,setSelectedIds]=useState([]),[query,setQuery]=useState(''),[filter,setFilter]=useState('Day scholar'),[printGrade,setPrintGrade]=useState(''),[saving,setSaving]=useState(false),[status,setStatus]=useState('')
  const load=()=>getSecretaryLearnerRecords().then(setLearners).catch(error=>setStatus(error.message)); useEffect(()=>{load()},[])
  const needle=query.trim().toLowerCase(); const shown=learners.filter(learner=>(filter==='All'||(learner.residency||'Day scholar')===filter)&&(!printGrade||filter!=='Boarder'||learner.grade===printGrade)&&(!needle||[learner.learnerName,learner.admissionNumber,learner.grade].some(value=>String(value||'').toLowerCase().includes(needle))))
  const toggle=id=>setSelectedIds(ids=>ids.includes(id)?ids.filter(item=>item!==id):[...ids,id])
  const selectShown=()=>setSelectedIds(ids=>[...new Set([...ids,...shown.map(item=>item.id)])])
  const update=async residency=>{
    if(!selectedIds.length)return
    const label=residency==='Boarder'?'Boarders':'Day scholars'
    const selected=learners.filter(learner=>selectedIds.includes(learner.id))
    const broughtForwardBalances={}
    for(const learner of selected.filter(item=>item.finance?.importedBalance&&!item.finance?.balanceComponentsRecorded)){
      const answer=window.prompt(`${learner.learnerName} has a legacy imported balance of KES ${Number(learner.finance?.balance||0).toLocaleString('en-KE')}. Enter only the brought-forward arrears to preserve; the current ${residency} fee plan will be added automatically.`,'0')
      if(answer===null)return
      const value=Number(answer)
      if(!Number.isFinite(value)||value<0){setStatus(`Enter a valid brought-forward balance for ${learner.learnerName}.`);return}
      broughtForwardBalances[learner.id]=value
    }
    if(!window.confirm(`Mark ${selectedIds.length} selected learner${selectedIds.length===1?'':'s'} as ${label}? Their matching grade fee plans and balances will update automatically.`))return
    setSaving(true)
    try{const result=await updateLearnerResidencyBatch({admissionIds:selectedIds,residency,broughtForwardBalances});setStatus(result.message||`${result.updated} learner${result.updated===1?'':'s'} updated as ${label}.`);setSelectedIds([]);load()}catch(error){setStatus(error.message)}finally{setSaving(false)}
  }
  const grades=['Baby Class','PP1','PP2',...Array.from({length:9},(_,index)=>`Grade ${index+1}`)]
  const boarderCount=learners.filter(learner=>(learner.residency||'Day scholar')==='Boarder'&&(!printGrade||learner.grade===printGrade)).length
  const printBoarders=()=>{const previewWindow=window.open(boarderRegisterPdfUrl(printGrade),'_blank');if(!previewWindow)return setStatus('Your browser blocked the boarding register. Allow pop-ups for this site, then try again.');setStatus('Opening the print-ready boarding register in a new tab. Use its print icon, or press Ctrl+P.')}
  return <div className="office-page residency-batch-page"><div className="office-page-heading"><div><p className="eyebrow">School office · learner category</p><h2>Boarding update</h2><span>Update learner categories in a batch, then print a clean boarding register by grade whenever it is needed.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel boarder-register-panel"><span className="boarder-register-icon"><GraduationCap size={21}/></span><div><h2>Boarding register</h2><p>Choose a grade to preview and print confirmed boarders only. When Boarder is selected below, the list follows the same grade.</p></div><label>Register grade<select value={printGrade} onChange={event=>setPrintGrade(event.target.value)}><option value="">All grades</option>{grades.map(grade=><option key={grade}>{grade}</option>)}</select></label><button type="button" onClick={printBoarders}><Printer size={17}/> Preview & print <span>{boarderCount} boarders</span></button></section><section className="panel residency-batch-panel"><div className="residency-toolbar"><label>Show<select value={filter} onChange={event=>setFilter(event.target.value)}><option>Day scholar</option><option>Boarder</option><option>All</option></select></label><label className="residency-search">Find learner<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Name, admission number or grade"/></label><button type="button" onClick={selectShown} disabled={!shown.length}>Select shown ({shown.length})</button></div><div className="residency-confirm"><div><strong>{selectedIds.length} selected</strong><span>{filter==='Boarder'?'Move selected learners out of boarding if needed.':'Choose the category to apply to the selected learners.'}</span></div><div>{filter!=='Boarder'&&<button className="mark-boarder" onClick={()=>update('Boarder')} disabled={saving||!selectedIds.length}>{saving?'Saving…':'Mark as Boarders'} <ChevronRight size={16}/></button>}<button className="mark-day-scholar" onClick={()=>update('Day scholar')} disabled={saving||!selectedIds.length}>Mark as Day scholars</button></div></div>{shown.length?<div className="residency-learner-list">{shown.map(learner=><label key={learner.id}><input type="checkbox" checked={selectedIds.includes(learner.id)} onChange={()=>toggle(learner.id)}/><span className="admission-initials">{learner.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><span><strong>{learner.learnerName}</strong><small>{learner.admissionNumber} · {learner.placement?.className||learner.grade}</small></span><em className={(learner.residency||'Day scholar')==='Boarder'?'boarder':''}>{learner.residency||'Day scholar'}</em></label>)}</div>:<div className="admissions-empty"><GraduationCap size={25}/><strong>No learners match this view</strong><span>Try a different learner category or search.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}
function ContactUpdatesPage(){
  const [learners,setLearners]=useState([]),[query,setQuery]=useState(''),[editing,setEditing]=useState(null),[saving,setSaving]=useState(false),[status,setStatus]=useState('')
  const load=()=>getAdmissions().then(setLearners).catch(error=>setStatus(error.message)); useEffect(()=>{load()},[])
  const filtered=learners.filter(item=>!item.guardianPhone).filter(item=>!query.trim()||[item.learnerName,item.admissionNumber,item.grade,item.guardianName].some(value=>String(value||'').toLowerCase().includes(query.trim().toLowerCase())))
  const save=async(event,learner)=>{event.preventDefault();const form=new FormData(event.currentTarget);setSaving(true);try{const saved=await updateAdmission(learner.id,{...learner,fatherName:String(form.get('fatherName')||'').trim(),fatherPhone:String(form.get('fatherPhone')||'').trim(),motherName:String(form.get('motherName')||'').trim(),motherPhone:String(form.get('motherPhone')||'').trim()});setLearners(items=>items.map(item=>item.id===saved.id?saved:item));setEditing(null);setStatus(`${saved.learnerName}'s contact details have been saved.`)}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <div className="office-page contact-updates-page"><div className="office-page-heading"><div><p className="eyebrow">School office · data completion</p><h2>Contact updates</h2><span>Complete parent contacts for learners whose admissions have no saved phone number.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel contact-updates-panel"><div className="panel-heading"><div><h2>Guardian contacts pending</h2><span>{filtered.length} learner{filtered.length===1?'':'s'} shown</span></div></div><label className="learner-search">Find learner by name, admission number or grade<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search learners without a phone number"/></label>{filtered.length?<div className="contact-update-list">{filtered.map(learner=><article key={learner.id}><div><span className="admission-initials">{learner.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><span><strong>{learner.learnerName}</strong><small>{learner.admissionNumber} · {learner.grade}</small></span><button onClick={()=>setEditing(editing===learner.id?null:learner.id)}>{editing===learner.id?'Close':'Add contacts'}</button></div>{editing===learner.id&&<form onSubmit={event=>save(event,learner)}><label>Father's name<input name="fatherName" defaultValue={learner.fatherName||''}/></label><label>Father's phone<input name="fatherPhone" type="tel" defaultValue={learner.fatherPhone||''} placeholder="2547XXXXXXXX"/></label><label>Mother / guardian name<input name="motherName" defaultValue={learner.motherName||learner.guardianName||''}/></label><label>Mother / guardian phone<input name="motherPhone" type="tel" defaultValue={learner.motherPhone||''} placeholder="2547XXXXXXXX"/></label><button disabled={saving}>{saving?'Saving…':'Save contacts'}</button></form>}</article>)}</div>:<div className="admissions-empty"><UserRound size={25}/><strong>No matching contact updates</strong><span>All learner contacts may already be complete, or try another search.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function RepeatedAdmissionNumbersPage(){
  const [learners,setLearners]=useState([]),[query,setQuery]=useState(''),[status,setStatus]=useState('')
  const load=()=>getAdmissions().then(setLearners).catch(error=>setStatus(error.message));useEffect(()=>{load()},[])
  const repeated=learners.filter(item=>/^\d+R\d*$/.test(String(item.admissionNumber||''))).filter(item=>!query.trim()||[item.learnerName,item.admissionNumber,item.grade,item.guardianName].some(value=>String(value||'').toLowerCase().includes(query.trim().toLowerCase())))
  return <div className="office-page"><div className="office-page-heading"><div><p className="eyebrow">School office · record review</p><h2>Repeated admission numbers</h2><span>Learners imported with an R label because their original school admission number was repeated.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel repeated-numbers-panel"><div className="panel-heading"><div><h2>Repeated-number learners</h2><span>{repeated.length} learner{repeated.length===1?'':'s'} shown</span></div></div><label className="learner-search">Find learner or admission number<input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search repeated-number records"/></label>{repeated.length?<div className="contact-update-list">{repeated.map(learner=><article key={learner.id}><div><span className="admission-initials">{learner.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><span><strong>{learner.learnerName}</strong><small>{learner.grade} · Original number: {learner.sourceAdmissionNumber||'Not recorded'}</small></span><b className="repeat-number">{learner.admissionNumber}</b></div></article>)}</div>:<div className="admissions-empty"><FileText size={25}/><strong>No repeated admission numbers found</strong><span>Repeated records will appear here as numbers such as 2342R.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function SecretaryFeeLookupPage(){
  const initial=window.sessionStorage.getItem('st_dorothy_fee_lookup_query')||'';const [query,setQuery]=useState(initial),[results,setResults]=useState([]),[loading,setLoading]=useState(false),[status,setStatus]=useState('')
  useEffect(()=>{window.sessionStorage.removeItem('st_dorothy_fee_lookup_query');if(initial.length>=2)lookup(initial)},[])
  const lookup=async value=>{const term=String(value||'').trim();if(term.length<2){setStatus('Enter at least two characters to find a learner.');return}setLoading(true);setStatus('');try{setResults(await getSecretaryFeeLookup(term))}catch(error){setStatus(error.message)}finally{setLoading(false)}}
  const submit=event=>{event.preventDefault();lookup(query)}
  const money=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`
  return <div className="office-page fee-lookup-page"><div className="office-page-heading"><div><p className="eyebrow">School office · read-only finance</p><h2>Learner fee lookup</h2><span>Find a learner using a name, admission number, or parent/guardian phone number.</span></div></div><section className="panel lookup-panel"><form onSubmit={submit}><label><span>Find learner</span><div className="lookup-input"><Search size={17}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Learner name, admission no. or guardian phone" autoFocus/></div></label><button disabled={loading}>{loading?'Searching…':'Look up learner'} <ChevronRight size={17}/></button></form>{results.length?<div className="lookup-results">{results.map(item=><article key={item.id}><span className="admission-initials">{item.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><div><strong>{item.learnerName}</strong><small>Admission no. {item.admissionNumber} · {item.className}</small><small>Guardian phone: {item.guardianPhone||'Not saved'}</small></div><section><span>Current balance</span><b>{item.finance.balance===null?'Fee plan pending':money(item.finance.balance)}</b></section></article>)}</div>:!loading&&query&&<div className="admissions-empty"><Users size={25}/><strong>No learner found</strong><span>Check the spelling, admission number, or parent phone number and try again.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function SmartClassPlacementPage({ onNavigate }) {
  const [academicYear,setAcademicYear]=useState('2027'); const [term,setTerm]=useState('Term 1'); const [suggestions,setSuggestions]=useState([]); const [selected,setSelected]=useState(new Set()); const [loading,setLoading]=useState(true); const [saving,setSaving]=useState(false); const [status,setStatus]=useState('')
  const load=()=>{setLoading(true);return getPlacementSuggestions(academicYear).then(result=>{setSuggestions(result.suggestions||[]);setSelected(new Set((result.suggestions||[]).filter(item=>item.classId).map(item=>item.admissionId)))}).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))}
  useEffect(()=>{load()},[])
  const toggle=id=>setSelected(items=>{const next=new Set(items);next.has(id)?next.delete(id):next.add(id);return next})
  const place=async()=>{const ids=[...selected];if(!ids.length)return; if(!window.confirm(`Place ${ids.length} learner${ids.length===1?'':'s'} using the reviewed suggestions? This creates confirmed class placements.`))return;setSaving(true);try{const result=await autoPlaceLearners({academicYear,term,admissionIds:ids});setStatus(`${result.placed} learner${result.placed===1?' was':'s were'} placed successfully.${result.skipped?` ${result.skipped} could not be placed.`:''}`);await load()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  const ready=suggestions.filter(item=>item.classId); const unavailable=suggestions.filter(item=>!item.classId)
  return <div className="office-page placement-page"><div className="office-page-heading"><div><p className="eyebrow">School office · placement assistant</p><h2>Smart class placement</h2><span>Review balanced stream recommendations before creating confirmed learner placements.</span></div><button onClick={load}>Refresh suggestions <ChevronRight size={16}/></button></div><section className="panel report-period"><form onSubmit={event=>{event.preventDefault();load()}}><label>Academic year<input value={academicYear} onChange={event=>setAcademicYear(event.target.value)} inputMode="numeric" pattern="[0-9]{4}" required/></label><label>Term<select value={term} onChange={event=>setTerm(event.target.value)}><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></label><button type="submit">Build suggestions</button></form></section><section className="panel full-panel"><div className="panel-heading"><div><h2>Placement preview</h2><span>{loading?'Preparing recommendations…':`${ready.length} learner${ready.length===1?'':'s'} can be placed · ${unavailable.length} need attention`}</span></div><button disabled={saving||!selected.size} onClick={place}>{saving?'Placing learners…':`Confirm ${selected.size} placement${selected.size===1?'':'s'}`} <ChevronRight size={16}/></button></div>{ready.length?<div className="placement-suggestions">{ready.map(item=><article key={item.admissionId}><label><input type="checkbox" checked={selected.has(item.admissionId)} onChange={()=>toggle(item.admissionId)}/><span><strong>{item.learnerName}</strong><small>{item.admissionNumber||'Admission no. pending'} · {item.grade}</small></span></label><div><strong>{item.className}</strong><small>{item.occupancy}/{item.capacity} after placement</small></div><em>{item.reason}</em></article>)}</div>:!loading&&<div className="admissions-empty"><GraduationCap size={25}/><strong>No learners ready for automatic placement</strong><span>All unplaced learners either need an active class or have already been assigned.</span><button onClick={()=>onNavigate('Class setup')}>Open class setup</button></div>}</section>{unavailable.length>0&&<section className="panel full-panel"><div className="panel-heading"><h2>Needs attention</h2><span>Create capacity before these learners can be placed.</span></div><OfficeTable headers={['Learner','Grade','Reason']} rows={unavailable.map(item=>[item.learnerName,item.grade,item.reason])}/></section>}{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function AssistedManualPlacement({ onNavigate }) {
  const [learners,setLearners]=useState([])
  const [academicYear,setAcademicYear]=useState('2027')
  const [term,setTerm]=useState('Term 1')
  const [query,setQuery]=useState('')
  const [selectedId,setSelectedId]=useState('')
  const [advice,setAdvice]=useState(null)
  const [selectedClassId,setSelectedClassId]=useState('')
  const [overrideReason,setOverrideReason]=useState('')
  const [loading,setLoading]=useState(true)
  const [saving,setSaving]=useState(false)
  const [status,setStatus]=useState('')
  const loadLearners=()=>{setLoading(true);return getAdmissions().then(items=>setLearners(items.filter(item=>item.exit?.status!=='Exited'&&!item.placement))).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))}
  useEffect(()=>{loadLearners()},[])
  const needle=query.trim().toLowerCase()
  const matches=needle?learners.filter(item=>[item.learnerName,item.admissionNumber,item.grade,item.guardianPhone].some(value=>String(value||'').toLowerCase().includes(needle))).slice(0,10):[]
  const choose=async learner=>{setSelectedId(learner.id);setQuery(`${learner.learnerName} · ${learner.admissionNumber||learner.grade}`);setAdvice(null);setSelectedClassId('');setOverrideReason('');setLoading(true);try{const result=await getManualPlacementAdvice(learner.id,academicYear);setAdvice(result);setSelectedClassId(result.recommendedClassId||'')}catch(error){setStatus(error.message)}finally{setLoading(false)}}
  const rebuild=async()=>{const learner=learners.find(item=>item.id===selectedId);if(learner)await choose(learner)}
  const selectedClass=advice?.candidates?.find(item=>item.id===selectedClassId)
  const overridden=Boolean(selectedClassId&&advice?.recommendedClassId&&selectedClassId!==advice.recommendedClassId)
  const save=async event=>{event.preventDefault();if(!advice||!selectedClass?.eligible)return;setSaving(true);try{const saved=await saveClassPlacement({admissionId:advice.learner.id,classId:selectedClass.id,academicYear,term,decision:'Confirmed',placementMode:overridden?'Smart-assisted override':'Smart-assisted recommendation',recommendedClassId:advice.recommendedClassId,overrideReason:overridden?overrideReason:'',notes:overridden?`Smart recommendation overridden: ${overrideReason}`:`Accepted smart recommendation: ${selectedClass.reason}`});setStatus(`${saved.admission.learnerName} has been placed in ${saved.placement.className}. The recommendation decision and fee plan were recorded.`);setAdvice(null);setSelectedId('');setQuery('');await loadLearners()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <div className="assisted-manual-placement"><section className="panel manual-placement-controls"><div className="panel-heading"><div><h2>Place one learner with smart advice</h2><span>The system ranks eligible streams; the school office makes the final choice.</span></div></div><div className="manual-placement-period"><label>Academic year<input value={academicYear} onChange={event=>{setAcademicYear(event.target.value);setAdvice(null);setSelectedClassId('')}} inputMode="numeric" pattern="[0-9]{4}"/></label><label>Term<select value={term} onChange={event=>setTerm(event.target.value)}><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></label>{selectedId&&<button onClick={rebuild}>Rebuild advice</button>}</div><label className="manual-learner-search">Search an unplaced learner<input value={query} onChange={event=>{setQuery(event.target.value);setSelectedId('');setAdvice(null)}} placeholder="Learner name, admission number, grade or guardian phone" autoComplete="off"/></label>{query&&!selectedId&&<div className="manual-learner-results">{matches.length?matches.map(item=><button key={item.id} onClick={()=>choose(item)}><span><strong>{item.learnerName}</strong><small>{item.admissionNumber||'Admission pending'} · {item.grade}</small></span><ChevronRight size={17}/></button>):!loading&&<small>No unplaced learner matches this search.</small>}</div>}</section>{loading&&selectedId&&<section className="panel manual-advice-loading">Building balanced class advice…</section>}{advice&&<form className="panel manual-placement-advice" onSubmit={save}><div className="manual-selected-learner"><div><p className="eyebrow">Selected learner</p><h2>{advice.learner.learnerName}</h2><span>{advice.learner.admissionNumber||'Admission pending'} · {advice.learner.grade}</span></div><button type="button" onClick={()=>{setSelectedId('');setAdvice(null);setQuery('')}}>Change learner</button></div><div className="manual-advice-heading"><div><h3>Recommended streams</h3><p>Only active {advice.learner.grade} classes for {academicYear} are shown.</p></div><span>{advice.candidates.filter(item=>item.eligible).length} eligible</span></div>{advice.candidates.length?<div className="manual-class-options">{advice.candidates.map(item=><label key={item.id} className={`${selectedClassId===item.id?'selected ':''}${item.eligible?'':'full'}`}><input type="radio" name="classId" value={item.id} checked={selectedClassId===item.id} disabled={!item.eligible} onChange={()=>{setSelectedClassId(item.id);setOverrideReason('')}}/><span className={`recommendation ${item.recommendation.toLowerCase().replaceAll(' ','-')}`}>{item.recommendation}</span><strong>{item.className}</strong><small>{item.enrolled}/{item.capacity} learners · {item.remaining} spaces remaining</small><p>{item.reason}</p></label>)}</div>:<div className="admissions-empty"><GraduationCap size={25}/><strong>No matching classes are available</strong><span>Create an active {advice.learner.grade} class for {academicYear}, then rebuild the advice.</span><button type="button" onClick={()=>onNavigate('Class setup')}>Open class setup</button></div>}{overridden&&<label className="manual-override-reason">Reason for overriding the best match<textarea value={overrideReason} onChange={event=>setOverrideReason(event.target.value)} placeholder="e.g. Parent request, learning-support need, or approved stream decision" required/></label>}<div className="manual-placement-confirm"><div><span>Final class</span><strong>{selectedClass?.className||'Select an eligible class'}</strong><small>{overridden?'Smart recommendation overridden — reason required':'Smart recommendation accepted'}</small></div><button disabled={saving||!selectedClass?.eligible||(overridden&&!overrideReason.trim())}>{saving?'Confirming placement…':'Confirm manual placement'} <ChevronRight size={17}/></button></div></form>}{!loading&&!learners.length&&<section className="panel admissions-empty"><GraduationCap size={25}/><strong>No unplaced learners available</strong><span>Newly admitted learners will appear here until they receive a confirmed class placement.</span></section>}{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function SmartPlacementWorkspace({onNavigate}){
  const [mode,setMode]=useState('manual')
  return <div className="smart-placement-workspace"><nav className="placement-mode-tabs" aria-label="Placement mode"><button className={mode==='manual'?'active':''} onClick={()=>setMode('manual')}><UserRound size={19}/><span><strong>Place one learner</strong><small>Choose manually with ranked smart advice</small></span></button><button className={mode==='bulk'?'active':''} onClick={()=>setMode('bulk')}><GraduationCap size={19}/><span><strong>Bulk smart placement</strong><small>Review and confirm multiple recommendations</small></span></button></nav>{mode==='manual'?<AssistedManualPlacement onNavigate={onNavigate}/>:<SmartClassPlacementPage onNavigate={onNavigate}/>}</div>
}

function ClassPlacementPage({ onNavigate }) {
  const [admissions, setAdmissions] = useState([])
  const [placementData, setPlacementData] = useState({ defaultClassCapacity: 35, classes: [], placements: [] })
  const [selectedId, setSelectedId] = useState('')
  const [selectedClass, setSelectedClass] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const load = () => {
    setLoading(true)
    return Promise.all([getAdmissions(), getClassPlacements()]).then(([applications, placements]) => {
      setAdmissions(applications)
      setPlacementData(placements)
      const selected = applications.find(application => application.id === selectedId) || applications.find(application => !application.placement) || applications[0]
      setSelectedId(selected?.id || '')
      const existing = placements.placements.find(placement => placement.admissionId === selected?.id)
      const available = (placements.classes || []).filter(schoolClass => schoolClass.grade === selected?.grade && schoolClass.status === 'Active')
      setSelectedClass(available.find(schoolClass => schoolClass.className === existing?.className && schoolClass.academicYear === existing?.academicYear)?.id || available[0]?.id || '')
    }).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])
  useEffect(() => { const timer=window.setTimeout(()=>document.querySelectorAll('.placement-form-panel select[name="decision"]').forEach(select=>select.closest('label')?.remove()),0); return()=>window.clearTimeout(timer) }, [selectedId, selectedClass, placementData.placements])
  const activeAdmission = admissions.find(application => application.id === selectedId)
  const existingPlacement = placementData.placements.find(placement => placement.admissionId === selectedId)
  const matchingClasses = activeAdmission ? (placementData.classes || []).filter(schoolClass => schoolClass.grade === activeAdmission.grade && schoolClass.status === 'Active') : []
  const selectedSchoolClass = matchingClasses.find(schoolClass => schoolClass.id === selectedClass) || matchingClasses.find(schoolClass => schoolClass.className === existingPlacement?.className && schoolClass.academicYear === existingPlacement?.academicYear)
  const className = selectedSchoolClass?.className || ''
  const capacity = selectedSchoolClass?.capacity || placementData.defaultClassCapacity || 35
  const otherOccupancy = stream => placementData.placements.filter(placement => placement.className === stream && placement.admissionId !== selectedId && placement.decision !== 'Waitlisted').length
  const streamOccupancy = stream => otherOccupancy(stream) + (existingPlacement?.className === stream && existingPlacement.decision !== 'Waitlisted' ? 1 : 0)
  const chooseLearner = id => {
    const application = admissions.find(item => item.id === id)
    const placement = placementData.placements.find(item => item.admissionId === id)
    setSelectedId(id)
    const available = (placementData.classes || []).filter(schoolClass => schoolClass.grade === application?.grade && schoolClass.status === 'Active')
    setSelectedClass(available.find(schoolClass => schoolClass.className === placement?.className && schoolClass.academicYear === placement?.academicYear)?.id || available[0]?.id || '')
  }
  const save = async event => {
    event.preventDefault()
    if (!activeAdmission || !selectedSchoolClass) return
    const form = new FormData(event.currentTarget)
    setSaving(true)
    try {
      const saved = await saveClassPlacement({ admissionId: activeAdmission.id, classId: selectedSchoolClass.id, academicYear: String(form.get('academicYear') || ''), term: String(form.get('term') || ''), decision: 'Confirmed', assessmentResult: String(form.get('assessmentResult') || ''), notes: String(form.get('notes') || '') })
      setAdmissions(items => items.map(item => item.id === saved.admission.id ? saved.admission : item))
      setPlacementData(current => ({ ...current, classes: saved.classes || current.classes, placements: current.placements.some(item => item.admissionId === saved.placement.admissionId) ? current.placements.map(item => item.admissionId === saved.placement.admissionId ? saved.placement : item) : [saved.placement, ...current.placements] }))
      setStatus(`${saved.admission.learnerName} has been placed in ${saved.placement.className}. The ${saved.placement.term} fee balance of KES ${Number(saved.placement.feePlanAmount||0).toLocaleString('en-KE')} was assigned automatically.`)
    } catch (error) { setStatus(error.message) } finally { setSaving(false) }
  }
  return <div className="office-page placement-page"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>Class placement</h2><span>Assign an admitted learner only to a class created by the administrator.</span></div><button onClick={load}>Refresh placements <ChevronRight size={16}/></button></div><div className="placement-layout"><section className="panel placement-queue"><div className="panel-heading"><h2>Admissions queue</h2><span>{loading ? 'Loading…' : `${admissions.length} admission${admissions.length === 1 ? '' : 's'}`}</span></div>{admissions.length ? admissions.map(application => <button className={application.id === selectedId ? 'placement-queue-item selected' : 'placement-queue-item'} onClick={() => chooseLearner(application.id)} key={application.id}><span className="admission-initials">{application.learnerName.split(' ').map(name => name[0]).join('').slice(0, 2)}</span><span><strong>{application.learnerName}</strong><small>{application.admissionNumber} · {application.grade}</small><em>{application.placement?.className || 'Awaiting placement'}</em></span></button>) : !loading && <div className="admissions-empty"><GraduationCap size={25}/><strong>No admissions ready for placement</strong><span>Save an admission first, then return here to assign a class.</span><button onClick={() => onNavigate('Admissions')}>Open admissions</button></div>}</section><section className="panel placement-form-panel"><div className="panel-heading"><div><h2>{activeAdmission ? activeAdmission.learnerName : 'Select a learner'}</h2><span>{activeAdmission ? `${activeAdmission.admissionNumber} · Requested ${activeAdmission.grade}` : 'Choose an admission from the queue'}</span></div></div>{activeAdmission && (matchingClasses.length ? <form key={`${selectedId}-${selectedClass}-${existingPlacement?.updatedAt || 'new'}`} onSubmit={save}><label>Class stream<select value={selectedClass} onChange={event => setSelectedClass(event.target.value)}>{matchingClasses.map(schoolClass => <option key={schoolClass.id} value={schoolClass.id}>{schoolClass.className} · {schoolClass.academicYear}</option>)}</select></label><div className="capacity-callout"><span>Spaces in {className}</span><strong>{Math.max(0, capacity - streamOccupancy(className))} of {capacity} remaining</strong><small>{streamOccupancy(className)} learner{streamOccupancy(className) === 1 ? '' : 's'} currently placed or reserved</small></div><label>Academic year<input name="academicYear" value={selectedSchoolClass.academicYear} readOnly required/></label><label>Term<select name="term" defaultValue={existingPlacement?.term || 'Term 3'}><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></label><label>Placement decision<select name="decision" defaultValue={existingPlacement?.decision || 'Pending headteacher approval'}><option>Pending headteacher approval</option><option>Confirmed</option><option>Waitlisted</option></select></label><label>Assessment / interview result<input name="assessmentResult" defaultValue={existingPlacement?.assessmentResult || ''} placeholder="Optional result or observation"/></label><label className="placement-notes">Placement notes<textarea name="notes" defaultValue={existingPlacement?.notes || ''} placeholder="Optional reason, support need, or approval note"/></label><button type="submit" disabled={saving || (!existingPlacement || existingPlacement.className !== className) && otherOccupancy(className) >= capacity}>{saving ? 'Saving placement…' : existingPlacement ? 'Update placement' : 'Save placement'} <ChevronRight size={17}/></button></form> : <div className="admissions-empty"><GraduationCap size={25}/><strong>No active class has been set up for {activeAdmission.grade}</strong><span>Ask the administrator to create an active {activeAdmission.grade} stream for the selected academic year.</span></div>)}</section></div>{activeAdmission && matchingClasses.length > 0 && <section className="panel capacity-overview"><div className="panel-heading"><div><h2>{activeAdmission.grade} stream capacity</h2><span>Each stream uses the capacity set by the administrator.</span></div></div><div>{matchingClasses.map(schoolClass => <article className={schoolClass.id === selectedClass ? 'capacity-card active' : 'capacity-card'} key={schoolClass.id}><strong>{schoolClass.className}</strong><span>{streamOccupancy(schoolClass.className)} / {schoolClass.capacity} assigned or reserved</span><div><i style={{ width: `${Math.min(100, streamOccupancy(schoolClass.className) / schoolClass.capacity * 100)}%` }}/></div><button onClick={() => setSelectedClass(schoolClass.id)}>Select stream</button></article>)}</div></section>}{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function ClassListsPage({ teacherOnly = false, profile = null }){
  const [classes,setClasses]=useState([]);const [selectedId,setSelectedId]=useState('');const [status,setStatus]=useState('');const [downloading,setDownloading]=useState(false)
  useEffect(()=>{Promise.all([getSchoolClasses(),teacherOnly?getAcademics():Promise.resolve({assignments:[]})]).then(([items,academics])=>{const assigned=new Set((academics.assignments||[]).filter(item=>item.staffName===profile?.name).map(item=>item.classId));const active=items.filter(item=>item.status==='Active'&&(!teacherOnly||assigned.has(item.id)));setClasses(active);setSelectedId(active[0]?.id||'')}).catch(error=>setStatus(error.message))},[teacherOnly,profile?.name])
  const download=async()=>{if(!selectedId)return;setDownloading(true);try{const response=await fetch(classListWorkbookUrl(selectedId),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The class list could not be prepared.')}const file=await response.blob();const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download='st_dorothy_class_list.xlsx';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);setStatus('Class list downloaded as a branded Excel workbook.')}catch(error){setStatus(error.message)}finally{setDownloading(false)}}
  const preview=()=>{if(!selectedId)return;const previewWindow=window.open(classListPdfUrl(selectedId),'_blank');if(!previewWindow)return setStatus('Your browser blocked the preview window. Allow pop-ups for this site, then try again.');setStatus('Opening the print-ready class list in a new tab. Use its print icon, or press Ctrl+P.')}
  const selected=classes.find(item=>item.id===selectedId)
  return <div className="office-page class-lists-page"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>Class lists</h2><span>Preview and print an official class register, or download Excel when editing is needed.</span></div></div><section className="panel class-list-download"><div><FileText size={28}/><div><h3>Official learner register</h3><p>The printable PDF repeats the full school letterhead, crest, class details, and page number on every page. It includes learner names, admission numbers, and learner category.</p></div></div>{classes.length?<div className="class-list-actions"><label>Class stream<select value={selectedId} onChange={event=>setSelectedId(event.target.value)}>{classes.map(item=><option key={item.id} value={item.id}>{item.className} · {item.academicYear}</option>)}</select></label><div className="class-list-button-group"><button className="class-list-preview" onClick={preview} disabled={!selectedId}>Preview & print <Printer size={17}/></button><button onClick={download} disabled={downloading||!selectedId}>{downloading?'Preparing Excel…':'Download Excel'} <FileText size={17}/></button></div></div>:<div className="admissions-empty"><GraduationCap size={25}/><strong>No active class streams</strong><span>Create or activate classes before preparing class lists.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function SecretaryTeachingStaffListPage(){
  const [staff,setStaff]=useState([]),[staffType,setStaffType]=useState('Teaching'),[formOpen,setFormOpen]=useState(false),[status,setStatus]=useState(''),[saving,setSaving]=useState(false),[downloading,setDownloading]=useState(false)
  const load=()=>getStaff().then(setStaff).catch(error=>setStatus(error.message));useEffect(()=>{load()},[])
  const category=item=>item.staffType||(/teacher|headteacher/i.test(item.role||'')?'Teaching':'Support');const teaching=staff.filter(item=>category(item)==='Teaching'),support=staff.filter(item=>category(item)==='Support')
  const submit=async event=>{event.preventDefault();const form=new FormData(event.currentTarget);setSaving(true);try{const saved=await createStaff({fullName:String(form.get('fullName')||'').trim(),staffType,role:String(form.get('role')||''),phone:String(form.get('phone')||'').trim(),email:String(form.get('email')||'').trim(),employmentStatus:'Active'});setStaff(items=>[...items,saved]);setStatus(`${saved.fullName} was added to ${saved.staffType.toLowerCase()} staff.`);setFormOpen(false);event.currentTarget.reset()}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  const download=async()=>{setDownloading(true);try{const response=await fetch(staffListWorkbookUrl(),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok)throw new Error('The staff register could not be prepared.');const file=await response.blob(),url=URL.createObjectURL(file),link=document.createElement('a');link.href=url;link.download='st_dorothy_school_staff_register.xlsx';document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url)}catch(error){setStatus(error.message)}finally{setDownloading(false)}}
  const print=()=>{const rows=staff.map((item,index)=>`<tr><td>${index+1}</td><td>${item.fullName}</td><td>${category(item)}</td><td>${item.role}</td><td>${item.phone||'—'}</td><td>${item.employmentStatus||'Active'}</td></tr>`).join('')||'<tr><td colspan="6">No staff profiles recorded.</td></tr>';const page=window.open('','_blank');if(!page)return setStatus('Allow pop-ups to open the staff register.');page.document.write(`<!doctype html><html><head><title>St. Dorothy School staff register</title><style>body{font-family:Arial;color:#173662;padding:28px}header{text-align:center;border-bottom:2px solid #d69b16;padding-bottom:12px}h1{font-size:22px;margin:0 0 6px}h2{font-size:16px;margin:20px 0 10px}small{color:#60748a}table{width:100%;border-collapse:collapse;font-size:11px}th{background:#173f72;color:#fff;text-align:left;padding:8px}td{padding:8px;border-bottom:1px solid #dce6ef}tr:nth-child(even){background:#f5f9fd}@media print{body{padding:0}}</style></head><body><header><h1>ST. DOROTHY'S SCHOOL MASSIMO</h1><small>P.O. Box 36-60607, Mikinduri, Meru, Kenya · +254 722 841 569</small></header><h2>SCHOOL STAFF REGISTER</h2><small>Teaching staff: ${teaching.length} · Support staff: ${support.length} · Generated ${new Date().toLocaleString('en-KE')}</small><table><thead><tr><th>No.</th><th>Name</th><th>Category</th><th>Role</th><th>Phone</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);page.document.close();page.focus();setTimeout(()=>page.print(),250)}
  const roleOptions=staffType==='Teaching'?['Headteacher','Deputy Headteacher','Teacher','Class Teacher']:['Secretary','Bursar','Support Staff']
  return <div className="office-page teaching-staff-list-page school-staff-page"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>School staff</h2><span>Maintain a complete teaching and support-staff register.</span></div><button onClick={()=>setFormOpen(open=>!open)}>{formOpen?'Close form':'Add staff'} <ChevronRight size={16}/></button></div>{formOpen&&<section className="panel school-staff-form"><div className="staff-type-toggle"><button type="button" className={staffType==='Teaching'?'active':''} onClick={()=>setStaffType('Teaching')}>Teaching staff</button><button type="button" className={staffType==='Support'?'active':''} onClick={()=>setStaffType('Support')}>Support staff</button></div><form onSubmit={submit}><label>Full name<input name="fullName" required/></label><label>Role<select name="role">{roleOptions.map(role=><option key={role}>{role}</option>)}</select></label><label>Mobile number<input name="phone" type="tel" placeholder="2547XXXXXXXX"/></label><label>Email (optional)<input name="email" type="email"/></label><button disabled={saving}>{saving?'Saving…':`Add ${staffType.toLowerCase()} staff`} <ChevronRight size={16}/></button></form></section>}<section className="panel school-staff-register"><div className="staff-register-heading"><div><Users size={24}/><div><h3>Branded school staff register</h3><p>{teaching.length} teaching staff · {support.length} support staff</p></div></div><div className="staff-register-actions"><button onClick={print}><Printer size={16}/> Print register</button><button onClick={download} disabled={downloading}>{downloading?'Preparing…':'Download Excel'} <FileText size={16}/></button></div></div><div className="school-staff-groups"><article><h3>Teaching staff <span>{teaching.length}</span></h3>{teaching.length?teaching.map(item=><p key={item.id}><strong>{item.fullName}</strong><span>{item.role} · {item.phone||'Phone pending'}</span></p>):<small>No teaching staff recorded.</small>}</article><article><h3>Support staff <span>{support.length}</span></h3>{support.length?support.map(item=><p key={item.id}><strong>{item.fullName}</strong><span>{item.role} · {item.phone||'Phone pending'}</span></p>):<small>No support staff recorded.</small>}</article></div></section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function SecretaryParentPortalPage(){const [learners,setLearners]=useState([]);const [selected,setSelected]=useState('');const [activation,setActivation]=useState(null);const [status,setStatus]=useState('');const [saving,setSaving]=useState(false);useEffect(()=>{getAdmissions().then(setLearners).catch(error=>setStatus(error.message))},[]);const create=async()=>{if(!selected)return;setSaving(true);try{const result=await createParentPortal(selected);setActivation(result.activation);setStatus('Parent portal account created. Share the activation code privately.')}catch(error){setStatus(error.message)}finally{setSaving(false)}};return <div className="office-page"><div className="office-page-heading"><div><p className="eyebrow">School office</p><h2>Parent portal access</h2><span>Create a secure parent account from the learner’s saved guardian phone number.</span></div></div><section className="panel class-list-download"><div><UserRound size={28}/><div><h3>Create parent access</h3><p>Select a registered learner. The system uses the saved guardian phone and creates one account that can show every child linked to that number.</p></div></div><div className="class-list-actions"><label>Learner<select value={selected} onChange={event=>{setSelected(event.target.value);setActivation(null)}}><option value="">Select learner</option>{learners.map(item=><option value={item.id} key={item.id}>{item.learnerName} · {item.admissionNumber} · {item.guardianPhone}</option>)}</select></label><button onClick={create} disabled={!selected||saving}>{saving?'Creating…':'Create parent portal'} <ChevronRight size={17}/></button></div>{activation&&<div className="activation-result"><p className="eyebrow">Share privately now</p><h2>Parent activation code</h2><strong>{activation.code}</strong><span>Expires {new Intl.DateTimeFormat('en-KE',{dateStyle:'medium',timeStyle:'short'}).format(new Date(activation.expiresAt))}</span><p>Send this code only to the guardian. They use it once from Parent Portal to choose their own password.</p></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}

function SecretaryDashboardPage({onNavigate}){
  const [completed,setCompleted]=useState([]); const [notice,setNotice]=useState(''); const [learners,setLearners]=useState([]); const [loading,setLoading]=useState(true)
  const tasks=['Call guardians with missing documents','Prepare Grade 1 admission letters','Update learner transfer records','Publish the parent meeting notice']
  const load=()=>{setLoading(true);getAdmissions().then(setLearners).catch(error=>setNotice(error.message)).finally(()=>setLoading(false))}
  useEffect(load,[])
  const toggle=item=>{const done=completed.includes(item);setCompleted(items=>done?items.filter(entry=>entry!==item):[...items,item]);setNotice(done?`${item} marked as not completed.`:`${item} marked as completed.`)}
  const missingBirth=learners.filter(item=>!item.birthCertificateProvided).length, missingPhone=learners.filter(item=>!item.guardianPhone).length, pendingPlacement=learners.filter(item=>!item.placement||item.placement.decision!=='Confirmed').length
  const percentage=count=>learners.length?Math.round(count/learners.length*100):0
  const queue=learners.slice().sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''))).slice(0,4)
  return <><div className="metrics secretary-metrics"><Metric icon={Users} label="Registered learners" value={loading?'…':learners.length} detail="Saved learner records"/><Metric icon={GraduationCap} label="Placements to review" value={loading?'…':pendingPlacement} detail="Not yet confirmed" tone="green"/><Metric icon={FileText} label="Birth documents pending" value={loading?'…':missingBirth} detail="Marked as not received" tone="purple"/><Metric icon={UserRound} label="Guardian contacts pending" value={loading?'…':missingPhone} detail="No saved phone number"/></div><BursarBalanceLookup onOpen={()=>onNavigate('Learner records')} actionLabel="Open learner records"/><div className="secretary-grid"><section className="panel admission-queue"><div className="panel-heading"><h2>Recent learner records</h2><a onClick={()=>onNavigate('Admissions')}>View all <ChevronRight size={16}/></a></div>{queue.length?queue.map(item=><div className="admission-row" key={item.id}><span>{item.learnerName.split(' ').map(n=>n[0]).join('').slice(0,2)}</span><div><strong>{item.learnerName}</strong><small>{item.admissionNumber||'Number pending'} · {item.placement?.className||item.grade}</small></div><button onClick={()=>onNavigate('Admissions')}>{item.placement?.decision==='Confirmed'?'Placed':'Review record'}</button></div>):!loading&&<div className="admissions-empty"><Users size={25}/><strong>No learner records yet</strong><span>Import the school register or capture the first admission to populate this dashboard.</span><button onClick={()=>onNavigate('Bulk learner import')}>Import learner register</button></div>}</section><section className="panel action-list office-priorities"><div className="panel-heading"><h2>My office checklist</h2><span>{completed.length}/{tasks.length} completed</span></div>{tasks.map((item,index)=>{const done=completed.includes(item);return <div className={done?'task completed':'task'} key={item}><button aria-label={`${done?'Reopen':'Complete'} ${item}`} aria-pressed={done} onClick={()=>toggle(item)}>{done&&<ClipboardCheck size={13}/>}</button><span>{item}</span><time>{done?'Completed':index<2?'Due today':'This week'}</time></div>})}</section><section className="panel document-status"><div className="panel-heading"><h2>Record completeness</h2><span>Live data</span></div>{[['Birth certificates',learners.length-missingBirth],['Date of birth',learners.filter(item=>item.dateOfBirth).length],['Guardian phone',learners.length-missingPhone]].map(([label,count])=><div className="document-row" key={label}><span>{label}</span><div><i style={{width:`${percentage(count)}%`}}/></div><strong>{learners.length?`${count}/${learners.length}`:'—'}</strong></div>)}</section><section className="panel office-permissions"><div className="panel-heading"><h2>Office access</h2><button onClick={load}>Refresh</button></div><LockKeyhole size={24}/><p>You can manage admissions, learner profiles, guardian contacts and notices. Finance, marks, payroll and confidential welfare notes stay restricted.</p></section></div>{notice&&<button className="parent-toast" onClick={()=>setNotice('')}><ClipboardCheck size={17}/><span>{notice}</span><b>×</b></button>}</>}
function LearnerImportPage(){const [preview,setPreview]=useState(null);const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);const upload=async event=>{const file=event.target.files?.[0];if(!file)return;setBusy(true);try{const encoded=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file)});setPreview(await previewLearnerImport(encoded));setStatus('Review the counts below. Repeated admission numbers will be imported with an R label.')}catch(error){setStatus(error.message)}finally{setBusy(false)}};const commit=async()=>{if(!preview||!window.confirm('Import these learner records? Repeated admission numbers will receive an R label.'))return;setBusy(true);try{const result=await commitLearnerImport(preview.rows);setStatus(`${result.imported} learner records imported. ${result.skipped} records were already on the portal.`);setPreview(null)}catch(error){setStatus(error.message)}finally{setBusy(false)}};return <div className="office-page"><div className="office-page-heading"><div><p className="eyebrow">System administration · protected import</p><h2>Bulk learner import</h2><span>Upload the school register. Repeated admission numbers receive an R label so every learner can be onboarded.</span></div></div><section className="panel class-list-download"><div><Users size={28}/><div><h3>Import learner register</h3><p>Reads names, classes, dates of birth, father and mother/guardian contacts. No data is saved until you review and confirm.</p></div></div><div className="class-list-actions"><label>Excel workbook<input type="file" accept=".xlsx" onChange={upload} disabled={busy}/></label></div>{preview&&<div><p><strong>{preview.summary.total}</strong> rows read · <strong>{preview.summary.ready}</strong> ready to import · <strong>{preview.summary.review}</strong> repeated-number records will receive R.</p><button onClick={commit} disabled={busy}>{busy?'Importing…':'Import learner records'} <ChevronRight size={17}/></button><div className="mark-register">{preview.rows.filter(row=>row.issues.length).slice(0,20).map(row=><label key={row.row}><span>{row.learnerName} · {row.grade} · row {row.row}</span><b>{row.issues.join(' / ')}</b></label>)}</div></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}

function TeacherImportPage(){const [preview,setPreview]=useState(null);const [result,setResult]=useState(null);const [status,setStatus]=useState('');const [busy,setBusy]=useState(false);const upload=async event=>{const file=event.target.files?.[0];if(!file)return;setBusy(true);setResult(null);try{const encoded=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(',')[1]);reader.onerror=reject;reader.readAsDataURL(file)});setPreview(await previewTeacherImport(encoded));setStatus('Workbook checked. Review the teacher count before creating accounts.')}catch(error){setStatus(error.message)}finally{setBusy(false)}};const commit=async()=>{if(!preview||!window.confirm(`Create ${preview.summary.ready} teacher profiles and portal accounts?`))return;setBusy(true);try{const imported=await commitTeacherImport(preview.rows.filter(row=>row.ready));setResult(imported);setPreview(null);setStatus(`${imported.imported} teacher accounts created. ${imported.skipped} records were skipped.`)}catch(error){setStatus(error.message)}finally{setBusy(false)}};const download=()=>{if(!result?.activations?.length)return;const safe=value=>`"${String(value??'').replaceAll('"','""')}"`;const csv=['Teacher,Sign-in phone,One-time code,Code expires',...result.activations.map(item=>[item.name,item.identifier,item.code,item.expiresAt].map(safe).join(','))].join('\r\n');const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));link.download=`st-dorothy-teacher-activation-register-${new Date().toISOString().slice(0,10)}.csv`;link.click();URL.revokeObjectURL(link.href)};return <div className="office-page"><div className="office-page-heading"><div><p className="eyebrow">System administration · protected import</p><h2>Bulk teacher accounts</h2><span>Create teaching profiles and secure portal accounts from one Excel register. Phone numbers become sign-in IDs.</span></div></div><section className="panel class-list-download teacher-import-panel"><div><Users size={28}/><div><h3>Import teacher contacts</h3><p>Expected columns: number, teacher name, and mobile contact. The system normalizes Kenyan numbers and skips existing accounts or staff profiles.</p></div></div><div className="class-list-actions"><label>Excel workbook<input type="file" accept=".xlsx" onChange={upload} disabled={busy}/></label></div>{preview&&<div className="teacher-import-review"><p><strong>{preview.summary.total}</strong> teachers read · <strong>{preview.summary.ready}</strong> ready · <strong>{preview.summary.review}</strong> need review</p><button onClick={commit} disabled={busy||!preview.summary.ready}>{busy?'Creating accounts…':'Create teacher accounts'} <ChevronRight size={17}/></button><div className="mark-register">{preview.rows.map(row=><label key={row.row}><span>{row.name} · {row.phone}</span><b className={row.ready?'ready':'review'}>{row.ready?'Ready':row.issues.join(' / ')}</b></label>)}</div></div>}{result?.activations?.length>0&&<div className="teacher-activation-register"><div><h3>Activation register</h3><p>Download and store this file securely. The codes are shown only in this result and expire after 24 hours.</p></div><button onClick={download}>Download activation register</button><div>{result.activations.map(item=><article key={item.identifier}><strong>{item.name}</strong><span>{item.identifier}</span><code>{item.code}</code></article>)}</div></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}

function SecretaryContent({ page, onNavigate, calendarEvents, onAddCalendarEvent }){
  const [notice, setNotice] = useState('')
  const admissions = [['Faith Wambui','Grade 4','Application received'],['Brian Kiptoo','Grade 7','Interview to schedule'],['Aisha Mohamed','Grade 2','Documents to verify'],['Kevin Otieno','Grade 1','Awaiting placement']]
  if(page==='Dashboard') return <SecretaryDashboardPage onNavigate={onNavigate}/>
  if(page==='SMS to parents') return <ConnectedSecretarySmsPage/>
  if(page==='Parent messages') return <SecretaryParentMessagesPage/>
  if(page==='School calendar') return <ConnectedSecretaryCalendarPage events={calendarEvents} onAdd={onAddCalendarEvent}/>
  if(page==='Admissions') return <EditableSecretaryAdmissionsPage/>
  if(page==='Learner records') return <ConnectedLearnerRecordsPage onNavigate={onNavigate}/>
  if(page==='Learner exits') return <LearnerExitPage/>
  if(page==='Attendance follow-up') return <div className="office-page attendance-follow-up-page"><div className="office-page-heading"><div><p className="eyebrow">School office · safeguarding follow-up</p><h2>Prolonged absence</h2><span>Follow up learners absent on the school’s Monday and Friday checkpoints.</span></div></div><AttendanceWatchlist/></div>
  if(page==='Boarding update') return <ResidencyBatchUpdatePage/>
  if(page==='Fee lookup') return <SecretaryFeeLookupPage/>
  if(page==='Repeated numbers') return <RepeatedAdmissionNumbersPage/>
  if(page==='Contact updates') return <ContactUpdatesPage/>
  if(page==='Class setup') return <SchoolClassesPage secretaryOnly/>
  if(page==='Class placement') return <SmartPlacementWorkspace onNavigate={onNavigate}/>
  if(page==='Class lists') return <ClassListsPage/>
  if(page==='School staff') return <SecretaryTeachingStaffListPage/>
  if(page==='Documents') return <ConnectedSecretaryDocumentsPage/>
  if(page==='Notices') return <ConnectedSecretaryNoticesPage/>
  return <><div className="metrics secretary-metrics"><Metric icon={UserRound} label="Applications awaiting review" value="18" detail="7 received this week" tone="purple"/><Metric icon={Users} label="New learner records" value="9" detail="Awaiting document checks"/><Metric icon={FileText} label="Documents missing" value="12" detail="Birth certificate or transfer form"/><Metric icon={GraduationCap} label="Class placements" value="6" detail="Pending headteacher approval" tone="green"/></div><div className="secretary-grid"><section className="panel admission-queue"><div className="panel-heading"><h2>Admissions queue</h2><a onClick={()=>onNavigate('Admissions')}>View all <ChevronRight size={16}/></a></div>{admissions.map(([name,grade,status])=><div className="admission-row" key={name}><span>{name.split(' ').map(n=>n[0]).join('')}</span><div><strong>{name}</strong><small>{grade}</small></div><button onClick={()=>{onNavigate('Admissions');setNotice(`${name}'s application is ready for review.`)}}>{status}</button></div>)}</section><section className="panel action-list"><div className="panel-heading"><h2>Office priorities</h2><span>Today</span></div>{['Call guardians with missing documents','Prepare Grade 1 admission letters','Update learner transfer records','Publish the parent meeting notice'].map((item,index)=><div className="task" key={item}><button aria-label={`Complete ${item}`} onClick={()=>setNotice(`${item} marked as completed for today.`)}/><span>{item}</span><time>{index<2?'Due today':'This week'}</time></div>)}</section><section className="panel document-status"><div className="panel-heading"><h2>Document checks</h2><span>Today</span></div>{[['Birth certificates',87],['Transfer letters',73],['Medical forms',64]].map(([label,progress])=><div className="document-row" key={label}><span>{label}</span><div><i style={{width:`${progress}%`}}/></div><strong>{progress}%</strong></div>)}</section><section className="panel office-permissions"><div className="panel-heading"><h2>Office access</h2></div><LockKeyhole size={24}/><p>You can manage admissions, learner profiles, guardian contacts and notices. Finance, marks, payroll and confidential welfare notes stay restricted.</p></section></div>{notice&&<button className="parent-toast" onClick={()=>setNotice('')}><ClipboardCheck size={17}/><span>{notice}</span><b>×</b></button>}</>
}
function SchoolClassesPage({ secretaryOnly = false } = {}) {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [editing, setEditing] = useState(null)
  const load = () => {
    setLoading(true)
    return getSchoolClasses().then(setClasses).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])
  useEffect(() => { const timer=window.setTimeout(()=>{document.querySelectorAll('.class-setup-page select[name="grade"]').forEach(select=>{['Baby Class','PP1','PP2'].reverse().forEach(grade=>{if(![...select.options].some(option=>option.value===grade)){const option=document.createElement('option');option.value=grade;option.textContent=grade;select.insertBefore(option,select.options[0])}})});if(!secretaryOnly)return;document.querySelectorAll('.class-setup-page .class-entry-actions .delete-class').forEach(button=>button.remove());document.querySelectorAll('.class-setup-page .class-setup-form .panel-heading span').forEach(span=>{span.textContent='Secretary and Headteacher access'})},0);return()=>window.clearTimeout(timer) }, [secretaryOnly, classes, editing])
  const startNew = () => setEditing({ grade: 'Grade 1', stream: '', academicYear: '2026', capacity: 35, classTeacher: '', status: 'Active' })
  const submit = async event => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const details = { grade: String(form.get('grade')), stream: String(form.get('stream')).trim(), academicYear: String(form.get('academicYear')), capacity: Number(form.get('capacity')), classTeacher: String(form.get('classTeacher')).trim(), status: String(form.get('status')) }
    setSaving(true)
    try {
      const schoolClass = editing?.id ? await updateSchoolClass(editing.id, details) : await createSchoolClass(details)
      setClasses(items => (editing?.id ? items.map(item => item.id === schoolClass.id ? schoolClass : item) : [...items, schoolClass]).sort((a, b) => a.academicYear.localeCompare(b.academicYear) || a.className.localeCompare(b.className)))
      setStatus(editing?.id ? `${schoolClass.className} has been updated.` : `${schoolClass.className} has been added for ${schoolClass.academicYear}. The school office can now place learners in it.`)
      setEditing(null)
    } catch (error) { setStatus(error.message) } finally { setSaving(false) }
  }
  const remove = async schoolClass => {
    if (!window.confirm(`Delete ${schoolClass.className} for ${schoolClass.academicYear}? This cannot be undone.`)) return
    setSaving(true)
    try { await deleteSchoolClass(schoolClass.id); setClasses(items => items.filter(item => item.id !== schoolClass.id)); setStatus(`${schoolClass.className} has been deleted.`); if (editing?.id === schoolClass.id) setEditing(null) } catch (error) { setStatus(error.message) } finally { setSaving(false) }
  }
  return <div className="office-page leadership-page class-setup-page"><div className="office-page-heading"><div><p className="eyebrow">School administration · Connected</p><h2>Class setup</h2><span>Create, edit, or retire the classes and streams used for learner placement.</span></div><button onClick={startNew}>Add class <ChevronRight size={16}/></button></div><div className="class-setup-grid">{editing&&<section className="panel class-setup-form"><div className="panel-heading"><div><h2>{editing.id?'Edit class entry':'Add a class'}</h2><span>Headteacher access only</span></div><button className="form-cancel" type="button" onClick={()=>setEditing(null)}>Cancel</button></div><form key={editing.id||'new'} onSubmit={submit}><label>Grade<select name="grade" defaultValue={editing.grade}><option>Pre-Primary</option>{Array.from({ length: 9 }, (_, index) => <option key={index}>Grade {index + 1}</option>)}</select></label><label>Stream / class label<input name="stream" defaultValue={editing.stream} placeholder="e.g. East, West or A" required/></label><label>Academic year<input name="academicYear" defaultValue={editing.academicYear} inputMode="numeric" pattern="[0-9]{4}" required/></label><label>Capacity<input name="capacity" type="number" min="1" max="70" defaultValue={editing.capacity} required/></label><label>Class teacher (optional)<input name="classTeacher" defaultValue={editing.classTeacher} placeholder="e.g. Ms. Njeri"/></label><label>Status<select name="status" defaultValue={editing.status}><option>Active</option><option>Inactive</option></select></label><button type="submit" disabled={saving}>{saving ? 'Saving class…' : editing.id ? 'Save class changes' : 'Add class for placement'} <ChevronRight size={17}/></button></form></section>}<section className="panel class-catalog"><div className="panel-heading"><div><h2>Class catalogue</h2><span>{loading ? 'Loading…' : `${classes.length} class${classes.length === 1 ? '' : 'es'} created`}</span></div><button className="form-cancel" type="button" onClick={load}>Refresh</button></div>{classes.length ? <div className="class-catalog-list">{classes.map(schoolClass => <article key={schoolClass.id}><div><strong>{schoolClass.className}</strong><small>{schoolClass.academicYear} · Capacity {schoolClass.capacity}{schoolClass.classTeacher ? ` · ${schoolClass.classTeacher}` : ''}</small></div><span className={schoolClass.status === 'Active' ? '' : 'inactive'}>{schoolClass.status}</span><div className="class-entry-actions"><button onClick={()=>setEditing(schoolClass)}>Edit</button><button className="delete-class" onClick={()=>remove(schoolClass)} disabled={saving}>Delete</button></div></article>)}</div> : !loading && <div className="admissions-empty"><GraduationCap size={25}/><strong>No classes created yet</strong><span>Add the first active class before the school office starts learner placement.</span></div>}</section></div>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function AcademicSetupPage() {
  const [academics, setAcademics] = useState({ subjects: [], assignments: [], timetable: [] })
  const [staff, setStaff] = useState([])
  const [classes, setClasses] = useState([])
  const [editingSubject, setEditingSubject] = useState(null)
  const [assignmentClassId, setAssignmentClassId] = useState('')
  const [manageGrade, setManageGrade] = useState('PP1')
  const [status, setStatus] = useState('')
  const [saving, setSaving] = useState('')
  const load = () => Promise.all([getAcademics(), getStaff(), getSchoolClasses()]).then(([nextAcademics, nextStaff, nextClasses]) => { setAcademics(nextAcademics); setStaff(nextStaff); setClasses(nextClasses) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const gradeOptions = ['PP1', 'PP2', ...Array.from({ length: 9 }, (_, index) => `Grade ${index + 1}`)]
  const assignmentClass = classes.find(item => item.id === assignmentClassId)
  const assignmentGrade = assignmentClass?.className?.match(/^(PP1|PP2|Grade [1-9])/i)?.[1] || assignmentClass?.grade || ''
  const classSubjects = academics.subjects.filter(item => item.status !== 'Inactive' && item.grade.toLowerCase() === assignmentGrade.toLowerCase())
  const managedSubjects = academics.subjects.filter(item => item.grade === manageGrade)
  const submit = async (event, kind) => {
    event.preventDefault(); const form = new FormData(event.currentTarget); setSaving(kind)
    try {
      if (kind === 'subject') { const payload = { name: String(form.get('name')).trim(), grade: String(form.get('grade')), status: String(form.get('status')) }; const saved = editingSubject ? await updateSubject(editingSubject.id, payload) : await createSubject(payload); setAcademics(current => ({ ...current, subjects: editingSubject ? current.subjects.map(item => item.id === saved.id ? saved : item) : [...current.subjects, saved] })); setStatus(`${saved.name} was ${editingSubject ? 'updated' : 'added'} for ${saved.grade}.`); setEditingSubject(null) }
      if (kind === 'assignment') { const saved = await createTeacherAssignment({ staffId: String(form.get('staffId')), classId: String(form.get('classId')), subjectId: String(form.get('subjectId')) }); setAcademics(current => ({ ...current, assignments: [...current.assignments, saved] })); setStatus(`${saved.staffName} is assigned to ${saved.className} for ${saved.subjectName}.`); setAssignmentClassId('') }
      if (kind === 'timetable') { const saved = await createTimetableEntry({ assignmentId: String(form.get('assignmentId')), day: String(form.get('day')), time: String(form.get('time')), room: String(form.get('room')).trim() }); setAcademics(current => ({ ...current, timetable: [...current.timetable, saved] })); setStatus(`${saved.className} ${saved.subjectName} was added to the timetable.`) }
      event.currentTarget.reset()
    } catch (error) { setStatus(error.message) } finally { setSaving('') }
  }
  return <div className="office-page leadership-page academic-setup-page"><div className="office-page-heading"><div><p className="eyebrow">School administration · Connected</p><h2>Academics</h2><span>Select a class first, then assign one of the approved subjects for that grade.</span></div><button onClick={load}>Refresh academic setup <ChevronRight size={16}/></button></div><div className="academic-setup-grid subject-assignment-grid"><section className="panel academic-form class-subject-assignment"><div className="panel-heading"><div><h2>Assign subject teacher</h2><span>Subjects are filtered automatically by the selected class.</span></div></div><form key={assignmentClassId || 'new-assignment'} onSubmit={event => submit(event, 'assignment')}><label>1. Class<select name="classId" required value={assignmentClassId} onChange={event => setAssignmentClassId(event.target.value)}><option value="" disabled>Select class</option>{classes.filter(item => item.status === 'Active').map(item => <option key={item.id} value={item.id}>{item.className} · {item.academicYear}</option>)}</select></label><label>2. Subject<select name="subjectId" required defaultValue="" disabled={!assignmentClassId}><option value="" disabled>{assignmentGrade ? `Select a ${assignmentGrade} subject` : 'Select a class first'}</option>{classSubjects.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select>{assignmentClassId && !classSubjects.length && <small className="subject-field-help">No active subjects are available for {assignmentGrade}. Activate one under Manage subjects.</small>}</label><label>3. Teacher<select name="staffId" required defaultValue=""><option value="" disabled>Select teacher</option>{staff.filter(item => item.role.includes('Teacher') || item.role === 'Headteacher').map(item => <option key={item.id} value={item.id}>{item.fullName} · {item.role}</option>)}</select></label><button disabled={saving === 'assignment' || !classSubjects.length}>{saving === 'assignment' ? 'Saving…' : 'Assign subject teacher'}</button></form></section><section className="panel academic-form"><div className="panel-heading"><h2>Add timetable lesson</h2></div><form onSubmit={event => submit(event, 'timetable')}><label>Assignment<select name="assignmentId" required defaultValue=""><option value="" disabled>Select assignment</option>{academics.assignments.map(item => <option key={item.id} value={item.id}>{item.className} · {item.subjectName} · {item.staffName}</option>)}</select></label><label>Day<select name="day" defaultValue="Monday">{['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => <option key={day}>{day}</option>)}</select></label><label>Time<input name="time" placeholder="e.g. 8:00 AM – 8:40 AM" required/></label><label>Room (optional)<input name="room" placeholder="e.g. Grade 1 East"/></label><button disabled={saving === 'timetable'}>{saving === 'timetable' ? 'Saving…' : 'Add lesson'}</button></form></section></div><section className="panel full-panel subject-manager-panel"><div className="panel-heading"><div><h2>Manage subjects</h2><span>View or edit one grade at a time. Changes apply to every stream in that grade.</span></div><label>Grade<select value={manageGrade} onChange={event => { setManageGrade(event.target.value); setEditingSubject(null) }}>{gradeOptions.map(grade => <option key={grade}>{grade}</option>)}</select></label></div><div className="subject-manager-body"><div className="subject-manager-list"><header><strong>{manageGrade} subjects</strong><span>{managedSubjects.filter(item => item.status !== 'Inactive').length}/{managedSubjects.length} active</span></header>{managedSubjects.map(subject => <button type="button" key={subject.id} className={subject.status === 'Inactive' ? 'inactive' : ''} onClick={() => setEditingSubject(subject)}><span><strong>{subject.name}</strong><small>{subject.source || 'School subject'}{subject.optional ? ' · Optional' : ''}</small></span><b>{subject.status || 'Active'}</b><ChevronRight size={15}/></button>)}</div><section className="subject-editor"><div><h3>{editingSubject ? 'Edit selected subject' : 'Add a custom subject'}</h3><p>{editingSubject ? `Update ${editingSubject.name} without losing its history.` : `Add another learning area for ${manageGrade}.`}</p></div><form key={editingSubject?.id || `new-${manageGrade}`} onSubmit={event => submit(event, 'subject')}><label>Subject name<input name="name" defaultValue={editingSubject?.name || ''} placeholder="Enter subject name" required/></label><input type="hidden" name="grade" value={editingSubject?.grade || manageGrade}/><label>Status<select name="status" defaultValue={editingSubject?.status || 'Active'}><option>Active</option><option>Inactive</option></select></label><div><button type="submit" disabled={saving === 'subject'}>{saving === 'subject' ? 'Saving…' : editingSubject ? 'Save changes' : 'Add subject'}</button>{editingSubject && <button type="button" className="subject-edit-cancel" onClick={() => setEditingSubject(null)}>Cancel</button>}</div></form></section></div></section><section className="panel full-panel academic-list"><div className="panel-heading"><h2>Teaching assignments and timetable</h2><span>{academics.assignments.length} assignment{academics.assignments.length === 1 ? '' : 's'} · {academics.timetable.length} lesson{academics.timetable.length === 1 ? '' : 's'}</span></div>{academics.assignments.length ? <OfficeTable headers={['Teacher', 'Class', 'Subject', 'Timetable']} rows={academics.assignments.map(item => [item.staffName, item.className, item.subjectName, academics.timetable.filter(lesson => lesson.assignmentId === item.id).map(lesson => `${lesson.day} ${lesson.time}`).join(', ') || 'Not scheduled'])}/> : <div className="admissions-empty"><BookOpen size={25}/><strong>No teaching assignments yet</strong><span>Select a class, subject, and teacher above to create the first assignment.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function StaffManagementPage() {
  const [staff, setStaff] = useState([]); const [leave, setLeave] = useState([]); const [academics, setAcademics] = useState({ assignments: [] }); const [status, setStatus] = useState(''); const [saving, setSaving] = useState('')
  const load = () => Promise.all([getStaff(), getLeaveRequests(), getAcademics()]).then(([members, requests, nextAcademics]) => { setStaff(members); setLeave(requests); setAcademics(nextAcademics) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const addStaff = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving('staff'); try { const saved = await createStaff({ fullName: String(form.get('fullName')).trim(), role: String(form.get('role')), phone: String(form.get('phone')).trim(), email: String(form.get('email')).trim(), employmentStatus: String(form.get('employmentStatus')) }); setStaff(items => [...items, saved]); setStatus(`${saved.fullName} was added to the staff directory.`); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSaving('') } }
  const addLeave = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving('leave'); try { const saved = await createLeaveRequest({ staffId: String(form.get('staffId')), leaveType: String(form.get('leaveType')), startDate: String(form.get('startDate')), endDate: String(form.get('endDate')), reason: String(form.get('reason')).trim() }); setLeave(items => [saved, ...items]); setStatus(`${saved.staffName}'s leave request is saved for review.`); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSaving('') } }
  return <div className="office-page leadership-page staff-management-page"><div className="office-page-heading"><div><p className="eyebrow">School administration · Connected</p><h2>Staff management</h2><span>Maintain staff profiles, roles, workload assignments, and leave records.</span></div><button onClick={load}>Refresh staff <ChevronRight size={16}/></button></div><div className="academic-setup-grid"><section className="panel academic-form"><div className="panel-heading"><h2>Add staff profile</h2></div><form onSubmit={addStaff}><label>Full name<input name="fullName" required/></label><label>Role<select name="role" defaultValue="Teacher">{['Headteacher', 'Deputy Headteacher', 'Teacher', 'Class Teacher', 'Secretary', 'Bursar', 'Support Staff'].map(role => <option key={role}>{role}</option>)}</select></label><label>Mobile number<input name="phone" type="tel" placeholder="2547XXXXXXXX"/></label><label>Email (optional)<input name="email" type="email"/></label><label>Status<select name="employmentStatus" defaultValue="Active"><option>Active</option><option>On leave</option><option>Inactive</option></select></label><button disabled={saving === 'staff'}>{saving === 'staff' ? 'Saving…' : 'Save staff profile'}</button></form></section><section className="panel academic-form"><div className="panel-heading"><h2>Leave request</h2></div><form onSubmit={addLeave}><label>Staff member<select name="staffId" required defaultValue=""><option value="" disabled>Select staff</option>{staff.map(item => <option key={item.id} value={item.id}>{item.fullName}</option>)}</select></label><label>Leave type<select name="leaveType" defaultValue="Annual leave"><option>Annual leave</option><option>Sick leave</option><option>Compassionate leave</option><option>Study leave</option></select></label><label>From<input name="startDate" type="date" required/></label><label>To<input name="endDate" type="date" required/></label><label>Reason (optional)<input name="reason"/></label><button disabled={saving === 'leave'}>{saving === 'leave' ? 'Saving…' : 'Record leave request'}</button></form></section></div><section className="panel full-panel academic-list"><div className="panel-heading"><h2>Staff directory and workload</h2><span>{staff.length} staff member{staff.length === 1 ? '' : 's'}</span></div>{staff.length ? <OfficeTable headers={['Staff member', 'Role', 'Workload', 'Status']} rows={staff.map(item => [item.fullName, item.role, `${academics.assignments.filter(assignment => assignment.staffId === item.id).length} teaching assignment(s)`, item.employmentStatus])}/> : <div className="admissions-empty"><Users size={25}/><strong>No staff profiles yet</strong><span>Add staff profiles before assigning teachers to subjects and classes.</span></div>}</section>{leave.length > 0 && <section className="panel full-panel academic-list"><div className="panel-heading"><h2>Leave register</h2></div><OfficeTable headers={['Staff', 'Leave type', 'Period', 'Status']} rows={leave.map(item => [item.staffName, item.leaveType, `${item.startDate} to ${item.endDate}`, item.status])}/></section>}{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function HeadteacherTeachingStaffPage(){
  const [staff,setStaff]=useState([]);const [classes,setClasses]=useState([]);const [academics,setAcademics]=useState({subjects:[],assignments:[],timetable:[]});const [subjectClassId,setSubjectClassId]=useState('');const [status,setStatus]=useState('');const [saving,setSaving]=useState('');
  const load=()=>Promise.all([getStaff(),getSchoolClasses(),getAcademics()]).then(([members,nextClasses,nextAcademics])=>{setStaff(members.filter(item=>item.staffType==='Teaching'||/teacher/i.test(item.role||'')));setClasses(nextClasses.filter(item=>item.status==='Active'));setAcademics(nextAcademics)}).catch(error=>setStatus(error.message));useEffect(()=>{load()},[])
  const assignClass=async event=>{event.preventDefault();const form=new FormData(event.currentTarget);const schoolClass=classes.find(item=>item.id===String(form.get('classId')));const teacher=staff.find(item=>item.id===String(form.get('staffId')));if(!schoolClass||!teacher)return;setSaving('class');try{const saved=await updateSchoolClass(schoolClass.id,{...schoolClass,classTeacher:teacher.fullName});setClasses(items=>items.map(item=>item.id===saved.id?saved:item));setStatus(`${teacher.fullName} is now class teacher for ${saved.className}.`);event.currentTarget.reset()}catch(error){setStatus(error.message)}finally{setSaving('')}}
  const subjectClass=classes.find(item=>item.id===subjectClassId);const subjectGrade=subjectClass?.className?.match(/^(PP1|PP2|Grade [1-9])/i)?.[1]||subjectClass?.grade||'';const availableSubjects=academics.subjects.filter(item=>item.status!=='Inactive'&&item.grade.toLowerCase()===subjectGrade.toLowerCase())
  const assignSubject=async event=>{event.preventDefault();const form=new FormData(event.currentTarget);setSaving('subject');try{const saved=await createTeacherAssignment({staffId:String(form.get('staffId')),classId:String(form.get('classId')),subjectId:String(form.get('subjectId'))});setAcademics(current=>({...current,assignments:[...current.assignments,saved]}));setStatus(`${saved.staffName} is assigned to ${saved.subjectName} in ${saved.className}.`);setSubjectClassId('');event.currentTarget.reset()}catch(error){setStatus(error.message)}finally{setSaving('')}}
  const pendingClasses=classes.filter(item=>!item.classTeacher).length;return <div className="office-page leadership-page headteacher-modern-page headteacher-teaching-staff"><div className="office-page-heading"><div><p className="eyebrow">School leadership · teaching team</p><h2>Teaching staff</h2><span>View teachers, allocate class responsibility, and manage subject workload. User accounts remain under System Administration.</span></div><button onClick={load}>Refresh teachers <ChevronRight size={16}/></button></div><div className="headteacher-kpi-grid"><article><span>Active teachers</span><strong>{staff.filter(item=>item.employmentStatus!=='Inactive').length}</strong><small>teaching profiles</small></article><article><span>Classes unassigned</span><strong>{pendingClasses}</strong><small>need a class teacher</small></article><article><span>Subject allocations</span><strong>{academics.assignments.length}</strong><small>saved teaching duties</small></article></div><div className="headteacher-staff-allocation-grid"><section className="panel academic-form"><div className="panel-heading"><div><h2>Assign class teacher</h2><span>One lead teacher per class</span></div></div><form onSubmit={assignClass}><label>Teacher<select name="staffId" required defaultValue=""><option value="" disabled>Select teacher</option>{staff.filter(item=>item.employmentStatus!=='Inactive').map(item=><option key={item.id} value={item.id}>{item.fullName}</option>)}</select></label><label>Class<select name="classId" required defaultValue=""><option value="" disabled>Select class</option>{classes.map(item=><option key={item.id} value={item.id}>{item.className}{item.classTeacher?` · currently ${item.classTeacher}`:''}</option>)}</select></label><button disabled={saving==='class'}>{saving==='class'?'Saving…':'Save class teacher'}</button></form></section><section className="panel academic-form class-filtered-subject-form"><div className="panel-heading"><div><h2>Assign subject teacher</h2><span>Select a class first; only subjects for its grade will appear.</span></div></div><form key={subjectClassId||'new-subject-assignment'} onSubmit={assignSubject}><label>1. Class<select name="classId" required value={subjectClassId} onChange={event=>setSubjectClassId(event.target.value)}><option value="" disabled>Select class</option>{classes.map(item=><option key={item.id} value={item.id}>{item.className}</option>)}</select></label><label>2. Subject<select name="subjectId" required defaultValue="" disabled={!subjectClassId}><option value="" disabled>{subjectGrade?`Select a ${subjectGrade} subject`:'Select a class first'}</option>{availableSubjects.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select>{subjectClassId&&!availableSubjects.length&&<small className="subject-field-help">No active subjects are available for {subjectGrade}. Activate one under Classes &amp; subjects.</small>}</label><label>3. Teacher<select name="staffId" required defaultValue=""><option value="" disabled>Select teacher</option>{staff.filter(item=>item.employmentStatus!=='Inactive').map(item=><option key={item.id} value={item.id}>{item.fullName}</option>)}</select></label><button disabled={saving==='subject'||!availableSubjects.length}>{saving==='subject'?'Saving…':'Save subject assignment'}</button></form></section></div><section className="panel full-panel headteacher-teacher-directory"><div className="panel-heading"><div><h2>Teacher directory and workload</h2><span>Contacts are shown for operational use; portal access is managed by the System Administrator.</span></div><span>{staff.length} teachers</span></div>{staff.length?<div>{staff.map(teacher=>{const subjectAssignments=academics.assignments.filter(item=>item.staffId===teacher.id||item.staffName===teacher.fullName);const leadClasses=classes.filter(item=>item.classTeacher===teacher.fullName);return <article key={teacher.id}><div className="headteacher-avatar small">{teacher.fullName.split(' ').map(name=>name[0]).join('').slice(0,2)}</div><div><strong>{teacher.fullName}</strong><small>{teacher.role||'Teacher'} · {teacher.employmentStatus||'Active'}</small><small>{teacher.email||teacher.phone||'Contact not recorded'}</small></div><div><span>Class teacher</span><strong>{leadClasses.map(item=>item.className).join(', ')||'Not assigned'}</strong></div><div><span>Subjects / classes</span><strong>{subjectAssignments.length}</strong><small>{subjectAssignments.slice(0,3).map(item=>`${item.subjectName} · ${item.className}`).join(', ')||'No subject allocation'}</small></div></article>})}</div>:<div className="admissions-empty"><Users size={25}/><strong>No teacher profiles available</strong><span>The System Administrator must create teacher users first. They will then appear here for allocation.</span></div>}</section><section className="panel headteacher-staff-guidance"><ShieldCheck size={20}/><div><strong>Recommended Headteacher controls</strong><p>Class and subject allocation, workload balance, timetable clash checks, attendance and leave follow-up, lesson-plan review, and assessment completion. Account creation, passwords, activation codes, and role access stay exclusively with System Administration.</p></div></section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function PortalAccountManagement({ isSystemAdmin = false }) {
  const [accounts, setAccounts] = useState([]); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false); const [activation, setActivation] = useState(null)
  const load = () => getPortalAccounts().then(setAccounts).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const create = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving(true); setStatus(''); try { const result = await createPortalAccount(Object.fromEntries(form.entries())); setAccounts(items => [...items, result.account].sort((a,b) => a.name.localeCompare(b.name))); setActivation(result.activation); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const reset = async account => { if (!window.confirm(`Issue a new one-time activation code for ${account.name}? Their existing password will stop working.`)) return; setSaving(true); try { const result = await resetPortalAccount(account.id); setAccounts(items => items.map(item => item.id === account.id ? result.account : item)); setActivation(result.activation) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const toggle = async account => { setSaving(true); try { const result = await setPortalAccountStatus(account.id, !account.active); setAccounts(items => items.map(item => item.id === account.id ? result.account : item)); setStatus(`${account.name}'s account is now ${result.account.active ? 'active' : 'inactive'}.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const changeRole = async (account, role, action) => { const roleName=role[0].toUpperCase()+role.slice(1); const verb=action==='grant'?'Grant':'Revoke'; if (!window.confirm(`${verb} ${roleName} access for ${account.name}? They will need to sign out and sign in again before using the changed access.`)) return; setSaving(true); try { const result = await updatePortalAccountRole(account.id, role, action); setAccounts(items => items.map(item => item.id === account.id ? result.account : item)); setStatus(`${roleName} access ${action==='grant'?'granted to':'revoked from'} ${account.name}. They should sign out and sign in again.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const grantBursar = async account => changeRole(account, 'bursar', 'grant')
  const remove = async account => { if (!window.confirm(`Remove ${account.name}'s unused portal profile permanently? This cannot be undone.`)) return; setSaving(true); try { await deletePortalAccount(account.id); setAccounts(items => items.filter(item => item.id !== account.id)); setStatus(`${account.name}'s unused profile has been removed.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  useEffect(() => { if (!isSystemAdmin) return; document.querySelectorAll('.account-table article').forEach((article,index) => { article.querySelectorAll('[data-role-management]').forEach(button => button.remove()); const account=accounts[index]; const actions=article.querySelector('.account-actions'); if (!account || !actions || !['headteacher','secretary','bursar'].includes(account.role)) return; const assignedRoles=account.roles||[account.role]; ['headteacher','secretary','bursar'].forEach(role => { if (account.role===role || (role==='bursar' && account.role==='secretary' && !assignedRoles.includes('bursar'))) return; const granted=assignedRoles.includes(role); const button=document.createElement('button'); button.dataset.roleManagement='true'; button.disabled=saving; button.className=granted?'account-remove':''; button.textContent=`${granted?'Revoke':'Grant'} ${role[0].toUpperCase()+role.slice(1)}`; button.onclick=()=>changeRole(account,role,granted?'revoke':'grant'); actions.appendChild(button) }) }) }, [accounts,saving,isSystemAdmin])
  const copy = async event => { const code=activation.code; const button=event.currentTarget; const confirmCopy=()=>{button.textContent='Copied ✓';setStatus('Activation code copied. Share it privately with the account owner.');window.setTimeout(()=>{button.textContent='Copy code'},2200)}; try { await navigator.clipboard.writeText(code); confirmCopy() } catch { const area=document.createElement('textarea');area.value=code;area.style.position='fixed';area.style.opacity='0';document.body.appendChild(area);area.select();const copied=document.execCommand('copy');area.remove();if(copied)confirmCopy();else setStatus(`Copy unavailable. Activation code: ${code}`) } }
  return <section className="portal-account-management"><div className="portal-account-heading"><div><p className="eyebrow">Portal security</p><h2>Portal accounts</h2><span>Create access, issue a first-time code, or safely reset a user. Codes expire after 24 hours and are shown only once.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><div className="account-management-grid"><section className="panel account-create"><div className="panel-heading"><h2>Create portal account</h2></div><form onSubmit={create}><label>Full name<input name="name" required/></label><label>Role<select name="role" defaultValue="teacher">{isSystemAdmin&&<option value="headteacher">Headteacher</option>}<option value="secretary">Secretary</option><option value="bursar">Bursar</option><option value="teacher">Teacher</option><option value="parent">Parent / Guardian</option></select></label><label>Work email or mobile phone<input name="identifier" placeholder="name@school.ac.ke or 2547XXXXXXXX" required/></label><label>Job title / relationship<input name="title" placeholder="e.g. Grade 6 teacher"/></label><button disabled={saving}>{saving ? 'Creating…' : 'Create & issue code'}</button></form></section>{activation ? <section className="panel activation-result"><p className="eyebrow">Share privately now</p><h2>One-time activation code</h2><strong>{activation.code}</strong><span>Expires {new Intl.DateTimeFormat('en-KE',{dateStyle:'medium',timeStyle:'short'}).format(new Date(activation.expiresAt))}</span><p>This is the only time the full code is displayed. It is not stored in readable form.</p><button onClick={copy}>Copy code</button></section> : <section className="panel activation-result empty"><LockKeyhole size={27}/><h2>Codes stay private</h2><p>Create an account or reset one to reveal a single, shareable activation code.</p></section>}</div><section className="panel account-list"><div className="panel-heading"><div><h2>Account register</h2><span>{accounts.length} account{accounts.length === 1 ? '' : 's'} · password details are never shown</span></div></div>{accounts.length ? <div className="account-table">{accounts.map(account => <article key={account.id}><div><strong>{account.name}</strong><span>{(account.roles||[account.role]).map(item=>item[0].toUpperCase()+item.slice(1)).join(' + ')} · {account.identifier}</span><small>{account.activationPending ? `Activation pending until ${new Intl.DateTimeFormat('en-KE',{dateStyle:'medium',timeStyle:'short'}).format(new Date(account.activationExpiresAt))}` : account.activatedAt ? `Activated ${new Intl.DateTimeFormat('en-KE',{dateStyle:'medium'}).format(new Date(account.activatedAt))}` : 'Awaiting activation'}</small></div><b className={account.active ? 'account-active' : 'account-inactive'}>{account.active ? 'Active' : 'Inactive'}</b><div className="account-actions"><button disabled={saving || !account.active} onClick={() => reset(account)}>Reset code</button><button disabled={saving} onClick={() => toggle(account)}>{account.active ? 'Deactivate' : 'Activate'}</button>{isSystemAdmin&&account.role==='secretary'&&!(account.roles||[]).includes('bursar')&&<button disabled={saving} onClick={() => grantBursar(account)}>Grant Bursar</button>}{isSystemAdmin&&!account.activatedAt&&<button className="account-remove" disabled={saving} onClick={() => remove(account)}>Remove profile</button>}</div></article>)}</div> : <div className="admissions-empty"><Users size={25}/><strong>No portal accounts yet</strong><span>Create the first user account above.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</section>
}

function BackupRecoveryPanel() {
  const [status,setStatus]=useState(null);const [notice,setNotice]=useState('');const [downloading,setDownloading]=useState(false);const [restoreFile,setRestoreFile]=useState(null);const [restoreConfirmation,setRestoreConfirmation]=useState('');const [restoring,setRestoring]=useState(false)
  const load=()=>getSystemBackupStatus().then(setStatus).catch(error=>setNotice(error.message))
  useEffect(()=>{load()},[])
  const size=value=>{const bytes=Number(value||0);return bytes<1024?`${bytes} B`:bytes<1024*1024?`${(bytes/1024).toFixed(1)} KB`:`${(bytes/(1024*1024)).toFixed(2)} MB`}
  const download=async()=>{setDownloading(true);setNotice('');try{const response=await fetch(systemBackupDownloadUrl(),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The backup package could not be prepared.')}const file=await response.blob();const url=URL.createObjectURL(file);const link=document.createElement('a');link.href=url;link.download=`st-dorothy-school-backup_${new Date().toISOString().slice(0,10)}.zip`;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);setNotice('Backup downloaded. Save it on your encrypted external SSD and keep the drive safely disconnected when not in use.')}catch(error){setNotice(error.message)}finally{setDownloading(false)}}
  const restore=async()=>{if(!restoreFile)return;setRestoring(true);setNotice('');try{const bytes=new Uint8Array(await restoreFile.arrayBuffer());let binary='';for(let offset=0;offset<bytes.length;offset+=32768)binary+=String.fromCharCode(...bytes.subarray(offset,offset+32768));const response=await fetch('/api/system-admin/backup/restore',{method:'POST',credentials:'include',headers:{'Content-Type':'application/json','X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''},body:JSON.stringify({archive:btoa(binary),confirmation:restoreConfirmation})});const payload=await response.json().catch(()=>({}));if(!response.ok)throw new Error(payload.error||'The backup could not be restored.');setNotice(payload.status);setRestoreFile(null);setRestoreConfirmation('')}catch(error){setNotice(error.message)}finally{setRestoring(false)}}
  return <section className="system-backup-panel"><div className="panel-heading"><div><p className="eyebrow">Data protection</p><h2>Backup & recovery</h2><span>Download a complete school backup for your encrypted external SSD.</span></div><ShieldCheck size={27}/></div><div className="backup-scope"><article><FileText size={20}/><div><strong>School data</strong><span>{status?size(status.dataBytes):'Checking current size…'} · admissions, fees, attendance, accounts and records.</span></div></article><article><FileText size={20}/><div><strong>Learner documents</strong><span>{status?`${size(status.documentBytes)} · ${status.documentsIncluded} files`:'Checking uploaded documents…'}</span></div></article><article><LockKeyhole size={20}/><div><strong>SSD copy</strong><span>{status?`${size(status.totalBytes)} before ZIP compression`:'Preparing backup estimate…'}</span></div></article></div><div className="backup-guidance"><div><strong>Download the current school backup</strong><p>The ZIP includes the complete school data and every available uploaded learner document. Keep it on an encrypted SSD; anyone with this file can read confidential school information.</p></div><div className="backup-actions"><button onClick={load}>Refresh size</button><button className="backup-download" onClick={download} disabled={downloading}>{downloading?'Preparing backup…':'Download ZIP'}</button></div></div><section className="backup-recovery"><div><p className="eyebrow">Recovery path</p><h3>Restore a saved school backup</h3><p>Select a St. Dorothy backup ZIP from the encrypted SSD. Restoring replaces the live school records and signs everyone out.</p></div><div className="restore-controls"><label>Backup ZIP<input type="file" accept=".zip,application/zip" onChange={event=>setRestoreFile(event.target.files?.[0]||null)}/></label><label>Type <b>RESTORE SCHOOL DATA</b><input value={restoreConfirmation} onChange={event=>setRestoreConfirmation(event.target.value)} placeholder="RESTORE SCHOOL DATA"/></label><button className="restore-button" onClick={restore} disabled={!restoreFile||restoreConfirmation!=='RESTORE SCHOOL DATA'||restoring}>{restoring?'Restoring…':'Restore backup'}</button></div></section>{status?.documentsMissing>0&&<p className="backup-warning">{status.documentsMissing} document file{status.documentsMissing===1?' is':'s are'} referenced in the school records but missing from storage and cannot be included.</p>}{notice&&<p className="backup-note">{notice}</p>}<small>Recommended: download this backup weekly and after major updates, then retain at least three dated copies. This is a logical recovery package—contact the technical administrator before restoring it to the live portal.</small></section>
}

function GoLivePanel(){const [preview,setPreview]=useState(null);const [backupConfirmed,setBackupConfirmed]=useState(false);const [confirmation,setConfirmation]=useState('');const [status,setStatus]=useState('');const [running,setRunning]=useState(false);useEffect(()=>{getGoLivePreview().then(setPreview).catch(error=>setStatus(error.message))},[]);const execute=async()=>{setRunning(true);try{const result=await runGoLiveReset({backupConfirmed,confirmation});setStatus(result.status);setPreview(await getGoLivePreview());setConfirmation('');setBackupConfirmed(false)}catch(error){setStatus(error.message)}finally{setRunning(false)}};return <section className="go-live-panel"><div><p className="eyebrow">One-time deployment control</p><h2>Protected go-live reset</h2><p>Clear demo learner records only after a verified database backup. School configuration and staff setup remain.</p></div>{preview&&<p className="go-live-counts">Will clear: {preview.admissions} learners, {preview.parentAccounts} parent accounts, {preview.receipts} receipts, {preview.attendanceRecords} attendance records, {preview.documents} documents and related demo records.</p>}<label><input type="checkbox" checked={backupConfirmed} onChange={event=>setBackupConfirmed(event.target.checked)}/> I have verified a current, restorable VPS database backup.</label><label>Type <strong>GO LIVE RESET</strong><input value={confirmation} onChange={event=>setConfirmation(event.target.value)} placeholder="GO LIVE RESET"/></label><button onClick={execute} disabled={running||!backupConfirmed||confirmation!=='GO LIVE RESET'}>{running?'Clearing demo records…':'Clear demo data and begin go-live'}</button>{status&&<p>{status}</p>}</section>}

function WebsiteContentPanel(){const [settings,setSettings]=useState({socialLinks:{facebook:'',instagram:'',youtube:'',tiktok:''},gallery:[]});const [status,setStatus]=useState('');const [saving,setSaving]=useState(false);useEffect(()=>{getAdminWebsiteSettings().then(setSettings).catch(error=>setStatus(error.message))},[]);const save=async event=>{event.preventDefault();const form=new FormData(event.currentTarget);setSaving(true);try{const saved=await saveAdminWebsiteSettings({socialLinks:{facebook:form.get('facebook'),instagram:form.get('instagram'),youtube:form.get('youtube'),tiktok:form.get('tiktok')},gallery:String(form.get('gallery')||'').split('\n').map(value=>value.trim()).filter(Boolean)});setSettings(saved);setStatus('Website content saved. Refresh the public site to view changes.')}catch(error){setStatus(error.message)}finally{setSaving(false)}};return <section className="system-integration-panel website-content-panel"><div className="panel-heading"><div><p className="eyebrow">Public website</p><h2>Website content</h2></div></div><p>Add direct image links for the school gallery and official social-media page links.</p><form onSubmit={save}><label>Facebook URL<input name="facebook" type="url" defaultValue={settings.socialLinks.facebook}/></label><label>Instagram URL<input name="instagram" type="url" defaultValue={settings.socialLinks.instagram}/></label><label>YouTube URL<input name="youtube" type="url" defaultValue={settings.socialLinks.youtube}/></label><label>TikTok URL<input name="tiktok" type="url" defaultValue={settings.socialLinks.tiktok}/></label><label className="website-gallery-field">School image links, one per line<textarea name="gallery" defaultValue={settings.gallery.join('\n')} placeholder="https://example.com/school-event.jpg"/></label><button disabled={saving}>{saving?'Saving…':'Save website content'}</button></form>{status&&<p>{status}</p>}</section>}

function LegacySystemAdminPortal({ onExit }) {
  const [overview, setOverview] = useState(null); const [status, setStatus] = useState('')
  const load = () => getSystemAdminOverview().then(setOverview).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const integrations = overview?.integrations || []
  return <main className="system-admin-shell"><header><div className="system-admin-brand"><ShieldCheck size={24}/><div><strong>St. Dorothy School</strong><span>System administration</span></div></div><div><LiveDateTime/><button onClick={onExit}>Sign out</button></div></header><section className="system-admin-hero"><div><p className="eyebrow">Restricted technical workspace</p><h1>System administration</h1><p>Manage secure access and technical readiness. Student records, disciplinary notes, and financial data are intentionally unavailable here.</p></div><button onClick={load}>Refresh system status</button></section>{overview&&<section className="system-status-grid"><article><Users size={22}/><span>Active accounts</span><strong>{overview.accounts.active} / {overview.accounts.total}</strong></article><article><Clock3 size={22}/><span>Codes awaiting activation</span><strong>{overview.accounts.pendingActivation}</strong></article><article><ShieldCheck size={22}/><span>Secure production cookies</span><strong>{overview.security.secureCookies?'Enabled':'Local preview'}</strong></article><article><LockKeyhole size={22}/><span>Two-factor authentication</span><strong>{overview.security.twoFactorAuthentication?'Enabled':'Pending live setup'}</strong></article></section>}<section className="system-integration-panel"><div className="panel-heading"><div><p className="eyebrow">Connection readiness</p><h2>Integrations</h2></div></div><div>{integrations.map(item=><article key={item.name}><span>{item.name}</span><b className={item.configured?'integration-ready':'integration-pending'}>{item.configured?'Configured':'Needs live credentials'}</b></article>)}</div><small>Credentials are never displayed in this portal. They are supplied securely during deployment.</small></section><WebsiteContentPanel/><BackupRecoveryPanel/><GoLivePanel/><section className="system-admin-shell"><SecretaryParentPortalPage/></section><PortalAccountManagement isSystemAdmin/>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</main>
}

function SponsorshipSettingsPanel(){
  const [settings,setSettings]=useState({standardAmount:2000})
  const [saving,setSaving]=useState(false)
  const [status,setStatus]=useState('')
  useEffect(()=>{getAdminSponsorshipSettings().then(setSettings).catch(error=>setStatus(error.message))},[])
  const save=async event=>{event.preventDefault();const form=new FormData(event.currentTarget);setSaving(true);try{const saved=await saveAdminSponsorshipSettings({standardAmount:Number(form.get('standardAmount'))});setSettings(saved);setStatus(`Standard sponsorship saved at KES ${Number(saved.standardAmount).toLocaleString('en-KE')}.`) }catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <section className="system-integration-panel sponsorship-admin-settings"><div className="panel-heading"><div><p className="eyebrow">Finance configuration</p><h2>School sponsorship amount</h2><span>This fixed amount is applied whenever an authorised finance user sponsors a learner.</span></div><GraduationCap size={26}/></div><form onSubmit={save}><label>Standard sponsorship (KES)<input name="standardAmount" type="number" min="1" max="100000" step="1" key={settings.standardAmount} defaultValue={settings.standardAmount} required/></label><div><strong>Current amount: KES {Number(settings.standardAmount||2000).toLocaleString('en-KE')}</strong><p>Changing this affects new sponsorships only. Existing learner records keep their original amount.</p></div><button disabled={saving}>{saving?'Saving…':'Save sponsorship amount'}</button></form>{status&&<p className="backup-note">{status}</p>}</section>
}

function AcademicPeriodPanel(){
  const [period,setPeriod]=useState({academicYear:'2027',term:'Term 1',openingDate:'',closingDate:''})
  const [current,setCurrent]=useState(null),[readiness,setReadiness]=useState(null),[confirmation,setConfirmation]=useState(''),[loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[status,setStatus]=useState('')
  const review=async(next=period)=>{setLoading(true);try{const result=await getAdminAcademicPeriod(next.academicYear,next.term);setCurrent(result.current);setReadiness(result.readiness);if(!period.openingDate&&!period.closingDate)setPeriod(value=>({...value,openingDate:result.current.openingDate||'',closingDate:result.current.closingDate||''}))}catch(error){setStatus(error.message)}finally{setLoading(false)}}
  useEffect(()=>{review()},[])
  const activate=async event=>{event.preventDefault();setSaving(true);try{const result=await activateAdminAcademicPeriod({...period,confirmation});setCurrent(result.current);setReadiness(result.readiness);setConfirmation('');setStatus(`${result.current.term} ${result.current.academicYear} is now the active academic period. Learner promotions were not changed.`)}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  const expected=`ACTIVATE ${period.term.toUpperCase()} ${period.academicYear}`
  return <section className="academic-period-panel"><div className="academic-period-current"><div><span>Active academic period</span><strong>{current?`${current.term} · ${current.academicYear}`:'Loading…'}</strong><small>{current?.activatedAt?`Activated by ${current.activatedBy} · ${formatAdmissionCreatedAt(current.activatedAt)}`:'Initial system period'}</small></div><CalendarDays size={30}/></div><div className="academic-period-layout"><form onSubmit={activate}><div className="academic-period-form-heading"><p className="eyebrow">Prepare the next period</p><h2>Academic year and term</h2><span>Activation changes the school-wide working period. It never promotes learners.</span></div><div className="academic-period-fields"><label>Academic year<input value={period.academicYear} onChange={event=>setPeriod(value=>({...value,academicYear:event.target.value}))} inputMode="numeric" pattern="[0-9]{4}" required/></label><label>Term<select value={period.term} onChange={event=>setPeriod(value=>({...value,term:event.target.value}))}><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></label><label>Opening date<input type="date" value={period.openingDate} onChange={event=>setPeriod(value=>({...value,openingDate:event.target.value}))}/></label><label>Closing date<input type="date" value={period.closingDate} onChange={event=>setPeriod(value=>({...value,closingDate:event.target.value}))}/></label></div><button type="button" className="period-review-button" onClick={()=>review()} disabled={loading}>{loading?'Checking readiness…':'Review readiness'}</button><div className="period-safety"><LockKeyhole size={18}/><div><strong>Safe activation</strong><p>Previous receipts, attendance, assessments, and reports remain in their original periods. Promotions stay under the Headteacher’s separate approval workflow.</p></div></div><label className="period-confirmation">Type <b>{expected}</b> to activate<input value={confirmation} onChange={event=>setConfirmation(event.target.value)} placeholder={expected}/></label><button className="period-activate-button" disabled={saving||confirmation.trim().toUpperCase()!==expected}>{saving?'Activating period…':`Activate ${period.term} ${period.academicYear}`}</button></form><div className="period-readiness"><div><p className="eyebrow">Activation checklist</p><h2>{period.term} {period.academicYear} readiness</h2><span>Warnings are shown for review; they do not silently change school records.</span></div>{readiness?.checks?.map(check=><article key={check.key} className={check.ready?'ready':'warning'}><span>{check.ready?'✓':'!'}</span><div><strong>{check.label}</strong><small>{check.detail}</small></div><b>{check.count}</b></article>)}{!loading&&readiness&&<div className="period-readiness-summary"><strong>{readiness.checks.filter(check=>check.ready).length} of {readiness.checks.length} checks ready</strong><span>{readiness.learnersNeedingReview?`${readiness.learnersNeedingReview} learners still require a ${period.academicYear} placement review.`:'All learners are placed in active classes for the selected year.'}</span></div>}</div></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</section>
}

function ReceiptVoteHeadsPanel(){
  const [voteHeads,setVoteHeads]=useState([]),[newName,setNewName]=useState(''),[saving,setSaving]=useState(false),[status,setStatus]=useState('')
  useEffect(()=>{getAdminReceiptVoteHeads().then(result=>setVoteHeads(result.voteHeads||[])).catch(error=>setStatus(error.message))},[])
  const add=()=>{const name=newName.trim();if(!name)return;if(voteHeads.some(item=>item.toLowerCase()===name.toLowerCase()))return setStatus('That vote head already exists.');if(voteHeads.length>=14)return setStatus('A compact A5 receipt supports a maximum of 14 vote heads.');setVoteHeads(items=>[...items,name]);setNewName('')}
  const remove=index=>{if(voteHeads.length===1)return setStatus('Keep at least one receipt vote head.');setVoteHeads(items=>items.filter((_,itemIndex)=>itemIndex!==index))}
  const move=(index,direction)=>{const target=index+direction;if(target<0||target>=voteHeads.length)return;setVoteHeads(items=>{const next=[...items];[next[index],next[target]]=[next[target],next[index]];return next})}
  const update=(index,value)=>setVoteHeads(items=>items.map((item,itemIndex)=>itemIndex===index?value:item))
  const save=async()=>{setSaving(true);try{const result=await saveAdminReceiptVoteHeads(voteHeads);setVoteHeads(result.voteHeads);setStatus('Receipt vote heads saved. Payment-entry screens and new receipt layouts now use this list.')}catch(error){setStatus(error.message)}finally{setSaving(false)}}
  return <section className="vote-head-admin"><div className="vote-head-admin-hero"><div><p className="eyebrow">Receipt configuration</p><h2>Payment vote heads</h2><p>Control the allocation choices shown when the school records a payment. Only the balance above KES 20,800 is allocated to arrears automatically.</p></div><FileText size={30}/></div><div className="vote-head-admin-layout"><div className="vote-head-editor"><div className="vote-head-editor-heading"><div><strong>Active receipt rows</strong><span>{voteHeads.length} of 14 available</span></div><small>Drag-free ordering: use the arrows to arrange how rows appear on new receipt PDFs.</small></div>{voteHeads.map((voteHead,index)=><article key={index}><span>{index+1}</span><input value={voteHead} maxLength="80" onChange={event=>update(index,event.target.value)} aria-label={`Vote head ${index+1}`}/><div><button type="button" onClick={()=>move(index,-1)} disabled={index===0} title="Move up">↑</button><button type="button" onClick={()=>move(index,1)} disabled={index===voteHeads.length-1} title="Move down">↓</button><button type="button" className="remove" onClick={()=>remove(index)}>Remove</button></div></article>)}<div className="vote-head-add"><input value={newName} onChange={event=>setNewName(event.target.value)} onKeyDown={event=>{if(event.key==='Enter'){event.preventDefault();add()}}} maxLength="80" placeholder="New vote head name"/><button type="button" onClick={add}>Add vote head</button></div><button className="vote-head-save" onClick={save} disabled={saving||!voteHeads.length||voteHeads.some(item=>!item.trim())}>{saving?'Saving vote heads…':'Save receipt vote heads'}</button></div><aside><LockKeyhole size={22}/><h3>Historical receipts stay intact</h3><p>Removing or renaming a vote head does not rewrite any payment already issued. When an old receipt is reprinted, its original allocation is still displayed.</p><hr/><strong>Automatic arrears rule</strong><span>A balance of KES 20,900 has KES 100 in arrears. Balances of KES 20,800 or less have no automatic arrears; allocate payments to vote heads.</span><strong>Receipt size</strong><span>The 14-row limit keeps the modern receipt readable on A5 paper.</span></aside></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</section>
}

function SystemAdminPortal({onExit}){
  const pageStorageKey='st_dorothy_active_page_system_admin'
  const [overview,setOverview]=useState(null);const [active,setActive]=useState(()=>window.sessionStorage.getItem(pageStorageKey)||'Dashboard');const [status,setStatus]=useState('')
  const load=()=>getSystemAdminOverview().then(setOverview).catch(error=>setStatus(error.message))
  useEffect(()=>{load()},[])
  const items=[['Dashboard',LayoutDashboard],['Academic period',CalendarDays],['Receipt vote heads',FileText],['User profiles',Users],['Bulk teacher accounts',Users],['Bulk learner import',Users],['Sponsorship settings',GraduationCap],['System logs',ClipboardCheck],['Website content',FileText],['Integrations',ShieldCheck],['Backup & recovery',LockKeyhole],['Go-live controls',ClipboardCheck]]
  useEffect(()=>{const allowed=new Set(items.map(([name])=>name));if(!allowed.has(active)){setActive('Dashboard');window.sessionStorage.setItem(pageStorageKey,'Dashboard');return}window.sessionStorage.setItem(pageStorageKey,active)},[active])
  const content=active==='Academic period'?<AcademicPeriodPanel/>:active==='Receipt vote heads'?<ReceiptVoteHeadsPanel/>:active==='User profiles'?<PortalAccountManagement isSystemAdmin/>:active==='Bulk teacher accounts'?<TeacherImportPage/>:active==='Bulk learner import'?<LearnerImportPage/>:active==='Sponsorship settings'?<SponsorshipSettingsPanel/>:active==='System logs'?<SystemLogsPage/>:active==='Website content'?<WebsiteContentPanel/>:active==='Backup & recovery'?<BackupRecoveryPanel/>:active==='Go-live controls'?<GoLivePanel/>:active==='Integrations'?<section className="system-integration-panel"><div className="panel-heading"><div><p className="eyebrow">Connection readiness</p><h2>Integrations</h2><span>Live credentials are installed in the protected production environment, never in the browser or school database.</span></div><button onClick={load}>Refresh status</button></div><div>{(overview?.integrations||[]).map(item=><article key={item.name}><span><strong>{item.name}</strong><small>{item.detail}</small></span><b className={item.configured?'integration-ready':'integration-pending'}>{item.configured?'Configured':'Needs live credentials'}</b></article>)}</div><aside className="integration-secret-guidance"><LockKeyhole size={18}/><div><strong>Where Daraja credentials are entered</strong><p>The technical administrator installs the consumer key, consumer secret, Store/Head Office number, receiving Till, passkey and callback token as protected server environment variables. This page intentionally shows status only, so no portal user can reveal or copy financial credentials.</p></div></aside></section>:<><section className="system-admin-hero"><div><p className="eyebrow">Restricted technical workspace</p><h1>System administration</h1><p>Create staff profiles, manage access, update the public website, and keep the school portal protected.</p></div><button onClick={load}>Refresh status</button></section>{overview&&<section className="system-status-grid"><article><Users size={22}/><span>Active accounts</span><strong>{overview.accounts.active} / {overview.accounts.total}</strong></article><article><Clock3 size={22}/><span>Activation codes</span><strong>{overview.accounts.pendingActivation}</strong></article><article><ShieldCheck size={22}/><span>Secure cookies</span><strong>{overview.security.secureCookies?'Enabled':'Local preview'}</strong></article><article><LockKeyhole size={22}/><span>Two-factor authentication</span><strong>{overview.security.twoFactorAuthentication?'Pending':'Enabled'}</strong></article></section>}</>
  return <main className="system-admin-shell admin-workspace"><header><div className="system-admin-brand"><ShieldCheck size={24}/><div><strong>St. Dorothy School</strong><span>System administration</span></div></div><div><LiveDateTime/><button onClick={onExit}>Sign out</button></div></header><div className="admin-layout"><aside className="admin-sidebar"><p>ADMIN MENU</p>{items.map(([label,Icon])=><button key={label} className={active===label?'active':''} onClick={()=>setActive(label)}><Icon size={18}/>{label}</button>)}</aside><section className="admin-content"><div className="admin-content-heading"><div><p className="eyebrow">System administration</p><h2>{active}</h2></div></div>{content}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</main>
}

function PromotionPage() {
  const [learners, setLearners] = useState([]); const [classes, setClasses] = useState([]); const [promotions, setPromotions] = useState([]); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false)
  const load = () => Promise.all([getAdmissions(), getSchoolClasses(), getPromotions()]).then(([nextLearners, nextClasses, nextPromotions]) => { setLearners(nextLearners.filter(item => item.placement)); setClasses(nextClasses.filter(item => item.status === 'Active')); setPromotions(nextPromotions) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const submit = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving(true); try { const saved = await createPromotion({ admissionId: String(form.get('admissionId')), nextClassId: String(form.get('nextClassId')), decision: String(form.get('decision')), notes: String(form.get('notes')).trim() }); setPromotions(items => [saved, ...items.filter(item => !(item.admissionId === saved.admissionId && item.academicYear === saved.academicYear))]); setStatus(`${saved.learnerName} has an approved promotion record for ${saved.toClass}. The current placement history remains unchanged.`); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  return <div className="office-page leadership-page"><div className="office-page-heading"><div><p className="eyebrow">School administration · Connected</p><h2>Promotion</h2><span>Record a learner’s approved next-class placement without overwriting their current class history.</span></div><button onClick={load}>Refresh promotions <ChevronRight size={16}/></button></div><div className="teacher-assessment-grid"><section className="panel teacher-register"><div className="panel-heading"><h2>Approve promotion</h2></div><form onSubmit={submit}><label>Learner<select name="admissionId" defaultValue="" required><option value="" disabled>Select learner</option>{learners.map(item => <option key={item.id} value={item.id}>{item.learnerName} · {item.placement.className}</option>)}</select></label><label>Receiving class<select name="nextClassId" defaultValue="" required><option value="" disabled>Select active class</option>{classes.map(item => <option key={item.id} value={item.id}>{item.className} · {item.academicYear}</option>)}</select></label><label>Decision<select name="decision" defaultValue="Approved"><option>Approved</option><option>Conditional</option></select></label><label>Promotion notes<input name="notes" placeholder="Optional academic or support note"/></label><button disabled={saving}>{saving ? 'Saving…' : 'Save promotion'}</button></form></section><section className="panel teacher-register"><div className="panel-heading"><h2>Promotion register</h2></div>{promotions.length ? <div className="mark-register">{promotions.map(item => <label key={item.id}><span><strong>{item.learnerName}</strong><br/>{item.fromClass} → {item.toClass} · {item.academicYear}</span><b>{item.decision}</b></label>)}</div> : <div className="admissions-empty"><GraduationCap size={25}/><strong>No promotions recorded</strong><span>Approved promotions will be retained here as part of learner history.</span></div>}</section></div>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function StaffAttendancePage() {
  const [staff, setStaff] = useState([]); const [records, setRecords] = useState([]); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false)
  const load = () => Promise.all([getStaff(), getStaffAttendance()]).then(([members, attendance]) => { setStaff(members); setRecords(attendance.sort((a, b) => b.date.localeCompare(a.date) || a.staffName.localeCompare(b.staffName))) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const submit = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving(true); try { const saved = await saveStaffAttendance({ staffId: String(form.get('staffId')), date: String(form.get('date')), status: String(form.get('status')) }); setRecords(items => [saved, ...items.filter(item => item.id !== saved.id)]); setStatus(`${saved.staffName} is marked ${saved.status.toLowerCase()} for ${saved.date}.`); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  return <div className="office-page leadership-page"><div className="office-page-heading"><div><p className="eyebrow">School administration · Connected</p><h2>Staff attendance</h2><span>Maintain the daily staff attendance record alongside learner attendance.</span></div><button onClick={load}>Refresh register <ChevronRight size={16}/></button></div><div className="teacher-assessment-grid"><section className="panel teacher-register"><div className="panel-heading"><h2>Mark staff attendance</h2></div><form onSubmit={submit}><label>Staff member<select name="staffId" defaultValue="" required><option value="" disabled>Select staff</option>{staff.map(item => <option key={item.id} value={item.id}>{item.fullName} · {item.role}</option>)}</select></label><label>Date<input name="date" type="date" defaultValue={new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Nairobi'}).format(new Date())} required/></label><label>Status<select name="status" defaultValue="Present">{['Present', 'Absent', 'Late', 'Excused'].map(item => <option key={item}>{item}</option>)}</select></label><button disabled={saving}>{saving ? 'Saving…' : 'Save attendance'}</button></form></section><section className="panel full-panel academic-list"><div className="panel-heading"><h2>Staff attendance register</h2><span>{records.length} record{records.length === 1 ? '' : 's'}</span></div>{records.length ? <OfficeTable headers={['Staff member', 'Date', 'Status', 'Recorded']} rows={records.map(item => [item.staffName, item.date, item.status, formatAdmissionCreatedAt(item.markedAt)])}/> : <div className="admissions-empty"><ClipboardCheck size={25}/><strong>No staff attendance recorded</strong><span>Select a staff member and save the first daily attendance record.</span></div>}</section></div>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}

function TeacherLessonPlansPage() {
  const [classes, setClasses] = useState([]); const [academics, setAcademics] = useState({ subjects: [] }); const [plans, setPlans] = useState([]); const [editing, setEditing] = useState(null); const [saving, setSaving] = useState(false); const [status, setStatus] = useState('')
  const load = () => Promise.all([getSchoolClasses(), getAcademics(), getLessonPlans()]).then(([nextClasses, nextAcademics, nextPlans]) => { setClasses(nextClasses.filter(item => item.status === 'Active')); setAcademics(nextAcademics); setPlans(nextPlans) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const submit = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); const payload = Object.fromEntries(form.entries()); setSaving(true); try { const saved = editing ? await updateLessonPlan(editing.id, payload) : await createLessonPlan(payload); setPlans(items => editing ? items.map(item => item.id === saved.id ? saved : item) : [saved, ...items]); setStatus(editing ? `Lesson plan for ${saved.className} has been updated.` : `Lesson plan for ${saved.className} has been saved.`); setEditing(null) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const selectedSubjects = academics.subjects.filter(subject => !editing?.className || subject.grade === classes.find(item => item.className === editing.className)?.grade)
  return <TeacherPage title="Lesson plans" action="Plan and review"><div className="lesson-plan-layout"><section className="panel lesson-plan-form"><div className="panel-heading"><div><h2>{editing ? 'Edit lesson plan' : 'Create lesson plan'}</h2><span>Plan CBC learning outcomes, learner activities, assessment, and reflection.</span></div>{editing && <button type="button" onClick={() => setEditing(null)}>New plan</button>}</div><form key={editing?.id || 'new'} onSubmit={submit}><div className="lesson-plan-grid"><label>Class<select name="className" defaultValue={editing?.className || ''} required><option value="" disabled>Select class</option>{classes.map(item => <option key={item.id}>{item.className}</option>)}</select></label><label>Subject<input name="subjectName" list="lesson-subjects" defaultValue={editing?.subjectName || ''} placeholder="e.g. Mathematics" required/><datalist id="lesson-subjects">{selectedSubjects.map(item => <option key={item.id} value={item.name}/>)}</datalist></label><label>Week<input name="week" defaultValue={editing?.week || 'Week 1'} placeholder="e.g. Week 3" required/></label><label>Lesson date<input name="lessonDate" type="date" defaultValue={editing?.lessonDate || '2026-08-31'} required/></label><label>Lesson time<input name="lessonTime" defaultValue={editing?.lessonTime || ''} placeholder="e.g. 9:20 AM – 10:00 AM"/></label><label>Status<select name="status" defaultValue={editing?.status || 'Draft'}><option>Draft</option><option>Ready for review</option><option>Published</option></select></label><label className="lesson-plan-wide">Topic / lesson title<input name="topic" defaultValue={editing?.topic || ''} placeholder="e.g. Adding and subtracting fractions" required/></label><label>Strand<input name="strand" defaultValue={editing?.strand || ''} placeholder="e.g. Numbers"/></label><label>Sub-strand<input name="subStrand" defaultValue={editing?.subStrand || ''} placeholder="e.g. Fractions"/></label><label className="lesson-plan-wide">Learning outcomes<textarea name="learningOutcomes" defaultValue={editing?.learningOutcomes || ''} placeholder="By the end of the lesson, the learner should be able to…" required/></label><label className="lesson-plan-wide">Learning activities<textarea name="learningActivities" defaultValue={editing?.learningActivities || ''} placeholder="Introduction, guided practice, pair work, differentiation, and conclusion…"/></label><label>Resources / materials<textarea name="resources" defaultValue={editing?.resources || ''} placeholder="Textbook, flashcards, manipulatives…"/></label><label>Assessment for learning<textarea name="assessment" defaultValue={editing?.assessment || ''} placeholder="Observation, oral questions, short exercise…"/></label><label className="lesson-plan-wide">Teacher reflection / next steps<textarea name="reflection" defaultValue={editing?.reflection || ''} placeholder="What worked, learners needing support, and the next lesson action…"/></label></div><button type="submit" disabled={saving}>{saving ? 'Saving lesson plan…' : editing ? 'Update lesson plan' : 'Save lesson plan'} <ChevronRight size={17}/></button></form></section><section className="panel lesson-plan-guidance"><p className="eyebrow">Planning checklist</p><h2>A complete lesson plan</h2><ol><li>Connect the topic to the CBC strand and sub-strand.</li><li>Write observable learning outcomes.</li><li>Plan learner-centred activities and the resources needed.</li><li>Record how learning will be assessed.</li><li>Add a brief reflection after the lesson for follow-up.</li></ol><small>Drafts remain private to the teacher until they are ready for review or published.</small></section></div><section className="panel lesson-plan-list"><div className="panel-heading"><div><h2>Saved lesson plans</h2><span>{plans.length} saved plan{plans.length === 1 ? '' : 's'} · newest first</span></div><button onClick={load}>Refresh</button></div>{plans.length ? <div className="lesson-plan-cards">{plans.map(plan => <article key={plan.id}><div><p>{plan.status}</p><h3>{plan.topic}</h3><span>{plan.className} · {plan.subjectName} · {plan.week}</span><small>{plan.lessonDate}{plan.lessonTime ? ` · ${plan.lessonTime}` : ''} · Updated {formatAdmissionCreatedAt(plan.updatedAt)}</small></div><button onClick={() => setEditing(plan)}>Edit plan <ChevronRight size={15}/></button></article>)}</div> : <div className="admissions-empty"><BookOpen size={25}/><strong>No lesson plans saved yet</strong><span>Use the form above to create the first CBC lesson plan.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</TeacherPage>
}

function TeacherAttendancePage() {
  const [classes, setClasses] = useState([]); const [admissions, setAdmissions] = useState([]); const [selectedClass, setSelectedClass] = useState(''); const [date, setDate] = useState(() => new Date().toLocaleDateString('en-CA')); const [entries, setEntries] = useState({}); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false); const [downloading, setDownloading] = useState(false)
  useEffect(() => { Promise.all([getSchoolClasses(), getAdmissions()]).then(([nextClasses, nextAdmissions]) => { const active = nextClasses.filter(item => item.status === 'Active'); setClasses(active); setAdmissions(nextAdmissions); setSelectedClass(active[0]?.className || '') }).catch(error => setStatus(error.message)) }, [])
  useEffect(() => { if (!selectedClass || !date) return; getAttendance({ className: selectedClass, date }).then(records => setEntries(Object.fromEntries(records.map(record => [record.admissionId, { status: record.status, reason: record.reason || '' }])))).catch(error => setStatus(error.message)) }, [selectedClass, date])
  const learners = admissions.filter(item => (item.placement?.className || item.grade) === selectedClass)
  const attendanceStatus = id => entries[id]?.status || 'Present'
  const update = (id, key, value) => setEntries(current => ({ ...current, [id]: { status: current[id]?.status || 'Present', reason: current[id]?.reason || '', [key]: value, ...(key === 'status' && value === 'Present' ? { reason: '' } : {}) } }))
  const markAllPresent = () => setEntries(current => ({ ...current, ...Object.fromEntries(learners.map(learner => [learner.id, { status: 'Present', reason: '' }])) }))
  const attendanceCounts = ['Present', 'Absent', 'Late', 'Excused'].map(label => ({ label, value: learners.filter(learner => attendanceStatus(learner.id) === label).length }))
  const submit = async event => { event.preventDefault(); if (!learners.length) return; setSaving(true); try { await saveAttendance({ className: selectedClass, date, entries: learners.map(learner => ({ admissionId: learner.id, status: entries[learner.id]?.status || 'Present', reason: entries[learner.id]?.reason || '' })) }); setStatus(`Attendance for ${selectedClass} on ${date} has been saved. You can now download the Excel register.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const download = async () => { setDownloading(true); try { const response = await fetch(attendanceWorkbookUrl({ className: selectedClass, date }), { credentials: 'include' }); if (!response.ok) { const payload = await response.json().catch(() => ({})); throw new Error(payload.error || 'The attendance workbook could not be created.') } const workbook = await response.blob(); const url = URL.createObjectURL(workbook); const link = document.createElement('a'); link.href = url; link.download = `st_dorothy_attendance_${selectedClass.replace(/[^a-z0-9]+/gi, '_')}_${date}.xlsx`; document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url); setStatus('Attendance register downloaded as an Excel workbook.') } catch (error) { setStatus(error.message) } finally { setDownloading(false) } }
  return <TeacherPage title="Attendance" action="Daily register"><section className="panel teacher-register teacher-attendance-register"><div className="panel-heading"><div><h2>Daily attendance register</h2><span>Mark the selected class, add reasons where needed, then save the register.</span></div><button type="button" className="attendance-download" onClick={download} disabled={downloading || !selectedClass}>{downloading ? 'Preparing Excel…' : 'Download Excel'} <FileText size={16}/></button></div><form onSubmit={submit}><div className="attendance-toolbar"><label>Class<select value={selectedClass} onChange={event => setSelectedClass(event.target.value)}>{classes.map(item => <option key={item.id}>{item.className}</option>)}</select></label><label>Date<input type="date" value={date} onChange={event => setDate(event.target.value)} required/></label></div>{learners.length ? <><div className="attendance-summary"><div className="attendance-summary-total"><span>Class total</span><strong>{learners.length}</strong></div>{attendanceCounts.map(item => <div key={item.label} className={`attendance-summary-${item.label.toLowerCase()}`}><span>{item.label}</span><strong>{item.value}</strong></div>)}<button type="button" className="attendance-mark-all" onClick={markAllPresent}><ClipboardCheck size={16}/> Mark all present</button></div><p className="attendance-export-note">Saved registers can be downloaded as a formatted Excel file with totals, reasons and marking time.</p><div className="attendance-register-list">{learners.map((learner, index) => { const learnerStatus = attendanceStatus(learner.id); return <article key={learner.id} className={`attendance-learner-row attendance-${learnerStatus.toLowerCase()}`}><span className="attendance-row-number">{index + 1}</span><div className="attendance-learner-details"><strong>{learner.learnerName}</strong><small>{learner.admissionNumber}</small></div><label className="attendance-status-field"><span>Status</span><select value={learnerStatus} onChange={event => update(learner.id, 'status', event.target.value)}>{['Present', 'Absent', 'Late', 'Excused'].map(item => <option key={item}>{item}</option>)}</select></label>{learnerStatus === 'Present' ? <div className="attendance-reason-clear"><ClipboardCheck size={16}/><span>No reason required</span></div> : <label className="attendance-reason-field"><span>Reason</span><input value={entries[learner.id]?.reason || ''} onChange={event => update(learner.id, 'reason', event.target.value)} placeholder={`Reason for ${learnerStatus.toLowerCase()}`}/></label>}</article>})}</div><div className="attendance-save-bar"><div><strong>{selectedClass}</strong><span>{learners.length} learners · {date}</span></div><button disabled={saving || !learners.length}>{saving ? 'Saving register…' : 'Save attendance'}</button></div></> : <div className="admissions-empty"><Users size={25}/><strong>No placed learners in this class</strong><span>Place learners into the selected class before taking attendance.</span></div>}</form></section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</TeacherPage>
}

function TeacherAssessmentPage() {
  const [classes, setClasses] = useState([]); const [admissions, setAdmissions] = useState([]); const [academics, setAcademics] = useState({ subjects: [], assessments: [] }); const [selectedAssessment, setSelectedAssessment] = useState(''); const [scores, setScores] = useState({}); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false)
  const [academicPeriod,setAcademicPeriod]=useState({academicYear:'2026',term:'Term 2'})
  const load = () => Promise.all([getSchoolClasses(), getAdmissions(), getAcademics(), getAcademicPeriod()]).then(([nextClasses, nextAdmissions, nextAcademics, nextPeriod]) => { setClasses(nextClasses.filter(item => item.status === 'Active')); setAdmissions(nextAdmissions); setAcademics(nextAcademics); setAcademicPeriod(nextPeriod); setSelectedAssessment(current => current || nextAcademics.assessments[0]?.id || '') }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  const assessment = academics.assessments.find(item => item.id === selectedAssessment)
  useEffect(() => { if (!selectedAssessment) return; getAssessmentMarks(selectedAssessment).then(items => setScores(Object.fromEntries(items.map(item => [item.admissionId, item.score])))).catch(error => setStatus(error.message)) }, [selectedAssessment])
  const learners = assessment ? admissions.filter(item => (item.placement?.className || item.grade) === assessment.className) : []
  const enteredScores = learners.filter(learner => scores[learner.id] !== undefined && scores[learner.id] !== '').length
  const create = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving(true); try { const saved = await createAssessment({ className: String(form.get('className')), subjectName: String(form.get('subjectName')), title: String(form.get('title')).trim(), outOf: Number(form.get('outOf')), term: academicPeriod.term, academicYear: academicPeriod.academicYear }); setAcademics(current => ({ ...current, assessments: [...current.assessments, saved] })); setSelectedAssessment(saved.id); setStatus(`${saved.title} is ready for marks in ${academicPeriod.term} ${academicPeriod.academicYear}.`); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const saveMarks = async () => { if (!assessment || !learners.length) return; setSaving(true); try { await saveAssessmentMarks({ assessmentId: assessment.id, marks: learners.map(learner => ({ admissionId: learner.id, score: Number(scores[learner.id] ?? 0) })) }); setStatus(`Marks for ${assessment.title} have been saved and published to the learner report record.`) } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  return <TeacherPage title="Assessments" action="Assessment register"><div className="teacher-assessment-grid teacher-assessment-workflow"><section className="panel teacher-register assessment-create-card"><div className="panel-heading"><div><h2>Create assessment</h2><span>Set up the class assessment before entering learner marks.</span></div><span className="assessment-step">Step 1</span></div><form onSubmit={create}><label>Class<select name="className" required defaultValue=""><option value="" disabled>Select assigned class</option>{classes.map(item => <option key={item.id}>{item.className}</option>)}</select></label><label>Subject{academics.subjects.length ? <select name="subjectName" required defaultValue=""><option value="" disabled>Select subject</option>{academics.subjects.map(item => <option key={item.id} value={item.name}>{item.name}</option>)}</select> : <input name="subjectName" placeholder="Enter subject name" required/>}</label><label>Assessment title<input name="title" placeholder="e.g. CAT 1, Mid-term exam" required/></label><div className="assessment-form-row"><label>Maximum marks<input name="outOf" type="number" min="1" defaultValue="100" required/></label><label>Term<select name="term" defaultValue="Term 3"><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></label></div><button disabled={saving}>{saving ? 'Creating assessment…' : 'Create assessment'} <ChevronRight size={16}/></button></form></section><section className="panel teacher-register assessment-marks-card"><div className="panel-heading"><div><h2>Enter marks</h2><span>Select an assessment and record each learner’s score.</span></div><span className="assessment-step">Step 2</span></div><label className="assessment-picker">Assessment<select value={selectedAssessment} onChange={event => setSelectedAssessment(event.target.value)}><option value="">Select assessment</option>{academics.assessments.map(item => <option key={item.id} value={item.id}>{item.className} · {item.subjectName} · {item.title}</option>)}</select></label>{assessment ? <><div className="assessment-context"><div><span>Class</span><strong>{assessment.className}</strong></div><div><span>Subject</span><strong>{assessment.subjectName}</strong></div><div><span>Maximum</span><strong>{assessment.outOf} marks</strong></div><div><span>Progress</span><strong>{enteredScores}/{learners.length}</strong></div></div>{learners.length ? <div className="assessment-mark-register">{learners.map((learner, index) => <label key={learner.id}><span className="assessment-row-number">{index + 1}</span><span className="assessment-learner"><strong>{learner.learnerName}</strong><small>{learner.admissionNumber}</small></span><span className="assessment-score"><input type="number" min="0" max={assessment.outOf} value={scores[learner.id] ?? ''} onChange={event => setScores(current => ({ ...current, [learner.id]: event.target.value }))} placeholder="—"/><b>/ {assessment.outOf}</b></span></label>)}</div> : <div className="admissions-empty compact"><Users size={25}/><strong>No learners in this class</strong><span>Confirm class placement before entering marks.</span></div>}<div className="assessment-save-bar"><div><strong>{assessment.title}</strong><span>{enteredScores} of {learners.length} marks entered</span></div><button type="button" onClick={saveMarks} disabled={saving || !learners.length}>{saving ? 'Saving marks…' : 'Save marks'}</button></div></> : <div className="assessment-empty-state"><FileText size={28}/><strong>No assessment selected</strong><span>Create a new assessment or choose an existing one above to begin entering marks.</span></div>}</section></div>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</TeacherPage>
}

function OfficialPaymentChannels() {
  const accounts = [
    ['Equity Bank, Meru Branch', 'A/C 0140296813439'],
    ['DTB Bank, Meru Branch', 'A/C 0259364001'],
    ['Trans Nation SACCO', 'A/C 68260900048201'],
    ['Dhabiti Sacco', 'A/C 491850206268'],
    ['Transport account', 'Trans Nation Paybill 507900 · A/C 9000425']
  ]
  return <section className="panel official-payment-channels"><div className="panel-heading"><div><p className="eyebrow">Official school payment accounts</p><h2>Pay directly into a school account</h2><span>Use the learner’s full name and admission number as the payment reference, then retain the bank or SACCO confirmation.</span></div></div><div className="official-channel-grid">{accounts.map(([name,details])=><article key={name}><strong>{name}</strong><span>{details}</span><small>Reference: learner name / admission number</small></article>)}</div><p className="payment-copy-status">The school does not request payment through M-Pesa or STK Push.</p></section>
}

function ParentLiveFeesPage({ parentPhone }) {
  const [learners,setLearners]=useState([])
  const [loading,setLoading]=useState(true)
  const [status,setStatus]=useState('')
  const currency=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`
  const load=()=>{setLoading(true);return getParentLearners(parentPhone).then(setLearners).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))}
  useEffect(()=>{load()},[parentPhone])
  return <ParentPage title="Fees & payments"><section className="panel parent-live-panel"><div className="panel-heading"><div><h2>Live fee balances</h2><span>Confirmed school receipts and sponsorships update each learner balance automatically.</span></div><button onClick={load}>Refresh</button></div>{learners.length?learners.map(learner=><article className="parent-finance-record" key={learner.id}><div><strong>{learner.learnerName}</strong><small>{learner.placement?.className||learner.grade} · {learner.finance.term||'Fee plan pending'}</small></div><div><span>Gross fee plan</span><b>{learner.finance.grossFeeDue===null?'Not set':currency(learner.finance.grossFeeDue)}</b></div><div><span>School sponsorship</span><b className={Number(learner.finance.sponsorshipAmount||0)>0?'cleared':''}>{currency(learner.finance.sponsorshipAmount)}</b></div><div><span>Family fee due</span><b>{learner.finance.feeDue===null?'Not set':currency(learner.finance.feeDue)}</b></div><div><span>Paid</span><b>{currency(learner.finance.totalPaid)}</b></div><div><span>Balance</span><b className={learner.finance.balance===0?'cleared':''}>{learner.finance.balance===null?'Pending fee plan':currency(learner.finance.balance)}</b></div><details><summary>Payment history ({learner.payments.length})</summary>{learner.payments.length?learner.payments.map(payment=><p key={payment.receiptNumber}><strong>{payment.receiptNumber}</strong> · {currency(payment.amount)} · {payment.method} · {formatAdmissionCreatedAt(payment.issuedAt)}</p>):<p>No confirmed payment receipts yet.</p>}</details></article>):!loading&&<div className="admissions-empty"><FileText size={25}/><strong>No linked learner accounts</strong><span>Use the guardian phone number recorded during admission.</span></div>}</section><OfficialPaymentChannels/>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</ParentPage>
}

function ParentProgressPage({ parentPhone, mode }) {
  const [learners, setLearners] = useState([]); const [status, setStatus] = useState('')
  useEffect(() => { getParentLearners(parentPhone).then(setLearners).catch(error => setStatus(error.message)) }, [parentPhone])
  const attendance = mode === 'attendance'
  return <ParentPage title={attendance ? 'Attendance' : 'Published results'}><section className="panel parent-live-panel"><div className="panel-heading"><div><h2>{attendance ? 'Attendance record' : 'Assessment progress'}</h2><span>{attendance ? 'Daily registers saved by the teacher appear here.' : 'Marks saved by teachers appear in the learner report record.'}</span></div></div>{learners.length ? <OfficeTable headers={attendance ? ['Child', 'Class', 'Attendance', 'Latest update'] : ['Child', 'Class', 'Assessment result', 'Latest update']} rows={learners.map(learner => attendance ? [learner.learnerName, learner.placement?.className || learner.grade, learner.attendance.percentage === null ? 'No register yet' : `${learner.attendance.percentage}% (${learner.attendance.present}/${learner.attendance.total})`, learner.attendance.latest ? `${learner.attendance.latest.status} · ${learner.attendance.latest.date}` : 'Awaiting attendance'] : [learner.learnerName, learner.placement?.className || learner.grade, learner.results.average === null ? 'No marks yet' : `${learner.results.average}% across ${learner.results.count} mark(s)`, learner.results.latest ? `${learner.results.latest.subjectName} · ${learner.results.latest.score}/${learner.results.latest.outOf}` : 'Awaiting results'])}/> : <div className="admissions-empty"><Users size={25}/><strong>No linked learner accounts</strong><span>Use the guardian phone number recorded during admission.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</ParentPage>
}

function BursarFeeManagementPage() {
  const [learners, setLearners] = useState([]); const [structures, setStructures] = useState([]); const [query, setQuery] = useState(''); const [status, setStatus] = useState(''); const [saving, setSaving] = useState(false)
  const load = () => Promise.all([getFinanceLearners(), getFeeStructures()]).then(([nextLearners, nextStructures]) => { setLearners(nextLearners); setStructures(nextStructures.map(item => ({ ...item, displayGrade: `${item.grade} · ${item.residency || 'Day scholar'}` }))) }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [])
  useEffect(() => { const timer = window.setTimeout(() => { document.querySelectorAll('select[name="grade"]').forEach(select => { if (![...select.options].some(option => option.value === 'Baby Class')) { const option = document.createElement('option'); option.value = 'Baby Class'; option.textContent = 'Baby Class'; select.insertBefore(option, select.options[0]) } }); document.querySelectorAll('input[name="academicYear"]').forEach(input => { if (input.value === '2026') input.value = '2027' }); document.querySelectorAll('.teacher-register form').forEach(form => { if (form.querySelector('select[name="residency"]')) return; const label = document.createElement('label'); label.textContent = 'Learner category'; const select = document.createElement('select'); select.name = 'residency'; select.innerHTML = '<option>Day scholar</option><option>Boarder</option>'; label.appendChild(select); form.insertBefore(label, form.querySelector('label:nth-of-type(2)') || form.firstChild) }); document.querySelectorAll('.teacher-register .mark-register label span').forEach((span, index) => { const item = structures[index]; if (item) span.textContent = `${item.grade} · ${item.residency || 'Day scholar'} · ${item.term} ${item.academicYear}` }) }, 0); return () => window.clearTimeout(timer) }, [learners, structures])
  const submit = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSaving(true); try { const saved = await createFeeStructure({ grade: String(form.get('grade')), residency: String(form.get('residency') || 'Day scholar'), academicYear: String(form.get('academicYear')), term: String(form.get('term')), amount: Number(form.get('amount')) }); setStructures(items => [...items.filter(item => !(item.grade === saved.grade && (item.residency || 'Day scholar') === saved.residency && item.term === saved.term && item.academicYear === saved.academicYear)), saved]); setStatus(`Fee plan saved for ${saved.grade} · ${saved.residency}, ${saved.term} ${saved.academicYear}. Refresh learner balances to apply it.`); event.currentTarget.reset(); await load() } catch (error) { setStatus(error.message) } finally { setSaving(false) } }
  const currency = amount => `KES ${Number(amount || 0).toLocaleString('en-KE')}`
  const search = query.replace(/\s+/g, '').toLowerCase()
  const accounts = learners.filter(item => !search || [item.admissionNumber, item.guardianPhone, item.guardianName, item.learnerName].some(value => String(value || '').replace(/\s+/g, '').toLowerCase().includes(search)))
  return <FinancePage title="Fee accounts" action="Refresh accounts"><div className="teacher-assessment-grid"><section className="panel teacher-register"><div className="panel-heading"><h2>Set grade fee plan</h2><span>One plan applies to every stream in that grade.</span></div><form onSubmit={submit}><label>Grade<select name="grade" defaultValue="Grade 1">{['PP1', 'PP2', ...Array.from({ length: 9 }, (_, index) => `Grade ${index + 1}`)].map(grade => <option key={grade}>{grade}</option>)}</select></label><label>Academic year<input name="academicYear" defaultValue="2026" inputMode="numeric" pattern="[0-9]{4}" required/></label><label>Term<select name="term" defaultValue="Term 3"><option>Term 1</option><option>Term 2</option><option>Term 3</option></select></label><label>Fee due (KES)<input name="amount" type="number" min="0" placeholder="e.g. 15000" required/></label><button disabled={saving}>{saving ? 'Saving fee plan…' : 'Save grade fee plan'}</button></form></section><section className="panel teacher-register"><div className="panel-heading"><h2>Current fee plans</h2></div>{structures.length ? <div className="mark-register">{structures.map(item => <label key={item.id}><span>{item.grade} · {item.term} {item.academicYear}</span><b>{currency(item.amount)}</b></label>)}</div> : <div className="admissions-empty"><FileText size={25}/><strong>No fee plans set</strong><span>Create one fee plan per grade and term.</span></div>}</section></div><section className="panel full-panel academic-list"><div className="panel-heading"><div><h2>Learner fee accounts</h2><span>{accounts.length} account{accounts.length === 1 ? '' : 's'} shown · confirmed receipts only</span></div></div><label className="finance-search">Find a learner balance by admission number or parent phone<input value={query} onChange={event => setQuery(event.target.value)} placeholder="e.g. SD/ADM/2026/0001 or 2547XXXXXXXX"/></label>{accounts.length ? <OfficeTable headers={['Learner', 'Admission no.', 'Parent phone', 'Class', 'Gross fee', 'Sponsorship', 'Family due', 'Paid', 'Balance']} rows={accounts.map(item => [item.learnerName, item.admissionNumber, item.guardianPhone, item.className || item.grade, item.finance.grossFeeDue === null ? 'Fee plan pending' : currency(item.finance.grossFeeDue), currency(item.finance.sponsorshipAmount), item.finance.feeDue === null ? 'Fee plan pending' : currency(item.finance.feeDue), currency(item.finance.totalPaid), item.finance.balance === null ? 'Fee plan pending' : currency(item.finance.balance)])}/> : <div className="admissions-empty"><Users size={25}/><strong>{query ? 'No matching fee account' : 'No learner accounts'}</strong><span>{query ? 'Check the admission number or parent phone number, then try again.' : 'Admissions will appear here after they are saved.'}</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</FinancePage>
}

function HeadteacherMessagesPage(){const [messages,setMessages]=useState([]);const [formOpen,setFormOpen]=useState(false);const [loading,setLoading]=useState(true);const [sending,setSending]=useState(false);const [status,setStatus]=useState('');useEffect(()=>{getInternalMessages().then(setMessages).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))},[]);const send=async(event)=>{event.preventDefault();const form=new FormData(event.currentTarget);setSending(true);try{const saved=await createInternalMessage({recipient:String(form.get('recipient')||''),subject:String(form.get('subject')||'').trim(),body:String(form.get('body')||'').trim()});setMessages(items=>[saved,...items]);setStatus(`Message sent to ${saved.recipient}.`);setFormOpen(false);event.currentTarget.reset()}catch(error){setStatus(error.message)}finally{setSending(false)}};return <div className="office-page leadership-page headteacher-messages"><div className="office-page-heading"><div><p className="eyebrow">School leadership · Connected</p><h2>Internal messages</h2><span>Send clear operational messages to staff groups and keep the school communication record.</span></div><button onClick={()=>setFormOpen(open=>!open)}>{formOpen?'Close form':'New message'} <ChevronRight size={16}/></button></div>{formOpen&&<section className="panel headteacher-message-form"><div className="panel-heading"><h2>Compose message</h2><span>Sent from Sr. Mary · Headteacher</span></div><form onSubmit={send}><label>Send to *<select name="recipient" defaultValue="" required><option value="" disabled>Choose recipient</option><option>All staff</option><option>All teaching staff</option><option>Secretary</option><option>Bursar</option><option>Grade 1 teachers</option><option>Grade 2 teachers</option><option>Grade 3 teachers</option><option>Grade 4 teachers</option><option>Grade 5 teachers</option><option>Grade 6 teachers</option><option>Grade 7 teachers</option><option>Grade 8 teachers</option><option>Grade 9 teachers</option></select></label><label>Subject *<input name="subject" placeholder="e.g. Grade 8 assessment moderation" required/></label><label className="message-body">Message *<textarea name="body" maxLength="1000" placeholder="Write the instruction, deadline, or follow-up message…" required/></label><button type="submit" disabled={sending}>{sending?'Sending message…':'Send internal message'} <ChevronRight size={17}/></button></form></section>}<section className="panel headteacher-message-log"><div className="panel-heading"><h2>Message log</h2><span>{loading?'Loading…':`${messages.length} sent message${messages.length===1?'':'s'}`}</span></div>{messages.length?messages.map(message=><article key={message.id}><MessageSquare size={20}/><div><strong>{message.subject}</strong><small>To: {message.recipient} · {new Intl.DateTimeFormat('en-KE',{dateStyle:'medium',timeStyle:'short'}).format(new Date(message.createdAt))}</small><p>{message.body}</p></div><span>{message.status}</span></article>):!loading&&<div className="admissions-empty"><MessageSquare size={25}/><strong>No messages sent yet</strong><span>Use “New message” to send the first internal instruction.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function HeadteacherFinanceApprovalsPage(){const [items,setItems]=useState([]);const [status,setStatus]=useState('');const [saving,setSaving]=useState('');const load=()=>getFinanceApprovalRequests().then(setItems).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const decide=async(item,decision)=>{const note=window.prompt(`${decision} ${item.type} for ${item.learnerName}. Optional approval note:`)||'';setSaving(item.id);try{await decideFinanceApproval(item.id,decision,note);setStatus(`${item.type} request ${decision.toLowerCase()}.`);await load()}catch(error){setStatus(error.message)}finally{setSaving('')}};return <div className="office-page leadership-page finance-approvals"><div className="office-page-heading"><div><p className="eyebrow">School leadership · restricted approval</p><h2>Finance approvals</h2><span>Approve or reject exceptional finance requests. Collection totals, fee balances, receipts and bank records remain hidden.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel full-panel"><div className="panel-heading"><h2>Requests awaiting your decision</h2><span>{items.filter(item=>item.status==='Pending Headteacher approval').length} pending</span></div>{items.length?items.map(item=><article className="managed-notice" key={item.id}><ClipboardCheck size={19}/><div><strong>{item.type} · {item.learnerName}</strong><small>{item.admissionNumber} · {item.className} · {item.term} {item.academicYear}</small><small>Requested amount: KES {Number(item.amount||0).toLocaleString('en-KE')} · {item.reason}</small><small>Requested by {item.requestedBy} · {formatAdmissionCreatedAt(item.createdAt)}</small>{item.decisionNote&&<small>Decision note: {item.decisionNote}</small>}</div><span>{item.status}</span>{item.status==='Pending Headteacher approval'&&<div className="account-actions"><button disabled={saving===item.id} onClick={()=>decide(item,'Approved')}>Approve</button><button className="account-remove" disabled={saving===item.id} onClick={()=>decide(item,'Rejected')}>Reject</button></div>}</article>):<div className="admissions-empty"><ClipboardCheck size={25}/><strong>No finance approvals waiting</strong><span>Bursary, reversal, and closure requests sent by the Bursar will appear here.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function HeadteacherLiveDashboard({onNavigate}){const [data,setData]=useState(null);const [status,setStatus]=useState('');const load=()=>getHeadteacherDashboard().then(setData).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const priorities=[['Learner placements',data?.pendingAdmissions,'Learners'],['Incomplete class registers',data?.incompleteAttendance,'Learner attendance'],['Marks still to enter',data?.marksMissing,'Academics'],['Lesson plans to review',data?.lessonPlans?.review,'Lesson-plan review'],['Leave requests pending',data?.pendingLeave,'Staff attendance & leave']];return <div className="headteacher-live"><div className="metrics"><Metric icon={Users} label="Active learners" value={data?.learners??'…'} detail={`${data?.activeClasses??'…'} active classes`}/><Metric icon={ClipboardCheck} label="Registers incomplete" value={data?.incompleteAttendance??'…'} detail={`For ${data?.today||'today'}`} tone="green"/><Metric icon={GraduationCap} label="Staff present" value={data?`${data.staffAttendance.present}/${data.staffAttendance.total}`:'…'} detail={`${data?.staffAttendance.marked??'…'} staff marked`}/><Metric icon={BookOpen} label="Academic actions" value={(data?.marksMissing??0)+(data?.lessonPlans?.review??0)} detail="Marks and plans needing review" tone="purple"/></div><div className="headteacher-modern-grid"><section className="panel headteacher-priorities"><div className="panel-heading"><div><h2>Leadership priorities</h2><span>Live actions that need follow-up</span></div><button onClick={load}>Refresh</button></div>{priorities.map(([label,value,target])=><button className="headteacher-priority" key={label} onClick={()=>onNavigate(target)}><span>{label}</span><strong>{value??'…'}</strong><ChevronRight size={17}/></button>)}</section><section className="panel headteacher-position"><div className="panel-heading"><div><h2>Today’s school position</h2><span>{data?.today||'Loading current date…'}</span></div></div><div className="headteacher-position-grid"><div><span>Class registers</span><strong>{data?.classAttendance?.filter(item=>item.enrolled>0&&item.marked===item.enrolled).length??'…'}/{data?.classAttendance?.filter(item=>item.enrolled>0).length??'…'}</strong><small>fully marked</small></div><div><span>Staff attendance</span><strong>{data?.staffAttendance?.present??'…'}</strong><small>present or late</small></div><div><span>Unassigned classes</span><strong>{data?.unassignedClasses??'…'}</strong><small>without class teacher</small></div><div><span>Published plans</span><strong>{data?.lessonPlans?.published??'…'}</strong><small>lesson plans</small></div></div></section><section className="panel headteacher-registers"><div className="panel-heading"><h2>Class register status</h2><button onClick={()=>onNavigate('Learner attendance')}>Open attendance</button></div>{data?.classAttendance?.length?data.classAttendance.slice(0,8).map(item=><div key={item.className}><span>{item.className}<small>{item.marked}/{item.enrolled} marked</small></span><strong>{item.percentage===null?'—':`${item.percentage}%`}</strong></div>):<p className="headteacher-empty">No active classes found.</p>}</section><section className="panel notices"><div className="panel-heading"><h2>Published notices</h2></div>{data?.recentNotices?.length?data.recentNotices.map(notice=><div className="notice" key={notice.id}><Bell size={18}/><div><strong>{notice.title}</strong><p>{notice.message}</p></div></div>):<div className="notice"><Bell size={18}/><div><strong>No published notices</strong><p>Approved school notices will appear here.</p></div></div>}</section></div>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function AttendanceWatchlist(){const [data,setData]=useState({checkpointDates:[],watchlist:[],incompleteRegisters:[]});const [status,setStatus]=useState('');const [saving,setSaving]=useState('');const load=()=>getAttendanceWatchlist().then(setData).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const save=async(event,item)=>{event.preventDefault();const form=new FormData(event.currentTarget);setSaving(item.admissionId);try{await saveAttendanceFollowUp(item.admissionId,{outcome:String(form.get('outcome')),note:String(form.get('note')||'')});setStatus(`${item.learnerName}'s follow-up has been recorded.`);await load()}catch(error){setStatus(error.message)}finally{setSaving('')}};return <div className="attendance-watchlist"><section className="panel attendance-watch-summary"><div className="panel-heading"><div><h2>Monday–Friday absence watchlist</h2><span>Four attendance checkpoints across two school weeks. Missing registers never count as learner absence.</span></div><button onClick={load}>Refresh</button></div><div className="checkpoint-strip">{data.checkpointDates.map(date=><span key={date}>{new Intl.DateTimeFormat('en-KE',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(`${date}T00:00:00Z`))}</span>)}</div><div className="watch-kpis"><article><strong>{data.watchlist.filter(item=>item.severity==='Flagged').length}</strong><span>Flagged after four absences</span></article><article><strong>{data.watchlist.filter(item=>item.severity==='Early warning').length}</strong><span>Early warnings</span></article><article><strong>{data.incompleteRegisters.length}</strong><span>Incomplete checkpoint registers</span></article></div></section>{data.incompleteRegisters.length>0&&<section className="panel incomplete-registers"><div className="panel-heading"><h2>Registers requiring completion</h2><span>Complete these before relying on the watchlist.</span></div><div>{data.incompleteRegisters.map(item=><span key={`${item.className}-${item.date}`}><strong>{item.className}</strong>{item.date} · {item.missing} unmarked</span>)}</div></section>}<section className="panel watchlist-cases"><div className="panel-heading"><h2>Learners requiring follow-up</h2><span>{data.watchlist.length} current case{data.watchlist.length===1?'':'s'}</span></div>{data.watchlist.length?data.watchlist.map(item=><article key={item.admissionId} className={item.severity==='Flagged'?'flagged':'warning'}><div><span className="watch-severity">{item.severity}</span><h3>{item.learnerName}</h3><small>{item.admissionNumber||'Admission pending'} · {item.className}</small><p>Absent: {item.absentDates.join(', ')}</p><strong>{item.guardianPhone||'Guardian phone not recorded'}</strong>{item.followUp&&<small>Latest follow-up: {item.followUp.outcome} · {item.followUp.recordedBy}</small>}</div><form onSubmit={event=>save(event,item)}><select name="outcome" defaultValue={item.followUp?.outcome||''} required><option value="" disabled>Select follow-up outcome</option>{['Guardian contacted','Medical absence','Approved leave','Temporary absence','Possible transfer','Returned to school','Exit process started','Unable to reach guardian'].map(value=><option key={value}>{value}</option>)}</select><input name="note" defaultValue={item.followUp?.note||''} placeholder="Optional follow-up note"/><button disabled={saving===item.admissionId}>{saving===item.admissionId?'Saving…':'Save follow-up'}</button></form></article>):<div className="admissions-empty"><ClipboardCheck size={25}/><strong>No learners currently flagged</strong><span>Early warnings appear after two checkpoint absences; full flags require all four saved Monday/Friday absences.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function HeadteacherAttendancePage(){const [date,setDate]=useState(new Date().toISOString().slice(0,10));const [rows,setRows]=useState([]);const [status,setStatus]=useState('');const [downloading,setDownloading]=useState('');const load=()=>getHeadteacherAttendance(date).then(result=>setRows(result.classes)).catch(error=>setStatus(error.message));useEffect(()=>{load()},[date]);const download=async className=>{setDownloading(className);try{const response=await fetch(attendanceWorkbookUrl({className,date}),{credentials:'include',headers:{'X-Portal-Role':window.sessionStorage.getItem('st_dorothy_portal_role')||''}});if(!response.ok){const payload=await response.json().catch(()=>({}));throw new Error(payload.error||'The attendance register could not be prepared.')}const blob=await response.blob();const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=`st_dorothy_attendance_${className.replace(/[^a-z0-9]+/gi,'_')}_${date}.xlsx`;document.body.appendChild(link);link.click();link.remove();URL.revokeObjectURL(url);setStatus(`${className} attendance register downloaded.`)}catch(error){setStatus(error.message)}finally{setDownloading('')}};return <div className="office-page leadership-page"><div className="office-page-heading"><div><p className="eyebrow">School leadership · live registers</p><h2>Attendance overview</h2><span>Monday and Friday are the formal checkpoints for prolonged-absence monitoring.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><AttendanceWatchlist/><section className="panel report-period"><form onSubmit={event=>event.preventDefault()}><label>Attendance date<input type="date" value={date} onChange={event=>setDate(event.target.value)} required/></label></form></section><section className="panel full-panel"><div className="panel-heading"><h2>Class attendance</h2><span>Download a saved register or a blank branded class register for follow-up.</span></div>{rows.length?<div className="headteacher-attendance-list">{rows.map(row=><article key={row.className}><div><strong>{row.className}</strong><small>{row.marked}/{row.enrolled} learners marked · {row.enrolled-row.marked} not yet marked</small></div><div><span>Present / late</span><b>{row.present+row.late}/{row.enrolled}</b><small>{row.percentage===null?'No learners placed':`${row.percentage}%`}</small></div><div><span>Absent / excused</span><b>{row.absent}/{row.excused}</b></div><button disabled={downloading===row.className} onClick={()=>download(row.className)}>{downloading===row.className?'Preparing…':'Download register'} <FileText size={15}/></button></article>)}</div>:<div className="admissions-empty"><ClipboardCheck size={25}/><strong>No active classes yet</strong><span>Add classes and place learners to begin attendance monitoring.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function HeadteacherReportsPage({onNavigate}){const reports=[['Enrolment summary','Learners by grade, stream, and category','Learners'],['Attendance position','Completed and incomplete daily registers','Learner attendance'],['Academic performance','Assessment completion and class averages','Academics'],['Teaching quality','Submitted and approved lesson plans','Lesson-plan review'],['Staff operations','Attendance, leave, and availability','Staff attendance & leave']];return <div className="office-page leadership-page headteacher-modern-page"><div className="office-page-heading"><div><p className="eyebrow">School leadership · live reports</p><h2>School reports</h2><span>Each report opens the live operational records behind the summary—no sample figures.</span></div><button onClick={()=>window.print()}>Print overview <Printer size={16}/></button></div><div className="report-cards headteacher-report-grid">{reports.map(([title,description,target])=><article className="report-card" key={title}><LineChart size={23}/><div><strong>{title}</strong><span>{description}</span></div><button onClick={()=>onNavigate(target)}>Open report <ChevronRight size={16}/></button></article>)}</div></div>}
function learnerGradeGroup(item) {
  const className = String(item.placement?.className || item.grade || 'Unassigned').trim()
  const match = className.match(/^(Baby Class|PP1|PP2|Grade\s+\d+)/i)
  if (!match) return className || 'Unassigned'
  return match[1].replace(/^grade\s+/i, 'Grade ')
}
function learnerGradeOrder(label) {
  if (/^Baby Class$/i.test(label)) return 0
  if (/^PP1$/i.test(label)) return 1
  if (/^PP2$/i.test(label)) return 2
  const grade = label.match(/^Grade\s+(\d+)/i)
  return grade ? 2 + Number(grade[1]) : 100
}
function HeadteacherLearnersPage(){
  const [learners,setLearners]=useState([])
  const [query,setQuery]=useState('')
  const [selectedId,setSelectedId]=useState('')
  const [status,setStatus]=useState('')
  const load=()=>getHeadteacherLearners().then(setLearners).catch(error=>setStatus(error.message))
  useEffect(()=>{load()},[])
  const needle=query.trim().toLowerCase()
  const shown=learners.filter(item=>!needle||[item.learnerName,item.admissionNumber,item.placement?.className,item.grade,item.guardianName,item.guardianPhone].some(value=>String(value||'').toLowerCase().includes(needle)))
  const gradeGroups=Object.entries(shown.reduce((groups,item)=>{
    const grade=learnerGradeGroup(item)
    if(!groups[grade]) groups[grade]=[]
    groups[grade].push(item)
    return groups
  },{})).sort(([left],[right])=>learnerGradeOrder(left)-learnerGradeOrder(right)||left.localeCompare(right))
  const selected=learners.find(item=>item.id===selectedId)
  const money=value=>value===null||value===undefined?'Fee plan pending':`KES ${Number(value||0).toLocaleString('en-KE')}`
  const learnerRow=item=><button key={item.id} onClick={()=>setSelectedId(item.id)} className={selectedId===item.id?'active':''}><span className="headteacher-avatar small">{item.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><span><strong>{item.learnerName}</strong><small>{item.admissionNumber||'Admission pending'} · {item.placement?.className||item.grade}</small></span><span><small>Category</small><strong>{item.residency||'Day scholar'}</strong></span><span><small>Fee balance</small><strong className="balance">{money(item.finance?.balance)}</strong></span><span className="view-profile">View profile <ChevronRight size={16}/></span></button>
  return <div className="office-page leadership-page headteacher-modern-page headteacher-learners"><div className="office-page-heading"><div><p className="eyebrow">School leadership · read-only records</p><h2>Learners</h2><span>View learner profiles and current fee balances. Editing remains with the authorised school office and finance roles.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel headteacher-learner-search"><div><Search size={20}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search the entire school by learner, admission number, class, parent, or phone"/></div><span>{shown.length} of {learners.length} learners</span></section>{selected&&<section className="panel headteacher-learner-profile"><div className="headteacher-profile-heading"><div className="headteacher-avatar">{selected.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</div><div><p className="eyebrow">Read-only learner profile</p><h2>{selected.learnerName}</h2><span>{selected.admissionNumber||'Admission number pending'} · {selected.placement?.className||selected.grade}</span></div><button onClick={()=>setSelectedId('')}>Close <X size={16}/></button></div><div className="headteacher-profile-grid"><article><span>Current fee balance</span><strong className="balance">{money(selected.finance?.balance)}</strong><small>{selected.finance?.term||'Current learner account'}</small></article><article><span>Learner category</span><strong>{selected.residency||'Day scholar'}</strong><small>{selected.status||'Saved learner'}</small></article><article><span>Parent / guardian</span><strong>{selected.guardianName||'Not recorded'}</strong><small>{selected.relationship||'Relationship not recorded'}</small></article><article><span>Guardian phone</span><strong>{selected.guardianPhone||'Not recorded'}</strong><small>Read only</small></article><article><span>Birth certificate</span><strong>{selected.birthCertificateProvided?'Received':'Pending'}</strong><small>Document status</small></article><article><span>Medical / allergy notes</span><strong>{selected.medicalNotes||'No notes recorded'}</strong><small>Confidential school record</small></article></div><div className="headteacher-profile-note"><LockKeyhole size={16}/>This profile is view-only. No learner, document, contact, placement, or fee information can be changed here.</div></section>}<section className="panel full-panel headteacher-learner-directory"><div className="panel-heading"><div><h2>Learner directory by grade</h2><span>{needle?'Search results across the entire school.':'Open a grade to view its learners.'}</span></div><span>{shown.length} shown</span></div>{shown.length?<div className="headteacher-grade-groups">{gradeGroups.map(([grade,items],index)=><details key={grade} open={needle?true:index===0?true:undefined}><summary><span><GraduationCap size={18}/><strong>{grade}</strong></span><b>{items.length} learner{items.length===1?'':'s'}</b><ChevronRight size={18}/></summary><div className="headteacher-learner-rows">{items.map(learnerRow)}</div></details>)}</div>:<div className="admissions-empty"><Search size={25}/><strong>No learner matches that search</strong><span>Try a learner name, admission number, class, or guardian phone.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>
}
function HeadteacherAcademicsPage(){const [data,setData]=useState({assessments:[]});const [status,setStatus]=useState('');const load=()=>getHeadteacherAcademics().then(setData).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const completed=data.assessments.filter(item=>item.enrolled>0&&item.missing===0).length;return <div className="office-page leadership-page headteacher-modern-page"><div className="office-page-heading"><div><p className="eyebrow">School leadership · academic oversight</p><h2>Academics</h2><span>Track assessment completion and class performance from saved marks.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><div className="headteacher-kpi-grid"><article><span>Assessments</span><strong>{data.assessments.length}</strong><small>created by teachers</small></article><article><span>Fully entered</span><strong>{completed}</strong><small>all class marks saved</small></article><article><span>Missing marks</span><strong>{data.assessments.reduce((sum,item)=>sum+item.missing,0)}</strong><small>require follow-up</small></article></div><section className="panel full-panel"><div className="panel-heading"><h2>Assessment progress</h2><span>Live mark-entry position</span></div>{data.assessments.length?<OfficeTable headers={['Assessment','Class','Subject','Marks entered','Class average']} rows={data.assessments.map(item=>[item.title,item.className,item.subjectName,`${item.entered}/${item.enrolled}`,item.average===null?'Not available':`${item.average}%`])}/>:<div className="admissions-empty"><BookOpen size={25}/><strong>No assessments created yet</strong><span>Teacher assessments will appear here once saved.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function HeadteacherLessonPlanReviewPage(){const [plans,setPlans]=useState([]);const [status,setStatus]=useState('');const [saving,setSaving]=useState('');const load=()=>getLessonPlans().then(setPlans).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const decide=async(plan,nextStatus)=>{const reviewNote=window.prompt(nextStatus==='Published'?'Optional approval note:':'Reason for returning this plan:')||'';setSaving(plan.id);try{await updateLessonPlan(plan.id,{...plan,status:nextStatus,reviewNote});setStatus(nextStatus==='Published'?'Lesson plan approved and published.':'Lesson plan returned to draft.');await load()}catch(error){setStatus(error.message)}finally{setSaving('')}};const review=plans.filter(item=>item.status==='Ready for review');return <div className="office-page leadership-page headteacher-modern-page"><div className="office-page-heading"><div><p className="eyebrow">School leadership · teaching quality</p><h2>Lesson-plan review</h2><span>Review plans submitted by teachers, publish approved work, or return it with guidance.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><div className="headteacher-kpi-grid"><article><span>Awaiting review</span><strong>{review.length}</strong><small>submitted plans</small></article><article><span>Published</span><strong>{plans.filter(item=>item.status==='Published').length}</strong><small>approved plans</small></article><article><span>Drafts</span><strong>{plans.filter(item=>item.status==='Draft').length}</strong><small>teacher work in progress</small></article></div><section className="panel headteacher-review-list"><div className="panel-heading"><h2>Plans awaiting a decision</h2><span>{review.length} ready</span></div>{review.length?review.map(plan=><article key={plan.id}><div><strong>{plan.topic}</strong><small>{plan.className} · {plan.subjectName} · {plan.lessonDate}</small><p>{plan.learningOutcomes}</p><small>Prepared by {plan.preparedBy}</small></div><div><button disabled={saving===plan.id} onClick={()=>decide(plan,'Published')}>Approve</button><button className="secondary" disabled={saving===plan.id} onClick={()=>decide(plan,'Draft')}>Return</button></div></article>):<div className="admissions-empty"><ClipboardCheck size={25}/><strong>Review queue is clear</strong><span>Plans teachers mark “Ready for review” will appear here.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}
function HeadteacherStaffOversightPage(){const [requests,setRequests]=useState([]);const [status,setStatus]=useState('');const [saving,setSaving]=useState('');const load=()=>getLeaveRequests().then(setRequests).catch(error=>setStatus(error.message));useEffect(()=>{load()},[]);const decide=async(item,decision)=>{const note=window.prompt(`Optional note for ${item.staffName}:`)||'';setSaving(item.id);try{await decideLeaveRequest(item.id,decision,note);setStatus(`Leave request ${decision.toLowerCase()}.`);await load()}catch(error){setStatus(error.message)}finally{setSaving('')}};return <><StaffAttendancePage/><div className="office-page leadership-page headteacher-modern-page"><section className="panel headteacher-review-list"><div className="panel-heading"><div><h2>Leave requests</h2><span>Headteacher decisions are recorded with the logged-in account.</span></div><span>{requests.filter(item=>item.status==='Pending').length} pending</span></div>{requests.length?requests.map(item=><article key={item.id}><div><strong>{item.staffName} · {item.leaveType}</strong><small>{item.startDate} to {item.endDate}</small><p>{item.reason||'No reason added.'}</p><small>Status: {item.status}{item.decidedBy?` · by ${item.decidedBy}`:''}</small></div>{item.status==='Pending'&&<div><button disabled={saving===item.id} onClick={()=>decide(item,'Approved')}>Approve</button><button className="secondary" disabled={saving===item.id} onClick={()=>decide(item,'Rejected')}>Reject</button></div>}</article>):<div className="admissions-empty"><ClipboardCheck size={25}/><strong>No leave requests</strong><span>Requests submitted by staff will appear here.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div></>}
function HeadteacherCalendarPage({events=[]}){const sorted=[...events].sort((a,b)=>String(a.date).localeCompare(String(b.date)));return <div className="office-page leadership-page headteacher-modern-page"><div className="office-page-heading"><div><p className="eyebrow">School leadership · shared calendar</p><h2>School calendar</h2><span>Read-only oversight of events maintained by the school office.</span></div></div><section className="panel headteacher-calendar-list"><div className="panel-heading"><h2>Upcoming events</h2><span>{sorted.length} scheduled</span></div>{sorted.length?sorted.map(event=><article key={event.id||`${event.date}-${event.title}`}><CalendarDays size={21}/><div><strong>{event.title}</strong><small>{event.date}{event.time?` · ${event.time}`:''}</small><p>{event.description||event.audience||'School event'}</p></div></article>):<div className="admissions-empty"><CalendarDays size={25}/><strong>No events scheduled</strong><span>Events added by the school office will appear here.</span></div>}</section></div>}
function HeadteacherClassesAllocationPage(){const [section,setSection]=useState('classes');return <div className="headteacher-composite-page headteacher-allocation-page"><header className="headteacher-composite-heading"><div><p className="eyebrow">School leadership · academic structure</p><h2>Classes &amp; subjects</h2><span>Manage class structures separately from subjects, teaching assignments, and lesson timetables.</span></div></header><nav className="headteacher-academic-tabs" aria-label="Class and subject management"><button className={section==='classes'?'active':''} onClick={()=>setSection('classes')}><GraduationCap size={18}/><span><strong>Classes</strong><small>Streams, capacity and class teachers</small></span></button><button className={section==='subjects'?'active':''} onClick={()=>setSection('subjects')}><BookOpen size={18}/><span><strong>Subjects &amp; teacher allocation</strong><small>Subjects, teaching duties and timetable</small></span></button></nav><div className="headteacher-composite-sections">{section==='classes'?<SchoolClassesPage/>:<AcademicSetupPage/>}</div></div>}
function HeadteacherContent({page,onNavigate,calendarEvents}){
  if(page==='Dashboard') return <HeadteacherLiveDashboard onNavigate={onNavigate}/>
  if(page==='Learners') return <HeadteacherLearnersPage/>
  if(page==='Classes & subjects'||page==='Classes & allocation') return <HeadteacherClassesAllocationPage/>
  if(page==='Learner attendance') return <div className="headteacher-route-page headteacher-attendance-page"><HeadteacherAttendancePage/></div>
  if(page==='Academics') return <HeadteacherAcademicsPage/>
  if(page==='Lesson-plan review') return <HeadteacherLessonPlanReviewPage/>
  if(page==='Staff') return <HeadteacherTeachingStaffPage/>
  if(page==='Staff attendance & leave') return <div className="headteacher-route-page headteacher-staff-oversight-page"><HeadteacherStaffOversightPage/></div>
  if(page==='Communication') return <div className="headteacher-route-page headteacher-communication-page"><HeadteacherMessagesPage/></div>
  if(page==='School reports') return <HeadteacherReportsPage onNavigate={onNavigate}/>
  if(page==='School calendar') return <HeadteacherCalendarPage events={calendarEvents}/>
  return <HeadteacherLiveDashboard onNavigate={onNavigate}/>
}
function ParentChildrenPage({ parentPhone }) {
  const [learners, setLearners] = useState([])
  const [expandedId, setExpandedId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const load = () => {
    setLoading(true)
    return getParentLearners(parentPhone).then(setLearners).catch(error => setStatus(error.message)).finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [parentPhone])
  return <ParentPage title="My children"><section className="panel parent-learner-panel"><div className="panel-heading"><div><h2>Linked learner records</h2><span>{loading ? 'Loading…' : `${learners.length} child${learners.length === 1 ? '' : 'ren'} linked to this guardian`}</span></div><button onClick={load}>Refresh</button></div>{learners.length ? <div>{learners.map(learner => <article className="parent-learner-record" key={learner.id}><div className="parent-learner-top"><span>{learner.learnerName.split(' ').map(name => name[0]).join('').slice(0, 2)}</span><div><strong>{learner.learnerName}</strong><small>Admission no. {learner.admissionNumber || 'Being issued'}</small><small>{learner.placement?.className || learner.grade} · {learner.placement?.decision || 'Placement awaiting school review'}</small></div><button onClick={() => setExpandedId(id => id === learner.id ? null : learner.id)}>{expandedId === learner.id ? 'Hide details' : 'View child'}</button></div>{expandedId === learner.id && <dl className="parent-learner-details"><div><dt>Requested grade</dt><dd>{learner.grade}</dd></div><div><dt>Current class</dt><dd>{learner.placement?.className || 'Awaiting class placement'}</dd></div><div><dt>Placement status</dt><dd>{learner.placement?.decision || 'Under school review'}</dd></div>{learner.placement && <><div><dt>Academic year</dt><dd>{learner.placement.academicYear}</dd></div><div><dt>Term</dt><dd>{learner.placement.term}</dd></div></>}<div><dt>Admission status</dt><dd>{learner.status}</dd></div><div><dt>Application received</dt><dd>{formatAdmissionCreatedAt(learner.createdAt)}</dd></div></dl>}</article>)}</div> : !loading && <div className="admissions-empty"><Users size={25}/><strong>No linked learner records found</strong><span>Use the guardian mobile number entered on your child’s admission application. Contact the school office if it needs updating.</span></div>}</section>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</ParentPage>
}

function ParentNoticesPage({ parentPhone }){const [notices,setNotices]=useState([]);const [readIds,setReadIds]=useState([]);const [status,setStatus]=useState('');useEffect(()=>{Promise.all([getNotices(),getParentLearners(parentPhone)]).then(([items,learners])=>{const grades=new Set(learners.map(learner=>learner.grade));setNotices(items.filter(item=>item.status==='Published'&&(item.audience==='All parents and guardians'||item.audience==='All portal users'||(item.audience==='Specific grade parents and guardians'&&grades.has(item.targetGrade)))))}).catch(error=>setStatus(error.message))},[parentPhone]);return <ParentPage title="School notices"><section className="panel full-panel notice-manager">{notices.length?notices.map(notice=><div className="managed-notice" key={notice.id}><Bell size={19}/><div><strong>{notice.title}</strong><small>{notice.publishDate} · {notice.message}</small></div><span>{readIds.includes(notice.id)?'Read':'New'}</span><button onClick={()=>{setReadIds(ids=>ids.includes(notice.id)?ids:[...ids,notice.id]);setStatus(`“${notice.title}” marked as read.`)}}>{readIds.includes(notice.id)?'Read':'Mark read'}</button></div>):<div className="admissions-empty"><Bell size={25}/><strong>No published notices</strong><span>New school notices will appear here.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</ParentPage>}
function ParentDashboardPage({ parentPhone, onNavigate, onPayNow }){const [learners,setLearners]=useState([]);const [notices,setNotices]=useState([]);const [loading,setLoading]=useState(true);const [status,setStatus]=useState('');useEffect(()=>{Promise.all([getParentLearners(parentPhone),getNotices()]).then(([linkedLearners,allNotices])=>{setLearners(linkedLearners);const grades=new Set(linkedLearners.map(learner=>learner.grade));setNotices(allNotices.filter(item=>item.status==='Published'&&(item.audience==='All parents and guardians'||item.audience==='All portal users'||(item.audience==='Specific grade parents and guardians'&&grades.has(item.targetGrade)))).slice(0,3))}).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))},[parentPhone]);const money=value=>`KES ${Number(value||0).toLocaleString('en-KE')}`;const balances=learners.map(learner=>learner.finance?.balance).filter(value=>value!==null&&value!==undefined);const totalBalance=balances.reduce((total,value)=>total+Number(value||0),0);const attendanceValues=learners.map(learner=>learner.attendance?.percentage).filter(value=>value!==null&&value!==undefined);const averageAttendance=attendanceValues.length?Math.round(attendanceValues.reduce((total,value)=>total+value,0)/attendanceValues.length):null;return <><div className="metrics parent-metrics"><Metric icon={Users} label="My children" value={loading?'…':learners.length} detail={learners.length?'Linked to this guardian':'No linked learner records'}/><Metric icon={ClipboardCheck} label="Attendance" value={averageAttendance===null?'—':`${averageAttendance}%`} detail={averageAttendance===null?'No register recorded yet':'Average across linked learners'} tone="green"/><Metric icon={FileText} label="Fee balance" value={balances.length?money(totalBalance):'Not set'} detail={balances.length?'Across linked learner accounts':'Awaiting a bursar fee plan'} tone="purple"/><Metric icon={Bell} label="Notices" value={loading?'…':notices.length} detail={notices.length?'Published for your family':'No new published notices'}/></div>{learners.length?<div className="parent-dashboard-grid"><section className="panel parent-child-summary"><div className="panel-heading"><h2>My children</h2><a onClick={()=>onNavigate('My children')}>View all <ChevronRight size={16}/></a></div>{learners.map(learner=>{const balance=learner.finance?.balance;const payable=Number(balance)>0;return <div className="payment-row parent-child-row" key={learner.id}><span className="payment-avatar">{learner.learnerName.split(' ').map(name=>name[0]).join('').slice(0,2)}</span><div><strong>{learner.learnerName}</strong><small>{learner.placement?.className||learner.grade} · {learner.attendance?.percentage===null||learner.attendance?.percentage===undefined?'Attendance not yet recorded':`${learner.attendance.percentage}% attendance`}</small></div><span className="parent-child-balance"><small>Balance</small><b>{balance===null||balance===undefined?'Not set':money(balance)}</b></span><button className="row-action parent-dashboard-pay" disabled={!payable} onClick={()=>payable&&onPayNow(learner.id)}>{payable?'Pay now':'View fees'}</button></div>})}</section><section className="panel parent-fee-card"><div className="panel-heading"><h2>School fees</h2></div><strong>{balances.length?money(totalBalance):'Not set'}</strong><span>{balances.length?'Outstanding across linked learner accounts':'The bursar has not yet set a fee plan for the current placement.'}</span><button onClick={()=>onNavigate('Fees & payments')}>View fees & payments <ChevronRight size={16}/></button></section><section className="panel parent-notices"><div className="panel-heading"><h2>Recent notices</h2><a onClick={()=>onNavigate('Notices')}>View all <ChevronRight size={16}/></a></div>{notices.length?notices.slice(0,2).map(notice=><div className="notice" key={notice.id}><Bell size={18}/><div><strong>{notice.title}</strong><p>{notice.message}</p></div></div>):<div className="notice"><Bell size={18}/><div><strong>No notices yet</strong><p>Published school notices for your family will appear here.</p></div></div>}</section></div>:!loading&&<section className="panel parent-learner-panel"><div className="admissions-empty"><Users size={25}/><strong>No linked learner records found</strong><span>Contact the school office if the guardian phone number on the admission record needs updating.</span></div></section>}{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</>}
function ParentMessagesPage({ parentPhone }) {
  const [learners, setLearners] = useState([]); const [messages, setMessages] = useState([]); const [selectedId, setSelectedId] = useState(''); const [sending, setSending] = useState(false); const [status, setStatus] = useState('')
  const load = () => Promise.all([getParentLearners(parentPhone), getParentMessages(parentPhone)]).then(([linkedLearners, savedMessages]) => { setLearners(linkedLearners); setMessages(savedMessages); setSelectedId(current => current || linkedLearners[0]?.id || '') }).catch(error => setStatus(error.message))
  useEffect(() => { load() }, [parentPhone])
  const sendMessage = async event => { event.preventDefault(); const form = new FormData(event.currentTarget); setSending(true); try { const saved = await createParentMessage({ parentPhone, admissionId: selectedId, recipient: String(form.get('recipient')), subject: String(form.get('subject')).trim(), body: String(form.get('body')).trim() }); setMessages(items => [saved, ...items]); setStatus(`Your message has been sent to ${saved.recipient}.`); event.currentTarget.reset() } catch (error) { setStatus(error.message) } finally { setSending(false) } }
  return <ParentPage title="Messages"><div className="parent-messages-grid"><section className="panel parent-message-compose"><div className="panel-heading"><div><h2>Message the school</h2><span>For your child’s class, welfare, attendance, or school-office queries.</span></div></div><form onSubmit={sendMessage}><label>Child<select value={selectedId} onChange={event => setSelectedId(event.target.value)} required><option value="" disabled>Select child</option>{learners.map(learner => <option key={learner.id} value={learner.id}>{learner.learnerName} · {learner.placement?.className || learner.grade}</option>)}</select></label><label>Send to<select name="recipient" defaultValue="School office"><option>School office</option><option>Class teacher</option></select></label><label>Subject<input name="subject" maxLength="120" placeholder="e.g. Absence explanation" required/></label><label className="parent-message-body">Message<textarea name="body" maxLength="1000" placeholder="Write a clear message. Do not include passwords, payment credentials, or sensitive medical details." required/></label><button type="submit" disabled={sending || !selectedId}>{sending ? 'Sending message…' : 'Send message'} <ChevronRight size={17}/></button></form></section><section className="panel parent-message-history"><div className="panel-heading"><div><h2>My messages</h2><span>{messages.length ? `${messages.length} saved conversation${messages.length === 1 ? '' : 's'}` : 'No messages yet'}</span></div><button onClick={load}>Refresh</button></div>{messages.length ? messages.map(message => <article key={message.id}><MessageSquare size={19}/><div><strong>{message.subject}</strong><small>{message.learnerName} · To: {message.recipient} · {formatAdmissionCreatedAt(message.createdAt)}</small><p>{message.body}</p></div><span>{message.status}</span></article>) : <div className="admissions-empty"><MessageSquare size={25}/><strong>No messages sent yet</strong><span>Use the form to send a message to the school office or your child’s class teacher.</span></div>}</section></div>{status && <button className="parent-toast" onClick={() => setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</ParentPage>
}

function SecretaryParentMessagesPage(){const [messages,setMessages]=useState([]);const [loading,setLoading]=useState(true);const [status,setStatus]=useState('');const load=()=>{setLoading(true);return getParentMessages().then(setMessages).catch(error=>setStatus(error.message)).finally(()=>setLoading(false))};useEffect(()=>{load()},[]);return <div className="office-page parent-message-office"><div className="office-page-heading"><div><p className="eyebrow">School office · Connected</p><h2>Parent messages</h2><span>Messages sent through the parent portal. Follow up through the approved school communication channel.</span></div><button onClick={load}>Refresh <ChevronRight size={16}/></button></div><section className="panel parent-message-history"><div className="panel-heading"><div><h2>Inbox</h2><span>{loading?'Loading…':`${messages.length} parent message${messages.length===1?'':'s'}`}</span></div></div>{messages.length?messages.map(message=><article key={message.id}><MessageSquare size={19}/><div><strong>{message.subject}</strong><small>{message.guardianName} · {message.learnerName} · {message.className} · {formatAdmissionCreatedAt(message.createdAt)}</small><p>{message.body}</p></div><span>{message.recipient} · {message.status}</span></article>):!loading&&<div className="admissions-empty"><MessageSquare size={25}/><strong>No parent messages yet</strong><span>New parent-portal messages will appear here.</span></div>}</section>{status&&<button className="parent-toast" onClick={()=>setStatus('')}><ClipboardCheck size={17}/><span>{status}</span><b>×</b></button>}</div>}

function ParentContent({ page, onNavigate, parentPhone, onPayNow }){
  const [stkStatus, setStkStatus] = useState('')
  const [notice, setNotice] = useState('')
  const childAccounts = [{label:'Mary Wanjiku · Grade 7A',balance:4500},{label:'Daniel Wanjiku · Grade 4B',balance:0}]
  const [selectedChild, setSelectedChild] = useState(childAccounts[0].label)
  const [amountMode, setAmountMode] = useState('balance')
  const [otherAmount, setOtherAmount] = useState('')
  const [savePaymentPhone, setSavePaymentPhone] = useState(true)
  const activeAccount = childAccounts.find(child=>child.label===selectedChild) ?? childAccounts[0]
  const paymentAmount = amountMode==='balance' ? activeAccount.balance : otherAmount
  const withFeedback = (content) => <>{content}{notice&&<button className="parent-toast" onClick={()=>setNotice('')}><ClipboardCheck size={17}/><span>{notice}</span><b>×</b></button>}</>
  if(page==='My children') return <ParentChildrenPage parentPhone={parentPhone}/>
  if(page==='Fees & payments') return withFeedback(<ParentPage title="Fees & payments"><div className="parent-payment-grid"><section className="panel parent-stk"><div className="panel-heading"><h2>Pay school fees by M-Pesa</h2><span>STK Push</span></div><p>Choose a child, then pay the full outstanding balance or enter another amount.</p><form onSubmit={(event)=>{event.preventDefault();setStkStatus(`STK Push request prepared for ${selectedChild} for KES ${Number(paymentAmount || 0).toLocaleString('en-KE')}.${savePaymentPhone?' Your preferred M-Pesa number will be saved for future fee payments.':''} In the live system, confirm the amount and enter your M-Pesa PIN on your phone.`);setNotice('Payment request prepared. Check the payment status after the M-Pesa confirmation.')}}><label>Child<select value={selectedChild} onChange={(event)=>{setSelectedChild(event.target.value);setAmountMode('balance');setOtherAmount('')}}>{childAccounts.map(child=><option key={child.label} value={child.label}>{child.label}</option>)}</select></label><div className="balance-callout"><span>Outstanding balance</span><strong>KES {activeAccount.balance.toLocaleString('en-KE')}</strong>{activeAccount.balance===0&&<small>Fees are currently cleared. You may still choose another amount.</small>}</div><label>M-Pesa number<input type="tel" defaultValue="2547" placeholder="2547XXXXXXXX" required/></label><fieldset className="amount-options"><legend>Payment amount</legend><label className="payment-option"><input type="radio" name="amount" checked={amountMode==='balance'} onChange={()=>setAmountMode('balance')} disabled={activeAccount.balance===0}/><span><strong>Pay outstanding balance</strong><small>KES {activeAccount.balance.toLocaleString('en-KE')}</small></span></label><label className="payment-option"><input type="radio" name="amount" checked={amountMode==='other'} onChange={()=>setAmountMode('other')}/><span><strong>Choose another amount</strong><small>Pay part of the balance or add credit.</small></span></label><label className="custom-amount">Other amount (KES)<input type="number" min="1" value={amountMode==='balance'?activeAccount.balance:otherAmount} onChange={(event)=>{setAmountMode('other');setOtherAmount(event.target.value)}} disabled={amountMode==='balance'} placeholder="e.g. 2500" required/></label></fieldset><label className="save-phone"><input type="checkbox" checked={savePaymentPhone} onChange={(event)=>setSavePaymentPhone(event.target.checked)}/><span>Save this M-Pesa number as my preferred fee-payment contact.</span></label><button type="submit" disabled={!paymentAmount || Number(paymentAmount)<=0}>Pay KES {Number(paymentAmount || 0).toLocaleString('en-KE')} with M-Pesa <ChevronRight size={17}/></button></form>{stkStatus&&<p className="stk-status"><ClipboardCheck size={16}/>{stkStatus}</p>}<small className="stk-demo"><LockKeyhole size={14}/> Never save an M-Pesa PIN or any payment credential. Demonstration only — no payment is sent until the school’s secure M-Pesa connection is live.</small></section><section className="panel parent-balances"><div className="panel-heading"><h2>Current balances</h2></div><div><span>Mary Wanjiku · Grade 7A</span><strong>KES 4,500</strong><small>Term 2 balance</small></div><div><span>Daniel Wanjiku · Grade 4B</span><strong className="cleared">KES 0</strong><small>Fees cleared</small></div><button onClick={()=>setNotice('Fee statements are ready to view. PDF download will be enabled with the live school database.')}>View fee statements</button></section></div><section className="panel full-panel"><OfficeTable headers={['Child','Payment date','Amount','Status']} rows={['Mary Wanjiku|24 May 2026|KES 12,000|Confirmed','Daniel Wanjiku|18 May 2026|KES 8,500|Confirmed','Mary Wanjiku|02 May 2026|KES 5,000|Confirmed'].map(row=>row.split('|'))}/></section></ParentPage>)
  if(page==='Attendance') return <ParentPage title="Attendance"><section className="panel full-panel"><OfficeTable headers={['Child','Class','This term','Latest update']} rows={['Mary Wanjiku|Grade 7A|96%|Present today','Daniel Wanjiku|Grade 4B|94%|Present today'].map(row=>row.split('|'))}/></section></ParentPage>
  if(page==='Results') return <ParentPage title="Published results"><section className="panel full-panel"><OfficeTable headers={['Child','Assessment','Progress','Availability']} rows={['Mary Wanjiku|Term 2 CBE assessment|On track|Published','Daniel Wanjiku|Term 2 CBE assessment|On track|Published'].map(row=>row.split('|'))}/></section></ParentPage>
  if(page==='Notices') return <ParentNoticesPage parentPhone={parentPhone}/>
  if(page==='Messages') return <ParentMessagesPage parentPhone={parentPhone}/>
  if(page==='Dashboard') return <ParentDashboardPage parentPhone={parentPhone} onNavigate={onNavigate} onPayNow={onPayNow}/>
  return withFeedback(<><div className="metrics parent-metrics"><Metric icon={Users} label="My children" value="2" detail="Mary and Daniel Wanjiku"/><Metric icon={ClipboardCheck} label="Attendance today" value="Present" detail="Both children at school" tone="green"/><Metric icon={FileText} label="Fee balance" value="KES 4,500" detail="Mary · Grade 7A" tone="purple"/><Metric icon={Bell} label="New notices" value="3" detail="Parents’ meeting this week"/></div><div className="parent-dashboard-grid"><section className="panel parent-child-summary"><div className="panel-heading"><h2>My children</h2><a onClick={()=>onNavigate('My children')}>View all <ChevronRight size={16}/></a></div>{[['Mary Wanjiku','Grade 7A','96% attendance'],['Daniel Wanjiku','Grade 4B','94% attendance']].map(([name,grade,attendance])=><div className="payment-row" key={name}><span className="payment-avatar">{name.split(' ').map(n=>n[0]).join('')}</span><div><strong>{name}</strong><small>{grade} · {attendance}</small></div><button className="row-action" onClick={()=>onNavigate('My children')}>View</button></div>)}</section><section className="panel parent-fee-card"><div className="panel-heading"><h2>School fees</h2></div><strong>KES 4,500</strong><span>Outstanding for Mary Wanjiku</span><button onClick={()=>onNavigate('Fees & payments')}>Pay with M-Pesa <ChevronRight size={16}/></button></section><section className="panel parent-notices"><div className="panel-heading"><h2>Recent notices</h2><a onClick={()=>onNavigate('Notices')}>View all <ChevronRight size={16}/></a></div><div className="notice"><Bell size={18}/><div><strong>Parents’ Meeting — Grade 7</strong><p>Friday at 2:00 PM in the hall.</p></div></div><div className="notice"><CalendarDays size={18}/><div><strong>Mid-term Break</strong><p>School closes on Friday, 6 June.</p></div></div></section></div></>)
}
function OfficePage({ title, action, children }){const canRefresh=/^Refresh\b/i.test(action||'');return <div className="office-page"><div className="office-page-heading"><div><p className="eyebrow">School office</p><h2>{title}</h2><span>Manage information authorised for the Secretary role.</span></div>{canRefresh&&<button onClick={()=>window.location.reload()}>{action} <ChevronRight size={16}/></button>}</div>{children}</div>}
function FinancePage({ title, action, onAction, children }){const canRefresh=/^Refresh\b/i.test(action||'');return <div className="office-page finance-page"><div className="office-page-heading"><div><p className="eyebrow">Restricted finance area</p><h2>{title}</h2><span>Only authorised Secretary, Bursar and Finance Administrator accounts may view or change this information.</span></div>{canRefresh&&<button type="button" onClick={onAction||(()=>window.location.reload())}>{action} <ChevronRight size={16}/></button>}</div>{children}</div>}
function LeadershipPage({ title, action, children }){const canRefresh=/^Refresh\b/i.test(action||'');return <div className="office-page leadership-page"><div className="office-page-heading"><div><p className="eyebrow">School leadership</p><h2>{title}</h2><span>Academic and operational oversight for the Headteacher role. Detailed finance remains restricted.</span></div>{canRefresh&&<button onClick={()=>window.location.reload()}>{action} <ChevronRight size={16}/></button>}</div>{children}</div>}
function TeacherPage({ title, action, children }){const canRefresh=/^Refresh\b/i.test(action||'');return <div className="office-page teacher-page"><div className="office-page-heading"><div><p className="eyebrow">Teaching workspace</p><h2>{title}</h2><span>Manage only the classes and learner information assigned to you.</span></div>{canRefresh&&<button onClick={()=>window.location.reload()}>{action} <ChevronRight size={16}/></button>}</div>{children}</div>}
function ParentPage({ title, children }){return <div className="office-page parent-page"><div className="office-page-heading"><div><p className="eyebrow">Parent portal</p><h2>{title}</h2><span>Information is limited to your own linked children.</span></div></div>{children}</div>}
function OfficeTable({ headers, rows }){return <div className="office-table"><div className="office-table-row header">{headers.map(header=><span key={header}>{header}</span>)}</div>{rows.map((cells,index)=><div className="office-table-row" key={`${cells[0]}-${index}`}>{cells.map((cell,cellIndex)=><span key={cellIndex} className={cellIndex===cells.length-1?'status-cell':''}>{cell}</span>)}</div>)}</div>}
function ConnectedApp(){
  const [view,setView]=useState(()=>window.location.pathname==='/system-admin'?'system-login':'landing');const [role,setRole]=useState('headteacher');const [profile,setProfile]=useState(null);const [parentPhone,setParentPhone]=useState('');const [requiresPasswordChange,setRequiresPasswordChange]=useState(false);const [calendarEvents,setCalendarEvents]=useState(defaultCalendarEvents);const [sessionChecked,setSessionChecked]=useState(false)
  const enter=account=>{window.sessionStorage.setItem('st_dorothy_portal_role',account.role);setProfile(account);setParentPhone(account.role==='parent'?String(account.parentPhone||'').trim():'');setRole(account.role);setRequiresPasswordChange(Boolean(account.mustChangePassword));setView(account.mustChangePassword?'change-password':account.role==='system-admin'?'system-dashboard':'dashboard')}
  const signOut=()=>logoutPortal().catch(()=>{}).finally(()=>{window.sessionStorage.removeItem('st_dorothy_portal_role');setProfile(null);setParentPhone('');setRequiresPasswordChange(false);setView(window.location.pathname==='/system-admin'?'system-login':'landing')})
  useEffect(()=>{getCalendarEvents().then(setCalendarEvents).catch(()=>{})},[])
  useEffect(()=>{getPortalSession().then(enter).catch(()=>{}).finally(()=>setSessionChecked(true))},[])
  useEffect(()=>{if(!profile)return;const timeoutMs=4*60*1000;const touchEveryMs=30*1000;let timer;let lastActivity=Date.now();let lastServerTouch=0;const signOutIfIdle=()=>{const idleFor=Date.now()-lastActivity;if(idleFor<timeoutMs){timer=window.setTimeout(signOutIfIdle,timeoutMs-idleFor);return}signOut()};const reset=()=>{lastActivity=Date.now();window.clearTimeout(timer);timer=window.setTimeout(signOutIfIdle,timeoutMs);if(lastActivity-lastServerTouch>=touchEveryMs){lastServerTouch=lastActivity;touchPortalSession().catch(()=>{})}};const checkWhenVisible=()=>{if(document.visibilityState==='visible')signOutIfIdle()};const events=['pointerdown','mousemove','keydown','scroll','touchstart'];events.forEach(event=>window.addEventListener(event,reset,{passive:true}));document.addEventListener('visibilitychange',checkWhenVisible);window.addEventListener('st-dorothy-session-expired',signOut);reset();return()=>{window.clearTimeout(timer);events.forEach(event=>window.removeEventListener(event,reset));document.removeEventListener('visibilitychange',checkWhenVisible);window.removeEventListener('st-dorothy-session-expired',signOut)}},[profile,view])
  const addCalendarEvent=async(event)=>{const saved=await createCalendarEvent(event);setCalendarEvents(events=>[...events,saved].sort((a,b)=>a.date.localeCompare(b.date)));return saved}
  if(!sessionChecked)return <div className="portal-session-loader" role="status" aria-live="polite"><Crest/><div><strong>St. Dorothy School</strong><span>Restoring your secure workspace…</span></div><i/></div>;if(view==='system-login')return <PortalLogin systemAdmin onBack={()=>{window.history.replaceState({},'', '/');setView('landing')}} onEnter={enter} onActivate={()=>setView('activate')}/>;if(view==='login')return <PortalLogin onBack={()=>setView('landing')} onEnter={enter} onActivate={()=>setView('activate')}/>;if(view==='parent-login')return <PortalLogin parentOnly onBack={()=>setView('landing')} onEnter={enter} onActivate={()=>setView('activate')}/>;if(view==='activate')return <ActivatePortalPage onBack={()=>setView(window.location.pathname==='/system-admin'?'system-login':'login')} onEnter={enter}/>;if(view==='change-password')return <ChangePasswordPage onExit={signOut} onComplete={()=>{setRequiresPasswordChange(false);setView(role==='system-admin'?'system-dashboard':'dashboard')}}/>;if(view==='system-dashboard'&&!requiresPasswordChange)return <SystemAdminPortal onExit={signOut}/>;if(view==='admissions')return <AdmissionsPage onBack={()=>setView('landing')}/>;return view==='dashboard'&&!requiresPasswordChange?<Dashboard role={role} profile={profile} parentPhone={parentPhone} calendarEvents={calendarEvents} onAddCalendarEvent={addCalendarEvent} onExit={signOut} onSwitchRole={nextRole=>{window.sessionStorage.setItem('st_dorothy_portal_role',nextRole);setRole(nextRole)}}/>:<Landing onLogin={()=>setView('login')} onParentLogin={()=>setView('parent-login')} onAdmissions={()=>setView('admissions')}/>}
createRoot(document.getElementById('root')).render(<ConnectedApp />)
