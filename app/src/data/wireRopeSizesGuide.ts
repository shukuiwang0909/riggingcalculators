export const WIRE_ROPE_SIZES_LAST_MODIFIED = '2026-12-14';

export const WIRE_ROPE_SIZES_KEYWORDS = {
  primaryKeyword: 'wire rope sizes',
  secondaryKeywords: ['steel wire rope sizes', 'webbing slings chart'],
  coveredWords: [
    'wire rope sizes',
    'steel wire rope sizes',
    'wire rope diameter chart',
    'wire rope construction guide',
    'wire rope breaking load vs WLL',
    'wire rope sheave D/d ratio',
    'wire rope termination efficiency',
    '6x19 wire rope',
    '6x36 wire rope',
    '6x37 wire rope',
    'webbing slings chart',
  ],
  backlinkAnchors: [
    'wire rope sizes guide',
    'steel wire rope sizes',
    'wire rope diameter chart',
    'wire rope construction guide',
    'wire rope breaking load vs WLL',
    'wire rope sheave D/d ratio',
    'wire rope termination efficiency',
    '6x19, 6x36 and 6x37 wire rope',
    'webbing slings chart',
  ],
} as const;

interface GuideConstruction {
  name: string;
  summary: string;
  uses: string[];
}

interface GuideFaq {
  q: string;
  a: string;
}

interface GuideCopy {
  metaTitle: string;
  h1: string;
  description: string;
  kicker: string;
  sub: string;
  heroNote: string;
  intro: string;
  slingNote: string;
  breadcrumb: string;
  chartLink: string;
  calculatorLink: string;
  slingLink: string;
  constructionsKicker: string;
  constructionsTitle: string;
  constructionsIntro: string;
  constructions: GuideConstruction[];
  diameterKicker: string;
  diameterTitle: string;
  diameterIntro: string;
  diameterNote: string;
  thDiameterMm: string;
  thDiameterIn: string;
  thMbl19: string;
  thMbl36: string;
  thWeight: string;
  wllKicker: string;
  wllTitle: string;
  wllIntro: string;
  ropeFormula: string;
  assemblyFormula: string;
  exampleLabel: string;
  ropeOnlyWll: string;
  assemblyWll: string;
  wllNote: string;
  sheaveTitle: string;
  sheaveBody: string;
  sheaveFormula: string;
  sheaveNote: string;
  terminationTitle: string;
  terminationBody: string;
  terminationNote: string;
  checklistTitle: string;
  checklist: string[];
  faqKicker: string;
  faqTitle: string;
  faqIntro: string;
  faqs: GuideFaq[];
  relatedTitle: string;
  relatedText: string;
}

