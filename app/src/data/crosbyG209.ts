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
  id: 'terminology' | 'size-pin-selection' | 'wll-use-guidance';
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  steps?: G209ContentStep[];
  bullets?: string[];
  links?: G209ContentLink[];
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
        id: 'terminology',
        eyebrow: 'TERMINOLOGY & NAMING',
        heading: 'Crosby G-209, G209, G 209 and Crosby shackles G209: what the name means',
        paragraphs: [
          'Crosby G-209 is the catalog model number for the Crosby alloy screw pin anchor shackle. Catalog pages, distributor listings and search queries shorten or space the designation in several ways: G209, G 209, Crosby G209 shackle, or Crosby shackles G209. Every one of those phrasings refers to the same model: the forged alloy steel bow shackle with a threaded screw pin, rated from 0.5 t to 120 t across 19 standard sizes.',
          'Read the name in three parts. "Anchor" (also called "bow") describes the rounded bow that can accept multi-leg slings, wire rope thimbles and wide connections; a chain or dee shackle has a narrow oval bow and is intended for straight in-line, single-leg loads only. "Screw pin" means the pin threads into one ear of the bow and is tightened by hand, which suits temporary rigging that is assembled and disconnected often. The G-209 is the screw pin member of the Crosby alloy anchor family: the G-2130 is the bolt-type equivalent with a bolt, nut and cotter pin for permanent or vibrating service, and the S-209 is the carbon steel screw pin version rated 0.5 t to 17 t.',
          'When a specification, invoice or search result says Crosby G209 screw pin, it means the G-209 and not the G-2130. Both models share the same 19 sizes, the same WLL values and the same pin diameters, so the choice between them is about how the pin is retained, not about capacity.',
          'Query variants such as "crosby shackles g209" or "crosby g 209 dimensions" are answered by the full WLL and dimensions table on this page, which lists WLL, nominal size, pin diameter and unit weight for all 19 sizes from 1/4" (8 mm pin) to 4" (104 mm pin).',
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
