const MCQ_BANK = [
  // ================= PAGE 1 (8 MCQs: p1-t1 & p1-t2) =================
  {
    id: "q-p1t1-1",
    page: 1,
    topicId: "p1-t1",
    level: "easy",
    qEn: "Which stage represents peri-implant disease onset prior to bone destruction on the progression diagram?",
    qIq: "يا مرحلة تمثل بداية المرض حول الزرعة قبل ما يصير تدمير بالعظم حسب مخطط تطور المرض بالسلايد 3؟",
    options: [
      "Healthy peri-implant tissues",
      "Peri-implant mucositis",
      "Advanced peri-implantitis",
      "Osseous compression necrosis"
    ],
    optionsIq: [
      "الأنسجة السليمة حول الزرعة",
      "التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)",
      "التهاب ما حول الزرعة المتقدم",
      "نخر العظم بالضغط"
    ],
    correctIndex: 1,
    whyCorrectIq: "مخطط السلايد 3 يوضح إن بداية المرض بعد مرحلة الصحة (Peri-implant disease onset) تبدأ على شكل peri-implant mucositis قبل ما تتطور لاحقاً.",
    whyWrongIq: [
      "الأنسجة السليمة تكون قبل بداية المرض (Prior to disease onset).",
      "عاش دكتور! التهاب الغشاء المخاطي هو بداية المرض السطحية.",
      "الـ Peri-implantitis يمثل مرحلة تقدم المرض (Disease progression) وليس البداية.",
      "نخر الضغط العظمي عامل خطورة غير محسوم وليس مرحلة بداية التهاب البلاك."
    ]
  },
  {
    id: "q-p1t1-2",
    page: 1,
    topicId: "p1-t1",
    level: "medium",
    qEn: "What visual hallmark distinguishes peri-implantitis from peri-implant mucositis in the cross-sectional clinical diagrams?",
    qIq: "شنو الفرق الواضح اللي يميز الـ peri-implantitis عن الـ peri-implant mucositis بالصور التشريحية بأول المحاضرة؟",
    options: [
      "Presence of crestal bone loss exposing implant threads",
      "Complete absence of dental plaque on the crown",
      "Thickening of the periodontal ligament space around titanium",
      "Shortening of the adjacent natural tooth root"
    ],
    optionsIq: [
      "وجود ذوبان بالعظم الحافي يكشف خيوط الزرعة المعدنية",
      "غياب البلاك نهائياً عن التاج",
      "توسع مسافة الرباط حول السني حول التيتانيوم",
      "قصر جذر السن الطبيعي المجاور"
    ],
    correctIndex: 0,
    whyCorrectIq: "الـ Mucositis يلتهب بيه الغشاء المخاطي بس مع بقاء العظم سليم أما الـ Peri-implantitis فيصير بيه تآكل بالعظم الحافي وتنكشف الـ threads.",
    whyWrongIq: [
      "مضبوط! ذوبان العظم وانكشاف خيوط الزرعة هو الحد الفاصل البصري والتشخيصي.",
      "بالعكس البلاك والتكلسات متراكمة بوضوح حول حافة التاج.",
      "الزرعة أصلاً ما عدها رباط حول سني (PDL).",
      "المرض يصيب الأنسجة حول الزرعة وليس طول جذر السن الجار."
    ]
  },
  {
    id: "q-p1t1-3",
    page: 1,
    topicId: "p1-t1",
    level: "application",
    qEn: "In the disease continuum shown in Slides 2 and 3 what occurs after disease onset if plaque persists untreated?",
    qIq: "حسب مسار السلايدات 2 و 3 شنو يصير بعد بداية المرض إذا بقى البلاك بدون علاج ومتابعة؟",
    options: [
      "Spontaneous regeneration of mineralized bone around threads",
      "Transition from healthy tissue directly into cementum formation",
      "Peri-implant disease progression into peri-implantitis",
      "Permanent thickening of Sharpey fibers into the titanium collar"
    ],
    optionsIq: [
      "تجدد تلقائي للعظم المتمعدن حول الخيوط",
      "تحول الأنسجة السليمة مباشرة لتكوين ملاط جذري",
      "تقدم المرض وتحوله إلى التهاب ما حول الزرعة (Peri-implantitis)",
      "تثخن دائم لألياف شاربي داخل عنق التيتانيوم"
    ],
    correctIndex: 2,
    whyCorrectIq: "الـ Peri-implant mucositis يمثل البداية وإذا استمر الالتهاب يتقدم المرض إلى peri-implantitis.",
    whyWrongIq: [
      "استمرار البلاك يسبب خسارة عظم وليس بناء عظم تلقائي.",
      "لا يتكون ملاط جذري حول الزرعات المعدنية أبداً.",
      "ممتاز! الـ progression يعني الانتقال لمرحلة تدمير العظم.",
      "ألياف شاربي غير موجودة على سطح التيتانيوم."
    ]
  },
  {
    id: "q-p1t1-4",
    page: 1,
    topicId: "p1-t1",
    level: "clinical",
    qEn: "A patient presents with red swollen mucosa and plaque around a molar implant while the bone crest remains completely intact up to the neck. Which phase is this?",
    qIq: "مراجع اجاك للعيادة عنده لثة حمرة ومنتفخة وبلاك حول تاج الزرعة بس مستوى العظم واصل لعنق الزرعة وسليم بالكامل. هاي يا مرحلة؟",
    options: [
      "Prior to disease onset",
      "Peri-implant disease onset (mucositis)",
      "Advanced peri-implantitis progression",
      "Iatrogenic surgical bone trauma"
    ],
    optionsIq: [
      "ما قبل بداية المرض",
      "بداية المرض حول الزرعة (Mucositis)",
      "تقدم التهاب ما حول الزرعة المتقدم",
      "رض عظمي جراحي من الطبيب"
    ],
    correctIndex: 1,
    whyCorrectIq: "التهاب اللثة والبلاك مع سلامة العظم التامة يطابق مرحلة بداية المرض (peri-implant mucositis).",
    whyWrongIq: [
      "قبل المرض ما يكون اكو لا بلاك ولا احمرار ولا تورم.",
      "بطل! لقطت التشخيص السريري المضبوط.",
      "التقدم نحو الـ peri-implantitis يتطلب فقدان عظمي حافي.",
      "ماكو أي قصة رض جراحي هنا والمسبب الواضح هو البلاك."
    ]
  },
  {
    id: "q-p1t2-1",
    page: 1,
    topicId: "p1-t2",
    level: "easy",
    qEn: "Which workshop developed the new classification for peri-implant diseases?",
    qIq: "يا ورشة عمل علمية طورت التصنيف الجديد لأمراض ما حول الزرعات؟",
    options: [
      "J. G. Caton et al 2017",
      "A. Lindhe et al 1999",
      "P. Branemark et al 1985",
      "R. Page et al 2005"
    ],
    optionsIq: [
      "ورشة J. G. Caton et al 2017",
      "ورشة A. Lindhe et al 1999",
      "مجموعة P. Branemark et al 1985",
      "مجموعة R. Page et al 2005"
    ],
    correctIndex: 0,
    whyCorrectIq: "الشريحة 4 تنص حرفياً إن التصنيف الجديد لأمراض ما حول الزرعات تم تطويره من قِبل ورشة J. G. Caton et al 2017.",
    whyWrongIq: [
      "صحيح 100%! هذا الاسم والسنة أساسيين بأي امتحان.",
      "تصنيف 1999 كان تصنيف أمراض اللثة القديم قبل إدخال تصنيف 2017 للزرعات.",
      "برينمارك رائد الـ osseointegration لكن التصنيف الحديث يعود لـ Caton 2017.",
      "اسم غير موجود ضمن تصنيف المحاضرة."
    ]
  },
  {
    id: "q-p1t2-2",
    page: 1,
    topicId: "p1-t2",
    level: "easy",
    qEn: "Into how many main categories was the peri-implant condition classified by Caton et al 2017?",
    qIq: "إلى كم فئة رئيسية تم تصنيف الحالة حول الزرعة حسب تصنيف Caton et al 2017؟",
    options: [
      "Two categories",
      "Three categories",
      "Four categories",
      "Five categories"
    ],
    optionsIq: [
      "فئتان فقط",
      "ثلاث فئات رئيسية",
      "أربع فئات رئيسية",
      "خمس فئات رئيسية"
    ],
    correctIndex: 1,
    whyCorrectIq: "الفئات الثلاث هي: peri-implant health و peri-implant mucositis و peri-implantitis.",
    whyWrongIq: [
      "التصنيف لم يقتصر على فئتين بل شمل الصحة ونوعي المرض.",
      "ممتاز! ثلاث فئات واضحة ومحددة بالسلايد 4.",
      "لا توجد فئة رابعة في هذا التصنيف الرئيسي بالمحاضرة.",
      "عدد غير صحيح."
    ]
  },
  {
    id: "q-p1t2-3",
    page: 1,
    topicId: "p1-t2",
    level: "precise",
    qEn: "Which of the following is NOT one of the three peri-implant condition categories in the 2017 classification?",
    qIq: "أي من المصطلحات التالية لا يُعد ضمن الفئات الثلاث الرسمية لتصنيف أمراض ما حول الزرعات عام 2017؟",
    options: [
      "Peri-implant health",
      "Peri-implant mucositis",
      "Peri-implant gingivitis",
      "Peri-implantitis"
    ],
    optionsIq: [
      "صحة ما حول الزرعة (Peri-implant health)",
      "التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)",
      "التهاب اللثة حول الزرعة (Peri-implant gingivitis)",
      "التهاب ما حول الزرعة (Peri-implantitis)"
    ],
    correctIndex: 2,
    whyCorrectIq: "حول الزرعات نسميه peri-implant mucosa وليس gingiva لذلك التصنيف يستخدم peri-implant mucositis ولا يوجد مصطلح peri-implant gingivitis.",
    whyWrongIq: [
      "الـ Peri-implant health هو الفئة الأولى بالتصنيف.",
      "الـ Peri-implant mucositis هو الفئة الثانية بالتصنيف.",
      "دقيق! هاي المصيدة المشهورة بالامتحان لأن مصطلح gingivitis خاص بالسن الطبيعي.",
      "الـ Peri-implantitis هو الفئة الثالثة بالتصنيف."
    ]
  },
  {
    id: "q-p1t2-4",
    page: 1,
    topicId: "p1-t2",
    level: "medium",
    qEn: "Why did the 2017 workshop classify peri-implant health alongside mucositis and peri-implantitis?",
    qIq: "شنو الفئات الثلاث اللي يشملها مصطلح Peri-implant condition بتصنيف 2017 حتى يميز الطبيب بين السليم والمريض؟",
    options: [
      "Peri-implant health and peri-implant mucositis and peri-implantitis",
      "Gingival health and necrotizing periodontitis and abscess",
      "Primary osseointegration and secondary stability and failure",
      "Keratinized mucosa and alveolar ridge and occlusal overload"
    ],
    optionsIq: [
      "صحة ما حول الزرعة والتهاب الغشاء المخاطي والتهاب ما حول الزرعة",
      "صحة اللثة والتهاب النسج الداعمة الناخر والخراج",
      "الالتحام العظمي الأولي والثبات الثانوي والفشل",
      "الغشاء المخاطي المتقرن والحافة السنخية والحمل الإطباقي"
    ],
    correctIndex: 0,
    whyCorrectIq: "التصنيف يجمع الحالة الصحية مع حالتي المرض لتحديد تعريفات الحالات بوضوح تام في السلايد 4.",
    whyWrongIq: [
      "أحسنت! هاي الفئات الثلاث المعتمدة حرفياً.",
      "هذه حالات تخص الأسنان الطبيعية وليس تصنيف الزرعات.",
      "هذه مفاهيم جراحية وميكانيكية وليست فئات تصنيف الأمراض.",
      "هذه مكونات تشريحية أو عوامل خطورة."
    ]
  },

  // ================= PAGE 2 (8 MCQs: p2-t1 & p2-t2) =================
  {
    id: "q-p2t1-1",
    page: 2,
    topicId: "p2-t1",
    level: "easy",
    qEn: "Peri-implant health is defined on which two levels according to the lecture?",
    qIq: "صحة ما حول الزرعة (Peri-implant health) تتعرف من أي مستويين حسب المحاضرة؟",
    options: [
      "Radiographically and biomechanically only",
      "Clinically and histologically",
      "Microbiologically and genetically only",
      "Surgically and prosthetically only"
    ],
    optionsIq: [
      "شعاعياً وميكانيكياً فقط",
      "سريرياً ونسيجياً (Clinically and histologically)",
      "مجهرياً ووراثياً فقط",
      "جراحياً وتعويضياً فقط"
    ],
    correctIndex: 1,
    whyCorrectIq: "سلايد 5 وسلايد 10 يبدآن مباشرة بجملة: Peri-implant health is defined both clinically and histologically.",
    whyWrongIq: [
      "التعريف الأساسي في الشريحة يركز على المستوى السريري والنسيجي.",
      "صحيح! التعريف يشمل الجانب السريري بالعيادة والنسيجي تحت المجهر.",
      "غير مذكور في تعريف صحة ما حول الزرعة.",
      "غير صحيح."
    ]
  },
  {
    id: "q-p2t1-2",
    page: 2,
    topicId: "p2-t1",
    level: "easy",
    qEn: "Which four clinical findings must be ABSENT in a healthy peri-implant site?",
    qIq: "ما هي العلامات الأربع التي يجب أن تغيب تماماً في موقع الزرعة الصحي؟",
    options: [
      "Erythema and BOP and swelling and suppuration",
      "Keratinized mucosa and bone crest and papilla and sulcus",
      "Saliva and occlusal contact and plaque control and probing",
      "Mineralized bone and epithelium and connective tissue and vessels"
    ],
    optionsIq: [
      "الاحمرار والنزيف عند الفحص والتورم والقيح (Erythema & BOP & Swelling & Suppuration)",
      "اللثة المتقرنة وقمة العظم والحليمة والميزاب",
      "اللعاب والتماس الإطباقي والسيطرة على البلاك والفحص",
      "العظم المتمعدن والظهارة والنسيج الضام والأوعية"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 5 يعدد بالضبط 4 علامات يجب غيابها: erythema و BOP و swelling و suppuration.",
    whyWrongIq: [
      "ممتاز! غياب هاي العلامات الأربع هو أساس الصحة السريرية.",
      "هذه تراكيب تشريحية طبيعية موجودة بالصحة.",
      "هذه وظائف وإجراءات طبيعية وليست علامات التهاب.",
      "هذه مكونات نسيجية طبيعية."
    ]
  },
  {
    id: "q-p2t1-3",
    page: 2,
    topicId: "p2-t1",
    level: "hard",
    qEn: "When comparing healthy peri-implant tissues to healthy periodontal tissues clinically which statement is TRUE?",
    qIq: "من نقارن سريرياً بين أنسجة الزرعة السليمة وأنسجة السن الطبيعي السليمة يا عبارة صحيحة؟",
    options: [
      "Peri-implant mucosa always looks bright cyanotic blue in health",
      "Probing depths are usually shallower at healthy implants than teeth",
      "There are no visual differences while PD is usually greater and papillae are shorter at implants",
      "Interproximal papillae are significantly taller at implants than natural teeth"
    ],
    optionsIq: [
      "الغشاء المخاطي حول الزرعة يكون لونه أزرق داكن دائماً بالصحة",
      "أعماق الفحص بالمسبار تكون أقل حول الزرعات مقارنة بالأسنان",
      "لا توجد فروقات بصرية بالعين مع عمق جيب أكبر عادةً وحليمة أقصر يم الزرعة",
      "الحليمات بين الأسنان تكون أطول بكثير يم الزرعات مقارنة بالأسنان"
    ],
    correctIndex: 2,
    whyCorrectIq: "سلايد 6 يوضح 3 نقاط بالحالة الصحية: ماكو visual differences و الـ PD عادةً greater والـ interproximal papillae تكون shorter يم الزرعة.",
    whyWrongIq: [
      "اللون في الصحة وردي طبيعي يشبه اللثة السليمة.",
      "بالعكس الـ PD حول الزرعة يكون أكبر عادةً وليس أقل.",
      "بطل! هاي النقاط الثلاث بسلايد 6 تجي حرفياً بالـ MCQ.",
      "الحليمة حول الزرعة تكون أقصر (shorter) وليس أطول."
    ]
  },
  {
    id: "q-p2t1-4",
    page: 2,
    topicId: "p2-t1",
    level: "clinical",
    qEn: "During a routine checkup of a healthy implant crown you notice pale pink gingiva with zero bleeding or swelling yet the probing depth is slightly deeper than the adjacent natural premolar. What does this indicate?",
    qIq: "بالمراجعة الروتينية شفت لثة الزرعة وردية وما بيها لا نزيف ولا ورم ولا قيح بس عمق الفحص بالمسبار شوية أعمق من الضاحك الطبيعي اللي بصفها. شنو تفسيرك؟",
    options: [
      "Normal clinical difference because healthy implant PD is usually greater",
      "Immediate indication for surgical resective implantoplasty",
      "Guaranteed diagnosis of advanced peri-implantitis",
      "Proof of occlusal overload and bone compression necrosis"
    ],
    optionsIq: [
      "اختلاف سريري طبيعي لأن عمق الفحص حول الزرعة السليمة يكون عادةً أكبر",
      "دليل فوري لعمل جراحة استئصالية وتنعيم للزرعة",
      "تشخيص مؤكد لالتهاب ما حول الزرعة المتقدم",
      "دليل على حمل إطباقي زائد ونخر ضغط العظم"
    ],
    correctIndex: 0,
    whyCorrectIq: "بما إن كل علامات الالتهاب غائبة فالـ PD الأكبر نسبياً مقارنة بالسن الطبيعي هو سمة طبيعية للزرعة السليمة.",
    whyWrongIq: [
      "عاش دكتور! هذا التفكير السريري الصحيح اللي يمنعك من علاج زرعة سليمة غلط.",
      "الجراحة الاستئصالية تُجرى لالتهاب ما حول الزرعة النشط وليس للزرعة السليمة.",
      "الـ Peri-implantitis يشترط وجود نزيف أو قيح وفقدان عظمي.",
      "غياب الالتهاب والأعراض ينفي وجود حالة مرضية حالية."
    ]
  },
  {
    id: "q-p2t2-1",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    qEn: "What determines the height of the interproximal papilla between TWO adjacent dental implants?",
    qIq: "شنو اللي يحدد ارتفاع الحليمة اللثوية (papilla height) بين زرعتين متجاورتين؟",
    options: [
      "The bone crest between the implants",
      "The occlusal cusp height of the opposing tooth",
      "The diameter of the surgical stainless steel curette",
      "The thickness of the patient lip mucosa"
    ],
    optionsIq: [
      "مستوى قمة العظم (bone crest) الموجود بين الزرعتين",
      "ارتفاع حدبات السن المقابل",
      "قطر أداة التنظيف الجراحية",
      "سمك الغشاء المخاطي لشفة المريض"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 7 ينص بوضوح: ارتفاع الحليمة بين الزرعات يتحدد بمستوى قمة العظم (bone crest) بين الزرعتين.",
    whyWrongIq: [
      "مضبوط! بين زرعتين الحاكم هو الـ bone crest بينهما.",
      "الحدبات المقابلة لا تحدد ارتفاع الحليمة اللثوية.",
      "أدوات التنظيف لا علاقة لها بمحددات الـ papilla التشريحية.",
      "سمك الشفة لا يحدد ارتفاع الحليمة بين الزرعات."
    ]
  },
  {
    id: "q-p2t2-2",
    page: 2,
    topicId: "p2-t2",
    level: "medium",
    qEn: "What affects the papilla height between an implant and an adjacent natural tooth?",
    qIq: "شنو العامل الذي يؤثر على ارتفاع الحليمة بين الزرعة والسن الطبيعي المجاور لها؟",
    options: [
      "The level of the periodontal tissues on the teeth adjacent to the implants",
      "The brand of composite resin used on the antagonist molar",
      "The frequency of ultrasonic plastic sleeve replacement",
      "The color shade of the zirconia abutment"
    ],
    optionsIq: [
      "مستوى الأنسجة الداعمة (periodontal tissues) على السن المجاور للزرعة",
      "نوع الحشوة الضوئية في الرحى المقابلة",
      "عدد مرات تغيير الغلاف البلاستيكي للألتراسونيك",
      "لون ودرجة دعامة الزركونيا"
    ],
    correctIndex: 0,
    whyCorrectIq: "بين الزرعة والسن المجاور يتأثر ارتفاع الحليمة بمستوى الـ periodontal tissues الموجودة على السن المجاور.",
    whyWrongIq: [
      "أحسنت! لذلك الحفاظ على عظم ولثة السن المجاور يحمي التجميل.",
      "الحشوة بالسن المقابل لا تتحكم بارتفاع الحليمة.",
      "الغلاف البلاستيكي أداة تنظيف فقط.",
      "لون الدعامة جمالي ولا يرفع الحليمة."
    ]
  },
  {
    id: "q-p2t2-3",
    page: 2,
    topicId: "p2-t2",
    level: "easy",
    qEn: "Which combination lists the three clinical methods to detect inflammation at an implant site?",
    qIq: "ما هي الطرق السريرية الثلاث المعتمدة لكشف وجود التهاب في موقع الزرعة؟",
    options: [
      "Visual inspection and probing with a periodontal probe and digital palpation",
      "Thermal pulp testing and electric pulp testing and percussion",
      "Surgical flap reflection and biopsy and laser Doppler flowmetry",
      "Bite registration and facebow transfer and articulators"
    ],
    optionsIq: [
      "المعاينة البصرية والفحص بمسبار اللثة والجس بالأصبع",
      "فحص البرودة والكهرباء والنقر على السن",
      "رفع شريحة جراحية وأخذ خزعة وفحص ليزر",
      "تسجيل العضّة والقوس الوجهي والمطبق"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 7 يذكر 3 طرق بالضبط: visual inspection و probing with a periodontal probe و digital palpation.",
    whyWrongIq: [
      "ممتاز! الثلاثي السريري المطلوب بسلايد 7.",
      "هذه فحوصات حيوية العصب للأسنان الطبيعية وليست للزرعة.",
      "هذه إجراءات جراحية وبحثية وليست الفحص السريري الروتيني.",
      "هذه خطوات تعويضية لصناعة التركيبات."
    ]
  },
  {
    id: "q-p2t2-4",
    page: 2,
    topicId: "p2-t2",
    level: "precise",
    qEn: "Which statement regarding probing depth and peri-implant health is explicitly emphasized in Slide 7?",
    qIq: "ما هي الملاحظة الدقيقة حول عمق الفحص بالمسبار (PD) وصحة الزرعة في السلايد 7؟",
    options: [
      "A strict probing depth under 2 mm is mandatory for peri-implant health",
      "It is not possible to define a range of probing depths compatible with peri-implant health",
      "Probing should never be performed around healthy dental implants",
      "Probing depth of 5 mm always confirms active peri-implantitis"
    ],
    optionsIq: [
      "لازم عمق الفحص يكون أقل من 2 ملم حصراً حتى نسمي الزرعة صحية",
      "لا يمكن تحديد مدى ثابت من أعماق الفحص متوافق مع صحة ما حول الزرعة",
      "ممنوع استخدام مسبار اللثة حول الزرعات السليمة نهائياً",
      "عمق فحص 5 ملم يؤكد دائماً وجود التهاب ما حول الزرعة النشط"
    ],
    correctIndex: 1,
    whyCorrectIq: "السلايد 7 ينص حرفياً: It is not possible to define a range of probing depths compatible with peri-implant health.",
    whyWrongIq: [
      "لا يوجد حد 2 ملم ثابت لأن سماكة الغشاء المخاطي حول الزرعات تصل 3–4 ملم وربما أكثر.",
      "دقيق جداً! هاي العبارة جوكر بامتحانات الـ Implantology.",
      "بالعكس الفحص بالمسبار أداة أساسية لكشف الالتهاب وصيانة الزرعات.",
      "بدون نزيف أو قيح أو فقدان عظمي مستمر لا يكفي رقم الـ PD وحده للتشخيص."
    ]
  },

  // ================= PAGE 3 (8 MCQs: p3-t1 & p3-t2) =================
  {
    id: "q-p3t1-1",
    page: 3,
    topicId: "p3-t1",
    level: "hard",
    qEn: "Can peri-implant tissue health exist around implants that have reduced bone support?",
    qIq: "هل ممكن تتحقق صحة الأنسجة حول الزرعة (Peri-implant tissue health) حول زرعة عدها نقص بالدعم العظمي (reduced bone support)؟",
    options: [
      "No any implant with reduced bone is permanently diseased",
      "Yes peri-implant tissue health can exist around implants with reduced bone support",
      "Only if the periodontal ligament regenerates around titanium",
      "Only when suppuration is present without erythema"
    ],
    optionsIq: [
      "لا أي زرعة عدها نقص بالعظم تبقى مريضة للأبد",
      "نعم صحة الأنسجة حول الزرعة ممكن تنوجد حول زرعات بدعم عظمي منخفض",
      "فقط إذا رجع نمو الرباط حول السني حول التيتانيوم",
      "فقط عند وجود قيح بدون احمرار"
    ],
    correctIndex: 1,
    whyCorrectIq: "النقطة 5 بسلايد 8 تنص صراحةً: Peri-implant tissue health can exist around implants with reduced bone support.",
    whyWrongIq: [
      "خطأ شائع! بعد نجاح علاج التهاب ما حول الزرعة تستقر اللثة وتصبح صحية رغم انخفاض مستوى العظم.",
      "ممتاز! نفس مبدأ الـ reduced periodontium بالأسنان بعد العلاج الناجح.",
      "لا ينمو PDL حول الزرعات أبداً.",
      "وجود القيح يعني مرض والتهاب نشط وليس صحة."
    ]
  },
  {
    id: "q-p3t1-2",
    page: 3,
    topicId: "p3-t1",
    level: "easy",
    qEn: "What is the average height of healthy peri-implant mucosa?",
    qIq: "شكد معدل ارتفاع الغشاء المخاطي الصحي حول الزرعة (healthy peri-implant mucosa)؟",
    options: [
      "0.5 to 1 mm",
      "1 to 1.5 mm",
      "3 to 4 mm",
      "7 to 9 mm"
    ],
    optionsIq: [
      "من 0.5 إلى 1 ملم",
      "من 1 إلى 1.5 ملم",
      "من 3 إلى 4 ملم",
      "من 7 إلى 9 ملم"
    ],
    correctIndex: 2,
    whyCorrectIq: "سلايد 8 يذكر الرقم بدقة: The healthy peri-implant mucosa averages 3 to 4 mm in height.",
    whyWrongIq: [
      "قصير جداً لا يطابق معدل ارتفاع الغشاء المخاطي حول الزرعة.",
      "أقل بكثير من المعدل النسيجي المذكور.",
      "عاش! الرقم القياسي 3 إلى 4 ملم حفظه مثل اسمك.",
      "هذا الطول مبالغ بيه ويشير غالباً لتضخم أو عمق جيب مرضي."
    ]
  },
  {
    id: "q-p3t1-3",
    page: 3,
    topicId: "p3-t1",
    level: "medium",
    qEn: "How are the coronal and apical portions of healthy peri-implant mucosa facing the implant arranged histologically?",
    qIq: "شوف الترتيب النسيجي للغشاء المخاطي المقابل للزرعة من فوك لي جوه (coronal إلى apical) شلون صاير؟",
    options: [
      "Coronal CT in direct contact and apical sulcular epithelium",
      "Coronal sulcular and thin junctional epithelium with more apical CT in direct contact with the implant surface",
      "Entire height covered only by cementum and Sharpey fibers",
      "Apical bone marrow directly touching the oral cavity"
    ],
    optionsIq: [
      "تاجياً نسيج ضام بتماس مباشر وذروياً ظهارة ميزابية",
      "تاجياً ظهارة ميزابية وظهارة ارتباط رقيقة وذروياً نسيج ضام بتماس مباشر مع سطح الزرعة",
      "الارتفاع كله مغطى بالملاط وألياف شاربي فقط",
      "ذروياً نخاع العظم مفتوح مباشرة على تجويف الفم"
    ],
    correctIndex: 1,
    whyCorrectIq: "الجزء التاجي (coronal) مبطن بـ sulcular epithelium و thin junctional epithelium والجزء الأعمق (apical) يكون فيه الـ CT بتماس مباشر مع سطح الزرعة.",
    whyWrongIq: [
      "الترتيب معكوس! الظهارة تكون بالأعلى (coronal) والنسيج الضام بالأسفل (apical).",
      "صحيح 100%! هذا الترتيب العمودي الدقيق للغشاء المخاطي حول الزرعة.",
      "لا يوجد ملاط ولا ألياف شاربي حول الزرعات.",
      "نخاع العظم مغلف داخل العظم والأنسجة وليس مفتوحاً للفم."
    ]
  },
  {
    id: "q-p3t1-4",
    page: 3,
    topicId: "p3-t1",
    level: "precise",
    qEn: "What contacts the intrabony part of a healthy dental implant histologically according to Slide 9?",
    qIq: "حسب السلايد 9 الجزء المغروز داخل العظم (intrabony part) من الزرعة ويا شنو يلامس تحت المجهر؟",
    options: [
      "Most of it contacts mineralized bone while the remaining portion faces bone marrow or vascular structures or fibrous tissue",
      "100 percent of it is suspended inside periodontal ligament fibers",
      "Most of it faces sulcular epithelium while the apex sits in saliva",
      "Only fibrous tissue covers the entire threaded implant body"
    ],
    optionsIq: [
      "أغلب الجزء يلامس عظم متمعدن والجزء المتبقي يواجه نخاع العظم أو تراكيب وعائية أو نسيج ليفي",
      "100 بالمية منه معلق داخل ألياف الرباط حول السني",
      "معظمه يواجه الظهارة الميزابية والذروة تلامس اللعاب",
      "نسيج ليفي فقط يغلف كل جسم الزرعة المسنن"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 9 نص حرفياً على إن معظم الجزء داخل العظم يلامس mineralized bone والبقية تواجه bone marrow أو vascular structures أو fibrous tissue.",
    whyWrongIq: [
      "دقيق جداً! حتى في الالتحام العظمي الناجح لا يكون التماس 100% عظم صلب بل أغلبه mineralized bone والباقي نخاع وأوعية ونسيج ليفي.",
      "الزرعة لا تملك PDL.",
      "الظهارة موجودة بالأنسجة الرخوة فوق العظم وليس داخل العظم.",
      "تغليف كل الزرعة بنسيج ليفي يعني فشل الالتحام العظمي (fibrointegration)."
    ]
  },
  {
    id: "q-p3t2-1",
    page: 3,
    topicId: "p3-t2",
    level: "easy",
    qEn: "Which two periodontal structures present around natural teeth are completely ABSENT in peri-implant tissues?",
    qIq: "شنو التركيبين الموجودين حول الأسنان الطبيعية ويختفون تماماً بأنسجة ما حول الزرعة؟",
    options: [
      "Cementum and PDL",
      "Sulcular epithelium and connective tissue",
      "Mineralized bone and bone marrow",
      "Keratinized epithelium and blood vessels"
    ],
    optionsIq: [
      "الملاط الجذري والرباط حول السني (Cementum & PDL)",
      "الظهارة الميزابية والنسيج الضام",
      "العظم المتمعدن ونخاع العظم",
      "الظهارة المتقرنة والأوعية الدموية"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 10 نقطة (a): the peri-implant tissues do not have cementum and PDL.",
    whyWrongIq: [
      "عاش! غياب الـ cementum والـ PDL أهم فرق تشريحي.",
      "الظهارة الميزابية والنسيج الضام موجودان حول الزرعة.",
      "العظم المتمعدن ونخاع العظم موجودان حول الزرعة.",
      "الظهارة المتقرنة والأوعية الدموية موجودة لكن التروية أقل."
    ]
  },
  {
    id: "q-p3t2-2",
    page: 3,
    topicId: "p3-t2",
    level: "medium",
    qEn: "How does the connective tissue fiber orientation around a dental implant differ from that of a natural tooth?",
    qIq: "شلون يختلف وضع ألياف النسيج الضام (CT zone) حول الزرعة عن السن الطبيعي حسب سلايد 10؟",
    options: [
      "In the CT zone there are no inserting fibers into the implant surface",
      "Collagen fibers penetrate deeply into titanium micro-pores perpendicularly",
      "Fibers form a dense mineralized cementum layer around the abutment",
      "Connective tissue is completely absent around all dental implants"
    ],
    optionsIq: [
      "بمنطقة النسيج الضام لا توجد ألياف منغرزة (no inserting fibers) داخل سطح الزرعة",
      "ألياف الكولاجين تنغرز عمودياً بعمق داخل مسام التيتانيوم",
      "الألياف تكون طبقة ملاط متمعدن كثيف حول الدعامة",
      "النسيج الضام منعدم تماماً حول جميع الزرعات السنية"
    ],
    correctIndex: 0,
    whyCorrectIq: "نقطة (c) بسلايد 10 توضح: in the CT zone there are no inserting fibers into the implant surface بل تمشي بموازاة السطح.",
    whyWrongIq: [
      "ممتاز! عدم انغراز الألياف هو السبب في سهولة نفوذ المسبار وسرعة نزول الالتهاب.",
      "الانغراز العمودي يخص ألياف شاربي في ملاط السن الطبيعي فقط.",
      "لا يتكون ملاط حول الدعامات التيتانية.",
      "النسيج الضام موجود لكنه لا ينغرز بالسطح."
    ]
  },
  {
    id: "q-p3t2-3",
    page: 3,
    topicId: "p3-t2",
    level: "medium",
    qEn: "Compare the epithelium length and vascularity of healthy peri-implant tissues to the natural periodontium.",
    qIq: "قارن طول الظهارة (epithelium) والتروية الدموية (vascularity) حول الزرعة مقارنة بالسن الطبيعي؟",
    options: [
      "Peri-implant epithelium is often longer and tissues are less vascularized",
      "Peri-implant epithelium is shorter and tissues are more vascularized",
      "Both epithelium length and vascular supply are identical to teeth",
      "Peri-implant mucosa has no epithelium and double the blood vessels"
    ],
    optionsIq: [
      "ظهارة الزرعة غالباً أطول والأنسجة أقل تروية دموية (less vascularized)",
      "ظهارة الزرعة أقصر والأنسجة أكثر تروية دموية",
      "طول الظهارة والتروية الدموية متطابقان تماماً مع الأسنان",
      "غشاء الزرعة يخلو من الظهارة وله ضعف الأوعية الدموية"
    ],
    correctIndex: 0,
    whyCorrectIq: "نقطتي (b) و (d) بسلايد 10 تنصان على إن الـ peri-implant epithelium أطول والأنسجة أقل تروية دموية.",
    whyWrongIq: [
      "بطل! أطول ظهارة وأقل تروية دموية.",
      "العكس تماماً! الظهارة أطول والتروية أقل.",
      "يوجد فرق واضح في الطول والتروية بسبب غياب الـ PDL.",
      "لا يوجد نسيج رخو يلتئم حول زرعة بدون ظهارة."
    ]
  },
  {
    id: "q-p3t2-4",
    page: 3,
    topicId: "p3-t2",
    level: "clinical",
    qEn: "Clinically why do peri-implant tissues have lower mechanical resistance to probing and weaker vascular defense than natural teeth?",
    qIq: "سريرياً بالعيادة ليش مقاومة اللثة للمسبار ودفاعاتها الوعائية حول الزرعة أضعف من السن الطبيعي؟",
    options: [
      "Because there are no inserting fibers into the implant surface and the tissue is less vascularized",
      "Because titanium actively dissolves healthy gingival capillaries",
      "Because peri-implant mucosa is only 0.5 mm high",
      "Because cementum overgrows the junctional epithelium"
    ],
    optionsIq: [
      "لأنه ماكو ألياف منغرزة بسطح الزرعة والأنسجة ترويتها الدموية أقل",
      "لأن معدن التيتانيوم يذيب الشعيرات الدموية السليمة",
      "لأن ارتفاع الغشاء المخاطي حول الزرعة لا يتجاوز 0.5 ملم",
      "لأن الملاط ينمو فوك ظهارة الارتباط"
    ],
    correctIndex: 0,
    whyCorrectIq: "الجمع بين غياب الـ inserting fibers وغياب أوعية الـ PDL (less vascularized) يقلل مقاومة المسبار ويضعف الاستجابة الوعائية الدفاعية.",
    whyWrongIq: [
      "عاش! ربطت المعلومة النسيجية بالسلايد 10 بالتطبيق السريري.",
      "التيتانيوم متوافق حيوياً ولا يذيب الأوعية.",
      "متوسط ارتفاع الغشاء المخاطي 3–4 ملم وليس 0.5 ملم.",
      "لا يوجد ملاط حول الزرعة أصلاً."
    ]
  },

  // ================= PAGE 4 (8 MCQs: p4-t1 & p4-t2) =================
  {
    id: "q-p4t1-1",
    page: 4,
    topicId: "p4-t1",
    level: "medium",
    qEn: "Which set correctly states all four diagnostic requirements for peri-implant health in Slide 11?",
    qIq: "يا مجموعة تذكر الشروط الأربعة الصحيحة لتشخيص صحة ما حول الزرعة حسب سلايد 11؟",
    options: [
      "Absence of inflammation and absence of BOP or suppuration and no PD increase vs prior exams and no bone loss beyond initial remodeling",
      "PD below 2 mm and absence of keratinized tissue and radiographic bone gain and zero plaque",
      "Mild bleeding on probing and slight swelling and 3 mm bone loss and no pain",
      "Presence of cementum and PDL and normal occlusal contact and absence of pain"
    ],
    optionsIq: [
      "غياب علامات الالتهاب وغياب BOP/القيح وعدم زيادة PD عن السابق وعدم فقدان عظم بعد إعادة التشكيل الأولية",
      "عمق جيب أقل من 2 ملم وغياب اللثة المتقرنة وبناء عظم جديد وصفر بلاك",
      "نزيف خفيف عند الفحص وتورم بسيط وفقدان 3 ملم عظم وغياب الألم",
      "وجود الملاط والرباط وتماس إطباقي طبيعي وغياب الألم"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 11 يحدد هاي المتطلبات الأربعة بدقة لتشخيص الـ peri-implant health.",
    whyWrongIq: [
      "صحيح 100%! كل نقطة من الأربعة أساسية بالتشخيص.",
      "لا يُشترط PD أقل من 2 ملم ولا غياب اللثة المتقرنة.",
      "وجود النزيف والتورم و3 ملم فقدان عظم يعني مرضاً وليس صحة.",
      "الملاط والرباط لا يوجدان حول الزرعات."
    ]
  },
  {
    id: "q-p4t1-2",
    page: 4,
    topicId: "p4-t1",
    level: "hard",
    qEn: "Why does the diagnostic definition of peri-implant health specify bone loss beyond 'initial bone remodeling'?",
    qIq: "ليش تعريف تشخيص الصحة يكول غياب فقدان العظم (اللي يتجاوز الـ initial bone remodeling) مو صفر تغير بالعظم؟",
    options: [
      "Because minor crestal bone remodeling occurs physiologically after implant placement and does not indicate active disease if stable",
      "Because all implants must lose at least 5 mm of bone every year",
      "Because radiographs cannot show bone levels around titanium implants",
      "Because bone remodeling only happens when suppuration is present"
    ],
    optionsIq: [
      "لأن إعادة التشكيل الأولية البسيطة بالعظم الحافي تحدث طبيعياً بعد الزرع ولا تعني مرضاً إذا استقرت",
      "لأن كل الزرعات لازم تفقد 5 ملم عظم كل سنة إجبارياً",
      "لأن الأشعة ما تكدر تظهر مستوى العظم حول الزرعات",
      "لأن إعادة تشكيل العظم تصير فقط من يطلع قيح"
    ],
    correctIndex: 0,
    whyCorrectIq: "بعد وضع الزرعة وتحميلها يصير تأقلم عظمي أولي فسلجي (initial bone remodeling)؛ المرض يتشخص فقط إذا استمر الفقدان العظمي وتجاوز هذا المستوى.",
    whyWrongIq: [
      "ممتاز! تفهمت الفرق بين الـ initial remodeling الفسلجي والـ bone loss المرضي.",
      "خسارة 5 ملم سنوياً هي تدمير وفشل سريع وليس طبيعياً.",
      "الأشعة تظهر العظم الحافي حول الزرعات بوضوح ممتاز.",
      "وجود القيح يدل على عدوى والتهاب وليس إعادة تشكيل فسلجية."
    ]
  },
  {
    id: "q-p4t1-3",
    page: 4,
    topicId: "p4-t1",
    level: "precise",
    qEn: "In the histomorphometric diagram of Slide 12 what do the abbreviations IS and fBic represent?",
    qIq: "بمخطط القياسات النسيجية بسلايد 12 إلى ماذا ترمز المختصرات IS و fBic؟",
    options: [
      "Implant Shoulder and First Bone-to-Implant Contact",
      "Interdental Sulcus and Fibrous Bone Interface Collar",
      "Internal Screw and Functional Biological Implant Crown",
      "Infected Soft-tissue and Final Bone Crest"
    ],
    optionsIq: [
      "كتف الزرعة (Implant Shoulder) وأول نقطة تماس بين العظم والزرعة (First Bone-to-Implant Contact)",
      "الميزاب بين السني وطوق الواجهة العظمية الليفية",
      "البرغي الداخلي والتاج الوظيفي الحيوي",
      "النسيج الرخو المصاب وقمة العظم النهائية"
    ],
    correctIndex: 0,
    whyCorrectIq: "في الشريحة 12 يظهر المخطط النسيجي المرجع الأعلى IS (Implant Shoulder) و BC (Bone Crest) و fBic (First Bone-to-Implant Contact) و %BL و %BIC.",
    whyWrongIq: [
      "دقيق! هذا المصطلح مرجعي في أبحاث قياس العظم حول الزرعات.",
      "تفسير غير صحيح للمختصرات.",
      "غير صحيح.",
      "غير صحيح."
    ]
  },
  {
    id: "q-p4t1-4",
    page: 4,
    topicId: "p4-t1",
    level: "clinical",
    qEn: "A patient returns 2 years after implant loading with no erythema and no BOP and stable PD of 3 mm and bone level unchanged from the 1-year baseline radiograph taken after initial remodeling. What is the diagnosis?",
    qIq: "مراجع رجع بعد سنتين من تركيب التاج ما عنده لا احمرار ولا BOP وعمق الفحص 3 ملم ثابت ومستوى العظم بالأشعة مطابق لصورة السنة الأولى بعد الـ initial remodeling. شنو تشخيصك؟",
    options: [
      "Peri-implant health",
      "Peri-implant mucositis",
      "Early peri-implantitis",
      "Latent suppurative lesion"
    ],
    optionsIq: [
      "صحة ما حول الزرعة (Peri-implant health)",
      "التهاب الغشاء المخاطي حول الزرعة",
      "التهاب ما حول الزرعة المبكر",
      "آفة قيحية كامنة"
    ],
    correctIndex: 0,
    whyCorrectIq: "تحققت الشروط الأربعة كاملة: غياب الالتهاب + غياب BOP/القيح + ثبات الـ PD + غياب فقدان عظمي بعد الـ initial remodeling.",
    whyWrongIq: [
      "بطل! حالة صحة نموذجية ومستقرة.",
      "الـ Mucositis يشترط وجود التهاب و BOP.",
      "الـ Peri-implantitis يشترط التهاب مع زيادة PD وفقدان عظم إضافي.",
      "لا يوجد قيح ولا التهاب في المعطيات."
    ]
  },
  {
    id: "q-p4t2-1",
    page: 4,
    topicId: "p4-t2",
    level: "easy",
    qEn: "Which three factors determine the frequency of supportive maintenance visits for dental implants?",
    qIq: "على أي ثلاث عوامل نعتمد لتحديد تكرار زيارات الصيانة الدورية للزرعة حسب سلايد 13؟",
    options: [
      "Patient risk indicators and homecare compliance and prosthetic design",
      "Patient age and tooth shade and clinic wall color",
      "Implant length only and cement color and anesthesia type",
      "Radiation dose only and extraction forceps type and suture gauge"
    ],
    optionsIq: [
      "مؤشرات الخطر عند المريض والالتزام بالعناية المنزلية وتصميم التركيبة التعويضية",
      "عمر المريض ولون الأسنان ولون العيادة",
      "طول الزرعة فقط ولون الإسمنت ونوع التخدير",
      "جرعة الأشعة فقط ونوع الكلابة وحجم الخيط"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 13 يعدد الثلاثة نصاً: (a) patient risk indicators (health status & smoking) و (b) homecare compliance (brushing & flossing) و (c) prosthetic design.",
    whyWrongIq: [
      "عاش دكتور! ثلاث عوامل أساسية تحكم جدول المتابعة.",
      "عوامل شكلية لا تحدد فترة الصيانة.",
      "ليست عوامل تحديد جدول الصيانة المذكورة.",
      "لا علاقة لها بجدول زيارات الصيانة."
    ]
  },
  {
    id: "q-p4t2-2",
    page: 4,
    topicId: "p4-t2",
    level: "easy",
    qEn: "What visit interval is generally preferred for supportive peri-implant maintenance care?",
    qIq: "ما هي الفترة الزمنية المفضلة عموماً بين زيارات الصيانة الدورية للزرعات؟",
    options: [
      "Every 5 years",
      "A 6-month visit interval or shorter",
      "Every 24 months or longer",
      "Only once after 10 years"
    ],
    optionsIq: [
      "كل 5 سنوات مرة",
      "كل 6 أشهر أو أقصر (6-month visit interval or shorter)",
      "كل 24 شهراً أو أطول",
      "مرة واحدة فقط بعد 10 سنوات"
    ],
    correctIndex: 1,
    whyCorrectIq: "سلايد 13 ينص: Generally a 6-month visit interval or shorter is preferred.",
    whyWrongIq: [
      "مدة طويلة جداً تسمح بتفاقم الأمراض الصامتة.",
      "ممتاز! كل 6 أشهر أو أقصر حسب خطورة المريض.",
      "فترة متباعدة جداً وغير آمنة للزرعات.",
      "غير مقبول سريرياً."
    ]
  },
  {
    id: "q-p4t2-3",
    page: 4,
    topicId: "p4-t2",
    level: "precise",
    qEn: "Which procedure at maintenance visits is described as MANDATORY in Slide 13?",
    qIq: "يا إجراء بزيارات الصيانة وصفته المحاضرة بأنه إلزامي (mandatory) في سلايد 13؟",
    options: [
      "Routine CBCT imaging at every single appointment",
      "Mechanical instrumentation of implant sites to remove biofilm",
      "Routine systemic antibiotics for every healthy implant",
      "Surgical flap elevation every 6 months"
    ],
    optionsIq: [
      "أخذ أشعة مقطعية CBCT بكل زيارة بدون استثناء",
      "التنظيف الميكانيكي لمواقع الزرعة لإزالة البيوفيلم (Mechanical instrumentation)",
      "إعطاء مضادات حيوية جهازية لكل زرعة صحية",
      "رفع شريحة جراحية كل 6 أشهر"
    ],
    correctIndex: 1,
    whyCorrectIq: "النقطة الأخيرة بسلايد 13 تنص: Mechanical instrumentation of implant sites to remove biofilm is mandatory بينما الأشعة تكون if warranted.",
    whyWrongIq: [
      "الأشعة تؤخذ فقط عند الحاجة (if warranted) وليس بشكل روتيني بكل زيارة.",
      "دقيق! كلمة mandatory ارتبطت بإزالة البيوفيلم ميكانيكياً.",
      "المضادات الجهازية لا تُعطى روتينياً في صيانة الزرعات السليمة.",
      "الجراحة ليست إجراء صيانة روتيني."
    ]
  },
  {
    id: "q-p4t2-4",
    page: 4,
    topicId: "p4-t2",
    level: "application",
    qEn: "A heavy smoker with poor flossing compliance and a bulky bridge design around four implants asks if he can visit once every two years. What should you advise?",
    qIq: "مراجع يدخن هواي وما يلتزم بالخيط وتصميم الجسر على زرعاته الأربع صعب بالتنظيف وسألك إذا يكدر يجي للمراجعة كل سنتين مرة. شتجاوبه؟",
    options: [
      "He needs frequent maintenance visits of 6 months or shorter because smoking and compliance and prosthetic design raise risk",
      "Once every two years is fine if he uses mouthwash alone",
      "Radiographic examination replaces all brushing and flossing",
      "Implants cannot develop biofilm because titanium is sterile"
    ],
    optionsIq: [
      "يحتاج زيارات صيانة كل 6 أشهر أو أقصر لأن التدخين وضعف الالتزام وتصميم التركيبة ترفع الخطورة",
      "مرة كل سنتين كافية إذا استخدم غسول فم فقط",
      "أخذ الأشعة يغني عن التفريش واستخدام الخيط تماماً",
      "الزرعات ما يتجمع عليها بيوفيلم لأن التيتانيوم معقم"
    ],
    correctIndex: 0,
    whyCorrectIq: "العوامل الثلاثة بسلايد 13 (المخاطر مثل التدخين والالتزام بالمنزل وتصميم التركيبة) كلها سيئة عند هذا المريض لذلك يحتاج متابعة كل 6 أشهر أو أقصر (مثل كل 3–4 أشهر).",
    whyWrongIq: [
      "تطبيق سريري ممتاز لقاعدة سلايد 13!",
      "الغسول وحده لا يزيل البيوفيلم الناضج ولا يغني عن المراجعة.",
      "الأشعة أداة تشخيصية وليست وسيلة تنظيف.",
      "البيوفيلم يتكون على التيتانيوم كما يتكون على الميناء تماماً."
    ]
  },

  // ================= PAGE 5 (8 MCQs: p5-t1 & p5-t2) =================
  {
    id: "q-p5t1-1",
    page: 5,
    topicId: "p5-t1",
    level: "easy",
    qEn: "What is the main etiological factor and reversibility status of peri-implant mucositis?",
    qIq: "ما هو المسبب الرئيسي لالتهاب الغشاء المخاطي حول الزرعة وهل هو مرض قابل للشفاء؟",
    options: [
      "Plaque accumulation and it is irreversible",
      "Plaque accumulation and it can be reversed by eliminating plaque",
      "Occlusal overload and it always causes bone loss",
      "Titanium corrosion and it requires implant extraction"
    ],
    optionsIq: [
      "تراكم البلاك وهو مرض غير قابل للشفاء",
      "تراكم البلاك ويمكن عكسه والشفاء منه بإزالة البلاك",
      "الحمل الإطباقي الزائد ويسبب ذوبان عظم دائماً",
      "تآكل التيتانيوم ويتطلب قلع الزرعة"
    ],
    correctIndex: 1,
    whyCorrectIq: "سلايد 14 و 15: المسبب الأساسي هو plaque accumulation ويمكن عكسه (reversed) بإجراءات إزالة البلاك.",
    whyWrongIq: [
      "الـ Mucositis قابل للعكس والشفاء وليس دائماً.",
      "ممتاز! البلاك هو المسبب الرئيسي والمرض reversible.",
      "الحمل الإطباقي ليس المسبب الرئيسي للـ mucositis.",
      "لا يتطلب قلع الزرعة بل يتعالج ببساطة بإزالة البلاك."
    ]
  },
  {
    id: "q-p5t1-2",
    page: 5,
    topicId: "p5-t1",
    level: "easy",
    qEn: "What is the MAIN clinical characteristic of peri-implant mucositis?",
    qIq: "ما هي الصفة السريرية الرئيسية والأهم لالتهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)؟",
    options: [
      "Bleeding on gentle probing",
      "Severe radiographic vertical bone cratering",
      "Tooth mobility of grade 3",
      "Absence of gingival erythema"
    ],
    optionsIq: [
      "النزيف عند الفحص اللطيف بالمسبار (Bleeding on gentle probing)",
      "حفر ذوبان عظمي عمودية شديدة بالأشعة",
      "حركة بالزرعة من الدرجة الثالثة",
      "غياب احمرار اللثة"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 14 نقطة 1: The main clinical characteristic of peri-implant mucositis is bleeding on gentle probing. وقد يرافقه احمرار أو تورم أو قيح.",
    whyWrongIq: [
      "صحيح 100%! النزيف عند الفحص اللطيف هو العلامة المفتاحية.",
      "ذوبان العظم يخص الـ peri-implantitis وليس الـ mucositis.",
      "حركة الزرعة تعني فشل الالتحام العظمي الكامل.",
      "بالعكس الاحمرار (erythema) قد يكون موجوداً وليس غائباً."
    ]
  },
  {
    id: "q-p5t1-3",
    page: 5,
    topicId: "p5-t1",
    level: "hard",
    qEn: "Why is an increase in probing depth (PD) often observed in peri-implant mucositis even though crestal bone is intact?",
    qIq: "ليش نشوف أحياناً زيادة بعمق الجيب (PD) بحالة الـ peri-implant mucositis رغم إن العظم بعده سليم؟",
    options: [
      "Due to soft-tissue swelling and a decrease in probing resistance",
      "Because bone spontaneously drops 4 mm overnight",
      "Because the implant fixture unscrews upward during probing",
      "Due to periodontal ligament widening around the abutment"
    ],
    optionsIq: [
      "بسبب التورم والانتفاخ وانخفاض مقاومة الأنسجة لنفوذ المسبار (swelling & decrease in probing resistance)",
      "لأن العظم ينزل 4 ملم فجأة بليلة وحدة",
      "لأن جسم الزرعة ينفتح للأعلى أثناء الفحص",
      "بسبب توسع الرباط حول السني حول الدعامة"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 14 نقطة 2 يفسر زيادة الـ PD بسببين حرفياً: (a) swelling و (b) decrease in probing resistance.",
    whyWrongIq: [
      "بطل! هاي نقطتين مهمات جداً لفهم ميكانيكية زيادة الـ PD بدون ذوبان عظم.",
      "العظم سليم ولا يذوب في الـ mucositis.",
      "تفسير غير منطقي علمياً.",
      "لا يوجد رباط حول سني حول الزرعة."
    ]
  },
  {
    id: "q-p5t1-4",
    page: 5,
    topicId: "p5-t1",
    level: "precise",
    qEn: "How long may clinical signs of inflammation take to resolve after reinstituting plaque/biofilm control in peri-implant mucositis?",
    qIq: "شكد ممكن تطول مدة اختفاء علامات الالتهاب السريرية بالـ peri-implant mucositis بعد ما نرجع نسيطر عالبلاك والبيوفيلم؟",
    options: [
      "Less than 24 hours",
      "Exactly 3 days",
      "More than 3 weeks",
      "More than 12 months"
    ],
    optionsIq: [
      "أقل من 24 ساعة",
      "3 أيام بالضبط",
      "أكثر من 3 أسابيع (More than 3 weeks)",
      "أكثر من 12 شهراً"
    ],
    correctIndex: 2,
    whyCorrectIq: "سلايد 15 نقطة 3 ينص حرفياً: Resolution of the clinical signs of inflammation may take more than 3 weeks following reinstitution of plaque/biofilm control.",
    whyWrongIq: [
      "الشفاء النسيجي والسريري يحتاج أسابيع وليس ساعات.",
      "الرقم بالمحاضرة هو 3 أسابيع وليس 3 أيام انتبه!",
      "دقيق! أكثر من 3 أسابيع حفظها ولا تخربط ويا 3 أيام أو 3 ملم.",
      "الـ mucositis يستجيب خلال أسابيع من ضبط البلاك وليس سنة."
    ]
  },
  {
    id: "q-p5t2-1",
    page: 5,
    topicId: "p5-t2",
    level: "medium",
    qEn: "Which environmental and patient-specific factors are listed in Slide 15 as modifying risk indicators for peri-implant mucositis?",
    qIq: "ما هي عوامل الخطر البيئية والخاصة بالمريض المذكورة بسلايد 15 التي تعدّل شدة الـ peri-implant mucositis؟",
    options: [
      "Host response variation and smoking and diabetes mellitus and radiation therapy",
      "Toothpaste flavor and fluoridated water and cold drinks",
      "Implant thread pitch and occlusal cusp inclination only",
      "Vitamin C excess and high salivary calcium only"
    ],
    optionsIq: [
      "تفاوت استجابة المضيف والتدخين وداء السكري والعلاج الإشعاعي",
      "نكهة المعجون والماء المفلور والمشروبات الباردة",
      "مسافة خيوط الزرعة وميلان الحدبات فقط",
      "زيادة فيتامين C وارتفاع كالسيوم اللعاب فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 15 نقطة 5 يذكر الأربعة نصاً: اختلاف الـ host response و smoking و diabetes mellitus و radiation therapy.",
    whyWrongIq: [
      "ممتاز! لاحظ إن التدخين والسكري والإشعاع مذكورة بوضوح هنا.",
      "غير مذكورة كعوامل خطر.",
      "عوامل تصميمية وتشريحية وليست عوامل خطر مرضية للـ mucositis.",
      "غير مذكورة في المحاضرة."
    ]
  },
  {
    id: "q-p5t2-2",
    page: 5,
    topicId: "p5-t2",
    level: "medium",
    qEn: "Histologically what cells and structures dominate the inflammatory infiltrate in peri-implant mucositis?",
    qIq: "تحت المجهر بالـ peri-implant mucositis شنو المكونات اللي تملأ الارتشاح الالتهابي حسب سلايد 16؟",
    options: [
      "Rich vascular structures and plasma cells and lymphocytes",
      "Purely osteoclasts and odontoblasts and ameloblasts",
      "Heavy calcified cementicles and necrotic bone sequestra",
      "Only red blood cells without any immune cells"
    ],
    optionsIq: [
      "تراكيب وعائية غنية وخلايا بلازما وخلايا لمفاوية",
      "ناقضات عظم وأرومات عاج وأرومات ميناء فقط",
      "تكلسات ملاطية وشظايا عظم نخرية",
      "كريات دم حمراء فقط بدون خلايا مناعية"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 16 نقطة 6: ارتشاح غني بـ (a) vascular structures و (b) plasma cells و (c) lymphocytes.",
    whyWrongIq: [
      "صحيح 100%! أوعية دموية + خلايا بلازما + لمفاويات.",
      "أرومات العاج والميناء تخص الأسنان أثناء التكوين ولا علاقة لها.",
      "لا يوجد نخر عظمي في الـ mucositis.",
      "الالتهاب يحتوي بالأساس على خلايا مناعية."
    ]
  },
  {
    id: "q-p5t2-3",
    page: 5,
    topicId: "p5-t2",
    level: "hard",
    qEn: "Where is the inflammatory infiltrate located anatomically in peri-implant mucositis?",
    qIq: "وين يتوقف حدود الارتشاح الالتهابي نسيجياً في حالة الـ peri-implant mucositis؟",
    options: [
      "Lateral to the junctional/pocket epithelium and it does NOT extend apical into the supracrestal connective tissue zone",
      "Deep inside the apical bone marrow spaces around the implant tip",
      "Extending apical of the junctional epithelium directly onto the bone crest",
      "Inside the abutment screw channel only"
    ],
    optionsIq: [
      "جانبياً بجانب ظهارة الارتباط/الجيب ولا يمتد ذروياً إلى منطقة النسيج الضام فوق العظم (supracrestal CT)",
      "عميقاً داخل فراغات نخاع العظم حول قمة الزرعة",
      "يمتد ذروياً بعد ظهارة الارتباط مباشرة نحو قمة العظم",
      "داخل قناة برغي الدعامة فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 16 يؤكد: الآفة محصورة lateral to the junctional/pocket epithelium ولا تمتد apical إلى الـ supracrestal connective tissue zone.",
    whyWrongIq: [
      "ممتاز جداً! هذا هو الفارق النسيجي الفاصل اللي يمنع وصول الضرر للعظم.",
      "الامتداد لنخاع العظم لا يحدث بالـ mucositis.",
      "الامتداد ذروياً بعد الـ junctional epithelium يحدث فقط في الـ peri-implantitis.",
      "قناة البرغي مساحة ميكانيكية وليست نسيجاً حياً."
    ]
  },
  {
    id: "q-p5t2-4",
    page: 5,
    topicId: "p5-t2",
    level: "clinical",
    qEn: "Two weeks after professional plaque removal and oral hygiene instruction for peri-implant mucositis a patient still shows mild marginal erythema. Based on Slide 15 what is the best decision?",
    qIq: "بعد أسبوعين فقط من تنظيف البلاك وتعليم المريض التفريش لسه اكو احمرار خفيف بحافة اللثة. حسب سلايد 15 شنو القرار الأصح؟",
    options: [
      "Continue plaque control and re-evaluate because clinical resolution may take more than 3 weeks",
      "Immediately perform resective bone surgery",
      "Extract the dental implant due to irreversible failure",
      "Ignore oral hygiene and prescribe high-dose radiation"
    ],
    optionsIq: [
      "الاستمرار بضبط البلاك وإعادة التقييم لأن اختفاء الالتهاب قد يستغرق أكثر من 3 أسابيع",
      "إجراء جراحة عظمية استئصالية فوراً",
      "قلع الزرعة بسبب فشل لا رجعة فيه",
      "إهمال النظافة ووصف علاج إشعاعي"
    ],
    correctIndex: 0,
    whyCorrectIq: "الأسبوعين أقل من مدة الشفاء المذكورة (more than 3 weeks) لذلك نكمل السيطرة عالبلاك وننتظر استكمال الاستجابة.",
    whyWrongIq: [
      "قرار سريري حكيم ومطابق تماماً لمعلومة الـ 3 أسابيع!",
      "الجراحة الاستئصالية لالتهاب ما حول الزرعة وليس لـ mucositis يتعافى.",
      "الـ Mucositis مرض قابل للعكس تماماً.",
      "العلاج الإشعاعي نفسه عامل خطر يزيد الالتهاب وليس علاجاً."
    ]
  },

  // ================= PAGE 6 (8 MCQs: p6-t1 & p6-t2) =================
  {
    id: "q-p6t1-1",
    page: 6,
    topicId: "p6-t1",
    level: "medium",
    qEn: "Which triad accurately summarizes the diagnostic requirements for peri-implant mucositis in Slide 17?",
    qIq: "ما هي الشروط التشخيصية الثلاثة المطلوبة لتشخيص الـ peri-implant mucositis حسب سلايد 17؟",
    options: [
      "Visual signs of inflammation + bleeding/suppuration on gentle probing with or without increased PD + absence of bone loss beyond initial remodeling",
      "Absence of inflammation + PD >= 6 mm + bone loss >= 3 mm",
      "Visual inflammation + mandatory PD increase of 4 mm + vertical bone defect",
      "Suppuration only + absence of bleeding + severe implant mobility"
    ],
    optionsIq: [
      "علامات التهاب بصرية + نزيف/قيح مع أو بدون زيادة الـ PD + غياب فقدان العظم بعد إعادة التشكيل الأولية",
      "غياب الالتهاب + عمق جيب 6 ملم فأكثر + ذوبان عظم 3 ملم فأكثر",
      "التهاب بصري + زيادة إجبارية 4 ملم بالـ PD + حفرة عظمية عمودية",
      "قيح فقط + غياب النزيف + حركة شديدة بالزرعة"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 17 يحدد الثلاثة بدقة: visual signs (erythema & swelling) + bleeding/suppuration (with or without increased PD) + absence of bone loss beyond initial remodeling.",
    whyWrongIq: [
      "عاش! لقطت كل تفاصيل شروط تشخيص الـ Mucositis.",
      "الـ 6 ملم والـ 3 ملم تخص تشخيص الـ Peri-implantitis وليس الـ Mucositis.",
      "لا يشترط زيادة بالـ PD ولا يوجد ذوبان عظمي.",
      "الحركة تعني فشل الالتحام العظمي."
    ]
  },
  {
    id: "q-p6t1-2",
    page: 6,
    topicId: "p6-t1",
    level: "precise",
    qEn: "Is an increase in probing depth compared to previous examinations mandatory to diagnose peri-implant mucositis?",
    qIq: "هل لازم يصير زيادة بعمق الجيب (increased PD) مقارنة بالفحوصات السابقة حتى نشخص الـ peri-implant mucositis؟",
    options: [
      "Yes probing depth must always increase by at least 3 mm",
      "No bleeding/suppuration can occur with or without increased probing depth",
      "Yes probing depth must double before mucositis is diagnosed",
      "No because probing is contraindicated in mucositis"
    ],
    optionsIq: [
      "نعم لازم يزيد عمق الجيب 3 ملم على الأقل دائماً",
      "لا النزيف أو القيح ممكن يصير مع أو بدون زيادة بعمق الجيب (with or without increased PD)",
      "نعم لازم يتضاعف عمق الجيب قبل التشخيص",
      "لا لأن الفحص بالمسبار ممنوع بالـ mucositis"
    ],
    correctIndex: 1,
    whyCorrectIq: "العبارة الحرفية في سلايد 17 هي: Presence of bleeding and/or suppuration on gentle probing WITH OR WITHOUT increased probing depth.",
    whyWrongIq: [
      "خطأ! الـ PD قد يزيد بسبب التورم أو يبقى كما هو.",
      "دقيق جداً! عبارة with or without تنحل بيها أصعب الأسئلة.",
      "لا يشترط تضاعف العمق.",
      "الفحص اللطيف بالمسبار أساسي لكشف الـ BOP."
    ]
  },
  {
    id: "q-p6t1-3",
    page: 6,
    topicId: "p6-t1",
    level: "clinical",
    qEn: "An implant shows erythematous swollen mucosa and pinpoint bleeding on gentle probing while PD remained 3 mm and the radiograph shows zero bone loss beyond initial remodeling. What is the diagnosis?",
    qIq: "زرعة عندها لثة حمرة ومنتفخة ونقطة نزيف عند الفحص اللطيف بس الـ PD بقى 3 ملم والأشعة تبين عدم وجود فقدان عظمي يتجاوز الـ initial remodeling. شنو التشخيص؟",
    options: [
      "Peri-implant health",
      "Peri-implant mucositis",
      "Peri-implantitis",
      "Iatrogenic bone compression necrosis"
    ],
    optionsIq: [
      "صحة ما حول الزرعة",
      "التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)",
      "التهاب ما حول الزرعة",
      "نخر ضغط العظم العلاجي"
    ],
    correctIndex: 1,
    whyCorrectIq: "وجود التهاب بصري ونزيف مع بقاء العظم سليم يطابق الـ peri-implant mucositis حتى لو لم يزد الـ PD.",
    whyWrongIq: [
      "وجود الاحمرار والتورم والنزيف ينفي الصحة.",
      "ممتاز! تطابقت الشروط الثلاثة لـ mucositis بحذافيرها.",
      "عدم وجود فقدان عظمي ينفي الـ peri-implantitis.",
      "لا توجد أي علامة نخر عظمي هنا."
    ]
  },
  {
    id: "q-p6t1-4",
    page: 6,
    topicId: "p6-t1",
    level: "hard",
    qEn: "Which single finding separates the diagnosis of peri-implant mucositis from peri-implant health when both have zero bone loss beyond initial remodeling?",
    qIq: "شنو الفارق الأساسي بالتشخيص بين الـ peri-implant mucositis والـ peri-implant health لما يكون العظم سليم بالاثنين؟",
    options: [
      "Presence of visual signs of inflammation and bleeding or suppuration on gentle probing",
      "Presence of mineralized bone contact around the implant threads",
      "Presence of a 3 to 4 mm peri-implant mucosal height",
      "Presence of a ceramic crown on a titanium abutment"
    ],
    optionsIq: [
      "وجود علامات التهاب بصرية والنزيف أو القيح عند الفحص اللطيف بالمسبار",
      "وجود تماس عظمي متمعدن حول خيوط الزرعة",
      "وجود ارتفاع 3 إلى 4 ملم للغشاء المخاطي",
      "وجود تاج خزفي على دعامة تيتانيوم"
    ],
    correctIndex: 0,
    whyCorrectIq: "في كلا الحالتين العظم سليم لكن الصحة تخلو من الالتهاب والنزيف بينما الـ mucositis فيه احمرار وتورم ونزيف أو قيح.",
    whyWrongIq: [
      "أحسنت! هذا هو الفارق السريري الدقيق بين الصحة و الـ mucositis.",
      "الالتحام بالعظم موجود في الحالتين.",
      "الارتفاع 3–4 ملم طبيعي بالصحة.",
      "نوع التاج والدعامة ليس معيار التهاب."
    ]
  },
  {
    id: "q-p6t2-1",
    page: 6,
    topicId: "p6-t2",
    level: "easy",
    qEn: "Which tools are recommended for non-surgical mechanical therapy of peri-implant mucositis?",
    qIq: "ما هي الأدوات الموصى بها للعلاج الميكانيكي غير الجراحي لالتهاب الغشاء المخاطي حول الزرعة حسب سلايد 18؟",
    options: [
      "Titanium curettes and ultrasonic curettes with plastic sleeve and power-driven air-polishing devices",
      "Diamond high-speed burs and surgical bone chisels only",
      "Carbon steel periodontal scalers used aggressively on titanium",
      "Root canal rotary NiTi files inside the sulcus"
    ],
    optionsIq: [
      "مجارف التيتانيوم ورؤوس الألتراسونيك ذات الغلاف البلاستيكي وأجهزة التلميع بالهواء (Air-polishing)",
      "بير الماس عالي السرعة وأزاميل العظم الجراحية فقط",
      "قاشطات الفولاذ الكربوني القاسية على التيتانيوم",
      "مبارد القنوات الدوارة داخل الميزاب"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 18 يعددها بالضبط: metal (e.g. titanium) curettes + ultrasonic curettes with plastic sleeve + power-driven air-polishing devices.",
    whyWrongIq: [
      "عاش دكتور! كلها أدوات آمنة على سطح التيتانيوم.",
      "بيرات الماس تجرح وتخرب سطح الزرعة.",
      "الفولاذ الكربوني يخدش سطح التيتانيوم ويزيد تجمع البلاك.",
      "مبارد الجذور لا تستخدم لتنظيف الزرعات."
    ]
  },
  {
    id: "q-p6t2-2",
    page: 6,
    topicId: "p6-t2",
    level: "medium",
    qEn: "Why is a plastic sleeve placed over ultrasonic curette tips when cleaning dental implants?",
    qIq: "ليش نحط غلاف بلاستيكي (plastic sleeve) على رأس الألتراسونيك من ننظف الزرعة السنية؟",
    options: [
      "To safely remove biofilm mechanically while avoiding scratching the titanium implant surface",
      "To heat up the alveolar bone to 60 degrees Celsius",
      "To permanently cement the abutment onto the bone crest",
      "To inject systemic antibiotics directly into bone marrow"
    ],
    optionsIq: [
      "لإزالة البيوفيلم ميكانيكياً بأمان دون خدش وتخريب سطح الزرعة التيتاني",
      "لتسخين العظم السنخي إلى 60 درجة مئوية",
      "لتثبيت الدعامة بالإسمنت على قمة العظم",
      "لحقن مضادات حيوية جهازية داخل نخاع العظم"
    ],
    correctIndex: 0,
    whyCorrectIq: "المعدن العادي للألتراسونيك يخدش التيتانيوم فيصعب تنظيفه لاحقاً لذلك نستخدم plastic sleeve.",
    whyWrongIq: [
      "ممتاز! حماية سطح الزرعة من الخدش هدف أساسي.",
      "تسخين العظم يسبب حرقاً ونخراً عظمياً خطيراً.",
      "تفسير خاطئ تماماً.",
      "رأس الألتراسونيك للتنظيف وليس للحقن."
    ]
  },
  {
    id: "q-p6t2-3",
    page: 6,
    topicId: "p6-t2",
    level: "hard",
    qEn: "What clinical benefit does adding adjunctive therapies (antiseptic or antibiotic or laser or probiotics) provide in treating peri-implant mucositis?",
    qIq: "ما مقدار الفائدة السريرية لإضافة العلاجات المساعدة (مثل المطهرات والمضادات والليزر والبروبايوتك) في علاج الـ peri-implant mucositis؟",
    options: [
      "Provides only minimal clinical improvements in bleeding tendency and pocket reduction",
      "Completely cures the disease even without any mechanical plaque removal",
      "Generates 5 mm of new alveolar bone within 1 week",
      "Eliminates the need for any future maintenance care"
    ],
    optionsIq: [
      "تعطي تحسناً سريرياً طفيفاً جداً فقط (minimal improvements) في تقليل النزيف وتقليص الجيب",
      "تشفي المرض تماماً حتى بدون أي تنظيف ميكانيكي للبلاك",
      "تبني 5 ملم عظم جديد خلال أسبوع واحد",
      "تلغي الحاجة لأي رعاية صيانة مستقبلية"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 18 ينص صراحة: provides only minimal clinical improvements in bleeding tendency and pocket reduction.",
    whyWrongIq: [
      "بطل! الأساس يبقى التنظيف الميكانيكي ونظافة الفم.",
      "بدون إزالة البلاك الميكانيكية لا تشفى الحالة.",
      "المucositis أصلاً لا يعاني من نقص عظم جديد يحتاج 5 ملم بناء.",
      "الصيانة الدورية (Maintenance care) هي الخطوة الثانية الإجبارية في سلايد 18."
    ]
  },
  {
    id: "q-p6t2-4",
    page: 6,
    topicId: "p6-t2",
    level: "application",
    qEn: "After successfully treating peri-implant mucositis with non-surgical mechanical therapy and oral hygiene measures what is Step 2 in Slide 18?",
    qIq: "بعد ما عالجت الـ peri-implant mucositis بالتنظيف غير الجراحي ونظافة الفم شنو الخطوة الثانية الضرورية بسلايد 18؟",
    options: [
      "Maintenance care",
      "Resective implantoplasty surgery",
      "Guided bone regeneration with titanium mesh",
      "Implant removal and ridge augmentation"
    ],
    optionsIq: [
      "العناية والصيانة الدورية (Maintenance care)",
      "جراحة تنعيم سطح الزرعة الاستئصالية",
      "تجدد العظم الموجه بشبكة التيتانيوم",
      "قلع الزرعة وترميم العظم"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 18 يقسم علاج الـ mucositis إلى خطوتين: 1. Non-surgical mechanical therapy + oral hygiene و 2. Maintenance care.",
    whyWrongIq: [
      "صحيح! الصيانة الدورية تمنع عودة تراكم البلاك والالتهاب.",
      "الجراحة الاستئصالية لـ peri-implantitis وليس mucositis.",
      "الترميم العظمي لـ peri-implantitis مع فقدان عظم.",
      "لا نخلع زرعة سليمة العظم."
    ]
  },

  // ================= PAGE 7 (8 MCQs: p7-t1 & p7-t2) =================
  {
    id: "q-p7t1-1",
    page: 7,
    topicId: "p7-t1",
    level: "easy",
    qEn: "Which condition is assumed to precede peri-implantitis according to Slide 19?",
    qIq: "يا حالة يُفترض سريرياً أنها تسبق حدوث التهاب ما حول الزرعة (peri-implantitis) حسب سلايد 19؟",
    options: [
      "Peri-implant mucositis",
      "Acute necrotizing gingivitis",
      "Cemental hyperplasia",
      "Physiological initial bone remodeling"
    ],
    optionsIq: [
      "التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)",
      "التهاب اللثة الناخر الحاد",
      "فرط تنسج الملاط",
      "إعادة التشكيل العظمية الأولية الفسلجية"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 19 يذكر: Peri-implant mucositis is assumed to precede peri-implantitis.",
    whyWrongIq: [
      "ممتاز! الـ Mucositis غير المعالج هو المقدمة للـ Peri-implantitis.",
      "غير مذكور.",
      "لا يوجد ملاط حول الزرعة.",
      "إعادة التشكيل الأولية فسلجية ولا تسبب peri-implantitis."
    ]
  },
  {
    id: "q-p7t1-2",
    page: 7,
    topicId: "p7-t1",
    level: "medium",
    qEn: "Histologically how do peri-implantitis lesions differ from peri-implant mucositis lesions in Slide 20?",
    qIq: "نسيجياً شلون تختلف آفات الـ peri-implantitis عن آفات الـ peri-implant mucositis بسلايد 20؟",
    options: [
      "They extend apical of the junctional/pocket epithelium and are larger with high densities of plasma cells and macrophages and neutrophils",
      "They stay strictly above the gingival margin and contain only lymphocytes",
      "They are smaller in size and never cross the sulcular epithelium",
      "They contain only fibroblasts and healthy mineralized bone"
    ],
    optionsIq: [
      "تمتد ذروياً بعد ظهارة الارتباط/الجيب وحجمها أكبر وبها كثافة عالية من خلايا البلازما والبلعميات والعدلات",
      "تبقى فوق حافة اللثة وتحتوي على لمفاويات فقط",
      "حجمها أصغر ولا تعبر الظهارة الميزابية أبداً",
      "تحتوي على أرومات ليفية وعظم سليم فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 20 يحدد الثلاث خصائص: extend apical of JE + larger than mucositis + large numbers and densities of plasma cells و macrophages و neutrophils.",
    whyWrongIq: [
      "عاش! لقطت كل عناصر المقارنة النسيجية بين المرضين.",
      "هذا الوصف أقرب لحصر الآفة بالـ mucositis وليس peri-implantitis.",
      "الـ Peri-implantitis أكبر وليس أصغر.",
      "هذه مكونات أنسجة سليمة وليست التهاباً مدمراً."
    ]
  },
  {
    id: "q-p7t1-3",
    page: 7,
    topicId: "p7-t1",
    level: "hard",
    qEn: "How does untreated peri-implantitis progress over time compared to periodontitis?",
    qIq: "كيف يتطور الـ peri-implantitis إذا بقي بدون علاج مقارنة بالتهاب النسج الداعمة (periodontitis)؟",
    options: [
      "In a non-linear and accelerating pattern and faster than periodontitis",
      "In a strictly linear and decelerating pattern and slower than periodontitis",
      "Only after 15 years of stable osseointegration and never early",
      "At the exact same slow speed as healthy remodeling"
    ],
    optionsIq: [
      "بنمط غير خطي ومتسارع (non-linear and accelerating) وبسرعة أكبر من الـ periodontitis",
      "بنمط خطي متباطئ وأبطأ من الـ periodontitis",
      "فقط بعد 15 سنة من الالتحام ولا يبدأ مبكراً أبداً",
      "بنفس سرعة إعادة التشكيل الفسلجية البطيئة"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 21: بدايته قد تكون مبكرة (occur early during follow-up) ويتقدم بنمط non-linear and accelerating وأسرع من الـ periodontitis.",
    whyWrongIq: [
      "بطل! غير خطي + متسارع + أسرع من الـ periodontitis.",
      "عكس الحقيقة العلمية تماماً.",
      "المحاضرة تنص إنه قد يحدث مبكراً (may occur early during follow-up).",
      "هو مرض مدمر متسارع وليس فسلجياً."
    ]
  },
  {
    id: "q-p7t1-4",
    page: 7,
    topicId: "p7-t1",
    level: "medium",
    qEn: "Which clinical triad characterizes peri-implantitis sites in Slide 19?",
    qIq: "أي علامات سريرية وشعاعية تظهر بمواقع الـ peri-implantitis حسب سلايد 19؟",
    options: [
      "Bleeding on probing and/or suppuration and increased PD and/or mucosal recession and radiographic bone loss",
      "Absence of bleeding and shorter papillae and stable crestal bone",
      "Pink stippled mucosa and zero plaque and negative palpation",
      "Only tooth hypersensitivity to cold water"
    ],
    optionsIq: [
      "نزيف عند الفحص و/أو قيح وزيادة عمق الجيب و/أو انحسار اللثة وفقدان عظمي بالأشعة",
      "غياب النزيف وقصر الحليمة وثبات العظم الحافي",
      "لثة وردية مرقطة وصفر بلاك وجس سلبي",
      "حساسية السن للماء البارد فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 19 نقطة 1: (a) BOP and/or suppuration و (b) increased PD and/or recession of mucosal margin و (c) radiographic bone loss.",
    whyWrongIq: [
      "ممتاز! الثلاثة مجتمعة تميز الـ peri-implantitis.",
      "هذه علامات الصحة وليس المرض.",
      "هذه صفات اللثة السليمة.",
      "الزرعة ليس لها عصب حي لتتحسس للبرد."
    ]
  },
  {
    id: "q-p7t2-1",
    page: 7,
    topicId: "p7-t2",
    level: "easy",
    qEn: "Which three factors are the MAJOR risk indicators for peri-implantitis in Slide 22?",
    qIq: "ما هي مؤشرات الخطر الرئيسية الثلاثة (Major risk indicators) للـ peri-implantitis بسلايد 22؟",
    options: [
      "History of severe periodontitis and poor plaque control and no regular maintenance care after implant therapy",
      "Smoking and diabetes mellitus and radiation therapy",
      "Titanium particles and occlusal overload and micromotion",
      "Male gender and high fluoride intake and cold climate"
    ],
    optionsIq: [
      "تاريخ التهاب نسج داعمة شديد وضعف السيطرة على البلاك وغياب الصيانة المنتظمة بعد الزراعة",
      "التدخين وداء السكري والعلاج الإشعاعي",
      "جزيئات التيتانيوم والحمل الإطباقي والحركة الدقيقة",
      "الجنس الذكري وتناول الفلورايد والطقس البارد"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 22 يثبت الثلاثة كأقوى المؤشرات: (a) history of severe periodontitis (b) poor plaque control (c) no regular maintenance care.",
    whyWrongIq: [
      "صحيح 100%! الثلاثة ذني أقوى مؤشرات الخطر للـ peri-implantitis.",
      "التدخين والسكري بياناتهم inconclusive بالـ peri-implantitis (وإنما ذكرهم بالـ mucositis).",
      "هذه عوامل دورها remains to be determined بسلايد 23.",
      "غير مذكورة."
    ]
  },
  {
    id: "q-p7t2-2",
    page: 7,
    topicId: "p7-t2",
    level: "precise",
    qEn: "According to Slide 22 how are the data identifying smoking and diabetes as potential risk indicators for peri-implantitis classified?",
    qIq: "حسب سلايد 22 شلون توصف المحاضرة البيانات التي تعتبر التدخين والسكري مؤشرات خطر للـ peri-implantitis؟",
    options: [
      "Absolutely conclusive as the sole cause",
      "Inconclusive",
      "Stronger than history of severe periodontitis",
      "Completely disproven by all studies"
    ],
    optionsIq: [
      "حاسمة تماماً باعتبارهما السبب الوحيد",
      "غير حاسمة (Inconclusive)",
      "أقوى من تاريخ الـ severe periodontitis",
      "مثبت بطلانها نهائياً بكل الدراسات"
    ],
    correctIndex: 1,
    whyCorrectIq: "سلايد 22 ينص حرفياً: Data identifying smoking and diabetes as potential risk indicators for peri-implantitis are inconclusive.",
    whyWrongIq: [
      "عكس النص تماماً.",
      "دقيق جداً! انتبه لكلمة inconclusive في سلايد 22.",
      "الأقوى هي تاريخ الـ periodontitis وضعف البلاك وغياب الصيانة.",
      "غير حاسمة لا تعني بطلانها بل تعني حاجة لمزيد من الإثبات القاطع."
    ]
  },
  {
    id: "q-p7t2-3",
    page: 7,
    topicId: "p7-t2",
    level: "hard",
    qEn: "Which two prosthetic/restorative factors have LIMITED evidence linking them to peri-implantitis in Slide 22?",
    qIq: "شنو العاملين التعويضيين اللي اكو عليهم أدلة محدودة (limited evidence) تربطهم بالـ peri-implantitis بسلايد 22؟",
    options: [
      "Post-restorative submucosal cement and implant positioning that does not facilitate oral hygiene and maintenance",
      "Porcelain shade mismatch and excessive fluoride toothpaste",
      "Keratinized mucosa width and occlusal overload",
      "Bone compression necrosis and biocorrosion"
    ],
    optionsIq: [
      "وجود إسمنت متبقي تحت اللثة بعد التلبيس وتموضع الزرعة بشكل لا يسهل التنظيف والصيانة",
      "اختلاف لون الخزف وكثرة معجون الفلورايد",
      "عرض اللثة المتقرنة والحمل الإطباقي الزائد",
      "نخر ضغط العظم والتآكل الحيوي"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 22 يربط الأدلة المحدودة (limited evidence) بـ submucosal cement و implant positioning غير المسهل للنظافة.",
    whyWrongIq: [
      "ممتاز! ركز بفرق الدرجات: major vs inconclusive vs limited vs remains to be determined.",
      "غير صحيح.",
      "هذه ضمن قائمة remains to be determined بسلايد 23.",
      "هذه أيضاً ضمن قائمة remains to be determined بسلايد 23."
    ]
  },
  {
    id: "q-p7t2-4",
    page: 7,
    topicId: "p7-t2",
    level: "clinical",
    qEn: "An implant loses crestal bone without bacterial plaque inflammation because the clinician placed it too close to the buccal plate with excessive surgical heat. What type of factor is this?",
    qIq: "زرعة خسرت عظم حافي بدون التهاب بكتيري بسبب إن الطبيب حطها بمكان غلط كلش قريب من الصفيحة الشدقية وسوّى رض جراحي حاد. شنو تسمي هذا السبب حسب سلايد 24؟",
    options: [
      "Iatrogenic factors (malpositioning of the implant or surgical trauma)",
      "Plaque-induced peri-implant mucositis",
      "Natural physiological initial bone remodeling",
      "Host-response allergy to oral hygiene"
    ],
    optionsIq: [
      "عوامل علاجية المنشأ (Iatrogenic factors) مثل سوء التموضع أو الرض الجراحي",
      "التهاب غشاء مخاطي مسبب بالبلاك",
      "إعادة تشكيل عظمية أولية طبيعية",
      "حساسية مناعية ضد تنظيف الأسنان"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 24 يذكر أن فقدان العظم قد يحدث أحياناً بسبب iatrogenic factors مثل malpositioning of the implant أو surgical trauma.",
    whyWrongIq: [
      "عاش دكتور! ربطت الحالة السريرية بالسلايد 24 بدقة.",
      "السيناريو ينفي وجود التهاب البلاك والـ mucositis لا يذوب العظم.",
      "سوء التموضع والرض الجراحي أخطاء طبية وليس تأقلم فسلجي.",
      "مصطلح غير علمي."
    ]
  },

  // ================= PAGE 8 (8 MCQs: p8-t1 & p8-t2) =================
  {
    id: "q-p8t1-1",
    page: 8,
    topicId: "p8-t1",
    level: "precise",
    qEn: "In the ABSENCE of previous examination data what probing depth and radiographic bone level thresholds diagnose peri-implantitis?",
    qIq: "إذا ما عندك أي فحوصات أو أشعة قديمة للمريض (Absence of previous examination data) شنو الرقمين اللي تشخص بيهم الـ peri-implantitis بسلايد 26؟",
    options: [
      "PD >= 6 mm and bone levels >= 3 mm apical of the most coronal intraosseous portion plus BOP/suppuration",
      "PD >= 3 mm and bone levels >= 6 mm coronal to the crown margin",
      "PD >= 2 mm and zero bleeding on probing",
      "PD >= 10 mm and bone loss >= 1 mm only"
    ],
    optionsIq: [
      "عمق جيب ≥6 ملم ومستوى عظم ≥3 ملم ذروياً عن أعلى جزء داخل العظم مع نزيف أو قيح",
      "عمق جيب ≥3 ملم ومستوى عظم ≥6 ملم تاجياً عن حافة التاج",
      "عمق جيب ≥2 ملم وصفر نزيف عند الفحص",
      "عمق جيب ≥10 ملم وفقدان عظم ≥1 ملم فقط"
    ],
    correctIndex: 0,
    whyCorrectIq: "معادلة سلايد 26 الشهيرة: BOP/suppuration + PD ≥ 6 mm + bone levels ≥ 3 mm apical of most coronal intraosseous part.",
    whyWrongIq: [
      "بطل! هذا أهم سؤال رقمي بكل المحاضرة!",
      "الرقمين معكوسين! الـ 6 ملم للجيب والـ 3 ملم للعظم وليس العكس.",
      "أقل بكثير من العتبة التشخيصية ولا يوجد نزيف.",
      "أرقام خاطئة."
    ]
  },
  {
    id: "q-p8t1-2",
    page: 8,
    topicId: "p8-t1",
    level: "medium",
    qEn: "When previous examination records ARE available what four criteria diagnose peri-implantitis in Slide 25?",
    qIq: "لما يكون عدنا سجلات وأشعة قديمة للمريض شنو المعايير الأربعة المطلوبة لتشخيص الـ peri-implantitis بسلايد 25؟",
    options: [
      "Visual inflammation + bleeding/suppuration on gentle probing + increased PD vs previous exams + bone loss beyond initial remodeling",
      "Visual health + absence of BOP + stable PD + initial bone remodeling only",
      "PD >= 6 mm only without checking inflammation or bone",
      "Mucosal recession only with zero bleeding and zero bone loss"
    ],
    optionsIq: [
      "علامات التهاب بصرية + نزيف/قيح + زيادة الـ PD مقارنة بالسابق + فقدان عظم بعد الـ initial remodeling",
      "مظهر صحي + غياب النزيف + ثبات الـ PD + إعادة تشكيل أولية فقط",
      "عمق جيب ≥6 ملم فقط دون النظر للالتهاب والعظم",
      "انحسار لثوي فقط مع صفر نزيف وصفر فقدان عظمي"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 25 يجمع العلامات السريرية والمقارنة مع الفحص السابق لإثبات زيادة الجيب وفقدان العظم الإضافي.",
    whyWrongIq: [
      "ممتاز! مع وجود الـ baseline نعتمد على التغير والمقارنة.",
      "هذه شروط الصحة بسلايد 11.",
      "الـ PD ≥6 mm مع ≥3 mm عظم يُستخدم عند غياب السجلات مع وجود BOP/قيح.",
      "الانحسار وحده بدون التهاب وفقدان عظم ليس peri-implantitis."
    ]
  },
  {
    id: "q-p8t1-3",
    page: 8,
    topicId: "p8-t1",
    level: "clinical",
    qEn: "Look at the clinical case in Slide 31 (panels 1a to 1d): a new patient with no old records has two mandibular implants showing vertical bone loss >3 mm on radiographs plus profuse suppuration and bleeding and PD >6 mm. What is your diagnosis?",
    qIq: "مريض جديد بدون فحوصات قديمة اجاك بنفس حالة السلايد 31 (صور 1a–1d): أشعة تبين نزول عظم أكثر من 3 ملم ولثة تنزف وتطلع قيح والمسبار غاص أكثر من 6 ملم. شنو تشخصه؟",
    options: [
      "Peri-implantitis",
      "Peri-implant mucositis",
      "Healthy implant with reduced bone support",
      "Normal post-loading remodeling"
    ],
    optionsIq: [
      "التهاب ما حول الزرعة (Peri-implantitis)",
      "التهاب الغشاء المخاطي حول الزرعة",
      "زرعة صحية بدعم عظمي منخفض",
      "إعادة تشكيل طبيعية بعد التحميل"
    ],
    correctIndex: 0,
    whyCorrectIq: "تحققت الشروط الثلاثة لغياب البيانات السابقة كاملة: BOP والقيح + PD ≥6 mm + هبوط عظم ≥3 mm.",
    whyWrongIq: [
      "عاش دكتور! تطبيق سريري متكامل للحالة 1a–1d.",
      "وجود نزول العظم الكبير يستبعد الـ mucositis.",
      "وجود القيح والنزيف الغزير يستبعد الصحة تماماً.",
      "القيح وعمق 6 ملم حالة مرضية نشطة وليست تأقلماً."
    ]
  },
  {
    id: "q-p8t1-4",
    page: 8,
    topicId: "p8-t1",
    level: "hard",
    qEn: "From which exact anatomical landmark is the >= 3 mm radiographic bone level measured when baseline data are missing?",
    qIq: "من يا نقطة تشريحية بالضبط نقيس نزول العظم اللي هو ≥ 3 ملم بالأشعة عند غياب الفحوصات السابقة؟",
    options: [
      "Apical of the most coronal portion of the intraosseous part of the implant",
      "Coronal from the occlusal surface of the ceramic crown",
      "Apical from the tip of the adjacent natural tooth cusp",
      "Laterally from the midpoint of the mucogingival junction"
    ],
    optionsIq: [
      "ذروياً (apical) من أعلى نقطة تاجية بالجزء المغروز بالعظم (intraosseous part) من الزرعة",
      "تاجياً من السطح الإطباقي لتاج الخزف",
      "ذروياً من قمة حدبة السن الطبيعي المجاور",
      "جانبياً من منتصف الملتقى اللثوي المخاطي"
    ],
    correctIndex: 0,
    whyCorrectIq: "نص سلايد 26 الدقيق: Bone levels ≥3 mm apical of the most coronal portion of the intraosseous part of the implant.",
    whyWrongIq: [
      "دقيق 100%! هذا التعريف القياسي للمسافة الشعاعية.",
      "القياس لا يُحسب من التاج لأن أطوال الدعامات والتيجان تختلف.",
      "المرجع هو الزرعة نفسها وليس السن المجاور.",
      "الملتقى اللثوي المخاطي نسيج رخو لا يظهر كمرجع عظمي."
    ]
  },
  {
    id: "q-p8t2-1",
    page: 8,
    topicId: "p8-t2",
    level: "medium",
    qEn: "What is the role and limitation of non-surgical therapy in treating peri-implantitis according to Slide 27?",
    qIq: "شنو دور وحدود العلاج غير الجراحي (Non-surgical therapy) بعلاج الـ peri-implantitis حسب سلايد 27؟",
    options: [
      "It provides clinical improvements and time to evaluate tissue healing and oral hygiene but may not suffice for advanced cases",
      "It guarantees complete bone regeneration in all severe craters without surgery",
      "It cannot be supplemented with locally delivered antibiotics or antiseptics",
      "It immediately restores lost threads back into mineralized bone within 48 hours"
    ],
    optionsIq: [
      "ينطي تحسن سريري ووقت لتقييم شفاء الأنسجة ونظافة المريض بس قد ما يكفي للحالات المتقدمة",
      "يضمن بناء عظم كامل بكل الحفر الشديدة بدون جراحة",
      "ممنوع دعمه بمضادات حيوية موضعية أو مطهرات",
      "يرجع العظم حول الخيوط المكشوفة خلال 48 ساعة"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 27 يذكر: يعطي تحسناً ووقتاً لتقييم الـ healing والـ oral hygiene ويمكن دعمه بـ locally delivered antibiotics/antiseptics لكنه قد لا يكفي للحالات المتقدمة.",
    whyWrongIq: [
      "ممتاز! لذلك ننتقل للجراحة إذا استمرت الحالات المتقدمة.",
      "الحالات المتقدمة غالباً تحتاج تدخل جراحي.",
      "سلايد 27 ينص صراحة إنه يمكن دعمه بمضادات حيوية موضعية ومطهرات.",
      "العلاج غير الجراحي لا يبني عظم حول خيوط مكشوفة خلال يومين."
    ]
  },
  {
    id: "q-p8t2-2",
    page: 8,
    topicId: "p8-t2",
    level: "hard",
    qEn: "How do resective and regenerative surgical treatments for peri-implantitis differ in mechanism and outcome?",
    qIq: "شلون يختلف العلاج الجراحي الاستئصالي (Resective) عن التجديدي (Regenerative) بالهدف والنتيجة؟",
    options: [
      "Resective removes infected tissue and smooths the implant surface to stop progression without new bone growth while regenerative uses grafts/membranes/growth factors to restore lost bone and soft tissue",
      "Resective always builds new vertical bone while regenerative only polishes exposed titanium threads",
      "Regenerative is cheaper and simpler than resective and never uses membrane barriers",
      "Both procedures strictly forbid removing granulation tissue"
    ],
    optionsIq: [
      "الاستئصالي يزيل النسيج المصاب وينعم سطح الزرعة لوقف المرض دون نمو عظم جديد بينما التجديدي يستخدم طعوم وأغشية وعوامل نمو لاستعادة العظم واللثة المفقودة",
      "الاستئصالي يبني عظم جديد دائماً بينما التجديدي يلمع الخيوط فقط",
      "التجديدي أرخص وأبسط من الاستئصالي ولا يستخدم أغشية",
      "كلا العمليتين تمنع إزالة النسيج الحبيبي المصاب"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 28 و 29: الـ Resective يوقف التقدم بتنعيم السطح لكن لا ينتج عنه نمو عظم جديد عادةً بينما الـ Regenerative أغلى وأعقد لكنه يعيد العظم واللثة المفقودة.",
    whyWrongIq: [
      "بطل! مقارنة نموذجية شاملة لسلايدات 28–29.",
      "المعلومة مقلوبة تماماً.",
      "العكس: التجديدي أكثر تعقيداً وتكلفة ويستخدم الطعوم والأغشية.",
      "تنظيف وإزالة الأنسجة المصابة أساسي في كل الجراحات."
    ]
  },
  {
    id: "q-p8t2-3",
    page: 8,
    topicId: "p8-t2",
    level: "easy",
    qEn: "Which three factors determine whether a resective or regenerative surgical approach is chosen for peri-implantitis?",
    qIq: "على شنو نعتمد باختيار طريقة العلاج الجراحي (استئصالي أو تجديدي) بسلايد 29؟",
    options: [
      "The severity of peri-implantitis and the amount of bone loss and other patient-specific factors",
      "Only the color of the surgical gloves and clinic lighting",
      "Whether the implant is in the left or right quadrant only",
      "The brand of local anesthetic cartridge used"
    ],
    optionsIq: [
      "شدة الالتهاب (severity) وكمية فقدان العظم وعوامل أخرى خاصة بكل مريض",
      "لون القفازات الجراحية وإضاءة العيادة فقط",
      "كون الزرعة بالجهة اليمنى أو اليسرى فقط",
      "الشركة المصنعة لأمبولة التخدير الموضعي"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 29 يعدد العوامل الثلاثة: (a) severity of periimplantitis و (b) amount of bone loss و (c) other factors specific to individual patient.",
    whyWrongIq: [
      "عاش دكتور! قرار الجراحة يتفصل حسب شدة الحالة ومقدار العظم المفقود وظروف المريض.",
      "تفاصيل غير طبية.",
      "الجهة لا تحدد نوع الجراحة.",
      "التخدير لا يحدد الخطة الجراحية."
    ]
  },
  {
    id: "q-p8t2-4",
    page: 8,
    topicId: "p8-t2",
    level: "application",
    qEn: "During open-flap surgery as seen in Slide 32 you expose a well-contained bony defect around an implant in an esthetic anterior site and aim for a long-lasting restoration of the lost bone. Which surgical category targets this goal?",
    qIq: "أثناء فتح الشريحة الجراحية مثل حالة السلايد 32 انكشفت خيوط زرعة أمامية داخل حفرة عظمية واضحة وتريد ترجّع العظم المفقود وتنطي حل طويل الأمد بالمنطقة التجميلية. يا علاج جراحي يستهدف هذا الشي؟",
    options: [
      "Regenerative treatment using bone grafts and membrane barriers and growth factors",
      "Resective treatment aiming solely to prevent new bone growth",
      "No treatment and stopping all maintenance care",
      "Removing the crown and leaving the defect open without decontamination"
    ],
    optionsIq: [
      "العلاج التجديدي (Regenerative treatment) باستخدام الطعوم العظمية والأغشية الحاجزة وعوامل النمو",
      "العلاج الاستئصالي الذي لا يعيد بناء العظم",
      "ترك الحالة بدون علاج وإيقاف الصيانة",
      "رفع التاج وترك الحفرة مفتوحة بدون تعقيم"
    ],
    correctIndex: 0,
    whyCorrectIq: "سلايد 29 ينص إن الـ Regenerative treatment يهدف لاستعادة العظم واللثة المفقودة بالطعوم والأغشية وعوامل النمو ويوفر حلاً أطول أمداً.",
    whyWrongIq: [
      "ممتاز! العلاج التجديدي هو الخيار الموجه لاستعادة العظم واللثة المفقودة.",
      "الاستئصالي يوقف المرض لكنه لا يبني عظماً جديداً.",
      "تركها يسرّع ذوبان العظم وفقدان الزرعة.",
      "التعقيم وإزالة الأنسجة المصابة شرط أساسي."
    ]
  }
];

export {
  MCQ_BANK
};