const en: GuideCopy = {
  metaTitle: 'Wire Rope Sizes Guide | Diameter, Construction & WLL',
  h1: 'Wire Rope Sizes Guide: 6×19, 6×36 & 6×37 Selection',
  description: 'Select steel wire rope sizes by construction, millimetres and inches. Compare breaking load with WLL, sheave D/d ratio and termination efficiency.',
  kicker: 'WIRE ROPE SELECTION GUIDE',
  sub: 'A practical guide to steel wire rope sizes: match construction to the bending duty, read diameter in millimetres or inches, and turn minimum breaking load into a safe working load limit.',
  heroNote: 'A complete size designation includes diameter, construction, core, grade, lay and termination. Diameter alone never establishes working capacity.',
  intro: 'Wire rope sizes are specified by nominal diameter and construction together. A 6×19 rope uses relatively large wires for a useful balance of abrasion resistance and flexibility; 6×36 and 6×37 constructions use more, finer wires for easier bending over drums and sheaves. At the same diameter, the more flexible construction is not automatically the stronger or longer-lasting choice: the manufacturer’s fatigue, abrasion, crush and discard requirements still control.',
  slingNote: 'A webbing slings chart rates finished sling assemblies by material, width, hitch and angle — it is not an interchangeable wire rope diameter table.',
  breadcrumb: 'Guides',
  chartLink: 'Wire Rope Size Chart',
  calculatorLink: 'Wire Rope Capacity Calculator',
  slingLink: 'webbing and sling capacity chart',
  constructionsKicker: '01 · CONSTRUCTION',
  constructionsTitle: 'Common Wire Rope Constructions and Uses',
  constructionsIntro: 'The first number is the strand count and the second describes the wires in each strand or construction family. IWRC means independent wire rope core; FC means fibre core. Confirm the exact manufacturer specification before substituting a rope.',
  constructions: [
    {
      name: '6×19 · General purpose',
      summary: 'A six-strand rope in the 6×19 family. Its comparatively large outer wires provide good abrasion resistance while retaining useful flexibility, commonly over an IWRC.',
      uses: [
        'General rigging and wire rope slings',
        'Slow-moving reeving and static-to-moderate bending duty',
        'Applications where abrasion resistance matters more than maximum flexibility',
      ],
    },
    {
      name: '6×36 · Flexible reeving',
      summary: 'A six-strand flexible construction, commonly 6×36 WS, with more and smaller wires than 6×19. It bends more readily and generally offers better bending-fatigue life over suitably sized sheaves.',
      uses: [
        'Crane hoist ropes and winch lines',
        'Repeated bending over drums and sheaves',
        'Mobile lifting where flexibility and fatigue performance are priorities',
      ],
    },
    {
      name: '6×37 · High-flexibility class',
      summary: 'A six-strand, fine-wire construction using 37 wires per strand in the 6×37 class. It is very flexible and can provide excellent fatigue life, but fine wires and a supple structure require careful handling and inspection.',
      uses: [
        'High-cycle crane, winch and reeving applications approved by the manufacturer',
        'Installations needing easier bending than a 6×19 rope provides',
        'Service where the complete rope, termination and sheave system is designed together',
      ],
    },
  ],
  diameterKicker: '02 · DIAMETER',
  diameterTitle: 'Wire Rope Diameter Table: Millimetres and Inch Equivalents',
  diameterIntro: 'The reference table below is generated from the site’s existing ISO 2408 wire-rope dataset for 1960 N/mm² (EIPS) rope. Inch values are exact unit conversions, not promises that imperial and metric nominal sizes are interchangeable.',
  diameterNote: 'MBL = minimum breaking load. Missing construction values are shown as a dash. Always use the rope certificate and manufacturer data for the purchased product.',
  thDiameterMm: 'Ø (mm)',
  thDiameterIn: 'Inch equivalent',
  thMbl19: '6×19 MBL (t)',
  thMbl36: '6×36 MBL (t)',
  thWeight: '6×19 kg/m',
  wllKicker: '03 · CAPACITY',
  wllTitle: 'Breaking Load vs WLL: Why the Bigger Number Is Not Allowable',
  wllIntro: 'Minimum breaking load (MBL) is the lower-bound load at which the bare rope is expected to fail under the test method. Working load limit (WLL) is the maximum load permitted in service after applying the required design factor. The end termination, hitch, side loading and installation conditions can reduce the finished assembly’s capacity further.',
  ropeFormula: 'Rope-only WLL = MBL ÷ design factor',
  assemblyFormula: 'Assembly WLL = MBL × termination efficiency ÷ design factor',
  exampleLabel: 'Illustrative 20 mm 6×19 example',
  ropeOnlyWll: 'Rope-only WLL at 5:1',
  assemblyWll: 'Assembly WLL at 5:1 and 85% termination efficiency',
  wllNote: 'The 5:1 factor is the general lifting minimum described by ASME B30.9; specialized equipment and critical lifts can require different factors. The 85% efficiency here is an example, not a universal rating for spliced or clipped eyes.',
  sheaveTitle: 'Rope-to-Sheave Ratio (D/d): Design for Bending Fatigue',
  sheaveBody: 'D/d compares sheave pitch diameter D to nominal rope diameter d. A small sheave concentrates bending stress and shortens fatigue life. Increasing D/d generally improves bending performance, but there is no single ratio that safely fits every construction, core, lay, speed and load cycle. Follow the rope and equipment manufacturer’s minimum and preferred values, and check groove radius, drum grooving, fleet angle and lubrication at the same time.',
  sheaveFormula: 'D/d = sheave pitch diameter ÷ rope diameter',
  sheaveNote: 'Arithmetic illustration only, not a universal design rule: if the manufacturer specifies D/d = 20, this example rope requires a 400 mm minimum pitch diameter.',
  terminationTitle: 'Termination Efficiency: Rate the Finished Rope Assembly',
  terminationBody: 'The eye or end fitting can be the weakest part of the system. Properly manufactured and installed sockets can retain the manufacturer’s stated rope efficiency, while hand-spliced eyes and wire-rope-clip terminations commonly use lower planning factors such as 80–90%. The certificate, splice or socket procedure, clip count, clip spacing, saddle orientation, torque and proof-test requirements all matter.',
  terminationNote: 'Do not apply the rope-only WLL to a lifting assembly without checking its termination. Re-rate or discard the assembly if the termination is damaged, slipped, incorrectly installed or no longer traceable.',
  checklistTitle: 'Final Size-Selection Checklist',
  checklist: [
    'Confirm load, required design factor, duty class and any shock or personnel-lifting requirements.',
    'Choose construction for bending fatigue, abrasion, crush resistance and rotation behaviour — not diameter alone.',
    'Verify rope grade, core, lay, lubrication and compatibility with the drum and sheaves.',
    'Use the certified MBL, apply the correct design factor and account for termination efficiency.',
    'Check sling hitch and angle separately; use a sling chart for webbing or finished multi-leg sling capacities.',
    'Inspect before use and follow the applicable discard criteria for broken wires, wear, distortion, corrosion and heat damage.',
  ],
  faqKicker: '04 · FAQ',
  faqTitle: 'Wire Rope Sizes FAQ',
  faqIntro: 'Direct answers for reading diameter charts and selecting a safe rope-and-termination combination.',
  faqs: [
    {
      q: 'What does a wire rope size such as 20 mm 6×19 IWRC mean?',
      a: 'It identifies a 20 mm nominal rope diameter, a six-strand construction in the 19-wire family, and an independent wire rope core. A complete specification should also state rope grade, lay and any manufacturer-specific strand design.',
    },
    {
      q: 'Is 6×36 or 6×37 wire rope stronger than 6×19 at the same diameter?',
      a: 'Not necessarily. Breaking load also depends on rope grade, metallic area, core and manufacturer data. Flexible constructions are generally selected for better bending fatigue over sheaves, while 6×19 is often preferred for its balance of abrasion resistance and flexibility. Compare certified values rather than assuming one construction is universally stronger.',
    },
    {
      q: 'Can I use the breaking load in a wire rope size chart as the WLL?',
      a: 'No. Breaking load is a failure-load reference. Divide it by the applicable design factor and account for termination efficiency and any sling or installation reductions. Only the finished assembly’s rated WLL should be used for lifting.',
    },
    {
      q: 'What is a safe D/d ratio for a wire rope sheave?',
      a: 'Use the ratio specified by the rope and equipment manufacturers for the exact construction and duty. Higher D/d generally reduces bending fatigue, but a universal minimum would ignore groove geometry, core, lay, speed and load cycles.',
    },
    {
      q: 'How do I convert wire rope sizes between millimetres and inches?',
      a: 'Divide millimetres by 25.4 to obtain inches, or multiply inches by 25.4 to obtain millimetres. Converted values are mathematical equivalents; nominal imperial and metric products are not automatically interchangeable, so verify actual diameter and certified capacity.',
    },
    {
      q: 'Does termination efficiency change the wire rope size I need?',
      a: 'It can. A lower-efficiency eye reduces the finished assembly’s capacity, which may require a larger rope or a different termination. Size from the assembly’s certified WLL after applying efficiency and the design factor.',
    },
  ],
  relatedTitle: 'Turn the Size into a Rated Capacity',
  relatedText: 'Use the complete breaking-load tables for reference, then calculate rope-only WLL with the safety factor required by your application.',
};

