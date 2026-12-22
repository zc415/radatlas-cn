import React from 'react';
import type { SchematicId } from '../types';

interface Props {
  id: SchematicId;
  className?: string;
}

export const MedicalSchematic: React.FC<Props> = ({ id, className = 'pacs-media' }) => {
  switch (id) {
    case 'spine_lumbar_mri':
      return (
        <svg viewBox="0 0 400 520" className={className} style={{ background: '#030508' }}>
          <defs>
            <linearGradient id="csf" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#93A3B8" />
              <stop offset="35%" stopColor="#E6EDF6" />
              <stop offset="65%" stopColor="#DCE6F2" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
            <linearGradient id="vb" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C8594" />
              <stop offset="50%" stopColor="#5D6674" />
              <stop offset="100%" stopColor="#434A56" />
            </linearGradient>
            <linearGradient id="discOk" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3B424D" />
              <stop offset="50%" stopColor="#C8D6E8" />
              <stop offset="100%" stopColor="#3B424D" />
            </linearGradient>
            <linearGradient id="backMuscle" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1B212A" />
              <stop offset="50%" stopColor="#262F3D" />
              <stop offset="100%" stopColor="#12171F" />
            </linearGradient>
            <radialGradient id="subcutFat" cx="88%" cy="50%" r="45%">
              <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#11161E" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Body silhouette & posterior fat */}
          <path d="M22 0 L285 0 C318 140 345 270 330 520 L22 520 Z" fill="#10141C" />
          <path d="M270 0 C306 140 332 270 318 520 L282 520 C295 270 272 140 245 0 Z" fill="url(#subcutFat)" />
          {/* Paraspinal muscle */}
          <path d="M226 0 C252 140 274 280 264 520 L215 520 L205 0 Z" fill="url(#backMuscle)" />
          {/* Retroperitoneum / anterior soft tissue */}
          <path d="M18 0 L108 0 C96 150 96 290 120 440 L156 520 L18 520 Z" fill="#0B0F16" />
          <path d="M100 0 L118 0 C112 180 112 310 132 420" stroke="#334155" strokeWidth="4" fill="none" opacity="0.7" />
          {/* CSF dural sac */}
          <path d="M198 0 L236 0 C232 140 226 245 232 325 C220 332 214 342 228 352 C236 390 244 435 268 495 L236 520 C216 455 204 402 198 356 C188 340 190 326 198 316 C192 220 194 120 198 0 Z" fill="url(#csf)" />
          {/* Conus medullaris & cauda equina */}
          <path d="M206 0 L226 0 L221 96 C218 112 214 118 212 118 C210 118 208 110 206 96 Z" fill="#475569" />
          <path d="M212 116 C211 200 212 280 220 360 C226 400 236 440 248 485" stroke="#334155" strokeWidth="1.6" fill="none" opacity="0.85" />
          <path d="M215 116 C219 200 220 280 228 360 C232 395 242 435 256 485" stroke="#475569" strokeWidth="1.3" fill="none" opacity="0.8" />
          <path d="M209 116 C206 210 205 290 212 370 C218 410 226 450 240 490" stroke="#475569" strokeWidth="1.2" fill="none" opacity="0.7" />
          {/* Spinous processes */}
          {[42, 108, 174, 240, 306, 376].map((y, idx) => (
            <path key={idx} d={`M246 ${y} L292 ${y + 18} L288 ${y + 38} L244 ${y + 24} Z`} fill="#4B5563" stroke="#1F2937" strokeWidth="2" />
          ))}
          {/* Vertebral bodies T12 - L5 */}
          {[
            { y: 20, h: 48, rx: 6, x: 120 },
            { y: 80, h: 50, rx: 6, x: 115 },
            { y: 144, h: 52, rx: 7, x: 110 },
            { y: 210, h: 52, rx: 7, x: 108 },
            { y: 276, h: 50, rx: 7, x: 112 },
            { y: 342, h: 48, rx: 7, x: 124 },
          ].map((v, i) => (
            <g key={i}>
              <rect x={v.x} y={v.y} width="76" height={v.h} rx={v.rx} fill="url(#vb)" stroke="#1E2530" strokeWidth="2.5" />
              <rect x={v.x + 6} y={v.y + 6} width="64" height={v.h - 12} rx="4" fill="#687282" opacity="0.35" />
            </g>
          ))}
          {/* S1 Sacrum angled */}
          <path d="M136 406 L208 424 L230 496 L168 486 Z" fill="url(#vb)" stroke="#1E2530" strokeWidth="2.5" />
          {/* Healthy discs */}
          <rect x="120" y="68" width="71" height="12" rx="5" fill="url(#discOk)" />
          <rect x="115" y="130" width="72" height="14" rx="5" fill="url(#discOk)" />
          <rect x="110" y="196" width="74" height="14" rx="5" fill="url(#discOk)" />
          <rect x="110" y="262" width="74" height="14" rx="5" fill="url(#discOk)" />
          {/* L4/L5 DEGENERATED HERNIATED DISC */}
          <path d="M116 326 L190 326 C198 326 218 329 221 335 C223 341 206 346 190 344 L120 341 C114 340 112 332 116 326 Z" fill="#1C212B" stroke="#94A3B8" strokeWidth="1" />
          <path d="M126 333 L198 334" stroke="#475569" strokeWidth="1.5" opacity="0.6" />
          {/* L5/S1 Disc mild */}
          <path d="M131 391 L202 405 L208 422 L134 405 Z" fill="#3B424D" />
          {/* Faint vertebral numbers inside anterior edge */}
          <g fill="rgba(226,232,240,0.45)" fontSize="11" fontFamily="monospace" fontWeight="600">
            <text x="126" y="110">L1</text>
            <text x="121" y="175">L2</text>
            <text x="119" y="241">L3</text>
            <text x="123" y="306">L4</text>
            <text x="135" y="370">L5</text>
            <text x="164" y="454">S1</text>
          </g>
        </svg>
      );

    case 'knee_mri_acl':
      return (
        <svg viewBox="0 0 400 400" className={className} style={{ background: '#030508' }}>
          <defs>
            <linearGradient id="boneFS" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#353E4D" />
              <stop offset="100%" stopColor="#4A5568" />
            </linearGradient>
            <radialGradient id="bruise" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.88" />
              <stop offset="65%" stopColor="#94A3B8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#475569" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="effusion" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F1F5F9" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.1" />
            </radialGradient>
          </defs>
          {/* Knee soft tissue outline */}
          <path d="M90 0 L310 0 C328 110 330 220 315 400 L110 400 C85 320 68 235 66 175 C64 125 78 65 90 0 Z" fill="#181F2A" />
          {/* Suprapatellar effusion */}
          <path d="M104 42 C122 52 130 92 126 142 C108 148 96 122 96 82 Z" fill="url(#effusion)" />
          {/* Hoffa infrapatellar fat pad */}
          <path d="M110 210 L172 206 L160 264 L112 252 Z" fill="#2A3240" opacity="0.9" />
          {/* Distal femur */}
          <path d="M138 0 L248 0 C250 72 276 116 276 158 C276 196 244 218 206 218 C166 218 144 196 140 162 C136 120 136 60 138 0 Z" fill="url(#boneFS)" stroke="#090C12" strokeWidth="4" />
          {/* Femoral cartilage */}
          <path d="M148 188 C165 216 242 218 266 184" stroke="#CBD5E1" strokeWidth="4" fill="none" opacity="0.65" />
          {/* Kissing bone bruise on femur */}
          <ellipse cx="186" cy="186" rx="28" ry="18" fill="url(#bruise)" />
          {/* Tibial plateau */}
          <path d="M138 242 C142 232 252 228 274 242 C282 258 272 278 262 308 L254 400 L146 400 L142 302 C134 274 134 256 138 242 Z" fill="url(#boneFS)" stroke="#090C12" strokeWidth="4" />
          {/* Kissing bone bruise on posterior tibia */}
          <ellipse cx="250" cy="256" rx="24" ry="16" fill="url(#bruise)" />
          {/* Patella & patellar tendon */}
          <ellipse cx="96" cy="176" rx="20" ry="30" fill="#465061" stroke="#0B0F16" strokeWidth="3.5" />
          <path d="M98 206 L112 284" stroke="#070A0F" strokeWidth="9" strokeLinecap="round" />
          <path d="M94 60 L96 148" stroke="#090C12" strokeWidth="10" strokeLinecap="round" />
          {/* Menisci (dark triangles) */}
          <polygon points="142,226 172,232 142,238" fill="#06080D" />
          <polygon points="266,222 234,230 264,238" fill="#06080D" />
          {/* PCL intact curved "7" */}
          <path d="M214 176 C240 190 250 218 242 246" stroke="#090C12" strokeWidth="12" fill="none" strokeLinecap="round" />
          {/* ACL TORN discontinuous fibers with high edema */}
          <ellipse cx="192" cy="206" rx="20" ry="14" fill="url(#effusion)" opacity="0.7" />
          <path d="M206 168 L192 192" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" strokeDasharray="6 4" />
          <path d="M180 214 L168 232" stroke="#1E293B" strokeWidth="7" strokeLinecap="round" strokeDasharray="5 4" />
          {/* Subtle Blumensaat dashed line */}
          <line x1="172" y1="210" x2="226" y2="150" stroke="rgba(45,212,191,0.5)" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Fluid bright joint gap */}
          <path d="M148 216 Q204 228 260 214" stroke="#CBD5E1" strokeWidth="3" fill="none" opacity="0.55" />
        </svg>
      );

    case 'coronary_cta_3d':
      return (
        <svg viewBox="0 0 400 400" className={className} style={{ background: '#030508' }}>
          <defs>
            <radialGradient id="myocard" cx="48%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#6B3038" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#421C22" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#1B0B0F" stopOpacity="0.98" />
            </radialGradient>
            <linearGradient id="vesselGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7DC" />
              <stop offset="55%" stopColor="#F0B85A" />
              <stop offset="100%" stopColor="#B87624" />
            </linearGradient>
          </defs>
          {/* Great vessels */}
          <path d="M168 38 C176 80 184 116 198 134 C216 130 226 98 228 38 Z" fill="#52262C" stroke="#281114" strokeWidth="2" />
          <path d="M206 118 C216 74 240 44 268 48 L266 96 C244 102 228 128 218 142 Z" fill="#462027" stroke="#281114" strokeWidth="2" />
          {/* Heart silhouette */}
          <path d="M162 118 C116 126 88 182 98 238 C110 296 168 346 254 358 C294 350 318 292 312 226 C306 162 272 118 224 118 Z" fill="url(#myocard)" stroke="#7F3B44" strokeWidth="1.5" opacity="0.95" />
          {/* Right Coronary Artery (RCA) */}
          <path d="M174 134 C132 150 118 196 136 244 C150 278 188 308 238 320" stroke="url(#vesselGold)" strokeWidth="8.5" fill="none" strokeLinecap="round" />
          <path d="M138 242 C122 256 116 268 118 286" stroke="url(#vesselGold)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.88" />
          <path d="M168 284 C156 300 154 316 162 330" stroke="url(#vesselGold)" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.8" />
          {/* Left Main (LM) */}
          <path d="M206 124 C216 124 226 128 234 136" stroke="url(#vesselGold)" strokeWidth="9.5" fill="none" strokeLinecap="round" />
          {/* LAD */}
          <path d="M232 135 C236 164 236 206 242 254 C248 294 256 328 264 352" stroke="url(#vesselGold)" strokeWidth="7.5" fill="none" strokeLinecap="round" />
          {/* Diagonal branches D1/D2 */}
          <path d="M236 178 C258 188 276 212 292 246" stroke="url(#vesselGold)" strokeWidth="4.2" fill="none" strokeLinecap="round" opacity="0.9" />
          <path d="M240 232 C264 246 280 268 290 298" stroke="url(#vesselGold)" strokeWidth="3.6" fill="none" strokeLinecap="round" opacity="0.85" />
          {/* LAD Mid stenosis focal narrowing + high-risk plaque indicator */}
          <ellipse cx="236" cy="200" rx="8.5" ry="12" fill="#2A0F12" opacity="0.92" />
          <line x1="236" y1="186" x2="236" y2="216" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="242" cy="197" r="2.2" fill="#FFFFFF" />
          {/* LCX */}
          <path d="M232 136 C264 138 294 156 306 196 C312 218 308 242 296 266" stroke="url(#vesselGold)" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M286 164 C302 184 316 204 318 228" stroke="url(#vesselGold)" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity="0.82" />
        </svg>
      );

    case 'prostate_mri_pz':
      return (
        <svg viewBox="0 0 400 400" className={className} style={{ background: '#030508' }}>
          <defs>
            <radialGradient id="pzBright" cx="50%" cy="55%" r="55%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="80%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
            <radialGradient id="tzDark" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#4B5563" />
              <stop offset="100%" stopColor="#2D3748" />
            </radialGradient>
          </defs>
          {/* Pelvic floor muscles & soft tissue */}
          <ellipse cx="200" cy="208" rx="168" ry="152" fill="#121822" />
          {/* Obturator internus & levator ani */}
          <path d="M48 164 Q82 222 106 276" stroke="#252F3E" strokeWidth="26" strokeLinecap="round" fill="none" />
          <path d="M352 164 Q318 222 294 276" stroke="#252F3E" strokeWidth="26" strokeLinecap="round" fill="none" />
          {/* Pubic symphysis anterior */}
          <rect x="136" y="42" width="128" height="32" rx="14" fill="#2A3342" stroke="#475569" strokeWidth="2" />
          {/* Santorini periprostatic venous plexus */}
          <ellipse cx="146" cy="116" rx="14" ry="8" fill="#64748B" opacity="0.5" />
          <ellipse cx="254" cy="116" rx="14" ry="8" fill="#64748B" opacity="0.5" />
          {/* Prostate Outer Capsule & Peripheral Zone (PZ bright on T2) */}
          <path d="M110 184 C112 134 152 108 200 108 C248 108 288 134 290 184 C292 238 258 274 200 276 C142 274 108 238 110 184 Z" fill="url(#pzBright)" stroke="#0F172A" strokeWidth="5" />
          {/* Transition Zone (TZ) / BPH nodules */}
          <ellipse cx="200" cy="176" rx="64" ry="52" fill="url(#tzDark)" stroke="#111827" strokeWidth="3.5" />
          <circle cx="174" cy="176" r="24" fill="#525F73" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="226" cy="176" r="24" fill="#495569" stroke="#1E293B" strokeWidth="2.5" />
          {/* Urethra center */}
          <circle cx="200" cy="182" r="7" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
          {/* Suspicious PZ focal cancer lesion (Left posterior lateral = viewer right) */}
          <path d="M222 234 C244 222 272 224 276 244 C272 262 246 270 226 258 C218 252 216 240 222 234 Z" fill="#1E2532" stroke="#0F172A" strokeWidth="2" />
          {/* Neurovascular bundles (5 & 7 o'clock) */}
          <circle cx="126" cy="264" r="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="274" cy="264" r="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
          {/* Rectum */}
          <ellipse cx="200" cy="324" rx="44" ry="30" fill="#070A0F" stroke="#475569" strokeWidth="6" />
        </svg>
      );

    case 'colles_wrist_xray':
      return (
        <svg viewBox="0 0 400 400" className={className} style={{ background: '#030508' }}>
          <defs>
            <linearGradient id="xBone" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="50%" stopColor="#DCE6F2" />
              <stop offset="100%" stopColor="#7A899E" />
            </linearGradient>
          </defs>
          {/* Center divider between PA and LAT */}
          <line x1="200" y1="18" x2="200" y2="382" stroke="rgba(148,163,184,0.2)" strokeDasharray="4 4" />
          {/* LEFT: PA View */}
          <path d="M56 38 C64 110 50 180 58 290 L64 388 L174 388 L166 250 C172 190 162 120 156 38 Z" fill="#1D2430" opacity="0.72" />
          {/* Radius shaft + fractured distal */}
          <path d="M84 388 L82 246 L122 242 L116 388 Z" fill="url(#xBone)" stroke="#475569" strokeWidth="1.5" />
          <path d="M74 236 L126 226 L124 196 C108 190 88 194 74 202 Z" fill="url(#xBone)" stroke="#64748B" strokeWidth="1.5" />
          {/* Fracture jagged line */}
          <path d="M74 234 L88 228 L100 236 L114 226 L128 232" stroke="#090D14" strokeWidth="3.5" fill="none" />
          {/* Ulna shaft + styloid avulsion */}
          <path d="M136 388 L138 206 L154 204 L158 388 Z" fill="url(#xBone)" opacity="0.92" />
          <polygon points="148,194 156,182 158,196" fill="#DCE6F2" stroke="#090D14" strokeWidth="1.5" />
          {/* Carpal bones */}
          <g fill="url(#xBone)" stroke="#334155" strokeWidth="1" opacity="0.92">
            <ellipse cx="88" cy="174" rx="14" ry="11" />
            <ellipse cx="116" cy="172" rx="12" ry="10" />
            <ellipse cx="138" cy="176" rx="10" ry="9" />
            <ellipse cx="98" cy="144" rx="14" ry="14" />
            <ellipse cx="128" cy="146" rx="13" ry="13" />
          </g>
          {/* Metacarpals */}
          {[76, 98, 118, 138].map((x, idx) => (
            <rect key={idx} x={x} y="48" width="12" height="80" rx="5" fill="url(#xBone)" opacity="0.86" />
          ))}

          {/* RIGHT: Lateral View showing Dinner Fork Deformity */}
          <path d="M270 388 L266 250 C266 218 294 202 314 176 C332 154 330 112 318 42 L346 42 C356 122 356 168 336 202 C318 232 308 260 310 388 Z" fill="#1D2430" opacity="0.72" />
          {/* Radius proximal */}
          <path d="M278 388 L278 232 L302 232 L302 388 Z" fill="url(#xBone)" />
          {/* Distal fragment displaced DORSALLY (right) */}
          <path d="M288 224 L318 216 L328 182 L298 188 Z" fill="url(#xBone)" stroke="#64748B" strokeWidth="1.5" />
          <path d="M282 228 L314 220" stroke="#090D14" strokeWidth="3.8" strokeLinecap="round" />
          {/* Dorsal angulated carpal/metacarpal */}
          <ellipse cx="320" cy="164" rx="15" ry="13" fill="url(#xBone)" />
          <rect x="316" y="64" width="14" height="82" rx="5" fill="url(#xBone)" transform="rotate(-12 322 105)" />
          {/* Dinner fork dashed angle hint */}
          <path d="M292 260 L292 220 L318 176 L310 116" stroke="rgba(245,158,11,0.7)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
          <g fill="rgba(203,213,225,0.6)" fontSize="11" fontFamily="monospace" fontWeight="700">
            <text x="26" y="34">PA 正位</text>
            <text x="218" y="34">LAT 侧位</text>
          </g>
        </svg>
      );

    case 'neck_nasopharynx_mri':
    default:
      return (
        <svg viewBox="0 0 400 400" className={className} style={{ background: '#030508' }}>
          <defs>
            <radialGradient id="clivusGrad" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </radialGradient>
            <radialGradient id="npcMass" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#64748B" stopOpacity="0.88" />
            </radialGradient>
          </defs>
          {/* Head outline */}
          <ellipse cx="200" cy="204" rx="164" ry="172" fill="#18202C" />
          {/* Parotid glands */}
          <ellipse cx="64" cy="238" rx="28" ry="44" fill="#3B4657" />
          <ellipse cx="336" cy="238" rx="28" ry="44" fill="#3B4657" />
          {/* Mandible ramus */}
          <ellipse cx="98" cy="198" rx="14" ry="28" fill="#1F2836" stroke="#64748B" strokeWidth="2" />
          <ellipse cx="302" cy="198" rx="14" ry="28" fill="#1F2836" stroke="#64748B" strokeWidth="2" />
          {/* Parapharyngeal fat spaces */}
          <path d="M114 152 L136 168 L128 214 L106 196 Z" fill="#64748B" opacity="0.4" />
          <path d="M286 152 L264 168 L272 214 L294 196 Z" fill="#CBD5E1" opacity="0.85" />
          {/* Clivus / Sphenoid bone marrow (bright on non-FS T1) */}
          <path d="M168 232 L232 232 L242 290 L200 306 L158 290 Z" fill="url(#clivusGrad)" stroke="#0F172A" strokeWidth="3" />
          {/* Nasal septum & choanae */}
          <line x1="200" y1="68" x2="200" y2="152" stroke="#94A3B8" strokeWidth="4" />
          <path d="M164 68 L194 68 L194 150 L158 150 Z" fill="#04070B" />
          <path d="M206 68 L236 68 L242 150 L206 150 Z" fill="#04070B" />
          {/* Nasopharyngeal airway (asymmetric due to right NPC mass!) */}
          <path d="M158 150 L242 150 C252 162 256 174 268 182 C262 196 240 202 220 202 C188 202 168 196 156 186 Z" fill="#030508" />
          {/* Right fossa of Rosenmuller mass (viewer left) */}
          <path d="M126 164 C146 158 168 168 172 192 C164 214 134 218 118 202 C114 186 116 172 126 164 Z" fill="url(#npcMass)" stroke="#F8FAFC" strokeWidth="1.2" opacity="0.96" />
          {/* Carotid spaces (flow voids) */}
          <circle cx="122" cy="242" r="11" fill="#030508" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="104" cy="252" r="8" fill="#0A1019" stroke="#64748B" strokeWidth="1.5" />
          <circle cx="278" cy="242" r="11" fill="#030508" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="296" cy="252" r="8" fill="#0A1019" stroke="#64748B" strokeWidth="1.5" />
          {/* Spinal cord */}
          <ellipse cx="200" cy="340" rx="22" ry="18" fill="#475569" stroke="#0F172A" strokeWidth="5" />
        </svg>
      );
  }
};
