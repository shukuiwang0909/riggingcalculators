// ---- Crosby G-209 dedicated expansion content (data only) ----
// Localized, structured content blocks for the existing /[lang]/crosby/g-209/
// page. This module introduces no new route, URL, or metadata entry; the
// renderer resolves [lang] in link paths via the site's path helper.

export type G209Lang = 'en' | 'zh';

export interface G209ContentLink {
  label: string;
  /** Path template for the renderer, e.g. '/[lang]/shackle-size-calculator/'. */
  path: string;
}

export interface G209ContentStep {
  title: string;
  body: string;
}

export interface G209ContentSection {
  id:
    | 'load-to-size'
    | 'two-tonne-load'
    | 'terminology'
    | 'shackle-calculator'
    | 'screw-pin-vs-bolt-type'
    | 'side-load-multi-leg-rounding'
    | 'size-pin-selection'
    | 'wll-use-guidance';
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  steps?: G209ContentStep[];
  bullets?: string[];
  links?: G209ContentLink[];
  /** Paragraphs rendered below the link list, so the answer sits under the tool entry. */
  afterLinks?: string[];
}

export interface G209Content {
  lang: G209Lang;
  model: 'G-209';
  sections: G209ContentSection[];
}

/** Renderer-facing link targets shared by both locales. */
export const CROSBY_G209_LINKS = {
  shackleCalculator: '/[lang]/shackle-size-calculator/',
  wireRopeSizeChart: '/[lang]/charts/wire-rope-size-chart/',
} as const;