const zh: GuideCopy = {
  metaTitle: '钢丝绳规格选型指南 | 直径、结构与 WLL',
  h1: '钢丝绳规格指南：6×19、6×36 与 6×37 选型',
  description: '按结构、毫米与英寸直径选择钢丝绳规格，理解破断拉力与 WLL、滑轮 D/d 比值和端接效率。',
  kicker: '钢丝绳选型指南',
  sub: '从弯曲工况选择结构，核对毫米或英寸直径，并将最小破断拉力换算为安全工作载荷。',
  heroNote: '完整规格应包括直径、结构、绳芯、钢级、捻向与端接方式。仅有直径不能确定工作载荷。',
  intro: '钢丝绳规格由公称直径与结构共同确定。6×19 较粗钢丝兼顾耐磨与柔性；6×36、6×37 采用更多细钢丝，便于在卷筒和滑轮上反复弯曲。同直径下，更柔软并不必然意味着破断拉力更高或寿命更长，仍须核对制造商数据。',
  slingNote: '扁平吊带规格表按材质、宽度、拴挂方式和角度评定成品吊索，不能与钢丝绳直径表互换使用。',
  breadcrumb: '指南',
  chartLink: '钢丝绳规格表',
  calculatorLink: '钢丝绳载荷计算器',
  slingLink: '吊带与吊索载荷表',
  constructionsKicker: '01 · 结构',
  constructionsTitle: '常见钢丝绳结构与用途',
  constructionsIntro: '第一个数字为股数，第二个数字描述每股丝数或结构系列。IWRC 为独立钢芯，FC 为纤维芯。替换钢丝绳前必须核对制造商的完整规格。',
  constructions: [
    {
      name: '6×19 · 通用型',
      summary: '6×19 系列六股钢丝绳，外层钢丝较粗，在耐磨与适度柔软之间取得平衡，常配独立钢芯。',
      uses: ['通用吊装与钢丝绳吊索', '低速运动及静态至中等弯曲工况', '更看重耐磨性而非极高柔性的场合'],
    },
    {
      name: '6×36 · 柔性绕绳',
      summary: '常见为 6×36 WS，六股、丝数更多且钢丝更细，弯曲更容易，在合适滑轮上通常具有更好的弯曲疲劳寿命。',
      uses: ['起重机起升绳与卷扬机绳', '在卷筒和滑轮上反复弯曲', '重视柔性与疲劳性能的移动吊装'],
    },
    {
      name: '6×37 · 高柔性系列',
      summary: '六股细钢丝结构，6×37 类每股采用 37 根钢丝。柔性高、疲劳性能好，但细钢丝与柔软结构更依赖正确安装和检查。',
      uses: ['制造商批准的高循环起重机、卷扬机工况', '需要比 6×19 更易弯曲的安装', '钢丝绳、端接与滑轮系统整体设计的场合'],
    },
  ],
  diameterKicker: '02 · 直径',
  diameterTitle: '钢丝绳直径表：毫米与英寸换算',
  diameterIntro: '下表由本站现有 1960 N/mm²（EIPS）级 ISO 2408 钢丝绳数据生成。英寸值为单位换算结果，不代表英制与公制公称规格可以直接互换。',
  diameterNote: 'MBL = 最小破断拉力。无对应结构数据时显示为短横线。采购产品的实际能力以证书和制造商数据为准。',
  thDiameterMm: '直径 (mm)',
  thDiameterIn: '英寸等效值',
  thMbl19: '6×19 MBL (t)',
  thMbl36: '6×36 MBL (t)',
  thWeight: '6×19 kg/m',
  wllKicker: '03 · 载荷',
  wllTitle: '破断拉力与 WLL：较大的数值不能直接作为许用载荷',
  wllIntro: '最小破断拉力（MBL）是裸绳按试验方法预计失效的载荷下限；WLL 是施加规定设计系数后允许的作业载荷。端接、拴挂、侧向受力和安装条件还可能继续降低成品组件的能力。',
  ropeFormula: '裸绳 WLL = MBL ÷ 设计系数',
  assemblyFormula: '组件 WLL = MBL × 端接效率 ÷ 设计系数',
  exampleLabel: '20 mm 6×19 计算示例',
  ropeOnlyWll: '5:1 时裸绳 WLL',
  assemblyWll: '5:1 且端接效率 85% 时组件 WLL',
  wllNote: '5:1 是 ASME B30.9 所述一般吊装最小系数；专用设备与关键吊装可能采用不同系数。85% 仅为计算示例，并非所有插编或绳夹绳眼的统一额定值。',
  sheaveTitle: '绳轮直径比（D/d）：按弯曲疲劳设计',
  sheaveBody: 'D/d 为滑轮节径 D 与钢丝绳公称直径 d 之比。滑轮过小会集中弯曲应力并缩短疲劳寿命。增大 D/d 通常有利，但不存在适用于所有结构、绳芯、捻向、速度与循环载荷的统一比值。应同时核对制造商要求、槽半径、卷筒绳槽、偏角与润滑。',
  sheaveFormula: 'D/d = 滑轮节径 ÷ 钢丝绳直径',
  sheaveNote: '以下仅为算术示例而非通用设计规则：若制造商规定 D/d = 20，本例钢丝绳所需最小节径为 400 mm。',
  terminationTitle: '端接效率：按完整钢丝绳组件额定',
  terminationBody: '绳眼或端接头可能成为系统薄弱环节。正确制造和安装的索节可采用制造商给出的保持率，而手工插编绳眼和绳夹端接在估算中常采用 80–90% 等较低系数。证书、工艺、绳夹数量与间距、鞍座方向、扭矩和试验要求均须遵守。',
  terminationNote: '未核查端接前，不得把裸绳 WLL 直接用于吊装组件。端接损坏、滑移、安装错误或无法追溯时应重新评定或报废。',
  checklistTitle: '规格选型最终检查',
  checklist: [
    '确认载荷、设计系数、工况等级，以及冲击或载人要求。',
    '按弯曲疲劳、耐磨、抗挤压与旋转特性选结构，而非只看直径。',
    '核对钢级、绳芯、捻向、润滑，以及与卷筒和滑轮的匹配。',
    '使用认证 MBL，施加正确设计系数并计入端接效率。',
    '另行核查吊索拴挂与角度；扁平吊带或成品多肢吊索应查相应载荷表。',
    '使用前检查，并按断丝、磨损、变形、腐蚀与热损伤等报废标准执行。',
  ],
  faqKicker: '04 · 常见问题',
  faqTitle: '钢丝绳规格常见问题',
  faqIntro: '帮助读取直径表并选择安全的钢丝绳与端接组合。',
  faqs: [
    { q: '20 mm 6×19 IWRC 这样的钢丝绳规格是什么意思？', a: '表示公称直径 20 mm、每股属 19 丝系列的六股结构，并采用独立钢芯。完整规格还应注明钢级、捻向和制造商的具体股型。' },
    { q: '同直径下 6×36 或 6×37 一定比 6×19 更强吗？', a: '不一定。破断拉力还取决于钢级、金属截面积、绳芯和制造商数据。柔性结构通常更适合滑轮弯曲疲劳，6×19 则常兼顾耐磨与柔性，应比较认证数值。' },
    { q: 'Can I use the breaking load in a wire rope size chart as the WLL?',
      a: 'No. Breaking load is a failure-load reference. Divide it by the applicable design factor and account for termination efficiency and any sling or installation reductions. Only the finished assembly’s rated WLL should be used for lifting.',
    },
    {
      q: 'What is a safe D/d ratio for a wire rope sheave?',
      a: 'Use the ratio specified by the rope and equipment manufacturers for the exact construction and duty. Higher D/d generally reduces bending fatigue, but a universal minimum would ignore groove geometry, core, lay, speed and load cycles.',
    },
    {
      q: 'How do I convert wire rope sizes between millimetres and inches?',
      a: 'Divide millimetres by 25.4 to obtain inches, or multiply inches by 25.4 to obtain millimetres. Converted values are mathematical equivalents; nominal imperial and metric products are not automatically interchangeable, so verify actual diameter and certified capacity.',
    },
    {
      q: 'Does termination efficiency change the wire rope size I need?',
      a: 'It can. A lower-efficiency eye reduces the finished assembly’s capacity, which may require a larger rope or a different termination. Size from the assembly’s certified WLL after applying efficiency and the design factor.',
    },
  ],
  relatedTitle: 'Turn the Size into a Rated Capacity',
  relatedText: 'Use the complete breaking-load tables for reference, then calculate rope-only WLL with the safety factor required by your application.',
};

