const translations = {
  en: {
    navHome: "Home", navRequests: "Requests", navTracking: "Tracking", navProfile: "Profile",
    menuServices: "Medical Services", menuVitals: "Vital Signs", menuInjection: "Injections",
    tagline: "Care that comes to you.", subTagline: "Trusted home healthcare for seniors and families.",
    verifiedCare: "Verified care", voiceTitle: "Need a hand? Tap to speak",
    voiceSub: "Tap to speak your request or hear available care options",
    listeningText: "Listening... speak clearly now", services: "Our services", seeAll: "See all",
    routineCheckup: "Routine checkup", routineCheckupSub: "From 25 JOD",
    homeNursing: "Home nursing", homeNursingSub: "From 30 JOD",
    vitalSigns: "Vital signs", vitalSignsSub: "From 15 JOD",
    injection: "Injections", injectionSub: "From 20 JOD",
    nextVisit: "Your next visit", visitText: "No visits booked yet", bookNow: "Book a visit",
    chooseService: "Choose a service", choosePractitioner: "Choose your practitioner",
    choosePractitionerSub: "All professionals are verified by Awn.",
    requestSummary: "Request summary", payment: "Payment & confirmation",
    continue: "Continue", confirmBooking: "Confirm booking",
    doctorSpecialist: "Family physician", nurseSpecialist: "Registered nurse",
    vitalsSpecialist: "Home care specialist", injectionSpecialist: "Clinical nurse",
    verified: "✓ Verified professional", selectTime: "Preferred visit time",
    address: "Home address", addressPlaceholder: "Enter your address in Jordan",
    notes: "Anything we should know?", notesPlaceholder: "Optional notes for your care team",
    serviceFee: "Service fee", visitFee: "Home visit fee", total: "Total",
    paymentMethod: "Payment method", cash: "Cash on visit", card: "Pay electronically",
    confirmAddress: "I confirm this is the correct home address.",
    requestReceived: "Request received!",
    requestDetail: "Your request is with our care team. We’ll notify you as soon as a professional is assigned.",
    requestId: "Request ID", trackVisit: "Track your visit", backHome: "Back to home",
    myRequests: "My requests", requestsSubtitle: "Keep up with your home care.",
    noRequests: "No requests yet",
    noRequestsText: "Your booked visits will appear here. Start with a service that suits you.",
    trackingTitle: "Visit tracking", trackingSubtitle: "Follow your care, every step of the way.",
    noTracking: "Nothing to track yet",
    noTrackingText: "When your visit is confirmed, you can follow its progress here.",
    requested: "Request submitted", approved: "Admin approved",
    enRoute: "Professional en route", completed: "Visit completed",
    estimatedArrival: "Estimated arrival", addressVerified: "Destination confirmed",
    yourCareTeam: "Your care professional", profileTitle: "Your profile",
    profileSubtitle: "Your details, all in one place.", fullName: "Full name",
    mobile: "Mobile number", savedAddress: "Saved address",
    profileName: "Sara Ahmad", profilePhone: "+962 7 9000 0000",
    profileAddress: "Amman, Jordan", signOut: "Sign out",
    now: "As soon as possible", morning: "Today · 9am–12pm", afternoon: "Today · 1pm–5pm",
    voiceUnavailable: "Microphone recognition is not supported in this browser.",
    addressRequired: "Please enter your home address and confirm it before continuing.",
    practitionerRequired: "Choose a professional to continue.",
    chooseServiceFirst: "Choose a service first.", bookingCount: "1 active request",
    mapNote: "Approximate destination · Amman",
    footerOrg: "Awn Healthcare Foundation",
    footerDesc: "Safe and trusted home care designed for comfort and clarity.",
    footerLocation: "Amman, Jordan"
  },
  ar: {
    navHome: "الرئيسية", navRequests: "الطلبات", navTracking: "التتبع", navProfile: "حسابي",
    menuServices: "الخدمات الطبية", menuVitals: "قياس العلامات الحيوية", menuInjection: "خدمة الحقن",
    tagline: "رعاية تصلك أينما كنت.", subTagline: "رعاية صحية منزلية موثوقة لكبار السن.",
    verifiedCare: "رعاية موثوقة", voiceTitle: "هل تحتاج إلى مساعدة؟ اضغط وتحدث",
    voiceSub: "اضغط للتحدث وطلب الخدمة أو الاستماع للخيارات المتاحة",
    listeningText: "جاري الاستماع... تحدث بوضوح الآن", services: "خدماتنا", seeAll: "عرض الكل",
    routineCheckup: "فحص روتيني", routineCheckupSub: "ابتداءً من ٢٥ دينار",
    homeNursing: "تمريض منزلي", homeNursingSub: "ابتداءً من ٣٠ دينار",
    vitalSigns: "قياس العلامات الحيوية", vitalSignsSub: "ابتداءً من ١٥ دينار",
    injection: "حقن", injectionSub: "ابتداءً من ٢٠ دينار",
    nextVisit: "زيارتك القادمة", visitText: "لا توجد زيارات محجوزة", bookNow: "احجز زيارة",
    chooseService: "اختر الخدمة", choosePractitioner: "اختر مقدم الرعاية",
    choosePractitionerSub: "جميع المختصين معتمدون من عون.",
    requestSummary: "ملخص الطلب", payment: "الدفع والتأكيد",
    continue: "متابعة", confirmBooking: "تأكيد الحجز",
    doctorSpecialist: "طبيب أسرة", nurseSpecialist: "ممرض/ة مسجل/ة",
    vitalsSpecialist: "أخصائي رعاية منزلية", injectionSpecialist: "ممرض/ة سريري",
    verified: "✓ مختص معتمد", selectTime: "الوقت المفضل للزيارة",
    address: "عنوان المنزل", addressPlaceholder: "أدخل عنوانك في الأردن",
    notes: "هل هناك معلومات نحتاج معرفتها؟", notesPlaceholder: "ملاحظات اختيارية لفريق الرعاية",
    serviceFee: "رسوم الخدمة", visitFee: "رسوم الزيارة المنزلية", total: "الإجمالي",
    paymentMethod: "طريقة الدفع", cash: "نقداً عند الزيارة", card: "الدفع إلكترونياً",
    confirmAddress: "أؤكد أن هذا هو عنوان المنزل الصحيح.",
    requestReceived: "تم استلام طلبك!",
    requestDetail: "طلبك الآن لدى فريق الرعاية. سنعلمك فور تعيين مختص.",
    requestId: "رقم الطلب", trackVisit: "تتبع الزيارة", backHome: "العودة للرئيسية",
    myRequests: "طلباتي", requestsSubtitle: "تابع خدمات الرعاية المنزلية.",
    noRequests: "لا توجد طلبات بعد",
    noRequestsText: "ستظهر زياراتك المحجوزة هنا. ابدأ باختيار الخدمة المناسبة.",
    trackingTitle: "تتبع الزيارة", trackingSubtitle: "تابع رعايتك في كل خطوة.",
    noTracking: "لا توجد زيارات للتتبع",
    noTrackingText: "عند تأكيد زيارتك، يمكنك متابعة تقدمها هنا.",
    requested: "تم إرسال الطلب", approved: "تمت الموافقة",
    enRoute: "المختص في الطريق", completed: "اكتملت الزيارة",
    estimatedArrival: "الوصول المتوقع", addressVerified: "تم تأكيد الوجهة",
    yourCareTeam: "مقدم الرعاية", profileTitle: "حسابك",
    profileSubtitle: "بياناتك في مكان واحد.", fullName: "الاسم الكامل",
    mobile: "رقم الهاتف", savedAddress: "العنوان المحفوظ",
    profileName: "سارة أحمد", profilePhone: "+٩٦٢ ٧ ٩٠٠٠ ٠٠٠٠",
    profileAddress: "عمّان، الأردن", signOut: "تسجيل الخروج",
    now: "في أقرب وقت ممكن", morning: "اليوم · ٩ صباحاً–١٢ ظهراً", afternoon: "اليوم · ١–٥ مساءً",
    voiceUnavailable: "التعرف الصوتي عبر المايك غير مدعوم في هذا المتصفح.",
    addressRequired: "يرجى إدخال عنوان المنزل وتأكيده للمتابعة.",
    practitionerRequired: "اختر مقدم الرعاية للمتابعة.",
    chooseServiceFirst: "اختر الخدمة أولاً.", bookingCount: "طلب نشط واحد",
    mapNote: "الوجهة التقريبية · عمّان",
    footerOrg: "مؤسسة عون للرعاية الصحية — Awn Healthcare",
    footerDesc: "رعاية منزلية آمنة وموثوقة مصممة لراحة كبار السن وأسرهم.",
    footerLocation: "عمّان، الأردن"
  }
};

