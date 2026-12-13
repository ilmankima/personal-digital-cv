import {
  allPortfolioItems,
  awardItems,
  certificationItems,
  educationItems,
  organizationItems,
  profileData,
  projectItems,
  skillCategories,
  workItems,
} from '@/data/portfolioData';
import type { TerminalLang } from '@/lib/intent';

export type TerminalLineKind =
  | 'output'
  | 'accent'
  | 'muted'
  | 'error'
  | 'sim'
  | 'command';

export interface TerminalOutputLine {
  text: string;
  kind?: TerminalLineKind;
}

export type TerminalAction =
  | { type: 'goto'; sectionId: string }
  | { type: 'open-item'; slug: string }
  | { type: 'download-cv' }
  | { type: 'clear' }
  | { type: 'exit' }
  | { type: 'set-lang'; lang: TerminalLang }
  | { type: 'scan-spectrum' };

export interface CommandResult {
  handled: boolean;
  lines: TerminalOutputLine[];
  action?: TerminalAction;
}

const ALLOWED_SECTIONS: Record<string, string> = {
  hero: 'hero',
  top: 'hero',
  home: 'hero',
  about: 'about',
  tentang: 'about',
  projects: 'projects',
  project: 'projects',
  proyek: 'projects',
  experience: 'experience',
  pengalaman: 'experience',
  education: 'experience',
  awards: 'awards',
  certs: 'awards',
  penghargaan: 'awards',
  skills: 'skills',
  stack: 'skills',
  keahlian: 'skills',
  expertise: 'expertise',
  keunggulan: 'expertise',
  contact: 'contact',
  kontak: 'contact',
  footer: 'contact',
};

export const BASE_COMMANDS = [
  'help',
  'whoami',
  'about',
  'projects',
  'project',
  'experience',
  'education',
  'skills',
  'awards',
  'certs',
  'contact',
  'cv',
  'goto',
  'open',
  'clear',
  'history',
  'lang',
  'exit',
  'ping',
  'scan',
];

const COMMAND_ALIASES: Record<string, string> = {
  bantuan: 'help',
  tentang: 'about',
  proyek: 'projects',
  pengalaman: 'experience',
  pendidikan: 'education',
  keahlian: 'skills',
  penghargaan: 'awards',
  prestasi: 'awards',
  sertifikat: 'certs',
  certifications: 'certs',
  kontak: 'contact',
  bersihkan: 'clear',
  cls: 'clear',
  keluar: 'exit',
  quit: 'exit',
};

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function findClosestCommand(word: string): string | null {
  if (word === 'projekt' || word === 'projek' || word === 'projeck') {
    return 'projects';
  }
  const candidates = [...BASE_COMMANDS, ...Object.keys(COMMAND_ALIASES)];
  let bestCmd: string | null = null;
  let bestDist = Infinity;
  for (const c of candidates) {
    const d = levenshtein(word, c);
    if (d < bestDist) {
      bestDist = d;
      bestCmd = c;
    }
  }
  if (bestCmd && bestDist <= 2) {
    return COMMAND_ALIASES[bestCmd] ?? bestCmd;
  }
  return null;
}

function resolveProjectTarget(arg: string) {
  const num = Number(arg);
  if (Number.isInteger(num) && num >= 1 && num <= projectItems.length) {
    return projectItems[num - 1];
  }
  const normalized = arg.toLowerCase();
  return projectItems.find(
    (p) => p.slug.toLowerCase() === normalized || p.id.toLowerCase() === normalized
  );
}

function resolveAnyItemTarget(arg: string) {
  const fromProject = resolveProjectTarget(arg);
  if (fromProject) return fromProject;
  const normalized = arg.toLowerCase();
  return allPortfolioItems.find(
    (item) =>
      item.slug.toLowerCase() === normalized || item.id.toLowerCase() === normalized
  );
}

export function getAutocompleteSuggestions(input: string): string[] {
  const trimmed = input.trimStart();
  const parts = trimmed.split(/\s+/);
  if (parts.length <= 1) {
    const prefix = (parts[0] ?? '').toLowerCase();
    return BASE_COMMANDS.filter((c) => c.startsWith(prefix));
  }
  const cmd = COMMAND_ALIASES[parts[0].toLowerCase()] ?? parts[0].toLowerCase();
  const argPrefix = (parts[1] ?? '').toLowerCase();
  if (cmd === 'project' || cmd === 'open') {
    return allPortfolioItems
      .map((i) => i.slug)
      .filter((s) => s.startsWith(argPrefix))
      .map((s) => `${parts[0]} ${s}`);
  }
  if (cmd === 'goto') {
    return ['hero', 'about', 'projects', 'experience', 'awards', 'skills', 'expertise', 'contact']
      .filter((s) => s.startsWith(argPrefix))
      .map((s) => `goto ${s}`);
  }
  if (cmd === 'lang') {
    return ['id', 'en'].filter((l) => l.startsWith(argPrefix)).map((l) => `lang ${l}`);
  }
  return [];
}

