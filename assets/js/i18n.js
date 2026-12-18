/* Shree Radhe Steel Industries — English / Hinglish switch.
   English lives in index.html as written. Hinglish lives here, keyed by each element's data-t.
   To change a Hinglish line, edit its text below; to change English, edit index.html.
   Technical words (grades, sections, product names) stay in English in both, as they are said in the trade.
   The choice is remembered on this device only. */

const STORE = 'srs-lang';

export const HG = {
  // header + nav
  'n.products': 'Products', 'n.grades': 'Grades', 'n.weight': 'Weight', 'n.story': 'Kahani',
  'n.ordering': 'Order process', 'n.contact': 'Sampark', 'n.rq': 'Quotation maangein', 'n.cta': 'Rate poochein',

  // hero
  'h.eyebrow': 'Steel aur alloy steel trading · New Delhi',
  'h.title': '<span class="ln">Sahi steel.</span> <span class="ln">Sahi grade.</span> <span class="ln ln--sun">Poore India mein supply.</span>',
  'h.lede': 'Plates, flats, rounds, squares aur blocks. Carbon, alloy, tool aur stainless. Size ke hisaab se cutting, koi minimum order nahi. Delhi mein 40+ saal.',
  'h.wa': 'WhatsApp karein', 'h.hours': 'Timing', 'h.fam': 'Delhi ke steel trade mein 40+ saal', 'h.scroll': 'Scroll karke dekhiye',
  'h.see': 'Products dekhiye', 'h.weight': 'Weight calculator', 'h.skip': 'Seedhe products par',

  // story chapters
  'ch1.t': 'Shuruaat sahi material se.',
  'ch1.p': 'Alloy steel aur steel, bahut patli plate se lekar bahut mote block tak. Imported aur local mills se, taaki material kaam ke hisaab se ho, na ki kaam material ke hisaab se.',
  'ch2.t': 'Section aur size, aapki drawing ke hisaab se.',
  'ch2.p': 'Round, square, flat, plate ya block. Jo dimensions chahiye, bataiye. Rate dene se pehle hum specification aapke saath check karte hain.',
  'ch3.t': 'Har common grade. Bas ek call.',
  'ch3.p': 'Carbon, alloy, case-hardening, bearing, spring, tool aur stainless steels. Jahan available ho, material ke saath mill certificate milta hai.',
  'ch3.link': 'Grade studio kholiye',
  'ch4.t': 'Plates, rounds, squares, flats, blocks.',
  'ch4.p': 'Delhi ke steel trade mein purane supplier contacts ki madad se hum aapka grade aur size, aapki zaroorat ki quantity mein dhoondhte hain.',
  'ch5.t': 'Gina, check kiya, phir load kiya.',
  'ch5.p': 'Dispatch se pehle material aapke order se milaya jaata hai: grade, section, size aur quantity. Phir gaadi mein load hota hai.',
  'ch6.t': 'Jahan kaam hai, wahan tak dispatch.',
  'ch6.p': 'Advance payment ke baad hum collection, dispatch ya delivery arrange karte hain, India mein kahin bhi. Har order ki timing alag se confirm hoti hai.',
  'ch6.btn': 'Enquiry shuru kariye',

  // statement
  'st.text': 'Chaalis saal se zyada se Bansal parivaar Delhi mein steel khareed aur bech raha hai. Aaj bhi call karenge to baat <em>parivaar se hi hogi.</em>',
  'st.years': 'Steel mein saal', 'st.helm': 'Vikas Bansal ki kamaan', 'st.mat': 'Material', 'st.matv': 'Imported aur local', 'st.pan': 'Poora India',

  // products
  'pr.title': 'Hum kya supply karte hain',
  'pr.lede': 'Har category mein kai grades aur sizes, aapke size mein cutting ke saath, koi minimum order nahi. Grade, size aur quantity bhejiye, hum abhi ki availability confirm karenge.',
  'pr.u1': 'Machine parts, tooling, dies aur heavy-duty fabrication.',
  'pr.u2': 'Fabrication, base plates, structural aur general engineering ka kaam.',
  'pr.u3': 'Brackets, frames, supports, machine parts aur general fabrication.',
  'pr.u4': 'Shafts, pins, bushes, fasteners aur turned components.',
  'pr.u5': 'Machining stock aur general engineering components.',
  'pr.u6': 'Machined parts, keys, tooling aur structural components.',
  'pr.u7': 'Die blocks, moulds, fixtures aur heavy machining.',
  'pr.u8': 'Jin kaamon mein imported material ya koi khaas grade chahiye.',
  'pr.u9': 'Roz ki aur repeat zaroorat ke liye domestic stock.',
  'pr.ask': 'Availability poochiye', 'pr.add': 'List mein jodein',
  'pr.nl': 'List mein nahi hai?', 'pr.nlT': 'Specification bhej dijiye.',
  'pr.nlP': 'Aapka section ya grade yahan nahi dikh raha, phir bhi poochiye. Hum zyadatar common alloy steel products ka trade karte hain.',
  'pr.askWa': 'WhatsApp par poochiye',

  // grades
  'gr.title': 'Poochne se pehle grade dekh lijiye.',

  // why
  'w.eyebrow': 'Customers humein kyun chunte hain', 'w.title': 'Tajurba, jisse aap seedhe baat kar sakte hain.',
  'w.numlabel': 'saal, Delhi ke steel trade mein',
  'w.big': 'Bansal parivaar ne chaar dashak pehle Delhi mein steel trading shuru ki. Call karenge to un logon se baat hogi jinhone apni poori zindagi steel ke kaam mein lagayi hai.',
  'w.h1': 'Family business', 'w.p1': 'Do peedhiyon se owners khud chala rahe hain, roz ke kaam mein khud shaamil.',
  'w.h2': 'Seedhi baat', 'w.p2': 'Na call centre, na beech mein dalaalon ki chain. Jo rate dete hain aur order arrange karte hain, unhi se aapki baat hoti hai.',
  'w.h3': 'Kai grades aur sizes', 'w.p3': 'Plates, flats, rounds, squares aur blocks mein, patle se bahut mote sections tak.',
  'w.h4': 'Mill certificates', 'w.p4': 'Jahan available ho, material ke saath milte hain. Order karte waqt poochiye, hum confirm kar denge.',
  'w.h5': 'Imported aur local', 'w.p5': 'Imported aur domestic, dono sources, taaki aapke kaam ki specification poori ho sake.',
  'w.h7': 'Size ke hisaab se cutting', 'w.p7': 'Jo final size chahiye, bataiye. Hum material kaat kar denge.',
  'w.h8': 'Koi minimum order nahi', 'w.p8': 'Ek piece ho ya poori gaadi, enquiry bhej dijiye.',
  'w.h6': 'Poore India mein supply', 'w.p6': 'Order confirm hone ke baad hum India bhar ke customers ke liye dispatch arrange karte hain.',

  // family
  'fa.eyebrow': 'Hamari kahani',
  'fa.title': 'Ek parivaar. Steel mein chaar dashak.',
  'fa.lede': 'Shree Radhe Steel Industries ek family business hai, jo ek peedhi se agli peedhi tak aaya aur aaj bhi parivaar hi chalata hai.',
  'fa.w1': '40+ saal pehle', 'fa.h1': 'Khajanchi Mal Bansal ne business shuru kiya',
  'fa.p1': 'Hamare founder ne Delhi mein steel trading shuru ki aur customers se seedhe deal kiya. Business aaj bhi isi tarah chalta hai.',
  'fa.w2': 'Delhi mein badhte hue', 'fa.h2': 'Parivaar ka kaam badha', 'fa.p2': 'Saalon mein parivaar ne Delhi mein kai steel trading units chalaye.',
  'fa.w3': '25+ saal', 'fa.h3': 'Vikas Bansal business sambhalte hain',
  'fa.p3': 'Vikas Bansal 25 saal se zyada se Shree Radhe Steel Industries chala rahe hain. Aaj business India bhar ke buyers ko alloy steel aur steel products, imported aur local, supply karta hai.',
  'fa.prop': 'Proprietor, 25+ saal se',
  'fa.gen': 'Bansal parivaar ki do peedhiyan, aur customers aaj bhi seedhe parivaar se hi deal karte hain.',

  // weight calculator
  'w.ey': 'Weight calculator', 'w.ttl': 'Kitna weight banega?',
  'w.lede': 'Section chuniye, size daaliye, weight turant dekhiye. Phir ek tap mein rate poochiye.',
  'w.dia': 'Diameter', 'w.side': 'Side', 'w.width': 'Chaudai', 'w.thick': 'Motai', 'w.height': 'Oonchai', 'w.len': 'Lambai',
  'w.unit': 'Unit', 'w.mat': 'Steel', 'w.n': 'Pieces', 'w.pc': 'piece', 'w.pcs': 'pieces',
  'w.total': 'Total weight', 'w.each': 'Ek piece', 'w.tonne': 'Tonnes mein', 'w.fill': 'Weight dekhne ke liye saare size bhariye.',
  'w.add': 'Enquiry mein jodiye', 'w.ask': 'Rate poochiye',
  'w.note': 'Yeh aapke daale hue size ka theoretical weight hai. Mill aur cutting tolerance se asli weight thoda alag ho sakta hai.',

  // questions
  'fq.t': 'Buyers aksar yeh poochte hain',
  'fq1q': 'Rate kaise pata chalega?', 'fq1a': 'Grade, size, quantity aur delivery ka shehar WhatsApp, phone ya <a href="#quote">quotation form</a> se bhejiye. Hum pehle availability check karte hain, phir rate batate hain.',
  'fq2q': 'Exact grade nahi pata. Phir bhi madad karenge?', 'fq2a': 'Haan. Bataiye part ka kaam kya hai, ya drawing ya photo WhatsApp par bhejiye. Rate dene se pehle hum specification aapke saath check karenge.',
  'fq3q': 'Payment kaise hota hai?', 'fq3a': 'Payment advance mein hota hai. Payment milne ke baad hum Delhi se collection, dispatch ya delivery arrange karte hain.',
  'fq4q': 'Kya aap GST registered hain?', 'fq4a': 'Haan. Hamara GSTIN <span class="mono">07AZMPB2516P1Z5</span> hai. Enquiry mein apna GSTIN bhi daal dijiye, taaki bill ke liye tayyar rahe.',
  'fq5q': 'Mill test certificate milega?', 'fq5a': 'Jahan material ke saath available ho, haan. Order se pehle bataiye, hum confirm kar denge ki mil sakta hai ya nahi.',
  'fq7q': 'Kya aap size ke hisaab se kaat kar dete hain?', 'fq7a': 'Haan. Final size aur tolerance enquiry mein likhiye, hum cutting ko quotation mein shaamil karenge.',
  'fq8q': 'Kya koi minimum order hai?', 'fq8a': 'Nahi. Ek piece bhi order kar sakte hain.',
  'fq6q': 'Delhi ke bahar supply karte hain?', 'fq6a': 'Haan, poore India mein. Transport aur timing har order ke liye alag se confirm hote hain.',

  // ordering
  'o.eyebrow': 'Order kaise hota hai', 'o.title': 'Enquiry se dispatch tak, chaar steps.',
  'o.h1': 'Apni requirement bhejiye', 'o.p1': 'Call, WhatsApp, dukaan par aaiye, ya quotation form bhariye. Drawings aur specifications bhi bhej sakte hain.',
  'o.h2': 'Grade, size aur quantity confirm', 'o.p2': 'Hum specification aapke saath check karte hain, taaki material kaam se match kare.',
  'o.h3': 'Availability aur quotation', 'o.p3': 'Hum batate hain kya available hai, rate kya hai, aur mill certificate mil sakta hai ya nahi.',
  'o.h4': 'Advance payment, phir dispatch', 'o.p4': 'Advance payment ke baad hum collection, dispatch ya aapki location tak delivery arrange karte hain.',
  'o.note': 'Availability, delivery ki timing aur certificate, har order ke liye alag se confirm hote hain.',

  // supply
  'su.eyebrow': 'Poore desh mein supply', 'su.title': 'Delhi se, jahan bhi kaam ho.',
  'su.lede': 'Hum poore India mein customers ko supply karte hain. Order confirm aur payment hone ke baad hum aapke shehar tak dispatch ya delivery arrange karte hain.',
  'su.t1': 'Hamare Delhi premises se collection', 'su.t2': 'Kisi bhi state mein dispatch', 'su.t3': 'Har order ki timing confirm',
  'su.cap': 'Sirf illustration. Branches ya fixed routes ka map nahi.',

  // quotation
  'q.eyebrow': 'Quotation', 'q.title': 'Bataiye, kya chahiye.',
  'q.lede': 'Teen chhote steps. Jo pata hai woh bhariye, baaki chhod dijiye. Business hours mein hum call ya WhatsApp karke availability aur rate batayenge.',
  'q.slip': 'Enquiry slip', 'q.slipEmpty': 'Jaise-jaise aap form bharenge, details yahan dikhti jaayengi.',
  'q.slipFoot': 'Jawaab Mon–Sat, 9 AM–9 PM · Advance payment', 'q.stamp': 'Received',
  'q.waInstead': 'WhatsApp par bhejiye', 'q.call': 'Call kariye',
  'q.s1': 'Material', 'q.s2': 'Delivery', 'q.s3': 'Aapki details',
  'q.l1': 'Aapko kya chahiye?', 'q.product': 'Product', 'q.notSure': 'Kuch aur / pata nahi',
  'q.grade': 'Grade / specification', 'q.ifKnown': 'agar pata ho', 'q.section': 'Section', 'q.other': 'Kuch aur',
  'q.size': 'Size / naap', 'q.qty': 'Kitna chahiye',
  'q.cut': 'Cutting', 'q.cutYes': 'Mere size mein kaat kar', 'q.cutNo': 'Poori length, bina cutting', 'r.cut': 'Cutting',
  'q.mtc': 'Mill test certificate', 'q.mtcHint': 'jahan available ho', 'q.needed': 'Chahiye', 'q.notNeeded': 'Nahi chahiye', 'q.notSure2': 'Pata nahi',
  'q.fromList': 'Aapki enquiry list ke items', 'q.editList': 'List badliye',
  'q.addItem': 'Ek aur item jodiye', 'q.next': 'Aage: delivery',
  'q.l2': 'Kahan aur kab?', 'q.mode': 'Delivery ya khud le jaayenge', 'q.deliver': 'Meri site par delivery',
  'q.collect': 'Delhi se khud le jaayenge', 'q.undecided': 'Abhi tay nahi',
  'q.loc': 'Delivery ka shehar aur PIN code',
  'q.when': 'Kab tak chahiye?', 'q.urgent': 'Urgent, isi hafte', 'q.weeks': '2–3 hafte mein', 'q.later': 'Is mahine ya baad mein', 'q.price': 'Abhi sirf rate dekh rahe hain',
  'q.drawing': 'Drawing ya specification', 'q.drawingHint': 'zaroori nahi · 7 MB tak', 'q.file': 'File chuniye ya yahan chhodiye',
  'q.msg': 'Kuch aur batana hai?', 'q.optional': 'zaroori nahi', 'q.msgPh': 'Tolerance, cutting, heat treatment, ya koi aur baat',
  'q.back': 'Peeche', 'q.next2': 'Aage: aapki details',
  'q.l3': 'Jawaab kahan dein?', 'q.name': 'Aapka naam', 'q.company': 'Company / firm', 'q.phone': 'Mobile number',
  'q.waSame': 'WhatsApp bhi isi number par hai', 'q.email': 'Email', 'q.wa': 'WhatsApp number',
  'q.gst': 'Aapka GSTIN', 'q.gstHint': 'GST bill ke liye, zaroori nahi', 'q.reply': 'Jawaab kaise dein?', 'q.rCall': 'Call',
  'q.review': 'Ek baar check kar lijiye', 'q.submit': 'Enquiry bhejiye',
  'q.orWa': 'WhatsApp zyada aasaan hai?', 'q.waSend': 'Yehi details WhatsApp par bhejiye',
  'q.privacy': 'Yeh details sirf aapki enquiry ka jawaab dene ke liye use hoti hain.', 'q.draft': 'Draft isi device par save hai.', 'q.privacyLink': 'Privacy note',

  // contact, finale, footer
  'c.title': 'Aaiye, call kariye ya WhatsApp kariye.', 'c.addr': 'Pata', 'c.copy': 'Copy', 'c.save': 'Hamara number save kariye', 'c.share': 'Kisi ko bhejiye',
  'c.visit': 'Business hours mein dukaan par aaiye. Kisi khaas size ya grade ke liye pehle call karke availability check kar lijiye.',
  'c.dir': 'Raasta dekhiye', 'c.open': 'Google Maps mein kholiye', 'c.loading': 'Map load ho raha hai',
  'fi.title': 'Aapka agla order, bas ek call door.',
  'f.tag': 'Steel aur alloy steel trading. Delhi ka family business.',
  'f.founder': 'Founder: Khajanchi Mal Bansal · Aaj chala rahe hain: Vikas Bansal',
  'f.base': 'Advance payment · Poore India mein supply',
  'ab.quote': 'Quote',

  // grade studio intro, enquiry list, product window
  'gr.lede': '<span data-grade-total>49</span> grades dekhiye, chemistry, heat treatment aur equivalents ke saath. Teen grades tak saath mein compare kariye, phir jo chahiye woh enquiry list mein jodiye.',
  'l.t': 'Enquiry list', 'l.lede': 'Size aur quantity pata ho to bhariye, phir poori list ek message mein bhej dijiye. List isi device par rehti hai, jab tak aap clear na karein.',
  'l.empty': 'List abhi khaali hai. <a href="#grades" data-close-nav>Grade studio</a> se grades ya <a href="#products" data-close-nav>catalogue</a> se products jodiye.',
  'l.wa': 'WhatsApp par bhejiye', 'l.form': 'Quotation form par jaaiye', 'l.clear': 'List khaali kariye',
  'pd.tell': 'Jaldi rate ke liye yeh bataiye', 'pd.rel': 'Library mein related grades', 'pd.add': 'Enquiry list mein jodiye',
  'l.added': '{item} enquiry list mein jud gaya.', 'l.dup': '{item} pehle se enquiry list mein hai.', 'l.view': 'List dekhiye', 'l.cleared': 'Enquiry list khaali ho gayi.',

  // product pages (products/<name>/)
  'pp.kicker': 'Product 04 · New Delhi',
  'pp.r.sub': 'Steel aur alloy steel round bars, aapki zaroorat ki length mein kaat kar, Vishnu Garden, New Delhi ki hamari dukaan se.',
  'pp.used': 'Kaam aata hai', 'pp.india': 'Poore India mein supply', 'pp.call': 'Call kariye: 99111 94545',
  'pp.illus': 'Illustration hai, stock photo nahi', 'pp.step': 'Jaldi rate ke liye',
  'pp.t1': 'Grade ya specification', 'pp.t2': 'Diameter × length', 'pp.t3': 'Kitne piece ya kul weight', 'pp.t4': 'Delivery kis sheher mein', 'pp.t5': 'Mill test certificate chahiye ya nahi',
  'pp.tellFoot': 'Grade pata nahi? Part kya kaam karta hai bataiye, ya WhatsApp par drawing ya photo bhejiye.',
  'pp.tpl': 'Yeh list WhatsApp mein kholiye',
  'pp.calcK': 'Weight calculator', 'pp.calcT': 'Kitna weight hoga?', 'pp.dia': 'Diameter', 'pp.len': 'Length', 'pp.pcs': 'Piece',
  'pp.calcNote': 'Andaazan weight, carbon aur alloy steel ke liye 7.85 g/cm³ par. Asli weight tolerance ke hisaab se thoda alag ho sakta hai.',
  'pp.calcAsk': 'Iska rate poochiye', 'pp.calcFull': 'Plates, flats aur blocks',
  'pp.gradesT': 'In grades ke baare mein poochiye', 'pp.gradesL': 'Kisi grade par tap kariye, grade library mein uski details dikhengi.',
  'pp.gradesNote': 'Yeh aam taur par trade hone wale grades ki reference list hai, stock list nahi. Har enquiry par grade, size aur availability confirm karte hain.',
  'pp.moreT': 'Hamare aur products', 'pp.allP': 'Saare products',
  'pp.visitL': 'Apni requirement bhejiye. Hum availability, rate aur cutting confirm kar denge.',
  'pp.phone': 'Phone', 'pp.dir': 'Raasta dekhiye', 'pp.quote': 'Rate maangiye',
  'pp.calcHint': 'Diameter aur length bhariye', 'pp.perM': '{perM} kg per metre · {n} piece',
  'pp.waAsk': 'Namaste Shree Radhe Steel, mujhe {p} ka rate aur availability chahiye.',
  'pp.waCalc': 'Namaste Shree Radhe Steel, {p} ka rate bhejiye:',

  // strings built in JavaScript
  'js.open': 'Abhi khula hai · raat 9 baje tak', 'js.closedSun': 'Aaj band · Monday subah 9 baje khulega',
  'js.closedEarly': 'Abhi band · aaj subah 9 baje khulega', 'js.closedSat': 'Abhi band · Monday subah 9 baje khulega',
  'js.closedNight': 'Abhi band · kal subah 9 baje khulega',
  'js.copied': 'GSTIN copy ho gaya.',
  'r.material': 'Material', 'r.grade': 'Grade', 'r.section': 'Section', 'r.size': 'Size', 'r.qty': 'Quantity', 'r.mtc': 'Mill certificate',
  'r.list': 'List se', 'r.mode': 'Delivery', 'r.where': 'Kahan', 'r.when': 'Kab tak', 'r.file': 'Drawing', 'r.from': 'Kisse', 'r.reply': 'Jawaab',
  'e.product': 'Ek product chuniye, ya “Kuch aur / pata nahi”.',
  'e.name': 'Apna naam likhiye.', 'e.phone': 'Mobile number likhiye, taaki hum jawaab de sakein.',
  'e.phoneBad': '10 digit ka Indian mobile ya landline number likhiye.', 'e.wa': 'Sahi 10 digit WhatsApp number likhiye, ya khaali chhodiye.',
  'e.email': 'Email address adhoora lag raha hai.', 'e.gst': 'GSTIN 15 characters ka hota hai, jaise 07ABCDE1234F1Z5. Check kar lijiye ya khaali chhodiye.',
  'e.fileType': 'PDF, photo, DWG/DXF, Excel ya Word file upload kariye.',
  'e.fileBig': 'Yeh file {mb} MB ki hai. Limit 7 MB hai. Badi drawing WhatsApp ya email par bhejiye.',
  's.checkTitle': 'Highlight kiye fields check kar lijiye', 's.checkOne': 'Ek field theek karna hai.', 's.checkMany': '{n} fields theek karne hain.',
  's.added': '{item} enquiry list mein jud gaya. Agla item bhariye.', 's.needProduct': 'Pehle product chuniye.',
  's.sending': 'Bhej rahe hain…',
  's.okTitle': 'Enquiry mil gayi. Dhanyavaad, {name}.',
  's.okBody': 'Aapka reference {ref} hai. Business hours (Mon–Sat, 9 AM–9 PM) mein hum {phone} par jawaab denge. Urgent ho to {call} par call kariye.',
  's.okWa': 'WhatsApp par bhi bhejiye', 's.another': 'Nayi enquiry',
  's.failTitle': 'Enquiry nahi ja payi',
  's.failBody': 'Shayad internet ki problem hai. Aapki details form mein hi hain, dobara try kariye, ya yehi requirement ek tap mein WhatsApp par bhejiye.',
  's.localTitle': 'Preview mode: enquiry nahi bheji gayi',
  's.localBody': 'Yeh local copy enquiry inbox se judi nahi hai. Aap abhi WhatsApp ya email par bhej sakte hain.',
  's.fbTitle': 'Ek tap mein enquiry bhejiye',
  's.fbBody': 'Yeh preview site abhi enquiry inbox se judi nahi hai. Aapki details WhatsApp ya email par bhejne ke liye tayyar hain, kuch dobara likhna nahi padega.',
  's.sendWa': 'WhatsApp par bhejiye', 's.sendMail': 'Email se bhejiye', 's.callUs': 'Call kariye',
};

