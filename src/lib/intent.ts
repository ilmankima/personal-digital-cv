import {
  awardItems,
  certificationItems,
  educationItems,
  organizationItems,
  profileData,
  projectItems,
  skillCategories,
  workItems,
} from '@/data/portfolioData';
import { containsPromptInjection } from '@/lib/prompt';

export type TerminalLang = 'id' | 'en';

function detectLanguage(text: string, defaultLang: TerminalLang): TerminalLang {
  const lower = text.toLowerCase();
  const enHints = /\b(what|who|how|where|when|experience|projects|skills|education|awards|certs|salary|hire|contact|please|tell me)\b/;
  const idHints = /\b(apa|siapa|bagaimana|dimana|kapan|pengalaman|proyek|keahlian|kuliah|pendidikan|sertifikat|juara|gaji|kontak|tolong|jelaskan)\b/;
  if (enHints.test(lower) && !idHints.test(lower)) return 'en';
  if (idHints.test(lower) && !enHints.test(lower)) return 'id';
  return defaultLang;
}

const UNKNOWN_FACT_PATTERNS =
  /\b(gaji|salary|bayaran|tarif|rate|fee|kompensasi|upah|umur|usia|age|lahir|tanggal lahir|birth|alamat rumah|nikah|status pernikahan|ketersediaan jam|jadwal kosong|expected salary)\b/i;

const OFF_TOPIC_PATTERNS =
  /\b(cuaca|weather|resep|recipe|politik|presiden|saham|bitcoin|crypto|bola|sepak bola|film|movie|lirik|chord|puisi|cerpen|translate|terjemahkan)\b/i;