const zh: GuideCopy = {
  metaTitle: '钢丝绳规格选型指南 | 直径、结构与 WLL',
  h1: '钢丝绳规格指南：6×19、6×36 与 6×37 选型',
  description: '按结构、毫米与英寸直径选择钢丝绳规格，理解破断拉力与 WLL、滑轮 D/d 比值和端接效率。',
  kicker: '钢丝绳选型指南',
  sub: '从弯曲工况选择结构，核对毫米或英寸直径，并将最小破断拉力换算为安全工作载荷。',
  heroNote: '完整规格应包括直径、结构、绳芯、钢级、捻向与端接方式。仅有直径不能确定工作载荷。',
  intro: '钢丝绳规格由公称直径与结构共同确定。6×19 较粗钢丝兼顾耐磨与柔性；6×36、6×37 采用更多细钢丝，便于在卷筒和滑轮上反复弯曲。同直径下，更柔软并不必然意味着破断拉力更高或寿命更长，仍须核对制造商数据。',
  slingNote: '扁平吊带规格表按材质、宽度、拴挂方式和角度评定成品吊索，不能与钢丝绳直径表互换使用。',
  breadcrumb: '指南',
  chartLink: '钢丝绳规格表',
  calculatorLink: '钢丝绳载荷计算器',
  slingLink: '吊带与吊索载荷表',
  constructionsKicker: '01 · 结构',
  constructionsTitle: '常见钢丝绳结构与用途',
  constructionsIntro: '第一个数字为股数，第二个数字描述每股丝数或结构系列。IWRC 为独立钢芯，FC 为纤维芯。替换钢丝绳前必须核对制造商的完整规格。',
  constructions: [
    {
      name: '6×19 · 通用型',
      summary: '6×19 系列六股钢丝绳，外层钢丝较粗，在耐磨与适度柔软之间取得平衡，常配独立钢芯。',
      uses: ['通用吊装与钢丝绳吊索', '低速运动及静态至中等弯曲工况', '更看重耐磨性而非极高柔性的场合'],
    },
    {
      name: '6×36 · 柔性绕绳',
      summary: '常见为 6×36 WS，六股、丝数更多且钢丝更细，弯曲更容易，在合适滑轮上通常具有更好的弯曲疲劳寿命。',
      uses: ['起重机起升绳与卷扬机绳', '在卷筒和滑轮上反复弯曲', '重视柔性与疲劳性能的移动吊装'],
    },
    {
      name: '6×37 · 高柔性系列',
      summary: '六股细钢丝结构，6×37 类每股采用 37 根钢丝。柔性高、疲劳性能好，但细钢丝与柔软结构更依赖正确安装和检查。',
      uses: ['制造商批准的高循环起重机、卷扬机工况', '需要比 6×19 更易弯曲的安装', '钢丝绳、端接与滑轮系统整体设计的场合'],
    },
  ],
  diameterKicker: '02 · 直径',
  diameterTitle: '钢丝绳直径表：毫米与英寸换算',
  diameterIntro: '下表由本站现有 1960 N/mm²（EIPS）级 ISO 2408 钢丝绳数据生成。英寸值为单位换算结果，不代表英制与公制公称规格可以直接互换。',
  diameterNote: 'MBL = 最小破断拉力。无对应结构数据时显示为短横线。采购产品的实际能力以证书和制造商数据为准。',
  thDiameterMm: '直径 (mm)',
  thDiameterIn: '英寸等效值',
  thMbl19: '6×19 MBL (t)',
  thMbl36: '6×36 MBL (t)',
  thWeight: '6×19 kg/m',
  wllKicker: '03 · 载荷',
  wllTitle: '破断拉力与 WLL：较大的数值不能直接作为许用载荷',
  wllIntro: '最小破断拉力（MBL）是裸绳按试验方法预计失效的载荷下限；WLL 是施加规定设计系数后允许的作业载荷。端接、拴挂、侧向受力和安装条件还可能继续降低成品组件的能力。',
  ropeFormula: '裸绳 WLL = MBL ÷ 设计系数',
  assemblyFormula: '组件 WLL = MBL × 端接效率 ÷ 设计系数',
  exampleLabel: '20 mm 6×19 计算示例',
  ropeOnlyWll: '5:1 时裸绳 WLL',
  assemblyWll: '5:1 且端接效率 85% 时组件 WLL',
  wllNote: '5:1 是 ASME B30.9 所述一般吊装最小系数；专用设备与关键吊装可能采用不同系数。85% 仅为计算示例，并非所有插编或绳夹绳眼的统一额定值。',
  sheaveTitle: '绳轮直径比（D/d）：按弯曲疲劳设计',
  sheaveBody: 'D/d 为滑轮节径 D 与钢丝绳公称直径 d 之比。滑轮过小会集中弯曲应力并缩短疲劳寿命。增大 D/d 通常有利，但不存在适用于所有结构、绳芯、捻向、速度与循环载荷的统一比值。应同时核对制造商要求、槽半径、卷筒绳槽、偏角与润滑。',
  sheaveFormula: 'D/d = 滑轮节径 ÷ 钢丝绳直径',
  sheaveNote: '以下仅为算术示例而非通用设计规则：若制造商规定 D/d = 20，本例钢丝绳所需最小节径为 400 mm。',
  terminationTitle: '端接效率：按完整钢丝绳组件额定',
  terminationBody: '绳眼或端接头可能成为系统薄弱环节。正确制造和安装的索节可采用制造商给出的保持率，而手工插编绳眼和绳夹端接在估算中常采用 80–90% 等较低系数。证书、工艺、绳夹数量与间距、鞍座方向、扭矩和试验要求均须遵守。',
  terminationNote: '未核查端接前，不得把裸绳 WLL 直接用于吊装组件。端接损坏、滑移、安装错误或无法追溯时应重新评定或报废。',
  checklistTitle: '规格选型最终检查',
  checklist: [
    '确认载荷、设计系数、工况等级，以及冲击或载人要求。',
    '按弯曲疲劳、耐磨、抗挤压与旋转特性选结构，而非只看直径。',
    '核对钢级、绳芯、捻向、润滑，以及与卷筒和滑轮的匹配。',
    '使用认证 MBL，施加正确设计系数并计入端接效率。',
    '另行核查吊索拴挂与角度；扁平吊带或成品多肢吊索应查相应载荷表。',
    '使用前检查，并按断丝、磨损、变形、腐蚀与热损伤等报废标准执行。',
  ],
  faqKicker: '04 · 常见问题',
  faqTitle: '钢丝绳规格常见问题',
  faqIntro: '帮助读取直径表并选择安全的钢丝绳与端接组合。',
  faqs: [
    { q: '20 mm 6×19 IWRC 这样的钢丝绳规格是什么意思？', a: '表示公称直径 20 mm、每股属 19 丝系列的六股结构，并采用独立钢芯。完整规格还应注明钢级、捻向和制造商的具体股型。' },
    { q: '同直径下 6×36 或 6×37 一定比 6×19 更强吗？', a: '不一定。破断拉力还取决于钢级、金属截面积、绳芯和制造商数据。柔性结构通常更适合滑轮弯曲疲劳，6×19 则常兼顾耐磨与柔性，应比较认证数值。' },
    { q: '可以把钢丝绳规格表中的破断拉力直接当作 WLL 吗？', a: '不可以。破断拉力是失效载荷参考值，应除以适用的设计系数，并计入端接效率以及吊索或安装条件造成的折减。吊装只能使用完整组件的额定 WLL。' },
    { q: '钢丝绳滑轮的安全 D/d 比值是多少？', a: '应按具体结构和工况采用钢丝绳及设备制造商规定的比值。较高的 D/d 通常有利于降低弯曲疲劳，但统一最小值会忽略绳槽、绳芯、捻向、速度和循环载荷。' },
    { q: '钢丝绳规格如何在毫米和英寸之间换算？', a: '毫米除以 25.4 得英寸，英寸乘以 25.4 得毫米。换算值只是数学等效，英制与公制公称产品并非天然可互换，仍须核对实际直径与认证载荷。' },
    { q: '端接效率会改变所需钢丝绳规格吗？', a: '有可能。较低效率的绳眼会降低成品组件能力，可能需要增大绳径或改用其他端接。应根据施加效率与设计系数后的组件认证 WLL 选型。' },
  ],
  relatedTitle: '把规格换算为额定承载能力',
  relatedText: '使用完整破断拉力表作为参考，再按工况所需安全系数计算裸绳 WLL。',
};

export function getWireRopeSizesGuide(lang: 'en' | 'zh'): GuideCopy {
  return lang === 'zh' ? zh : en;
}