export function parseTerminalCommand(
  rawInput: string,
  history: string[],
  lang: TerminalLang
): CommandResult {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { handled: true, lines: [] };
  }

  const parts = trimmed.split(/\s+/);
  const rawVerb = parts[0].toLowerCase();
  const verb = COMMAND_ALIASES[rawVerb] ?? rawVerb;
  const arg = parts.slice(1).join(' ').trim();

  // Special two-word RF surprises
  if (verb === 'ping') {
    if (!arg || arg.toLowerCase() === 'ilman') {
      return {
        handled: true,
        lines: [
          {
            text: '[SIMULASI] PING ilman.rf-lab (2.4 GHz carrier): 64 bytes',
            kind: 'sim',
          },
          {
            text: '[SIMULASI] reply from ilman: status=open-to-work rtt=1.8ms snr=34dB',
            kind: 'accent',
          },
          {
            text: `  contact=${profileData.email} | location=Semarang/Kendal`,
            kind: 'muted',
          },
        ],
      };
    }
    return {
      handled: true,
      lines: [
        {
          text: `[SIMULASI] host '${arg}' tidak terdaftar. Coba 'ping ilman'.`,
          kind: 'error',
        },
      ],
    };
  }

  if (verb === 'scan' && arg.toLowerCase() === 'spectrum') {
    return {
      handled: true,
      lines: [
        {
          text: '[SIMULASI] Initializing virtual RF Spectrum Sweep (2.400 – 2.485 GHz)...',
          kind: 'sim',
        },
      ],
      action: { type: 'scan-spectrum' },
    };
  }

  switch (verb) {
    case 'help':
      return {
        handled: true,
        lines:
          lang === 'en'
            ? [
                { text: 'LOCAL COMMANDS (instant, offline-ready):', kind: 'accent' },
                { text: '  whoami            short profile summary' },
                { text: '  about             background & specialization' },
                { text: '  projects          list featured projects' },
                { text: '  project <1..4>    inspect project details' },
                { text: '  experience        work & organization history' },
                { text: '  education         academic history & GPA' },
                { text: '  skills            technical stack matrix' },
                { text: '  awards            honors & grants' },
                { text: '  certs             BNSP, CCNA & HAKI credentials' },
                { text: '  contact           email, WhatsApp & LinkedIn' },
                { text: '  cv                download CV PDF' },
                { text: '  goto <section>    scroll to section (about/projects/...)' },
                { text: '  open <slug>       open documentation modal' },
                { text: '  ping ilman        [SIM] RF link probe' },
                { text: '  scan spectrum     [SIM] ASCII RF spectrum sweep' },
                { text: '  history | clear | lang id|en | exit' },
              ]
            : [
                { text: 'PERINTAH LOKAL (instan, tanpa API):', kind: 'accent' },
                { text: '  whoami            profil singkat' },
                { text: '  about             latar belakang & spesialisasi' },
                { text: '  projects          daftar proyek unggulan' },
                { text: '  project <1..4>    detail proyek (atau slug)' },
                { text: '  experience        riwayat kerja & organisasi' },
                { text: '  education         riwayat pendidikan & IPK' },
                { text: '  skills            matriks keahlian teknis' },
                { text: '  awards            prestasi & hibah riset' },
                { text: '  certs             sertifikasi BNSP, CCNA & HAKI' },
                { text: '  contact           cara menghubungi' },
                { text: '  cv                unduh CV PDF' },
                { text: '  goto <section>    lompat ke section (about/projects/...)' },
                { text: '  open <slug>       buka modal dokumentasi' },
                { text: '  ping ilman        [SIMULASI] uji tautan RF' },
                { text: '  scan spectrum     [SIMULASI] sweep spektrum RF ASCII' },
                { text: '  history | clear | lang id|en | exit' },
              ],
      };

    case 'whoami':
      return {
        handled: true,
        lines: [
          { text: profileData.fullName, kind: 'accent' },
          { text: `  role     : ${profileData.headline}` },
          { text: `  status   : ${profileData.badge}` },
          { text: `  location : ${profileData.location}` },
          { text: `  certs    : ${profileData.aboutBadge}` },
        ],
      };

    case 'about':
      return {
        handled: true,
        lines: [
          { text: `01. ABOUT — ${profileData.aboutHeadline}`, kind: 'accent' },
          { text: `  ${profileData.aboutParagraphs[0]}` },
          { text: `  ${profileData.aboutParagraphs[1]}` },
        ],
      };

    case 'projects':
      return {
        handled: true,
        lines: [
          { text: 'FEATURED PROJECTS:', kind: 'accent' },
          ...projectItems.map((p, i) => ({
            text: `  [${i + 1}] ${p.slug.padEnd(15, ' ')} ${p.category} — ${p.title}`,
          })),
          {
            text:
              lang === 'en'
                ? "Tip: type 'project 1' or 'open rf-automation' to open modal."
                : "Tips: ketik 'project 1' atau 'open rf-automation' untuk membuka modal.",
            kind: 'muted',
          },
        ],
      };

    case 'project': {
      if (!arg) {
        return {
          handled: true,
          lines: [
            {
              text:
                lang === 'en'
                  ? "Usage: project <1..4|slug> (e.g. 'project 1' or 'project tofusi')"
                  : "Penggunaan: project <1..4|slug> (contoh: 'project 1' atau 'project tofusi')",
              kind: 'muted',
            },
          ],
        };
      }
      const match = resolveProjectTarget(arg);
      if (!match) {
        return {
          handled: true,
          lines: [
            {
              text:
                lang === 'en'
                  ? `Project '${arg}' not found. Type 'projects' to list valid slugs.`
                  : `Proyek '${arg}' tidak ditemukan. Ketik 'projects' untuk melihat daftar.`,
              kind: 'error',
            },
          ],
        };
      }
      return {
        handled: true,
        lines: [
          { text: `[${match.category}] ${match.title}`, kind: 'accent' },
          { text: `  period : ${match.period ?? '-'}` },
          { text: `  issuer : ${match.issuer}` },
          { text: `  summary: ${match.summary}` },
          ...(match.flow
            ? [
                {
                  text: `  flow   : ${match.flow.input} -> ${match.flow.process} -> ${match.flow.output}`,
                  kind: 'sim' as const,
                },
              ]
            : []),
          { text: `  tools  : ${match.tools.join(', ')}` },
          {
            text:
              lang === 'en'
                ? `  hint   : run 'open ${match.slug}' for full documentation modal.`
                : `  hint   : ketik 'open ${match.slug}' untuk membuka modal dokumentasi.`,
            kind: 'muted',
          },
        ],
      };
    }

    case 'experience':
      return {
        handled: true,
        lines: [
          { text: 'WORK & INTERNSHIP:', kind: 'accent' },
          ...workItems.map((w) => ({
            text: `  • ${w.title} @ ${w.issuer} (${w.period}) [${w.slug}]`,
          })),
          { text: 'ORGANIZATION & ROBOTICS:', kind: 'accent' },
          ...organizationItems.map((o) => ({
            text: `  • ${o.title} @ ${o.issuer} (${o.period}) [${o.slug}]`,
          })),
        ],
      };

    case 'education':
      return {
        handled: true,
        lines: [
          { text: 'EDUCATION:', kind: 'accent' },
          ...educationItems.map((e) => ({
            text: `  • ${e.institution} — ${e.program} (${e.period}) | ${e.scoreLabel}: ${e.scoreValue}`,
          })),
        ],
      };

    case 'skills':
      return {
        handled: true,
        lines: [
          { text: 'TECHNICAL SKILLS:', kind: 'accent' },
          ...skillCategories.map((c) => ({
            text: `  [${c.name}] ${c.items.map((i) => i.name).join(', ')}`,
          })),
        ],
      };

    case 'awards':
      return {
        handled: true,
        lines: [
          { text: 'HONORS & GRANTS:', kind: 'accent' },
          ...awardItems.map((a, idx) => ({
            text: `  [${idx + 1}] ${a.title} — ${a.issuer} (${a.period})`,
          })),
        ],
      };

    case 'certs':
      return {
        handled: true,
        lines: [
          { text: 'CERTIFICATIONS & HAKI:', kind: 'accent' },
          ...certificationItems.map((c, idx) => ({
            text: `  [${idx + 1}] ${c.title} — ${c.issuer}`,
          })),
        ],
      };

    case 'contact':
      return {
        handled: true,
        lines: [
          { text: 'CONTACT CHANNELS:', kind: 'accent' },
          { text: `  Email    : ${profileData.email}` },
          { text: `  WhatsApp : ${profileData.whatsappDisplay} (${profileData.whatsappUrl})` },
          { text: `  LinkedIn : ${profileData.linkedinUrl}` },
          { text: `  Location : ${profileData.location}` },
        ],
      };

    case 'cv':
      return {
        handled: true,
        lines: [
          {
            text:
              lang === 'en'
                ? `Opening CV (${profileData.cvUrl})...`
                : `Membuka berkas CV (${profileData.cvUrl})...`,
            kind: 'accent',
          },
        ],
        action: { type: 'download-cv' },
      };

    case 'goto': {
      const target = ALLOWED_SECTIONS[arg.toLowerCase()];
      if (!target) {
        return {
          handled: true,
          lines: [
            {
              text:
                lang === 'en'
                  ? 'Valid sections: hero, about, projects, experience, awards, skills, expertise, contact.'
                  : 'Section yang tersedia: hero, about, projects, experience, awards, skills, expertise, contact.',
              kind: 'error',
            },
          ],
        };
      }
      return {
        handled: true,
        lines: [
          {
            text:
              lang === 'en'
                ? `Navigating to #${target}...`
                : `Menuju section #${target}...`,
            kind: 'accent',
          },
        ],
        action: { type: 'goto', sectionId: target },
      };
    }

    case 'open': {
      if (!arg) {
        return {
          handled: true,
          lines: [
            {
              text:
                lang === 'en'
                  ? "Specify a slug (e.g. 'open rf-automation', 'open tofusi', 'open rohde-schwarz-intern')."
                  : "Masukkan slug item (contoh: 'open rf-automation', 'open tofusi', 'open rohde-schwarz-intern').",
              kind: 'muted',
            },
          ],
        };
      }
      const item = resolveAnyItemTarget(arg);
      if (!item) {
        return {
          handled: true,
          lines: [
            {
              text:
                lang === 'en'
                  ? `Item '${arg}' is not in the allowlisted documentation slugs.`
                  : `Item '${arg}' tidak ditemukan dalam daftar dokumentasi.`,
              kind: 'error',
            },
          ],
        };
      }
      return {
        handled: true,
        lines: [
          {
            text:
              lang === 'en'
                ? `Opening documentation modal for "${item.title}"...`
                : `Membuka modal dokumentasi "${item.title}"...`,
            kind: 'accent',
          },
        ],
        action: { type: 'open-item', slug: item.slug },
      };
    }

    case 'clear':
      return { handled: true, lines: [], action: { type: 'clear' } };

    case 'history':
      return {
        handled: true,
        lines:
          history.length === 0
            ? [{ text: lang === 'en' ? '(history empty)' : '(riwayat kosong)', kind: 'muted' }]
            : history.slice(-15).map((cmd, idx) => ({
                text: `  ${String(idx + 1).padStart(2, '0')}  ${cmd}`,
              })),
      };

    case 'lang': {
      const next = arg.toLowerCase();
      if (next !== 'id' && next !== 'en') {
        return {
          handled: true,
          lines: [{ text: "Usage: lang id | lang en", kind: 'muted' }],
        };
      }
      return {
        handled: true,
        lines: [
          {
            text:
              next === 'en'
                ? 'Language switched to English (en).'
                : 'Bahasa terminal diubah ke Bahasa Indonesia (id).',
            kind: 'accent',
          },
        ],
        action: { type: 'set-lang', lang: next },
      };
    }

    case 'exit':
      return {
        handled: true,
        lines: [{ text: 'Closing terminal session...', kind: 'muted' }],
        action: { type: 'exit' },
      };

    default: {
      // Single-word typo detection
      if (parts.length === 1) {
        const suggestion = findClosestCommand(rawVerb);
        if (suggestion) {
          return {
            handled: true,
            lines: [
              {
                text:
                  lang === 'en'
                    ? `command not found: ${rawVerb}. Did you mean '${suggestion}'?`
                    : `command not found: ${rawVerb}. Maksud Anda '${suggestion}'?`,
                kind: 'error',
              },
            ],
          };
        }
      }
      return { handled: false, lines: [] };
    }
  }
}