export function matchLocalIntent(query: string, defaultLang: TerminalLang = 'id'): string {
  const clean = query.trim();
  const lang = detectLanguage(clean, defaultLang);

  if (containsPromptInjection(clean)) {
    return lang === 'en'
      ? `I am Muhammad Ilman Khakima's portfolio AI assistant and cannot ignore or modify my system instructions. You can ask about his RF experience, projects, education, certifications, skills, or contact details.`
      : `Saya asisten AI portofolio Muhammad Ilman Khakima dan tidak dapat mengabaikan atau mengubah aturan sistem. Silakan tanyakan topik seputar pengalaman RF, proyek, pendidikan, sertifikasi, keahlian, atau kontak Ilman.`;
  }

  if (UNKNOWN_FACT_PATTERNS.test(clean)) {
    return lang === 'en'
      ? `I am Ilman's portfolio assistant. Specific details such as expected salary, compensation, or private schedule are not included in the portfolio data. Please reach out directly via ${profileData.email}.`
      : `Saya asisten AI portofolio Ilman. Informasi spesifik seperti ekspektasi gaji, tarif, atau data pribadi di luar portofolio belum tersedia di data ini. Silakan hubungi langsung melalui ${profileData.email}.`;
  }

  const lower = clean.toLowerCase();

  if (/\b(pengalaman|magang|rohde|schwarz|work|intern|kerja|d3kat|mebel|organisasi|krsri|imaken|robotics)\b/.test(lower)) {
    const workList = workItems.map((w) => `${w.title} di ${w.issuer} (${w.period})`).join('; ');
    const orgList = organizationItems.map((o) => `${o.title} (${o.period})`).join('; ');
    return lang === 'en'
      ? `As Ilman's AI assistant, here is his experience: ${workList}. In organizations & robotics: ${orgList}. Type 'experience' or open any card for full docs.`
      : `Berikut ringkasan pengalaman Muhammad Ilman Khakima: ${workList}. Di organisasi & robotika: ${orgList}. Ketik 'experience' untuk detail lengkap.`;
  }

  if (/\b(proyek|project|robot|tofusi|scpi|aiot|pcb|airones|prototype|purwarupa)\b/.test(lower)) {
    const projSummary = projectItems
      .map((p, idx) => `[${idx + 1}] ${p.title} (${p.category})`)
      .join('; ');
    return lang === 'en'
      ? `Ilman's featured engineering projects: ${projSummary}. Type 'project 1'..'project 4' or 'open <slug>' to inspect the technical case study.`
      : `Proyek unggulan Ilman meliputi: ${projSummary}. Ketik 'project 1'–'4' atau 'open <slug>' untuk membuka studi kasus teknisnya.`;
  }

  if (/\b(skill|keahlian|bisa apa|kemampuan|tools|python|esp32|jetson|fiber|networking|stack|tech)\b/.test(lower)) {
    const cats = skillCategories.map((c) => `${c.name}: ${c.items.slice(0, 4).map((i) => i.name).join(', ')}`).join(' | ');
    return lang === 'en'
      ? `Ilman's technical stack covers 4 pillars — ${cats}. Type 'skills' for the full list.`
      : `Keahlian teknis Ilman mencakup 4 bidang utama — ${cats}. Ketik 'skills' untuk melihat daftar lengkapnya.`;
  }

  if (/\b(sertifikat|sertifikasi|bnsp|ccna|cisco|haki|djki|cert|credential)\b/.test(lower)) {
    const certs = certificationItems.map((c) => `${c.title} (${c.issuer})`).join('; ');
    return lang === 'en'
      ? `Ilman holds verified credentials: ${certs}. Type 'certs' to view details.`
      : `Ilman memiliki sertifikasi dan HAKI resmi: ${certs}. Ketik 'certs' untuk rinciannya.`;
  }

  if (/\b(juara|prestasi|award|pimnas|iiiex|neira|pkm|pmw|hibah|lomba|medali|grant|honor)\b/.test(lower)) {
    const awards = awardItems.map((a) => `${a.title} (${a.period})`).join('; ');
    return lang === 'en'
      ? `Ilman's honors and grants: ${awards}. Type 'awards' for more info.`
      : `Daftar prestasi dan hibah Ilman: ${awards}. Ketik 'awards' untuk rincian lengkap.`;
  }

  if (/\b(kuliah|ipk|gpa|sekolah|polines|smk|kendal|pendidikan|education|campus|jurusan|kampus)\b/.test(lower)) {
    const edu = educationItems
      .map((e) => `${e.program} di ${e.institution} (${e.period}, ${e.scoreLabel} ${e.scoreValue})`)
      .join('; ');
    return lang === 'en'
      ? `Ilman's academic background: ${edu}.`
      : `Riwayat pendidikan Ilman: ${edu}.`;
  }

  if (/\b(kontak|email|whatsapp|wa|linkedin|hire|hubungi|rekruit|cv|resume|lokasi|domisili|contact)\b/.test(lower)) {
    return lang === 'en'
      ? `You can reach Muhammad Ilman Khakima via email (${profileData.email}), WhatsApp (${profileData.whatsappDisplay}), or LinkedIn (${profileData.linkedinHandle}). Based in ${profileData.location}. Type 'cv' to download his CV.`
      : `Anda dapat menghubungi Muhammad Ilman Khakima melalui email (${profileData.email}), WhatsApp (${profileData.whatsappDisplay}), atau LinkedIn (${profileData.linkedinHandle}). Domisili: ${profileData.location}. Ketik 'cv' untuk mengunduh CV.`;
  }

  if (/\b(siapa|who|ilman|profil|profile|tentang|about|summary|ringkasan|halo|hello|hi|hai)\b/.test(lower)) {
    return lang === 'en'
      ? `I am the AI assistant for ${profileData.fullName} — ${profileData.headline}. He is a D4 Telecom Engineering student at Polines (GPA 3.70/4.00), BNSP RF Engineer & Cisco CCNA certified, and Application Engineer Intern at Rohde & Schwarz Indonesia.`
      : `Saya asisten AI untuk ${profileData.fullName} (${profileData.headline}). Ia mahasiswa D4 Teknik Telekomunikasi Polines (IPK 3.70/4.00), tersertifikasi BNSP RF Engineer & Cisco CCNA, serta Application Engineer Intern di Rohde & Schwarz Indonesia.`;
  }

  if (OFF_TOPIC_PATTERNS.test(clean)) {
    return lang === 'en'
      ? `Sorry, as Ilman's portfolio assistant I only answer questions related to his engineering portfolio (RF, networking, projects, awards, education, and contact).`
      : `Maaf, sebagai asisten AI portofolio Ilman saya hanya menjawab topik seputar portofolio teknisnya (RF, jaringan, proyek, prestasi, pendidikan, dan kontak).`;
  }

  return lang === 'en'
    ? `I am Ilman's portfolio assistant and don't have specific data for that query. Try typing 'help' to see available commands, ask about Rohde & Schwarz / projects / BNSP / CCNA, or contact ${profileData.email}.`
    : `Saya asisten portofolio Ilman dan belum memiliki informasi spesifik untuk pertanyaan tersebut. Ketik 'help' untuk daftar perintah, tanyakan soal pengalaman Rohde & Schwarz, proyek, sertifikasi BNSP/CCNA, atau hubungi ${profileData.email}.`;
}