let lang = 'en';
try { lang = new URLSearchParams(location.search).get('lang') === 'hinglish' ? 'hg' : (localStorage.getItem(STORE) === 'hg' ? 'hg' : 'en'); } catch { /* storage blocked */ }

export const getLang = () => lang;
/** Text for strings built in JavaScript. `vars` fills {placeholders}. */
export function t(key, en, vars) {
  let s = lang === 'hg' && HG[key] ? HG[key] : en;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  return s;
}

/** Remember the English as written in the page. Call before any text is split for animation. */
export function captureEnglish(root = document) {
  root.querySelectorAll('[data-t]').forEach((el) => { if (el.__en === undefined) el.__en = el.innerHTML; });
  root.querySelectorAll('[data-t-ph]').forEach((el) => { if (el.__enPh === undefined) el.__enPh = el.placeholder; });
}

/** Swap every tagged element to the current language. `onSwap(el)` runs for each element whose text changed. */
export function applyLang(onSwap = () => {}) {
  const hg = lang === 'hg';
  document.documentElement.lang = hg ? 'hi-Latn' : 'en-IN';
  document.querySelectorAll('[data-t]').forEach((el) => {
    if (el.__en === undefined) el.__en = el.innerHTML;
    const next = hg && HG[el.dataset.t] !== undefined ? HG[el.dataset.t] : el.__en;
    if (el.__shown === next) return;
    if (el.__shown === undefined && el.innerHTML === next) { el.__shown = next; return; }
    el.__shown = next; el.innerHTML = next; onSwap(el);
  });
  document.querySelectorAll('[data-t-ph]').forEach((el) => {
    if (el.__enPh === undefined) el.__enPh = el.placeholder;
    el.placeholder = hg && HG[el.dataset.tPh] ? HG[el.dataset.tPh] : el.__enPh;
  });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  document.querySelectorAll('[data-lang-switch]').forEach((w) => { w.dataset.active = lang; });
}

export function setLang(next, onSwap) {
  lang = next === 'hg' ? 'hg' : 'en';
  try { localStorage.setItem(STORE, lang); } catch { /* storage blocked */ }
  applyLang(onSwap);
  document.dispatchEvent(new CustomEvent('srs:lang', { detail: lang }));
}