function serviceIconSvg(iconType) {
  if (iconType === "stethoscope") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`;
  }
  if (iconType === "heart") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
  }
  if (iconType === "pulse") {
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`;
  }
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>`;
}

const services = [
  {
    id: "routineCheckup",
    subKey: "routineCheckupSub",
    iconType: "stethoscope",
    image: "./assets/routine-checkup.png",
    fallbackImage: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
    fee: 25,
    practitioner: "doctorSpecialist"
  },
  {
    id: "homeNursing",
    subKey: "homeNursingSub",
    iconType: "heart",
    image: "./assets/home-nursing.png",
    fallbackImage: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
    fee: 30,
    practitioner: "nurseSpecialist"
  },
  {
    id: "vitalSigns",
    subKey: "vitalSignsSub",
    iconType: "pulse",
    image: "./assets/vitals.png",
    fallbackImage: "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80",
    fee: 15,
    practitioner: "vitalsSpecialist"
  },
  {
    id: "injection",
    subKey: "injectionSub",
    iconType: "syringe",
    image: "./assets/injection.png",
    fallbackImage: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=80",
    fee: 20,
    practitioner: "injectionSpecialist"
  }
];

const practitioners = [
  { name: "د. لينا حداد / Dr. Lina Haddad", specialty: "doctorSpecialist", initials: "LH", rating: "4.9", years: 8 },
  { name: "نور خليل / Nour Khalil", specialty: "nurseSpecialist", initials: "NK", rating: "4.8", years: 6 },
  { name: "طارق منصور / Tariq Mansour", specialty: "vitalsSpecialist", initials: "TM", rating: "4.9", years: 7 },
  { name: "هبة ناصر / Heba Nasser", specialty: "injectionSpecialist", initials: "HN", rating: "4.9", years: 9 }
];

const state = {
  screen: "home",
  language: localStorage.getItem("awn-language") || "ar",
  dark: localStorage.getItem("awn-dark") === "true",
  service: null,
  practitioner: null,
  time: "now",
  payment: "cash",
  address: "",
  notes: "",
  requests: JSON.parse(localStorage.getItem("awn-requests") || "[]"),
  isListening: false,
  transcript: ""
};

const main = document.querySelector("#main-content");
const dropdownMenu = document.querySelector("#dropdown-menu");
const menuToggle = document.querySelector("#menu-toggle");
const t = (key) => translations[state.language][key] || key;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

function logoSvgMarkup() {
  return `<svg class="hero-mark-svg" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M26 10 L38 10 L54 54 L42 54 L38.5 43 L25.5 43 L22 54 L10 54 Z M28.5 34 L35.5 34 L32 22 Z" fill="#ffbf00"/>
    <path d="M32 45 C32 45 24 39.5 24 34.5 C24 31.8 26.2 30 28.6 30 C30.2 30 31.4 30.8 32 32 C32.6 30.8 33.8 30 35.4 30 C37.8 30 40 31.8 40 34.5 C40 39.5 32 45 32 45 Z" fill="#159957"/>
  </svg>`;
}

function serviceTitle(service) { return t(service.id); }
function serviceSubtitle(service) { return t(service.subKey); }

function formatRequestDate(request) {
  if (!request.createdAt) return request.created || "";
  return new Date(request.createdAt).toLocaleString(state.language === "ar" ? "ar-JO" : "en-JO", { dateStyle: "medium", timeStyle: "short" });
}

function renderServiceCards() {
  return `<div class="service-grid">${services.map((service) => `
    <button class="service-card" type="button" data-service="${service.id}" aria-label="${serviceTitle(service)}">
      <span class="service-photo" style="background-image: url('${service.image}'), url('${service.fallbackImage}')" aria-hidden="true">
        <span class="service-badge">${serviceIconSvg(service.iconType)}</span>
      </span>
      <span class="service-copy">
        <strong>${serviceTitle(service)}</strong>
        <span>${serviceSubtitle(service)}</span>
      </span>
    </button>`).join("")}</div>`;
}

function renderHome() {
  const active = state.requests.length > 0;
  return `
    <section class="hero">
      <div class="hero-brand" aria-label="Awn Healthcare">
        ${logoSvgMarkup()}
        <strong><span>Awn</span> Healthcare</strong>
      </div>
      <p>${t("subTagline")}</p>
    </section>

    <div class="page-container">
      <section class="voice-section">
        <button class="voice-button ${state.isListening ? "listening" : ""}" type="button" id="voice-help" aria-label="${t("voiceTitle")}">
          <svg viewBox="0 0 32 32" aria-hidden="true"><rect x="11" y="3" width="10" height="18" rx="5"></rect><path d="M7 15v1a9 9 0 0 0 18 0v-1M16 25v4m-5 0h10"></path></svg>
        </button>
        <strong>${state.isListening ? t("listeningText") : t("voiceTitle")}</strong>
        <div class="voice-sub">${t("voiceSub")}</div>
        <div class="voice-transcript">${escapeHtml(state.transcript)}</div>
      </section>

      <div class="section-heading">
        <h2>${t("services")}</h2>
        <button class="text-button" type="button" data-screen="services">${t("seeAll")} ←</button>
      </div>
      ${renderServiceCards()}

      <section class="upcoming-card">
        <div class="upcoming-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        </div>
        <div>
          <strong>${t("nextVisit")}</strong>
          <p>${active ? t("bookingCount") : t("visitText")}</p>
        </div>
        <button class="upcoming-cta" type="button" data-screen="${active ? "tracking" : "services"}">${active ? t("navTracking") : t("bookNow")}</button>
      </section>
    </div>`;
}

function renderServiceList() {
  return `<div class="page-container"><div class="screen-heading"><button class="back-button" data-screen="home">‹ ${t("navHome")}</button><h1>${t("chooseService")}</h1><p>${t("subTagline")}</p></div>${renderServiceCards()}</div>`;
}

function renderPractitioners() {
  const selectedService = services.find((item) => item.id === state.service) || services[0];
  const recommended = practitioners.filter((person) => person.specialty === selectedService.practitioner);
  const listToShow = recommended.length ? recommended : practitioners;
  return `<div class="narrow-container"><div class="screen-heading"><button class="back-button" data-screen="services">‹ ${t("chooseService")}</button><h1>${t("choosePractitioner")}</h1><p>${t("choosePractitionerSub")}</p></div>
    ${listToShow.map((person) => `<button class="list-card practitioner select-card ${state.practitioner === person.name ? "selected" : ""}" type="button" data-practitioner="${escapeHtml(person.name)}">
      <span class="doctor-avatar" aria-hidden="true">${person.initials}</span><span class="practitioner-info"><strong>${escapeHtml(person.name)}</strong><span>${t(person.specialty)} · ${person.years}</span><span class="verified">${t("verified")}</span></span><span class="rating">★ ${person.rating}</span>
    </button>`).join("")}
    <button class="primary-button" id="to-summary" type="button">${t("continue")}</button></div>`;
}

function renderSummary() {
  const service = services.find((item) => item.id === state.service) || services[0];
  return `<div class="narrow-container"><div class="screen-heading"><button class="back-button" data-screen="practitioners">‹ ${t("choosePractitioner")}</button><h1>${t("requestSummary")}</h1><p>${t("payment")}</p></div>
    <section class="detail-card"><div class="card-row"><div><h3>${serviceTitle(service)}</h3><span class="muted small">${escapeHtml(state.practitioner || "")}</span></div><span class="status-label">${t("verifiedCare")}</span></div></section>
    <section class="form-card"><label class="form-label" for="visit-time">${t("selectTime")}</label><select class="field" id="visit-time">
      ${["now", "morning", "afternoon"].map((item) => `<option value="${item}" ${state.time === item ? "selected" : ""}>${t(item)}</option>`).join("")}
    </select>
    <label class="form-label" for="address">${t("address")}</label><input class="field" id="address" autocomplete="street-address" placeholder="${t("addressPlaceholder")}" value="${escapeHtml(state.address)}">
    <label class="form-label" for="notes">${t("notes")}</label><textarea class="field" id="notes" placeholder="${t("notesPlaceholder")}">${escapeHtml(state.notes)}</textarea>
    <label class="form-label">${t("paymentMethod")}</label><div class="choice-grid">
      <button class="choice ${state.payment === "cash" ? "selected" : ""}" type="button" aria-pressed="${state.payment === "cash"}" data-payment="cash">💵 ${t("cash")}</button>
      <button class="choice ${state.payment === "card" ? "selected" : ""}" type="button" aria-pressed="${state.payment === "card"}" data-payment="card">💳 ${t("card")}</button>
    </div></section>
    <section class="detail-card"><div class="summary-row"><span>${t("serviceFee")}</span><strong>${service.fee} JOD</strong></div><div class="summary-row"><span>${t("visitFee")}</span><strong>5 JOD</strong></div><div class="summary-row total"><span>${t("total")}</span><strong>${service.fee + 5} JOD</strong></div></section>
    <label class="address-check"><input id="address-confirm" type="checkbox"><span>${t("confirmAddress")}</span></label>
    <button class="primary-button" id="confirm-booking" type="button">${t("confirmBooking")}</button></div>`;
}

function renderConfirmation() {
  const request = state.requests[0];
  const matched = services.find((item) => item.id === request.service) || services[0];
  return `<div class="narrow-container"><section class="confirmation"><div class="confirmation-icon" aria-hidden="true">✓</div><h1>${t("requestReceived")}</h1><p>${t("requestDetail")}</p>
    <section class="detail-card"><div class="summary-row"><span>${t("requestId")}</span><strong>${request.id}</strong></div><div class="summary-row"><span>${t("services")}</span><strong>${serviceTitle(matched)}</strong></div></section>
    <button class="primary-button" data-screen="tracking">${t("trackVisit")}</button><button class="secondary-button" data-screen="home">${t("backHome")}</button></section></div>`;
}

function renderRequests() {
  if (!state.requests.length) return `<div class="narrow-container"><div class="screen-heading"><h1>${t("myRequests")}</h1><p>${t("requestsSubtitle")}</p></div><section class="empty-state"><div class="empty-illustration">♡</div><h2>${t("noRequests")}</h2><p>${t("noRequestsText")}</p><button class="primary-button" data-screen="services">${t("bookNow")}</button></section></div>`;
  return `<div class="narrow-container"><div class="screen-heading"><h1>${t("myRequests")}</h1><p>${t("requestsSubtitle")}</p></div>${state.requests.map((request) => {
    const service = services.find((item) => item.id === request.service) || services[0];
    return `<button class="list-card select-card" type="button" data-screen="tracking"><div class="card-row"><div><h3>${serviceTitle(service)}</h3><span class="muted small">${escapeHtml(request.id)} · ${escapeHtml(request.practitioner)}</span></div><span class="status-label">${t("requested")}</span></div></button>`;
  }).join("")}</div>`;
}

function renderTracking() {
  if (!state.requests.length) return `<div class="narrow-container"><div class="screen-heading"><h1>${t("trackingTitle")}</h1><p>${t("trackingSubtitle")}</p></div><section class="empty-state"><div class="empty-illustration">⌖</div><h2>${t("noTracking")}</h2><p>${t("noTrackingText")}</p><button class="primary-button" data-screen="services">${t("bookNow")}</button></section></div>`;
  const request = state.requests[0];
  const service = services.find((item) => item.id === request.service) || services[0];
  return `<div class="narrow-container"><div class="screen-heading"><h1>${t("trackingTitle")}</h1><p>${t("trackingSubtitle")}</p></div>
    <section class="detail-card"><div class="map-placeholder"><span class="map-pin">⌖</span><span class="map-caption">${t("mapNote")}</span></div><div class="card-row"><div><h3>${t("estimatedArrival")}</h3><span class="muted small">${t(request.time)} · ${t("addressVerified")}</span></div><span class="status-label">${t("requested")}</span></div></section>
    <section class="detail-card"><div class="eyebrow">${t("yourCareTeam")}</div><div class="practitioner" style="margin-top:12px"><span class="doctor-avatar">✚</span><span class="practitioner-info"><strong>${escapeHtml(request.practitioner)}</strong><span>${t(service.practitioner)}</span><span class="verified">${t("verified")}</span></span></div>
      <div class="status-list">${[["requested", "✓"], ["approved", ""], ["enRoute", ""], ["completed", ""]].map((step, index) => `<div class="status-step ${index === 0 ? "current" : ""}"><span class="status-marker">${step[1]}</span><div><strong>${t(step[0])}</strong><span>${index === 0 ? formatRequestDate(request) : ""}</span></div></div>`).join("")}</div>
    </section></div>`;
}

function renderProfile() {
  return `<div class="narrow-container"><div class="screen-heading"><h1>${t("profileTitle")}</h1><p>${t("profileSubtitle")}</p></div><section class="profile-card"><div class="profile-top"><div class="profile-avatar">${state.language === "ar" ? "س" : "S"}</div><div><strong>${t("profileName")}</strong><span>${t("profilePhone")}</span></div></div></section>
    <section class="profile-card"><div class="profile-row"><span>${t("fullName")}</span><strong>${t("profileName")}</strong></div><div class="profile-row"><span>${t("mobile")}</span><strong>${t("profilePhone")}</strong></div><div class="profile-row"><span>${t("savedAddress")}</span><strong>${t("profileAddress")}</strong></div></section>
    <button class="secondary-button" id="sign-out" type="button">${t("signOut")}</button></div>`;
}

function closeDropdown() {
  dropdownMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
}

function render() {
  const screens = {
    home: renderHome,
    services: renderServiceList,
    practitioners: renderPractitioners,
    summary: renderSummary,
    confirmation: renderConfirmation,
    requests: renderRequests,
    tracking: renderTracking,
    profile: renderProfile
  };
  main.innerHTML = (screens[state.screen] || renderHome)();
  document.body.classList.toggle("dark", state.dark);
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });

  const isActiveScreen = (screen) => screen === state.screen || (state.screen === "confirmation" && screen === "requests");
  document.querySelectorAll(".nav-item, .desktop-nav-item").forEach((item) => item.classList.toggle("active", isActiveScreen(item.dataset.screen)));

  document.querySelector("#request-dot").hidden = !state.requests.length;
  const desktopDot = document.querySelector("#desktop-request-dot");
  if (desktopDot) desktopDot.hidden = !state.requests.length;

  document.querySelector("#theme-icon").innerHTML = state.dark
    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>'
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5a8.6 8.6 0 1 0 12 12Z"></path></svg>';
  document.querySelector("#theme-toggle").setAttribute("aria-label", state.dark ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector("#language-toggle").innerHTML = state.language === "en"
    ? '<span class="lang-option active">EN</span><span class="lang-option">ع</span>'
    : '<span class="lang-option">EN</span><span class="lang-option active">ع</span>';
  document.querySelector('meta[name="theme-color"]').content = state.dark ? "#0e1929" : "#194c88";
}

function navigate(screen) {
  closeDropdown();
  if (screen === "practitioners" && !state.service) { showToast(t("chooseServiceFirst")); return; }
  state.screen = screen;
  render();
  main.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

let toastTimer;
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function saveRequests() {
  localStorage.setItem("awn-requests", JSON.stringify(state.requests));
}

function handleVoiceCommand(spokenText) {
  const clean = spokenText.toLowerCase().trim();
  state.transcript = `"${spokenText}"`;

  const serviceMatches = [
    { id: "routineCheckup", words: ["routine", "checkup", "doctor", "طبيب", "دكتور", "فحص", "روتيني"] },
    { id: "homeNursing", words: ["nursing", "nurse", "تمريض", "ممرض", "ممرضة", "منزلي"] },
    { id: "vitalSigns", words: ["vital", "pulse", "pressure", "علامات", "حيوية", "نبض", "ضغط"] },
    { id: "injection", words: ["injection", "syringe", "shot", "حقن", "إبرة", "ابرة"] }
  ];

  const matchedService = serviceMatches.find((entry) => entry.words.some((w) => clean.includes(w)));
  if (matchedService) {
    state.service = matchedService.id;
    state.practitioner = null;
    state.screen = "practitioners";
    render();
    return;
  }

  if (clean.includes("request") || clean.includes("طلب")) { navigate("requests"); return; }
  if (clean.includes("track") || clean.includes("تتبع")) { navigate("tracking"); return; }
  if (clean.includes("profile") || clean.includes("account") || clean.includes("حساب")) { navigate("profile"); return; }

  render();
}

function startMicrophoneRecognition() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast(t("voiceUnavailable"));
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(`${t("services")}: ${services.map(serviceTitle).join(", ")}`);
      utterance.lang = state.language === "ar" ? "ar-JO" : "en-US";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    }
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = state.language === "ar" ? "ar-JO" : "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  state.isListening = true;
  state.transcript = "";
  render();

  recognition.onresult = (event) => {
    const text = event.results[0][0].transcript;
    state.isListening = false;
    handleVoiceCommand(text);
  };

  recognition.onerror = () => {
    state.isListening = false;
    render();
    showToast(state.language === "ar" ? "تعذر التقاط الصوت، تأكدي من صلاحية المايك." : "Could not capture audio. Check mic permission.");
  };

  recognition.onend = () => {
    if (state.isListening) {
      state.isListening = false;
      render();
    }
  };

  recognition.start();
}

menuToggle.addEventListener("click", (event) => {
  event.stopPropagation();
  const isOpen = !dropdownMenu.hidden;
  dropdownMenu.hidden = isOpen;
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".menu-wrapper")) {
    closeDropdown();
  }

  const quickServiceBtn = event.target.closest("[data-quick-service]");
  if (quickServiceBtn) {
    state.service = quickServiceBtn.dataset.quickService;
    state.practitioner = null;
    navigate("practitioners");
    return;
  }

  const nav = event.target.closest(".nav-item, .desktop-nav-item");
  if (nav) {
    navigate(nav.dataset.screen);
    return;
  }

  const serviceButton = event.target.closest("[data-service]");
  if (serviceButton) {
    state.service = serviceButton.dataset.service;
    state.practitioner = null;
    state.screen = "practitioners";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const practitionerButton = event.target.closest("[data-practitioner]");
  if (practitionerButton) {
    state.practitioner = practitionerButton.dataset.practitioner;
    render();
    return;
  }

  const paymentButton = event.target.closest("[data-payment]");
  if (paymentButton) {
    state.payment = paymentButton.dataset.payment;
    render();
    return;
  }

  const screenButton = event.target.closest("[data-screen]");
  if (screenButton) {
    navigate(screenButton.dataset.screen);
    return;
  }

  if (event.target.closest("#to-summary")) {
    if (!state.practitioner) { showToast(t("practitionerRequired")); return; }
    state.screen = "summary";
    render();
    return;
  }

  if (event.target.closest("#confirm-booking")) {
    state.address = document.querySelector("#address").value.trim();
    state.notes = document.querySelector("#notes").value.trim();
    state.time = document.querySelector("#visit-time").value;
    if (!state.address || !document.querySelector("#address-confirm").checked) {
      showToast(t("addressRequired"));
      return;
    }
    const request = {
      id: `AWN-${Date.now().toString().slice(-6)}`,
      service: state.service,
      practitioner: state.practitioner,
      time: state.time,
      address: state.address,
      notes: state.notes,
      payment: state.payment,
      createdAt: new Date().toISOString()
    };
    state.requests.unshift(request);
    saveRequests();
    state.screen = "confirmation";
    render();
    return;
  }

  if (event.target.closest("#voice-help")) {
    startMicrophoneRecognition();
    return;
  }

  if (event.target.closest("#sign-out")) {
    showToast(t("signOut"));
  }
});

document.addEventListener("input", (event) => {
  if (event.target.id === "address") state.address = event.target.value;
  if (event.target.id === "notes") state.notes = event.target.value;
});

document.addEventListener("change", (event) => {
  if (event.target.id === "visit-time") state.time = event.target.value;
});

document.querySelector("#theme-toggle").addEventListener("click", () => {
  state.dark = !state.dark;
  localStorage.setItem("awn-dark", String(state.dark));
  render();
});

document.querySelector("#language-toggle").addEventListener("click", () => {
  state.language = state.language === "en" ? "ar" : "en";
  localStorage.setItem("awn-language", state.language);
  render();
});

render();