export const CROSBY_G209_CONTENT: Record<G209Lang, G209Content> = {
  en: {
    lang: 'en',
    model: 'G-209',
    sections: [
      {
        id: 'load-to-size',
        eyebrow: 'LOAD → SIZE REVERSE LOOKUP',
        heading: 'Working back from a 10 t load: why the Crosby G-209 must jump to 1-1/4" (12 t) and not 1-1/8" (9.5 t)',
        paragraphs: [
          'Answer first: a 10 t load needs the 1-1/4" Crosby G-209, rated 12 t WLL with a 32 mm pin and 2.75 kg unit weight. The 1-1/8" size, rated 9.5 t, is 0.5 t short and cannot be used for a 10 t lift — not as a tight call, but as a straight over-capacity condition.',
          'The rule is the same one used throughout this page: choose the smallest tabulated size whose working load limit is greater than or equal to the actual load, and apply it to the highest single-leg tension the shackle will see. Scan the Full WLL & Dimensions Table above in ascending WLL order. The 1" size is rated 8.5 t, which is too small. The 1-1/8" size is rated 9.5 t; 9.5 < 10, so reject it. The next row is 1-1/4" at 12 t; 12 ≥ 10, so that is the pick: 1-1/4" nominal, 32 mm pin diameter, 2.75 kg.',
          'Independently checked arithmetic: at 10 t the 1-1/8" shackle would run at 10 ÷ 9.5 = 1.053, or 105% of WLL — over the limit. The 1-1/4" shackle runs at 10 ÷ 12 = 0.83, or 83% of WLL, leaving 12 − 10 = 2 t (about 20%) of unused rated capacity. That 83% utilization is exactly what the shackle size calculator reports for the same input, and it is why the 1-1/4" row is the answer to a "10 tonne shackle" query on this page.',
          'Units and primary source: every WLL figure on this page is in metric tonnes (1 t = 1000 kg) from the Crosby G-209 catalog working load limit table, reproduced in full in the Full WLL & Dimensions Table above (19 sizes, 0.5 t to 120 t). If your lift plan is written in short tons (1 short ton = 2000 lb = 0.9072 t), convert before comparing: 9.5 t ≈ 10.5 short tons and 12 t ≈ 13.2 short tons, so a 10-short-ton (9.07 t) lift would in fact sit just under the 1-1/8" rating — but the 10 t metric lift in this example does not.',
          'Design basis: the tabulated WLL is the working limit, not the proof load or the breaking load. Crosby publishes a 6:1 design factor for the G-209, and proof load is 2× WLL; ASME B30.26 requires a design factor of at least 5:1 for alloy shackles. None of those change the selection step — the load is still compared against the tabulated WLL, using the table row rather than the catalog pin size or the shackle weight.',
        ],
        steps: [
          {
            title: 'Read the real tension',
            body: 'Take the maximum single-leg tension the shackle will carry — 10 t in this example — not the total lifted weight when several legs share the load.',
          },
          {
            title: 'Scan the WLL column upward',
            body: 'The 1" row at 8.5 t and the 1-1/8" row at 9.5 t both sit below 10 t, so both fail the WLL ≥ load test.',
          },
          {
            title: 'Take the first passing row',
            body: 'The 1-1/4" row is rated 12 t WLL with a 32 mm pin and 2.75 kg unit weight: 12 ≥ 10, so it is the pick.',
          },
          {
            title: 'Check the hardware',
            body: 'The 32 mm pin must pass the hole or eye without forcing, seat fully and engage the thread, and the bow opening must accept the sling eye or master link.',
          },
        ],
        links: [
          { label: 'Shackle Size Calculator (prefilled with 10 t, screw pin)', path: '/[lang]/shackle-size-calculator/?load=10&type=screw-pin&material=alloy' },
        ],
      },
      {
        id: 'two-tonne-load',
        eyebrow: 'LOAD → SIZE REVERSE LOOKUP (SMALL LOAD)',
        heading: 'The mirror example: a 2 t load resolves to 1/2" with a 14 mm pin, and here is when you do not need the next size up',
        paragraphs: [
          'Answer first: a 2 t load resolves to the 1/2" Crosby G-209 — 2 t WLL, 14 mm pin diameter, 0.28 kg unit weight. It is the smallest row whose WLL is at or above 2 t, and because 2 t ÷ 2 t = 1.00 it sits exactly at 100% of WLL.',
          'This is the symmetric case to the 10 t example above: the same "smallest WLL ≥ load" rule applied in the other direction. For 10 t the rule forced a step up because 9.5 t (1-1/8") was below the load; for 2 t the rule stops on the 1/2" row because 2 t already equals the load. The 1/4" size (0.5 t, 8 mm pin) is far below 2 t and is rejected; 1/2" is accepted; and there is no reason to climb further while the load stays at or under 2 t.',
          'When 1/2" is enough and upsizing is unnecessary: the load on the shackle is at or below 2 t after sling angle and load-sharing are accounted for; the load is in line with the shackle centreline (no side load, no pull across the pin); multiple legs land on the bow rather than the pin side; the 14 mm pin fits the connection and engages full thread; and the lift plan accepts operation at 100% of WLL. The tabulated WLL already carries the Crosby 6:1 design factor and the ASME B30.26 minimum of 5:1, so 2 t on a 2 t WLL is inside the rating — the WLL is the working limit, not a figure to be derated again by habit.',
          'When you should step up anyway: if your own lift plan demands margin above WLL (the shackle size calculator raises its tight-WLL warning whenever the WLL is less than 1.1× the load, which is exactly what happens at 2 t on a 2 t shackle); if the connection needs a larger pin or bow opening than the 14 mm pin and 1/2" body provide; if the rig side-loads the shackle (a 45° side load cuts the 2 t WLL to 1.4 t, below the 2 t load); or if uneven leg lengths or an off-centre centre of gravity put more than 2 t on one shackle.',
        ],
        steps: [
          {
            title: 'Compute the tension on this shackle',
            body: 'Use 2 t after any sling angle factor, not the total lifted weight.',
          },
          {
            title: 'Compare with the table rows',
            body: '1/4" = 0.5 t (fails), 1/2" = 2 t (passes, exactly).',
          },
          {
            title: 'Confirm the connection',
            body: 'The 14 mm pin passes the hole or eye and the bow accepts the sling eye or master link.',
          },
          {
            title: 'Stop at the first passing row',
            body: 'Step up only if a lift-plan margin, a side load, or a hardware clearance rules the 1/2" out.',
          },
        ],
        links: [
          { label: 'Shackle Size Calculator (prefilled with 2 t, screw pin)', path: '/[lang]/shackle-size-calculator/?load=2&type=screw-pin&material=alloy' },
        ],
      },
      {
        id: 'terminology',
        eyebrow: 'TERMINOLOGY & NAMING',
        heading: 'Model naming: G-209, G209, G 209 and Crosby shackles g209 all refer to the same shackle',
        paragraphs: [
          'Crosby G-209 is the catalog model number for the Crosby alloy screw pin anchor shackle. Catalog pages, distributor listings and search queries shorten or space the designation in several ways: G209, G 209, Crosby G209 shackle, or Crosby shackles G209. Every one of those phrasings refers to the same model: the forged alloy steel bow shackle with a threaded screw pin, rated from 0.5 t to 120 t across 19 standard sizes.',
          'Read the name in three parts. "Anchor" (also called "bow") describes the rounded bow that can accept multi-leg slings, wire rope thimbles and wide connections; a chain or dee shackle has a narrow oval bow and is intended for straight in-line, single-leg loads only. "Screw pin" means the pin threads into one ear of the bow and is tightened by hand, which suits temporary rigging that is assembled and disconnected often. The G-209 is the screw pin member of the Crosby alloy anchor family: the G-2130 is the bolt-type equivalent with a bolt, nut and cotter pin for permanent or vibrating service, and the S-209 is the carbon steel screw pin version rated 0.5 t to 17 t.',
          'When a specification, invoice or search result says Crosby G209 screw pin, it means the G-209 and not the G-2130. Both models share the same 19 sizes, the same WLL values and the same pin diameters, so the choice between them is about how the pin is retained, not about capacity.',
          'Query variants such as "crosby shackles g209", "crosby g209" or "g209 shackle sizes" are all answered by the full WLL and dimensions table on this page, which lists WLL, nominal size, pin diameter and unit weight for all 19 sizes from 1/4" (8 mm pin) to 4" (104 mm pin). A listing for a "crosby g-209 screw pin shackle" is the G-209; a listing for a Crosby G-2130 bolt type is not, even though the sizes, WLL values and pin diameters match. Spacing and punctuation are not a specification: the model designation (G-209) plus the nominal size (for example 1-1/4") is the full identification you need on a purchase order or a lift plan.',
        ],
      },
      {
        id: 'shackle-calculator',
        eyebrow: 'SHACKLE SIZE CALCULATOR',
        heading: 'Take the worked loads into the shackle size calculator (load and type prefilled)',
        paragraphs: [
          'Answer first: open the shackle size calculator from the entries below and the two worked cases are already in the form. The 10 t link loads 10 t with the Screw Pin type and Alloy Steel material prefilled, and the calculator answers with the Crosby G-209 1-1/4": 12 t WLL, 32 mm pin, 2.75 kg. The 2 t link loads 2 t with the same prefills and answers with the G-209 1/2": 2 t WLL, 14 mm pin, 0.28 kg — together with the tight-WLL warning, because 2 t is 100% of that rating.',
          'The prefill travels in the URL query string, so it survives bookmarking, sharing and the back button on desktop and mobile. Supported keys are load (tonnes), type (screw-pin or bolt-type) and material (alloy or carbon). The calculator writes the prefill into the form inputs first, then calculates from those inputs; it never treats its own output as an input.',
        ],
        links: [
          { label: 'Shackle Size Calculator — 10 t, screw pin, alloy steel', path: '/[lang]/shackle-size-calculator/?load=10&type=screw-pin&material=alloy' },
          { label: 'Shackle Size Calculator — 2 t, screw pin, alloy steel', path: '/[lang]/shackle-size-calculator/?load=2&type=screw-pin&material=alloy' },
        ],
        afterLinks: [
          'Editable worked example: the load field is an input you can overwrite, not a fixed label. Type 10 with Screw Pin selected and press Calculate Shackle Size — the result panel shows Crosby G-209, 12 t, 1-1/4", 32 mm, 2.75 kg. Now overwrite 10 with 0, or with a negative number: the previous result clears, no derived shackle is shown, and an error asks for a load greater than zero. Overwrite it with 2: the panel is replaced by the 1/2" G-209, 2 t, 14 mm, 0.28 kg. The output is rewritten each time and never appended to, so the last valid input is the only result on screen. The same valid → invalid → different valid sequence works from the keyboard (Tab to the load field, type, press Enter) and from the query string (?load=10&type=screw-pin&material=alloy, then ?load=0, then ?load=2&type=screw-pin&material=alloy) on desktop and mobile.',
          'Missing or unknown values never produce an answer. A URL with no load (for example ?type=screw-pin), a non-numeric load (?load=ten), a load of zero, or an unrecognised type such as ?type=pin all clear the result panel and show an error instead of guessing a shackle. Loads above the 120 t table maximum return the "no shackle found" message rather than an oversized pick.',
        ],
      },
      {
        id: 'screw-pin-vs-bolt-type',
        eyebrow: 'PIN TYPE BOUNDARY',
        heading: 'G-209 screw pin or G-2130 bolt pin: where the choice actually turns',
        paragraphs: [
          'Answer first: choose the G-209 screw pin when the shackle will be assembled and disconnected as temporary rigging and the pin can be inspected, re-tightened and moused on every use; choose the G-2130 bolt type when the connection is permanent or semi-permanent, or when vibration or repeated load cycling could rotate the pin. Capacity does not decide this — across all 19 standard sizes, from 1/4" (0.5 t) to 4" (120 t), the G-209 and G-2130 share the same WLL values and the same pin diameters, as the size-by-size comparison table above shows.',
          'The boundary in mechanical terms is pin retention. The G-209 pin threads into one ear of the bow and is tightened by hand, then backed off about a quarter turn so it can seat under load; it is retained by friction and by mousing (safety wire through the collar hole and the ear) where ASME B30.26 says vibration or load cycling could rotate it. The G-2130 replaces that pin with a bolt secured by a nut and a cotter pin, so it needs no hand-seating and cannot walk out under cyclic load.',
          'Practical edges of the boundary: a screw pin that cannot be reached for mousing after installation belongs on a G-2130; a shackle that will be left on a structure for months belongs on a G-2130; a shackle that is fitted, loaded and removed several times a day is faster and easier as a G-209. Never replace the G-209 screw pin with a non-rated bolt to imitate the G-2130 — use the bolt-type model, which keeps the same WLL and pin diameter while supplying the correct bolt, nut and cotter pin. The shackle size calculator handles both: select Screw Pin or Bolt Type in the type field to restrict the answer to the matching pin style.',
        ],
      },
      {
        id: 'side-load-multi-leg-rounding',
        eyebrow: 'SIDE LOAD & MULTI-LEG REDUCTIONS',
        heading: 'Side-loaded or multi-leg picks: how to round a reduced WLL correctly',
        paragraphs: [
          'Answer first: apply the reduction to the tabulated WLL, compare the reduced value with the actual load, and then round down to the next size that passes — never round a reduced WLL up, and never pick a size whose in-line WLL merely looks close to the reduced figure. The reduction percentages used here are the ones stated on this page and in the side-load note above: at 45° off the shackle centreline the WLL drops to 70% of tabulated, and at 90° it drops to 50% (ASME B30.26 and Crosby guidance).',
          'Worked case, 45° side load on the 10 t example: the 1-1/4" G-209 is rated 12 t in line, so its reduced WLL is 12 × 0.70 = 8.4 t. An 8.5 t side-loaded load therefore fails on the 1-1/4" (8.5 > 8.4) even though 8.5 t sits just under the 12 t tabulated rating. Done the other way round the arithmetic agrees: 8.5 ÷ 0.70 = 12.14 t of in-line WLL is required, which is above 12 t, so the next row up in the Full WLL & Dimensions Table is the one to take. The common error is to round the 8.4 t reduced value back up to 8.5 t and pick the 1" size — the 1" shackle is rated 8.5 t in line, so its own 45° reduced WLL is 8.5 × 0.70 = 5.95 t, far below the load.',
          'Worked case, 90° side load: 12 × 0.50 = 6 t for the 1-1/4", and a 10 t load would need 10 ÷ 0.50 = 20 t of in-line WLL. The honest answer is not a bigger shackle: a 90° side load means the rig is pulling across the pin, so change the connection until the load is in line with the centreline before choosing any size.',
          'Multi-leg picks use the same downwards discipline. Each shackle is sized on the highest single-leg tension — the sling angle factor is applied first, so a leg at 45° carries 1.414 times its vertical share and a leg at 30° carries twice — and multiple legs always land on the bow, never on the pin side. If legs are unequal or the centre of gravity sits off-centre, size on the most heavily loaded leg rather than total load ÷ legs. Reduced or per-leg values below a catalog row are still rounded down to the next larger row, and a load that exactly equals the row is accepted at 100% utilization with the calculator tight-WLL warning noted.',
        ],
        bullets: [
          'Never use the proof load or the breaking load as a working limit; only the tabulated WLL applies.',
          'Keep the load in line with the shackle centreline and in the plane of the bow; never pull across the pin.',
          'Do not replace the screw pin with a non-rated bolt, and do not weld, heat, bend or re-thread a shackle.',
          'Do not point-load the bow tip or use a shackle for lifting people unless it is specifically rated and controlled for that service.',
          'Inspect before each use and at documented periodic intervals per ASME B30.26 (at least annually, more often in severe service).',
          'Remove from service any shackle with cracks, deformation, gouges, damaged threads, a pin that will not seat, or wear approaching 10% of the original section.',
        ],
      },
      {
        id: 'size-pin-selection',
        eyebrow: 'SIZE & PIN SELECTION',
        heading: 'How to match Crosby G-209 size and pin diameter to the load and rigging hardware',
        paragraphs: [
          'Crosby G-209 size is designated by the nominal bow size in inches (1/4" to 4") together with the matching pin diameter in millimetres (8 mm to 104 mm). Ordering a size therefore fixes the pin and the WLL at the same time. The pin must pass through the load attachment or sling eye and be fully seated with its threads fully engaged, while the bow opening must accept the sling eye, wire rope thimble or master link without binding.',
          'Worked examples from the table above: a 2 t load matches the 1/2" G-209 with a 14 mm pin and 2 t WLL; a 4.75 t load matches the 3/4" G-209 with a 20 mm pin and 4.75 t WLL; a 10 t load exceeds the 1-1/8" size at 9.5 t WLL, so step up to the 1-1/4" G-209 with a 32 mm pin and 12 t WLL. At the top of the range, 27 t uses the 2" size with a 52 mm pin and 120 t uses the 4" size with a 104 mm pin.',
          'For multi-leg slings, size every shackle on the highest single-leg tension, not on total load divided by the number of legs, and load the bow rather than the pin side. When a permanent installation or vibration is expected, order the G-2130 in the same nominal size: it shares the identical pin diameter and WLL, and replaces the screw pin with a bolt, nut and cotter pin.',
        ],
        steps: [
          {
            title: 'Determine the actual load on the shackle',
            body: 'Use the maximum tension the shackle will see. For angled or multi-leg slings, apply the sling angle factor first; the highest single-leg tension governs shackle selection.',
          },
          {
            title: 'Choose the smallest size with WLL at or above that load',
            body: 'Round up to the next tabulated size when the load falls between two ratings. A 10 t load steps past the 1-1/8" (9.5 t) size to the 1-1/4" (12 t) size.',
          },
          {
            title: 'Match the pin diameter to the connection',
            body: 'Confirm the pin (8 mm to 104 mm) fits the hole or eye without forcing, seats fully, and engages the full thread. Check that the bow opening accepts the sling eye, thimble or master link.',
          },
          {
            title: 'Confirm the pin type and orientation',
            body: 'Use the G-209 screw pin for temporary rigging and the G-2130 bolt type for permanent or vibrating service. Keep the load in line with the bow and pin, with multiple legs on the bow.',
          },
        ],
        links: [
          { label: 'Shackle Size Calculator', path: CROSBY_G209_LINKS.shackleCalculator },
          { label: 'Wire Rope Size Chart', path: CROSBY_G209_LINKS.wireRopeSizeChart },
        ],
      },
      {
        id: 'wll-use-guidance',
        eyebrow: 'WLL DATA & USE GUIDANCE',
        heading: 'Crosby G-209 working load limit, design factor and safe use',
        paragraphs: [
          'The working load limit (WLL) is the maximum load the G-209 is rated to carry in normal service. The table on this page lists 19 sizes from 0.5 t to 120 t, with pin diameters from 8 mm to 104 mm and unit weights from 0.05 kg to 70 kg. Proof load is 2× the WLL, and ASME B30.26 requires a design factor of at least 5:1 for alloy shackles; Crosby publishes a 6:1 design factor for the G-209. The WLL is the working limit, not the proof load or the breaking load.',
          'Load the shackle in line with its centerline and keep multi-leg slings on the bow. Side loading reduces capacity: at 45° from the shackle centerline the WLL drops to 70% of the tabulated value, and at 90° it drops to 50%. If the rig cannot be aligned, change the connection instead of relying on a reduced rating.',
          'Seat the screw pin fully and tighten it hand-tight, then back it off about a quarter turn so it can seat under load. Where vibration or repeated load cycling could rotate the pin, mouse or safety-wire the pin through its collar hole and the shackle ear. Include the shackle weight (0.05 kg to 70 kg depending on size) when working out the tare load on a sling assembly or deducting rigging weight from a crane load chart.',
        ],
        bullets: [
          'Never use the proof load or breaking load as a working limit; only the tabulated WLL applies.',
          'Do not side load the shackle, and do not pull across the pin; keep the load in the plane of the bow.',
          'Do not replace the screw pin with a non-rated bolt, and do not weld, heat, bend or re-thread a shackle.',
          'Do not point-load the bow tip or use a shackle for lifting people unless it is specifically rated and controlled for that service.',
          'Inspect before each use and at documented periodic intervals per ASME B30.26 (at least annually, more often in severe service).',
          'Remove from service any shackle with cracks, deformation, gouges, damaged threads, a pin that will not seat, or wear approaching 10% of the original section.',
        ],
        links: [
          { label: 'Shackle Size Calculator', path: CROSBY_G209_LINKS.shackleCalculator },
        ],
      },
    ],
  },
  zh: {
    lang: 'zh',
    model: 'G-209',
    sections: [
      {
        id: 'terminology',
        eyebrow: '术语与命名',
        heading: 'Crosby G-209、G209、G 209 与 Crosby shackles G209：型号名称的含义',
        paragraphs: [
          'Crosby G-209 是 Crosby 合金钢螺丝销弓形卸扣的产品型号编号。产品目录、经销商清单和搜索词常把该编号缩写或加空格，例如 G209、G 209、Crosby G209 shackle 或 Crosby shackles G209。这些写法指的都是同一型号：锻造合金钢弓形卸扣配螺纹螺丝销，涵盖 0.5 吨至 120 吨共 19 个标准规格。',
          '型号名称可拆成三部分理解。“弓形”（anchor / bow）指圆弧形弓背，可容纳多肢吊索、钢丝绳套环和较宽的连接件；直形（链型 / dee）卸扣弓背呈窄椭圆，仅适用于直线单肢受力。“螺丝销”指销轴拧入弓背一侧的耳孔并用手紧固，适合需要经常拆装的临时吊装。G-209 是 Crosby 合金钢弓形卸扣系列中的螺丝销型号：G-2130 为同规格的螺栓销型号（螺栓、螺母加开口销），适用于永久或振动工况；S-209 为碳钢螺丝销型号，额定范围 0.5 吨至 17 吨。',
          '当规格书、发票或搜索结果写 Crosby G209 screw pin 时，指的是 G-209 而不是 G-2130。两种型号的 19 个规格、WLL 数值与销轴直径完全一致，区别只在销轴固定方式，而不在承载能力。',
          '诸如“crosby shackles g209”或“crosby g 209 尺寸”等查询，均可由本页的完整 WLL 与尺寸表回答：表中列出 1/4 英寸（8 mm 销轴）至 4 英寸（104 mm 销轴）全部 19 个规格的 WLL、公称规格、销轴直径与单重。',
        ],
      },
      {
        id: 'size-pin-selection',
        eyebrow: '规格与销轴选型',
        heading: '如何按载荷与索具配件匹配 Crosby G-209 规格与销轴直径',
        paragraphs: [
          'Crosby G-209 的公称规格以英寸表示弓背名义尺寸（1/4" 至 4"），并对应销轴直径（8 mm 至 104 mm）。选定规格即同时确定销轴与 WLL。销轴须能穿过载荷连接孔或吊索绳眼并完全就位、螺纹充分啮合；弓背开口须能容纳吊索绳眼、钢丝绳套环或主环且不别劲。',
          '按上表举例：2 吨载荷对应 1/2" G-209，销轴 14 mm、WLL 2 吨；4.75 吨载荷对应 3/4" G-209，销轴 20 mm、WLL 4.75 吨；10 吨载荷超过 1-1/8" 规格的 9.5 吨 WLL，应选 1-1/4" G-209，销轴 32 mm、WLL 12 吨。大规格中，27 吨对应 2" 规格与 52 mm 销轴，120 吨对应 4" 规格与 104 mm 销轴。',
          '多肢吊装时，每个卸扣均按最大单肢张力选型，而不是用总载荷除以肢数，并让载荷作用于弓背而非销轴侧。若为永久安装或存在振动，请按相同公称规格选择 G-2130：其销轴直径与 WLL 完全相同，只是以螺栓、螺母和开口销替代螺丝销。',
        ],
        steps: [
          {
            title: '确定卸扣实际承受的载荷',
            body: '取卸扣将承受的最大张力。带角度或多肢吊索须先按角度系数换算；选型以最大单肢张力为准。',
          },
          {
            title: '选择 WLL 不小于该载荷的最小规格',
            body: '载荷介于两档之间时向上取整。例如 10 吨载荷超过 1-1/8"（9.5 吨），应选 1-1/4"（12 吨）。',
          },
          {
            title: '按连接件匹配销轴直径',
            body: '确认销轴（8 mm 至 104 mm）能无强制地穿入连接孔或绳眼、完全就位且螺纹充分啮合；同时确认弓背开口能容纳吊索绳眼、套环或主环。',
          },
          {
            title: '确认销轴类型与受力方向',
            body: '临时吊装选 G-209 螺丝销，永久或振动工况选 G-2130 螺栓销。载荷须与弓背和销轴保持同轴，多肢吊索作用于弓背。',
          },
        ],
        links: [
          { label: '卸扣选型计算器', path: CROSBY_G209_LINKS.shackleCalculator },
          { label: '钢丝绳规格表', path: CROSBY_G209_LINKS.wireRopeSizeChart },
        ],
      },
      {
        id: 'wll-use-guidance',
        eyebrow: 'WLL 数据与使用指南',
        heading: 'Crosby G-209 额定工作载荷、设计系数与安全使用',
        paragraphs: [
          '额定工作载荷（WLL）是 G-209 在正常工况下允许承受的最大载荷。本页表格列出 0.5 吨至 120 吨共 19 个规格，销轴直径 8 mm 至 104 mm，单重 0.05 kg 至 70 kg。试验载荷为 WLL 的 2 倍；ASME B30.26 要求合金钢卸扣设计系数不低于 5:1，Crosby 公布的 G-209 设计系数为 6:1。WLL 是作业极限，不是试验载荷或破断载荷。',
          '卸扣须与中心线同轴受力，多肢吊索作用于弓背。侧向受力会降低承载能力：偏离中心线 45° 时 WLL 降为表列值的 70%，90° 时降为 50%。若索具无法对中，应改变连接方式，而不是依赖折减后的额定值。',
          '螺丝销须完全就位，先手紧，再回退约四分之一圈，使销轴在受力时能够自行坐紧。若存在振动或循环载荷可能导致销轴转动，应使用保险丝穿过销轴颈孔与卸扣耳孔进行防松。计算吊索组件自重或从吊车载荷表中扣除索具重量时，应计入卸扣自身重量（按规格为 0.05 kg 至 70 kg）。',
        ],
        bullets: [
          '不得把试验载荷或破断载荷当作工作极限，只有表列 WLL 适用。',
          '不得侧向受力，不得横向拉动销轴；载荷应保持在弓背平面内。',
          '不得用非额定螺栓替代螺丝销，不得对卸扣进行焊接、加热、弯曲或重新攻丝。',
          '不得在弓背尖端集中受力；除非专门额定并受控，不得用于载人吊装。',
          '每次使用前检查，并按 ASME B30.26 定期形成书面记录（至少每年一次，恶劣工况更频繁）。',
          '发现裂纹、变形、刻痕、螺纹损伤、销轴无法就位，或磨损接近原始截面 10% 时，应报废停用。',
        ],
        links: [
          { label: '卸扣选型计算器', path: CROSBY_G209_LINKS.shackleCalculator },
        ],
      },
    ],
  },
};

export function getCrosbyG209Content(lang: string): G209Content {
  return lang === 'zh' ? CROSBY_G209_CONTENT.zh : CROSBY_G209_CONTENT.en;
}

export default CROSBY_G209_CONTENT;
