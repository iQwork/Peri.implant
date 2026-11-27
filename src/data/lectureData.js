const ACADEMY_PAGES = [
  {
    pageNumber: 1,
    titleEn: "Peri-Implant Diseases Overview, Progression Continuum & Caton 2017 Classification",
    titleAr: "مقدمة أمراض ما حول الزرعات ومسار تطور المرض وتصنيف كاتون 2017",
    subtitle: "Periodontology & Implantology · Slides 1–4 · Module 1",
    topics: [
      {
        id: "p1-t1",
        indexLabel: "الموضوع 1 · المحور 1 (الشرائح 1–3)",
        titleEn: "Peri-Implant Disease Continuum: Health, Onset (Mucositis) & Progression (Peri-Implantitis)",
        titleAr: "سلسلة تطور الحالة حول الزرعة: من الأنسجة السليمة إلى التهاب الغشاء المخاطي ثم التهاب ما حول الزرعة",
        simId: "p1-continuum-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تطور المرض من الصحة إلى التهاب الغشاء المخاطي ثم ذوبان العظم",
        segments: [
          {
            enHtml: `<h4>Peri-implant diseases classification, cases definition and treatment (Slides 1–3)</h4>
              <p><mark class="hl-def" data-pair="1">PRIOR to DISEASE ONSET: Healthy peri-implant tissues</mark> — firm pink mucosa tightly adapted around the abutment with intact alveolar bone up to the implant neck and zero plaque accumulation.</p>
              <p><mark class="hl-cause" data-pair="2">AFTER DISEASE ONSET — Peri-implant disease onset (e.g., peri-implant mucositis):</mark> <mark class="hl-warn" data-pair="3">plaque and calculus accumulate at the crown-abutment margin triggering mucosal erythema and swelling while bone remains intact.</mark></p>
              <p><mark class="hl-class" data-pair="4">Peri-implant disease progression (e.g., peri-implantitis):</mark> <mark class="hl-exam" data-pair="5">persistent biofilm drives apical inflammation and saucer-shaped crestal bone loss exposing the upper implant threads.</mark></p>`,
            iqHtml: `<p>هلا بيكم دكاترة بهاي المحاضرة كلش مهمة بالـ Implantology وتجي عليها أسئلة هواي بالوزاري والعيادة وهي تصنيف أمراض ما حول الزرعات السنية وتعريف حالاتها وطرق علاجها. شوف دكتور بالبداية أول 3 سلايدات تفتحلك الصورة الكاملة كدام عينك مثل الخريطة:</p>
              <p>أول مرحلة <mark class="hl-def" data-pair="1">قبل ما يبلش المرض (PRIOR to DISEASE ONSET) عدنا أنسجة سليمة حول الزرعة (Healthy peri-implant tissues)</mark> هنا اللثة لونها وردي لطيف ومشدودة عدل على الدعامة والعظم صاعد لي فوك وماكو لا بلاك ولا التهاب.</p>
              <p>هسه شوف شصار بعدين <mark class="hl-cause" data-pair="2">أول ما يبدأ المرض (AFTER DISEASE ONSET — Peri-implant disease onset) مثل حالة التهاب الغشاء المخاطي حول الزرعة (peri-implant mucositis):</mark> <mark class="hl-warn" data-pair="3">هنا يبدي البلاك والتكلسات تتجمع يم حافة التاج وتهيج اللثة فتصير حمرة ومنتفخة بس انتبه العظم جواها بعده سليم وما ذايب!</mark></p>
              <p>وليش نخاف إذا المراجع أهملها؟ لأن راح نوصل لمرحلة <mark class="hl-class" data-pair="4">تطور المرض وتقدمه (Peri-implant disease progression) مثل التهاب ما حول الزرعة (peri-implantitis):</mark> <mark class="hl-exam" data-pair="5">هنا الالتهاب ينزل لي جوا بسبب استمرار البكتيريا ويبدي يذوب العظم الحافي بشكل حفرة تكشف خيوط الزرعة المعدنية وهاي هي المرحلة الخطرة.</mark></p>`
          }
        ],
        helperNote: "معلومة سريرية: الصورة التشريحية بالسلايد 2 والسلايد 3 تلخص كل القصة — الفرق الجوهري بين الـ Mucositis والـ Peri-implantitis هو وجود ذوبان بالعظم (Bone loss) بالثاني وغيابه بالأول.",
        review: {
          simpleWay: "تخيل زرعة بحلك المراجع مثل عمود مزروع بصبة كونكريت ومغطى بـ mucosa. بالبداية الـ Healthy tissue نظيف والكونكريت كامل. من يتجمع plaque عالحافة اللثة تلتهب وتنتفخ بس الكونكريت بعده كامل هاي Mucositis. إذا عافها وما نظفها الالتهاب ينزل ويكسر الكونكريت وتبين براغي الزرعة هاي Peri-implantitis",
          focusPoints: [
            "المرحلة الأولى قبل المرض هي Healthy peri-implant tissues بدون plaque أو inflammation",
            "بداية المرض (Disease onset) تبدأ كـ Peri-implant mucositis بالـ soft tissue فقط بدون bone loss",
            "تقدم المرض (Disease progression) يتحول إلى Peri-implantitis مع crater bone loss يظهر خيوط الزرعة"
          ],
          terms: [
            {
              en: "Prior to Disease Onset",
              iq: "مرحلة الأنسجة السليمة حول الزرعة قبل تراكم البلاك وحدوث أي استجابة التهابية"
            },
            {
              en: "Disease Onset vs Progression",
              iq: "الـ Onset يبدأ بالتهاب اللثة السطحي Mucositis بينما الـ Progression يمتد للعظم ويسوي Peri-implantitis"
            }
          ],
          compare: {
            title: "المقارنة البصرية بين بداية المرض وتقدمه",
            aLabel: "Disease Onset (Mucositis)",
            aText: "احمرار وانتفاخ بالـ mucosa فقط مع بقاء مستوى الـ crestal bone ثابت"
            ,
            bLabel: "Disease Progression (Peri-implantitis)",
            bText: "استمرار البلاك يسبب ذوبان بالعظم وتنكشف الـ implant threads"
          }
        }
      },
      {
        id: "p1-t2",
        indexLabel: "الموضوع 2 · المحور 1 (الشريحة 4)",
        titleEn: "2017 World Workshop Classification (J. G. Caton et al 2017)",
        titleAr: "التصنيف العالمي الحديث لأمراض ما حول الزرعات (ورشة عمل كاتون 2017)",
        simId: "p1-caton-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الفئات الثلاث في تصنيف J. G. Caton et al 2017",
        segments: [
          {
            enHtml: `<p><mark class="hl-def" data-pair="1">A new classification for peri-implant diseases was developed by the workshop J. G. Caton et al 2017.</mark></p>
              <p><mark class="hl-class" data-pair="2">The peri-implant condition was classified into:</mark></p>
              <ol>
                <li><mark class="hl-func" data-pair="3">peri-implant health</mark></li>
                <li><mark class="hl-warn" data-pair="4">peri-implant mucositis</mark></li>
                <li><mark class="hl-exam" data-pair="5">peri-implantitis.</mark></li>
              </ol>`,
            iqHtml: `<p>هسه نجي لأول سلايد كتابي مهم كلش بالامتحان ركزلي على اسم العالم والسنة: <mark class="hl-def" data-pair="1">سنة 2017 سووا ورشة عمل عالمية بقيادة الباحث J. G. Caton وجماعته وطلعوا بتصنيف جديد وشامل لأمراض ما حول الزرعات</mark> حتى كل أطباء الأسنان بالعالم يحجون بنفس اللغة التشخيصية.</p>
              <p><mark class="hl-class" data-pair="2">وصنفوا الحالة حول الزرعة (The peri-implant condition) إلى 3 أقسام رئيسية لازم تحفظهن مثل اسمك:</mark></p>
              <ol>
                <li><mark class="hl-func" data-pair="3">صحة ما حول الزرعة (peri-implant health)</mark> يعني الأنسجة وردية وسليمة تماماً.</li>
                <li><mark class="hl-warn" data-pair="4">التهاب الغشاء المخاطي حول الزرعة (peri-implant mucositis)</mark> يعني الالتهاب بس باللثة وما وصل للعظم.</li>
                <li><mark class="hl-exam" data-pair="5">التهاب ما حول الزرعة (peri-implantitis)</mark> يعني الالتهاب أكل اللثة وعبر للعظم وسوى ذوبان بيه.</li>
              </ol>`
          }
        ],
        helperNote: "ركزلي بالامتحان على رقم السنة واسم الورشة: J. G. Caton et al 2017 — وقبل 2017 ما كان اكو تعريف تشخيصي موحد لحالات الزرعات مثل ما سووه بالـ 2017 World Workshop.",
        review: {
          simpleWay: "سنة 2017 اجتمعت ورشة عمل Caton وقالت بدل ما ندوخ بتشخيص الزرعات قسمناها إلى 3 خانات وبس: إما Healthy تماماً أو Mucositis باللثة بس أو Peri-implantitis واصل للعظم",
          focusPoints: [
            "التصنيف الجديد وضعه الـ workshop بقيادة J. G. Caton et al سنة 2017",
            "الحالة حول الزرعة تنقسم إلى 3 حالات فقط: peri-implant health و peri-implant mucositis و peri-implantitis",
            "بالـ MCQ ممكن يضيفلك خيار رابع وهمي مثل peri-implant gingivitis حتى يغلطك انتبه!"
          ],
          terms: [
            {
              en: "J. G. Caton et al 2017",
              iq: "الورشة العالمية التي وضعت التصنيف المعتمد وتعريفات الحالات لأمراض اللثة وما حول الزرعات عام 2017"
            },
            {
              en: "Peri-implant condition",
              iq: "الوصف السريري والنسيجي الشامل لحالة الأنسجة المحيطة بالزرعة السنية"
            }
          ],
          compare: {
            title: "مقارنة التسمية بين السن الطبيعي والزرعة",
            aLabel: "Natural Tooth",
            aText: "نستخدم مصطلح Gingivitis للالتهاب السطحي و Periodontitis لذوبان العظم"
            ,
            bLabel: "Dental Implant",
            bText: "نستخدم Mucositis للغشاء المخاطي و Peri-implantitis للعظم المحيط بالزرعة"
          }
        }
      }
    ]
  },
  {
    pageNumber: 2,
    titleEn: "Peri-Implant Health: Clinical Features, Papilla Height & Detection Methods",
    titleAr: "صحة ما حول الزرعة: الصفات السريرية وارتفاع الحليمة وطرق كشف الالتهاب",
    subtitle: "Periodontology & Implantology · Slides 5–7 · Module 2",
    topics: [
      {
        id: "p2-t1",
        indexLabel: "الموضوع 1 · المحور 2 (الشرائح 5–6)",
        titleEn: "Clinical Characteristics of Peri-Implant Health & Clinical Differences vs Periodontal Tissues",
        titleAr: "الخصائص السريرية لصحة ما حول الزرعة والاختلافات السريرية مقارنة بأنسجة السن الطبيعي",
        simId: "p2-health-clinical-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): علامات الصحة السريرية والاختلافات أمام اللثة الطبيعية",
        segments: [
          {
            enHtml: `<h4>Peri-implant health</h4>
              <p><mark class="hl-def" data-pair="1">defined both clinically and histologically.</mark></p>
              <p>The following characteristics should be considered:</p>
              <p>1- <mark class="hl-func" data-pair="2">The clinical characteristics of a healthy peri-implant site: include absence of erythema, BOP, swelling, suppuration.</mark></p>
              <p>2- <mark class="hl-diff" data-pair="3">The main clinical differences between healthy peri-implant and periodontal tissues:</mark></p>
              <p><strong>In health</strong></p>
              <ul>
                <li><mark class="hl-diff" data-pair="4">there are no visual differences between peri-implant and periodontal tissues.</mark></li>
                <li><mark class="hl-exam" data-pair="5">the PD are usually greater</mark></li>
                <li><mark class="hl-diff" data-pair="6">interproximal papillae are shorter at implant</mark></li>
              </ul>`,
            iqHtml: `<p>هسه نفوت بأول تصنيف بالتفصيل اللي هو <strong>صحة ما حول الزرعة (Peri-implant health)</strong>. شوف دكتور بالبداية المحاضرة تكلك هاي الصحة <mark class="hl-def" data-pair="1">تتعرف من ناحيتين: سريرياً بالعيادة ونسيجياً تحت المجهر (clinically and histologically).</mark></p>
              <p>خل ناخذ النقطة الأولى بالعيادة شلون تكول هاي الزرعة صحية 100%؟ <mark class="hl-func" data-pair="2">الخصائص السريرية للمكان الصحي حول الزرعة تشمل غياب 4 شغلات: ماكو احمرار (erythema) وماكو نزيف عند الفحص بالمسبار (BOP) وماكو انتفاخ أو تورم (swelling) وماكو قيح أو جراحة (suppuration).</mark></p>
              <p>زين نجي للنقطة الثانية وهاي كلش تجي فروقات بالامتحان: <mark class="hl-diff" data-pair="3">شنو أهم الاختلافات السريرية بين الأنسجة الصحية حول الزرعة والأنسجة الصحية حول السن الطبيعي؟</mark> بحالة الصحة:</p>
              <ul>
                <li>بالنظرة السطحية بالعين <mark class="hl-diff" data-pair="4">ماكو أي فرق بصري بالشكل العام واللون بين أنسجة الزرعة وأنسجة السن الطبيعي.</mark></li>
                <li>بس انتبه وركزلي على هاي كلش زين! <mark class="hl-exam" data-pair="5">عمق الجيب اللثوي بالمسبار (PD - Probing Depth) يكون عادةً أكبر حول الزرعة</mark> مقارنة بالسن الطبيعي حتى وهي صحية لأن المسبار ينفذ أعمق شوية بسبب طبيعة الألياف.</li>
                <li>والمثلث اللثوي بين الأسنان <mark class="hl-diff" data-pair="6">الـ interproximal papillae تكون أقصر يم الزرعة</mark> من السن الطبيعي.</li>
              </ul>`
          }
        ],
        helperNote: "مصيدة امتحان كلاسيكية: إذا طلعلك عمق فحص (PD) مثلاً 4 ملم حول زرعة بس ماكو لا احمرار ولا نزيف ولا تورم ولا قيح ولا ذوبان عظم فهي بعدهة Health لأن الـ PD بالزرعة عادة يكون أكبر!",
        review: {
          simpleWay: "الزرعة الـ Healthy بالـ clinic نظيفة تماماً لا بيها redness ولا BOP ولا swelling ولا pus. وإذا تقارنها ويا السن الطبيعي بالشكل الخارجي نفس الشي بس من تفوت بالـ probe تشوف الـ PD أعمق شوية وبتلاحظ الـ papilla بين الزرعة والسن أقصر",
          focusPoints: [
            "Peri-implant health يتعرف clinically و histologically",
            "أربع علامات لازم تكون غائبة بالصحة: Erythema و BOP و Swelling و Suppuration",
            "سريرياً بالحالة السليمة: ماكو visual differences باللون بس الـ PD أكبر والـ interproximal papillae أقصر يم الـ implant"
          ],
          terms: [
            {
              en: "BOP (Bleeding on Probing)",
              iq: "النزيف اللثوي اللي يطلع من نفحص الجيب بالمسبار بلطف وغيابه شرط أساسي لتعريف الصحة"
            },
            {
              en: "Suppuration",
              iq: "خروج قيح أو صديد من الجيب حول الزرعة عند الضغط أو الفحص"
            }
          ],
          compare: {
            title: "مقارنة سريرية في حالة الصحة: السن الطبيعي vs الزرعة",
            aLabel: "Periodontal Tissues (Tooth)",
            aText: "المظهر وردي طبيعي وعمق الـ PD أقل والـ interproximal papillae أطول"
            ,
            bLabel: "Peri-implant Tissues (Implant)",
            bText: "لا يوجد فرق بصري باللون ولكن الـ PD عادةً أكبر والـ papillae أقصر"
          }
        }
      },
      {
        id: "p2-t2",
        indexLabel: "الموضوع 2 · المحور 2 (الشريحة 7)",
        titleEn: "Determinants of Papilla Height & Clinical Methods to Detect Inflammation",
        titleAr: "العوامل المحددة لارتفاع الحليمة اللثوية والطرق السريرية لكشف الالتهاب حول الزرعة",
        simId: "p2-papilla-probe-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): محددات ارتفاع الـ Papilla وطرق الفحص السريري الثلاث",
        segments: [
          {
            enHtml: `<p>3- <mark class="hl-cause" data-pair="1">The papilla height between implants and teeth is affected by the level of the periodontal tissues on the teeth adjacent to the implants.</mark></p>
              <p><mark class="hl-exam" data-pair="2">The height of the papilla between implants is determined by the bone crest between the implants.</mark></p>
              <p>4- <mark class="hl-func" data-pair="3">The clinical methods to detect the presence of inflammation at an implant site include:</mark></p>
              <ol type="a">
                <li><mark class="hl-func" data-pair="4">visual inspection</mark></li>
                <li><mark class="hl-exam" data-pair="5">probing with a periodontal probe (It is not possible to define a range of probing depths compatible with peri-implant health),</mark></li>
                <li><mark class="hl-func" data-pair="6">digital palpation.</mark></li>
              </ol>`,
            iqHtml: `<p>هسه دكتور يسألك سؤال تطبيقي كلش حلو بالتجميل الأمامي: هاي الـ papilla شلون نعرف شكد راح يصير ارتفاعها؟ هنا عدنا حالتين احفظ الفرق بيناتهن بالضبط:</p>
              <ul>
                <li>أولاً: <mark class="hl-cause" data-pair="1">ارتفاع الحليمة بين زرعة وسن طبيعي يتأثر بمستوى الأنسجة الداعمة على السن الطبيعي المجاور للزرعة</mark> يعني إذا عظم ولثة السن اللي بصفها عالية الحليمة تطلع عالية وحلوة.</li>
                <li>ثانياً وهاي ركزلي عليها بالامتحان: <mark class="hl-exam" data-pair="2">ارتفاع الحليمة بين زرعتين بصف بعض يتحدد بمستوى قمة العظم (bone crest) الموجودة بين الزرعتين</mark> مو مثل يم السن لأن هنا ماكو رباط سن طبيعي يسندها.</li>
              </ul>
              <p>زين شلون تكشف إذا اكو التهاب بمكان الزرعة بالعيادة؟ <mark class="hl-func" data-pair="3">الطرق السريرية لكشف الالتهاب تشمل ثلاث خطوات:</mark></p>
              <ol>
                <li><mark class="hl-func" data-pair="4">المعاينة البصرية بالعين (visual inspection)</mark> تشوف اللون والورم.</li>
                <li><mark class="hl-exam" data-pair="5">الفحص بمسبار اللثة (probing with a periodontal probe) وهنا انتبه للجملة الذهبية: ما نكدر نحدد رقم أو مدى ثابت لعمق الفحص يناسب صحة الزرعة (It is not possible to define a range of probing depths compatible with peri-implant health)</mark> لأن سمك اللثة وعمق الزرعة يختلف من حالة لحالة.</li>
                <li><mark class="hl-func" data-pair="6">الجس بالأصبع (digital palpation)</mark> تضغط بإصبعك بلطف عاللثة حتى تشوف إذا يطلع قيح أو ألم أو تورم.</li>
              </ol>`
          }
        ],
        helperNote: "انتبه للعبارة التي بين قوسين في السلايد 7: لا يمكن تحديد نطاق أرقام ثابت للـ PD نقول عنه متوافق مع الصحة لأن الزرعات توضع بأعماق مختلفة والغشاء المخاطي يختلف سمكه بين المرضى.",
        review: {
          simpleWay: "إذا زرعة يم سن فالـ papilla تاخذ ارتفاعها من الـ periodontal tissues مال السن الجار. بس إذا زرعتين بصف بعض فالـ bone crest اللي بينهن هو اللي يحكم. ولما نفحص الالتهاب بالعيادة نسوي 3 شغلات: نشوف بعيننا (visual) ونفحص بالـ probe (وبدون رقم PD سحري ثابت للصحة!) ونجس بإصبعنا (digital palpation)",
          focusPoints: [
            "الـ papilla بين زرعة وسن يحددها مستوى الـ periodontal tissues على السن المجاور",
            "الـ papilla بين زرعتين يحددها مستوى الـ bone crest بين الزرعتين",
            "طرق كشف الالتهاب 3: visual inspection و probing with periodontal probe و digital palpation",
            "مستحيل تحديد range ثابت لـ PD يعتبر متوافق مع صحة الزرعة لوحده"
          ],
          terms: [
            {
              en: "Digital palpation",
              iq: "فحص الأنسجة بالضغط اللطيف بالأصبع لكشف التورم أو الألم أو خروج القيح"
            },
            {
              en: "Bone crest between implants",
              iq: "الحاجز العظمي بين زرعتين متجاورتين وهو المسؤول الأول عن دعم الحليمة بينهما"
            }
          ],
          compare: {
            title: "من يتحكم بارتفاع الـ Papilla؟",
            aLabel: "Implant + Natural Tooth",
            aText: "مستوى الـ periodontal tissues والـ attachment على السن المجاور للزرعة"
            ,
            bLabel: "Implant + Implant",
            bText: "مستوى الـ bone crest الموجود بين الزرعتين نفسهما"
          }
        }
      }
    ]
  },
  {
    pageNumber: 3,
    titleEn: "Peri-Implant Health: Reduced Bone Support & Histological Architecture",
    titleAr: "صحة ما حول الزرعة: الصحة مع نقص العظم والبنية النسيجية التفصيلية",
    subtitle: "Periodontology & Implantology · Slides 8–10 · Module 3",
    topics: [
      {
        id: "p3-t1",
        indexLabel: "الموضوع 1 · المحور 3 (الشرائح 8–9)",
        titleEn: "Reduced Bone Support & Histological Characteristics of Healthy Peri-Implant Sites",
        titleAr: "الصحة مع دعم عظمي منخفض والخصائص النسيجية للغشاء المخاطي والالتحام العظمي",
        simId: "p3-mucosa-histology-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): طبقات الغشاء المخاطي 3–4 ملم واتصال النسيج الضام بالزرعة",
        segments: [
          {
            enHtml: `<p>5- <mark class="hl-exam" data-pair="1">Peri-implant tissue health can exist around implants with reduced bone support.</mark></p>
              <p>6- <mark class="hl-def" data-pair="2">The histological characteristics of a healthy peri-implant site:</mark></p>
              <ul>
                <li><mark class="hl-num" data-pair="3">The healthy peri-implant mucosa averages 3 to 4 mm in height</mark></li>
                <li><mark class="hl-class" data-pair="4">covered by either a keratinized or non-keratinized epithelium.</mark></li>
                <li><mark class="hl-def" data-pair="5">The portion of the peri-implant mucosa that is facing the implant/abutment contains a “coronal” portion that is lined by a sulcular epithelium and a thin junctional epithelium,</mark></li>
                <li><mark class="hl-func" data-pair="6">more “apical” the CT is in direct contact with the implant surface.</mark></li>
                <li><mark class="hl-cause" data-pair="7">CT lateral to the sulcular epi. harbors a small infiltrate of inflamm. cells.</mark></li>
                <li><mark class="hl-func" data-pair="8">Most of the intrabony part of the implant is in contact with mineralized bone,</mark></li>
                <li><mark class="hl-diff" data-pair="9">the remaining portion faces bone marrow, vascular structures, or fibrous tissue.</mark></li>
              </ul>`,
            iqHtml: `<p>شوف دكتور النقطة الخامسة كلش ذكية ومهمة بالامتحان: <mark class="hl-exam" data-pair="1">صحة الأنسجة حول الزرعة تكدر تنوجد حتى حول زرعات عدها دعم عظمي منخفض (reduced bone support)!</mark> يعني مثلاً مراجع تعالج من الـ peri-implantitis ووكف الذوبان وطابت اللثة مالته وبقت بلا نزيف وبلا التهاب هنا نعتبره رجع لحالة الـ Health ولو عظمه نازل شوية.</p>
              <p>هسه ننزل جوا المايكروسكوب للنقطة السادسة: <mark class="hl-def" data-pair="2">شنو الصفات النسيجية (Histological) للمكان الصحي حول الزرعة؟</mark></p>
              <ul>
                <li>أول رقم حفظه: <mark class="hl-num" data-pair="3">الغشاء المخاطي الصحي حول الزرعة معدل ارتفاعه 3 إلى 4 ملم (averages 3 to 4 mm in height).</mark></li>
                <li>من بره يكون <mark class="hl-class" data-pair="4">مغطى بظهارة إما متقرنة أو غير متقرنة (keratinized or non-keratinized epithelium).</mark></li>
                <li>أما الجزء اللي مقابل للزرعة أو الدعامة فينقسم قسمين: <mark class="hl-def" data-pair="5">الجزء العلوي الـ coronal مبطن بـ sulcular epithelium وبعدها طبقة رقيقة من الـ junctional epithelium</mark></li>
                <li><mark class="hl-func" data-pair="6">وإذا نزلنا أكثر للأسفل (apical) نلكي النسيج الضام (CT) بتماس مباشر ويا سطح الزرعة.</mark></li>
                <li>واللثة الصحية مو خالية 100% من الخلايا المناعية بل <mark class="hl-cause" data-pair="7">النسيج الضام اللي يم الـ sulcular epithelium يحوي ارتشاح بسيط وصغير من الخلايا الالتهابية</mark> كحراسة طبيعية.</li>
                <li>أما داخل العظم: <mark class="hl-func" data-pair="8">أغلب الجزء المغروز بالعظم (intrabony part) من الزرعة يكون بملامسة مباشرة ويا عظم متمعدن صلب (mineralized bone)</mark></li>
                <li><mark class="hl-diff" data-pair="9">والجزء القليل الباقي يواجه نخاع العظم (bone marrow) أو تراكيب وعائية (vascular structures) أو نسيج ليفي (fibrous tissue).</mark></li>
              </ul>`
          }
        ],
        helperNote: "اربط الرقمين ببالك: ارتفاع الغشاء المخاطي الصحي حول الزرعة 3–4 mm ويتكون من جزء تاجي (Sulcular + Thin Junctional Epithelium) وجزء ذروي (Connective Tissue في تماس مباشر).",
        review: {
          simpleWay: "حتى لو الزرعة خسرانة شوية عظم من زمان وتعالجت واستقرت تكدر تصير Healthy with reduced bone support. وتحت المجهر الغشاء المخاطي ارتفاعه 3 to 4 mm من بره يا إما keratinized أو لا ومن جوه فوك sulcular + thin junctional epi وجواه CT يلامس التيتانيوم وجواه أغلب الزرعة لازكة بـ mineralized bone والباقي يم marrow و vessels و fibrous tissue",
          focusPoints: [
            "Peri-implant health ممكن يوجد مع reduced bone support بعد نجاح العلاج",
            "متوسط ارتفاع الـ healthy peri-implant mucosa هو 3 to 4 mm",
            "الـ Coronal portion مقابل الزرعة يحتوي sulcular epithelium و thin junctional epithelium بينما الـ apical هو CT بتماس مباشر",
            "يوجد small infiltrate of inflammatory cells طبيعياً بالـ CT بجانب الـ sulcular epithelium",
            "أغلب الجزء داخل العظم يلامس mineralized bone والبقية تواجه bone marrow أو vascular structures أو fibrous tissue"
          ],
          terms: [
            {
              en: "Reduced bone support",
              iq: "انخفاض بمستوى العظم حول الزرعة لكن بدون وجود التهاب نشط حالياً فتُصنف صحية"
            },
            {
              en: "Mineralized bone vs Bone marrow",
              iq: "معظم سطح الزرعة داخل العظم متصل بـ mineralized bone والجزء المتبقي يواجه فراغات النخاع والأوعية"
            }
          ],
          compare: {
            title: "توزيع الأنسجة على طول سطح الزرعة",
            aLabel: "Coronal Soft Tissue",
            aText: "مغطى بـ sulcular epithelium و thin junctional epithelium مع وجود خفيف للـ inflammatory cells جانبياً"
            ,
            bLabel: "Apical & Intrabony",
            bText: "الـ CT يلامس السطح مباشرة ثم أغلب الجزء المغروز يلامس mineralized bone"
          }
        }
      },
      {
        id: "p3-t2",
        indexLabel: "الموضوع 2 · المحور 3 (الشريحة 10)",
        titleEn: "Main Histological Differences Between Healthy Peri-Implant & Periodontal Tissues",
        titleAr: "الاختلافات النسيجية الأربعة الرئيسية بين أنسجة الزرعة والسن الطبيعي",
        simId: "p3-tooth-vs-implant-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): مقارنة نسيجية حاسمة بين السن الطبيعي والزرعة",
        segments: [
          {
            enHtml: `<h4>Peri-implant health</h4>
              <p>defined both clinically and histologically.</p>
              <p>The following characteristics should be considered:</p>
              <p>7- <mark class="hl-diff" data-pair="1">The main histological differences between healthy peri-implant and periodontal tissues: Compared to the periodontium,</mark></p>
              <ol type="a">
                <li><mark class="hl-exam" data-pair="2">the peri-implant tissues do not have cementum and PDL.</mark></li>
                <li><mark class="hl-diff" data-pair="3">The peri-implant epithelium is often longer</mark></li>
                <li><mark class="hl-warn" data-pair="4">the CT zone there are no inserting fibers into the implant surface.</mark></li>
                <li><mark class="hl-cause" data-pair="5">The peri-implant tissues are less vascularized</mark></li>
              </ol>`,
            iqHtml: `<p>وصلنا للسلايد العاشر وهذا يعتبر <strong>أهم سؤال مقالي وMCQ بالتشريح النسيجي للزرعة!</strong></p>
              <p><mark class="hl-diff" data-pair="1">شنو الاختلافات النسيجية الأربعة الرئيسية بين أنسجة الزرعة السليمة وأنسجة السن الطبيعي (periodontium)؟</mark> مقارنة بالسن الطبيعي:</p>
              <ol>
                <li><mark class="hl-exam" data-pair="2">أنسجة ما حول الزرعة ما بيها لا ملاط جذري ولا رباط حول سني (no cementum and no PDL)</mark> لأن الزرعة تلتحم بالعظم مباشرة مو برباط.</li>
                <li><mark class="hl-diff" data-pair="3">ظهارة ما حول الزرعة غالباً تكون أطول (The peri-implant epithelium is often longer)</mark> من ظهارة السن الطبيعي.</li>
                <li><mark class="hl-warn" data-pair="4">بمنطقة النسيج الضام (CT zone) ماكو أي ألياف منغرزة داخل سطح الزرعة (no inserting fibers)</mark> لأن الألياف تمشي بموازاة التيتانيوم مو عمودية مثل ألياف شاربي بالسن وهذا يفسر ليش المسبار يفوت أعمق!</li>
                <li><mark class="hl-cause" data-pair="5">أنسجة ما حول الزرعة ترويتها الدموية أقل (less vascularized)</mark> لأن ما عدها أوعية الـ PDL فتكون دفاعاتها أضعف من السن الطبيعي إذا صار التهاب.</li>
              </ol>`
          }
        ],
        helperNote: "اربط هاي النقاط الأربع بالنتيجة السريرية: لأن ماكو inserting fibers ولأنها less vascularized ولأن الـ epithelium أطول فالتهاب الزرعة ينتشر أسرع وأخطر من التهاب السن الطبيعي!",
        review: {
          simpleWay: "قارن بين السن والزرعة بأربع كلمات: الزرعة (1) ما بيها لا cementum ولا PDL (2) الـ epithelium مالتها أطول (3) الـ CT ما بيه inserting fibers داخلة بالسطح بس موازية (4) التروية الدموية أقل (less vascularized). ولهذا السبب دفاعاتها أضعف والالتهاب يمشي بيها أسرع",
          focusPoints: [
            "غياب الـ cementum والـ PDL حول الزرعات مقارنة بالـ periodontium",
            "الـ peri-implant epithelium غالباً يكون longer من السن",
            "لا توجد inserting fibers بالـ CT zone داخل سطح الزرعة",
            "أنسجة ما حول الزرعة less vascularized مقارنة بالسن الطبيعي"
          ],
          terms: [
            {
              en: "No inserting fibers",
              iq: "عدم انغراز ألياف الكولاجين داخل التيتانيوم بل تسير بموازاته عكس ألياف شاربي التي تنغرز بالملاط"
            },
            {
              en: "Less vascularized",
              iq: "نقص التروية الدموية حول الزرعة لغياب الضفيرة الوعائية للـ PDL مما يقلل المقاومة المناعية"
            }
          ],
          compare: {
            title: "المقارنة النسيجية الذهبية (Slide 10)",
            aLabel: "Periodontium (Natural Tooth)",
            aText: "يملك cementum و PDL و shorter epithelium و inserting Sharpey fibers وتروية دموية غنية"
            ,
            bLabel: "Peri-implant Tissues",
            bText: "بدون cementum وبدون PDL و longer epithelium و no inserting fibers و less vascularized"
          }
        }
      }
    ]
  },
  {
    pageNumber: 4,
    titleEn: "Peri-Implant Health: Diagnosis, Histomorphometry & Maintenance Management",
    titleAr: "صحة ما حول الزرعة: شروط التشخيص والقياسات النسيجية وبروتوكول الصيانة",
    subtitle: "Periodontology & Implantology · Slides 11–13 · Module 4",
    topics: [
      {
        id: "p4-t1",
        indexLabel: "الموضوع 1 · المحور 4 (الشرائح 11–12)",
        titleEn: "Diagnostic Criteria for Peri-Implant Health & Histomorphometric Landmarks",
        titleAr: "المعايير الأربعة لتشخيص صحة ما حول الزرعة ومعالم القياس النسيجي للشريحة 12",
        simId: "p4-histomorphometry-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): معالم IS و BC و fBic و %BL و %BIC وتشخيص الصحة",
        segments: [
          {
            enHtml: `<h4>Diagnosis of peri-implant health requires: (Slide 11)</h4>
              <ul>
                <li><mark class="hl-func" data-pair="1">Absence of clinical signs of inflammation.</mark></li>
                <li><mark class="hl-func" data-pair="2">Absence of BOP and/or suppuration on gentle probing.</mark></li>
                <li><mark class="hl-exam" data-pair="3">No increase in PD compared to previous examinations.</mark></li>
                <li><mark class="hl-def" data-pair="4">Absence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.</mark></li>
              </ul>
              <h4>Histomorphometric Landmarks Diagram (Slide 12 a &amp; b)</h4>
              <p><mark class="hl-class" data-pair="5">Key reference landmarks shown on lingual (L) and buccal (B) bone sections:</mark> <mark class="hl-num" data-pair="6">IS (implant shoulder), BC (bone crest), fBic (first bone-to-implant contact), %BL (percentage of bone loss), and %BIC (percentage of bone-to-implant contact).</mark></p>`,
            iqHtml: `<p>هسه وصلنا للزبدة التشخيصية بسلايد 11: دكتور إذا اجاك مريض للعيادة شلون تثبت بورقة التشخيص إن هاي الزرعة بحالة <strong>صحة (Peri-implant health)</strong>؟ لازم تتوفر هاي الشروط الأربعة سوية:</p>
              <ol>
                <li><mark class="hl-func" data-pair="1">غياب العلامات السريرية للالتهاب</mark> مثل الاحمرار والتورم.</li>
                <li><mark class="hl-func" data-pair="2">غياب النزيف عند الفحص (BOP) و/أو القيح (suppuration) عند الفحص اللطيف بالمسبار.</mark></li>
                <li><mark class="hl-exam" data-pair="3">ماكو أي زيادة بعمق الجيب (PD) مقارنة بالفحوصات السابقة</mark> يعني لازم تقارن ويا سجل الزرعة القديم (baseline).</li>
                <li><mark class="hl-def" data-pair="4">ماكو أي فقدان عظمي يتجاوز تغيرات مستوى العظم الحافي الناتجة عن إعادة التشكيل الأولية للعظم (initial bone remodeling)</mark> يعني أول ما تتركب الزرعة طبيعي ينزل العظم شوية للتأقلم وهذا مو مرض المهم ما يزداد بعدين.</li>
              </ol>
              <p>وبسلايد 12 بالرسم النسيجي (a و b) تشوف العلماء شلون يقيسون هاي التغيرات بدقة من جهة اللسان (L) والشدق (B): <mark class="hl-class" data-pair="5">يحطون خطوط قياس مرجعية ثابتة:</mark> <mark class="hl-num" data-pair="6">كتف الزرعة الفوك (IS) وقمة العظم (BC) وأول نقطة تماس بين العظم والزرعة (fBic) ويحسبون نسبة فقدان العظم (%BL) ونسبة تماس العظم بالزرعة (%BIC).</mark></p>`
          }
        ],
        helperNote: "نقطة حاسمة في سلايد 11: التغير الأولي البسيط بالعظم بعد الزراعة مباشرة يُسمى initial bone remodeling وهو فيزيولوجي طبيعي ولا يُعد مرضاً إذا استقر ولم يتجاوزه فقدان عظمي إضافي.",
        review: {
          simpleWay: "لتشخيص الـ Health لازم 4 غيابات: (1) لا inflammation (2) لا BOP ولا suppuration بـ gentle probing (3) لا زيادة بالـ PD مقارنة بالفحوصات السابقة (4) لا bone loss يتجاوز الـ initial bone remodeling. وبالـ histology نقيس من كتف الزرعة IS للـ bone crest BC ولأول تماس عظمي fBic حتى نحسب %BL و %BIC",
          focusPoints: [
            "تشخيص الصحة يشترط غياب: clinical signs of inflammation + BOP/suppuration + زيادة PD + bone loss بعد الـ initial remodeling",
            "مقارنة الـ PD مع الفحوصات السابقة (previous examinations) أساسي لأن كل زرعة لها baseline خاص",
            "معالم سلايد 12: IS (كتف الزرعة) و BC (قمة العظم) و fBic (أول تماس عظم-زرعة) و %BL و %BIC و L (Lingual) و B (Buccal)"
          ],
          terms: [
            {
              en: "Initial bone remodeling",
              iq: "إعادة تشكيل فيزيولوجية طفيفة في العظم الحافي تحدث مبكراً بعد وضع الزرعة والتحميل ولا تُعتبر مرضاً"
            },
            {
              en: "fBic & %BIC",
              iq: "أول نقطة التقاء بين العظم والزرعة ونسبة سطح الزرعة الملامس للعظم الحي"
            }
          ],
          compare: {
            title: "الفرق بين التغير العظمي الطبيعي والمرضي",
            aLabel: "Initial Bone Remodeling",
            aText: "تغير فسلجي أولي بمستوى العظم عند التركيب ويستقر بدونه التهاب"
            ,
            bLabel: "Pathological Bone Loss",
            bText: "فقدان عظمي مستمر يتجاوز مستوى الـ initial remodeling ويصاحبه التهاب"
          }
        }
      },
      {
        id: "p4-t2",
        indexLabel: "الموضوع 2 · المحور 4 (الشريحة 13)",
        titleEn: "Supportive & Maintenance Management Protocol",
        titleAr: "بروتوكول المتابعة الداعمة والصيانة للحفاظ على صحة الأنسجة حول الزرعات",
        simId: "p4-maintenance-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): برنامج الصيانة الدورية كل 6 أشهر وإزالة البيوفيلم",
        segments: [
          {
            enHtml: `<h4>Management</h4>
              <ul>
                <li><mark class="hl-func" data-pair="1">Supportive and maintenance are essential for maintaining healthy peri-implant tissue.</mark></li>
                <li><mark class="hl-class" data-pair="2">The frequency of maintenance visits is based on:</mark>
                  <ol type="a">
                    <li><mark class="hl-cause" data-pair="3">patient risk indicators (such as health status and smoking)</mark></li>
                    <li><mark class="hl-cause" data-pair="4">homecare compliance (such as brushing and flossing)</mark></li>
                    <li><mark class="hl-cause" data-pair="5">prosthetic design</mark></li>
                  </ol>
                </li>
                <li><mark class="hl-num" data-pair="6">Generally, a 6-month visit interval or shorter is preferred.</mark></li>
                <li><mark class="hl-func" data-pair="7">At these visits, peri-implant probing, assessment of bleeding on probing and, if warranted, a radiographic examination is performed.</mark></li>
                <li><mark class="hl-func" data-pair="8">An oral hygiene assessment and instruction of patient-administered plaque control is required.</mark></li>
                <li><mark class="hl-exam" data-pair="9">Mechanical instrumentation of implant sites to remove biofilm is mandatory.</mark></li>
              </ul>`,
            iqHtml: `<p>زين دكتور الزرعة صارت Healthy بس هل نعوف المراجع يروح وما نشوفه بعد؟ طبعاً لا! بسلايد 13 يكلك:</p>
              <ul>
                <li><mark class="hl-func" data-pair="1">العناية الداعمة والصيانة (Supportive and maintenance) شي جوهري حتى نحافظ على صحة الأنسجة حول الزرعة.</mark></li>
                <li><mark class="hl-class" data-pair="2">كم مرة نجيب المراجع للصيانة؟ التكرار يعتمد على 3 عوامل:</mark>
                  <ol>
                    <li><mark class="hl-cause" data-pair="3">مؤشرات الخطر عند المريض (patient risk indicators) مثل حالته الصحية والتدخين.</mark></li>
                    <li><mark class="hl-cause" data-pair="4">التزامه بالعناية بالبيت (homecare compliance) مثل التفريش والخيط.</mark></li>
                    <li><mark class="hl-cause" data-pair="5">تصميم التركيبة التعويضية (prosthetic design)</mark> يعني سهلة التنظيف لو تجمع أكل جواها.</li>
                  </ol>
                </li>
                <li>بصورة عامة وركزلي على هذا الرقم بالامتحان: <mark class="hl-num" data-pair="6">يفضّل تكون الزيارة كل 6 أشهر أو أقصر (6-month visit interval or shorter).</mark></li>
                <li>وشتسويله من يجيك بهالزيارة؟ <mark class="hl-func" data-pair="7">نفحص عمق الجيب حول الزرعة (probing) ونقيم النزيف عند الفحص (BOP) وإذا استدعت الحاجة ناخذله صورة أشعة (radiographic examination).</mark></li>
                <li><mark class="hl-func" data-pair="8">ونقيم نظافة فمه ونعلمه شلون يسيطر عالبلاك بالبيت (patient-administered plaque control).</mark></li>
                <li>وأخيراً خط أحمر: <mark class="hl-exam" data-pair="9">التنظيف الميكانيكي لمواقع الزرعة حتى نزيل طبقة البكتيريا (biofilm) هو إجراء إلزامي (mandatory) بكل زيارة!</mark></li>
              </ul>`
          }
        ],
        helperNote: "كلمة mandatory بسلايد 13 كلش مهمة بالامتحان: Mechanical instrumentation لإزالة الـ biofilm إلزامي وليس اختياري بينما الأشعة تُؤخذ عند الحاجة (if warranted).",
        review: {
          simpleWay: "الزرعة مثل السيارة الراقية تحتاج سيرفس دوري! نجيب المراجع كل 6 months أو أقل حسب 3 شغلات: عوامل الخطر مالته (صحته والتدخين) والتزامه بالبيت والتفريش وتصميم التركيبة. وبكل زيارة نفحص probe + BOP وأشعة إذا احتاجينا ونعلمه التفريش ونسوي تنظيف mechanical instrumentation لإزالة الـ biofilm لأن هذا mandatory",
          focusPoints: [
            "تكرار زيارات الصيانة يعتمد على: patient risk indicators (health status & smoking) + homecare compliance (brushing & flossing) + prosthetic design",
            "المدة المفضلة بين الزيارات هي 6-month visit interval or shorter",
            "بكل زيارة نسوي: probing + BOP + radiographic exam (if warranted) + oral hygiene instruction",
            "إزالة الـ biofilm بالـ mechanical instrumentation هي خطوة mandatory"
          ],
          terms: [
            {
              en: "6-month visit interval or shorter",
              iq: "الموعد القياسي المفضل لمراجعة الصيانة الدورية للزرعات وقد يقصر إلى 3 أو 4 أشهر بالمرضى الأكثر خطورة"
            },
            {
              en: "If warranted (Radiograph)",
              iq: "أخذ الأشعة بالصيانة يكون عند الحاجة السريرية مثل ارتفاع الـ PD أو وجود نزيف وقيح وليس عشوائياً"
            }
          ],
          compare: {
            title: "ما هو إلزامي vs عند الحاجة في زيارة الصيانة",
            aLabel: "Mandatory Every Visit",
            aText: "فحص الـ probing وتقييم الـ BOP وتعليمات النظافة وإزالة الـ biofilm ميكانيكياً"
            ,
            bLabel: "If Warranted (Conditional)",
            bText: "الفحص الشعاعي (Radiographic examination) يُجرى عند وجود مؤشرات سريرية تستدعي ذلك"
          }
        }
      }
    ]
  },
  {
    pageNumber: 5,
    titleEn: "Peri-Implant Mucositis: Clinical Features, Etiology, Risk Indicators & Histology",
    titleAr: "التهاب الغشاء المخاطي حول الزرعة: الصفات السريرية والمسببات والنسيجيات",
    subtitle: "Periodontology & Implantology · Slides 14–16 · Module 5",
    topics: [
      {
        id: "p5-t1",
        indexLabel: "الموضوع 1 · المحور 5 (الشرائح 14–15)",
        titleEn: "Reversibility, Clinical Characteristics, PD Increase, 3-Week Resolution, Etiology & Risk Indicators",
        titleAr: "قابلية الشفاء والأعراض السريرية وسبب زيادة عمق الفحص ومدة الشفاء وعوامل الخطر",
        simId: "p5-mucositis-clinical-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): علامات الـ Peri-implant mucositis وتراجع مقاومة الفحص",
        segments: [
          {
            enHtml: `<h4>Peri-implant mucositis (Slides 14–15)</h4>
              <p><mark class="hl-cause" data-pair="1">While there is strong evidence that peri-implant mucositis is caused by plaque, there is very limited evidence for non-plaque induced peri-implant mucositis.</mark> <mark class="hl-exam" data-pair="2">Peri-implant mucositis can be reversed with measures aimed at eliminating the plaque.</mark></p>
              <p>The following characteristics should be considered:</p>
              <p>1- <mark class="hl-warn" data-pair="3">The main clinical characteristic of peri-implant mucositis: is bleeding on gentle probing. Erythema, swelling and/or suppuration may also be present.</mark></p>
              <p>2- How does PD relate to the detection of peri-implant mucositis?</p>
              <p><mark class="hl-cause" data-pair="4">An increase in PD is often observed in the presence of peri-implant mucositis due to a) swelling b) decrease in probing resistance.</mark></p>
              <p>3- <mark class="hl-num" data-pair="5">Resolution of the clinical signs of inflammation may take more than 3 weeks following reinstitution of plaque/biofilm control.</mark></p>
              <p>4- <mark class="hl-cause" data-pair="6">The main etiological factor for peri-implant mucositis: The major etiological factor is plaque accumulation.</mark></p>
              <p>5- <mark class="hl-class" data-pair="7">The environmental and patient-specific risk indicators for peri-implant mucositis:</mark></p>
              <ol type="a">
                <li><mark class="hl-class" data-pair="8">Host response to the bacterial challenge may vary between patients.</mark></li>
                <li><mark class="hl-warn" data-pair="9">Smoking, c) diabetes mellitus, d) radiation therapy may modify the condition (risk indicators).</mark></li>
              </ol>`,
            iqHtml: `<p>هسه ننتقل للخانة الثانية بالتصنيف وهي <strong>التهاب الغشاء المخاطي حول الزرعة (Peri-implant mucositis)</strong>. شوف أول حقيقة ذهبية هنا: <mark class="hl-cause" data-pair="1">اكو دليل علمي قوي إن المسبب الرئيسي إله هو البلاك (plaque) بينما الأدلة على وجود التهاب بدون بلاك كلش محدودة.</mark> <mark class="hl-exam" data-pair="2">والخبر الحلو إن هذا الالتهاب قابل للعكس والشفاء تماماً (reversible) بس تشيل البلاك وتنظفه!</mark></p>
              <p>خل نشوف خصائصه بالعيادة:</p>
              <p>1- <mark class="hl-warn" data-pair="3">الصفة السريرية الرئيسية والأهم لالتهاب الغشاء المخاطي هي النزيف عند الفحص اللطيف بالمسبار (bleeding on gentle probing) وممكن هم نشوف احمرار وتورم و/أو قيح.</mark></p>
              <p>2- زين دكتور ليش هنا نشوف عمق الفحص (PD) زاد رغم إن العظم ما ذاب؟ <mark class="hl-cause" data-pair="4">الزيادة بالـ PD تصير بسببين: أولاً التورم والانتفاخ اللي يصعد اللثة لي فوك (swelling) وثانياً ضعف وقلة مقاومة الأنسجة الملتهبة لنفوذ المسبار (decrease in probing resistance)</mark> فيغوص أعمق شوية.</p>
              <p>3- رقم امتحاني مهم جداً: <mark class="hl-num" data-pair="5">اختفاء علامات الالتهاب السريرية ممكن ياخذ أكثر من 3 أسابيع (more than 3 weeks) بعد ما نرجع نسيطر عالبلاك والبيوفيلم!</mark> يعني مو تخلص تنظيف ثاني يوم تتوقع اللثة طابت.</p>
              <p>4- المسبب الأساسي مثل ما كلنا <mark class="hl-cause" data-pair="6">هو تراكم البلاك (plaque accumulation).</mark></p>
              <p>5- زين <mark class="hl-class" data-pair="7">شنو مؤشرات الخطر البيئية والخاصة بالمريض اللي تأثر عالحالة؟</mark></p>
              <ul>
                <li><mark class="hl-class" data-pair="8">استجابة مناعة المريض للبكتيريا تختلف من شخص للثاني (Host response).</mark></li>
                <li><mark class="hl-warn" data-pair="9">التدخين (Smoking) والسكري (diabetes mellitus) والعلاج الإشعاعي (radiation therapy) ذول يغيرون ويعدلون شدة الحالة كـ risk indicators.</mark></li>
              </ul>`
          }
        ],
        helperNote: "اربط الملاحظتين بالامتحان: (1) زيادة الـ PD بالـ Mucositis مو معناها ذوبان عظم دائماً وإنما swelling + decrease in probing resistance و(2) الشفاء يطول أكثر من 3 weeks حتى لو شلنا البلاك بالكامل.",
        review: {
          simpleWay: "الـ Peri-implant mucositis هو التهاب يسببه الـ plaque accumulation بس الحلو بيه إنه reversible يعني إذا شلنا البلاك يرجع يطيب بس يرادله أكثر من 3 weeks حتى تروح الأعراض. علامته الأساسية BOP بـ gentle probing وإذا زاد الـ PD هنا فالسبب مو العظم لا السبب swelling و decrease in probing resistance. واللي يزيدون الطين بلة هم التدخين والـ diabetes والـ radiation therapy",
          focusPoints: [
            "الـ Peri-implant mucositis سببه الرئيسي plaque accumulation وهو reversible بإزالة البلاك",
            "العلامة السريرية الأساسية هي bleeding on gentle probing وقد يوجد erythema و swelling و suppuration",
            "ارتفاع الـ PD هنا سببه: (a) swelling و (b) decrease in probing resistance",
            "الشفاء الكامل للعلامات السريرية قد يستغرق more than 3 weeks بعد السيطرة على البلاك",
            "مؤشرات الخطر: اختلاف الـ host response + smoking + diabetes mellitus + radiation therapy"
          ],
          terms: [
            {
              en: "Decrease in probing resistance",
              iq: "ترهل وضعف تماسك النسيج الملتهب مما يسمح للمسبار بالدخول لمسافة أعمق دون وجود ذوبان عظمي"
            },
            {
              en: "More than 3 weeks",
              iq: "المدة المتوقعة لاختفاء العلامات السريرية للالتهاب بعد إعادة ضبط السيطرة على البلاك"
            }
          ],
          compare: {
            title: "لماذا يرتفع الـ PD في الـ Mucositis vs Peri-implantitis؟",
            aLabel: "Peri-implant Mucositis",
            aText: "يرتفع الـ PD بسبب تورم اللثة (swelling) وضعف مقاومة الأنسجة (decrease in probing resistance) مع عظم سليم"
            ,
            bLabel: "Peri-implantitis",
            bText: "يرتفع الـ PD بسبب تدمير وفقدان العظم الداعم الفعلي حول الزرعة"
          }
        }
      },
      {
        id: "p5-t2",
        indexLabel: "الموضوع 2 · المحور 5 (الشريحة 16)",
        titleEn: "Histological Characteristics of Peri-Implant Mucositis (Supracrestal Containment)",
        titleAr: "الخصائص النسيجية لالتهاب الغشاء المخاطي وحدود انتشاره فوق العظم",
        simId: "p5-mucositis-histo-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الآفة الالتهابية المحصورة جانبياً في الـ Mucositis",
        segments: [
          {
            enHtml: `<h4>6- The histological characteristics of peri-implant mucositis: (Slide 16)</h4>
              <p><mark class="hl-def" data-pair="1">Peri-implant mucositis is characterized by a well-defined inflammatory lesion lateral to the junctional/pocket epithelium with</mark></p>
              <ol type="a">
                <li><mark class="hl-class" data-pair="2">an infiltrate rich in vascular structures</mark></li>
                <li><mark class="hl-class" data-pair="3">plasma cells</mark></li>
                <li><mark class="hl-class" data-pair="4">lymphocytes.</mark></li>
              </ol>
              <p><mark class="hl-exam" data-pair="5">The inflammatory infiltrate does not extend “apical” of the junctional/pocket epithelium into the supracrestal connective tissue zone.</mark></p>`,
            iqHtml: `<p>هسه ننزل جوا المجهر بسلايد 16 حتى نشوف ليش الـ Mucositis ما وصل للعظم بعده:</p>
              <p><mark class="hl-def" data-pair="1">يتميز التهاب الغشاء المخاطي حول الزرعة بآفة التهابية محددة المعالم (well-defined inflammatory lesion) كاعدة بصف ظهارة الارتباط أو الجيب (lateral to the junctional/pocket epithelium)</mark> وشنو مكوناتها؟</p>
              <ol>
                <li><mark class="hl-class" data-pair="2">ارتشاح غني بالتراكيب والأوعية الدموية (vascular structures)</mark></li>
                <li><mark class="hl-class" data-pair="3">خلايا البلازما (plasma cells)</mark></li>
                <li><mark class="hl-class" data-pair="4">والخلايا اللمفاوية (lymphocytes).</mark></li>
              </ol>
              <p>وهسه ركزلي على أهم جملة بسلايد 16 وتجي مقارنة ويا الـ Peri-implantitis دائماً: <mark class="hl-exam" data-pair="5">هذا الارتشاح الالتهابي ما ينزل لي جوا (does not extend apical) عن مستوى الـ junctional/pocket epithelium يعني ما يدخل لمنطقة النسيج الضام فوق العظم (supracrestal connective tissue zone)</mark> وبقى محصور فوك وهذا السبب اللي يحمي العظم لحد هسه!</p>`
          }
        ],
        helperNote: "احفظ الفارق النسيجي الدقيق: بالـ Mucositis الخلايا هي vascular structures + plasma cells + lymphocytes والآفة محصورة جانبياً وما تعبر apical إلى الـ supracrestal CT.",
        review: {
          simpleWay: "تحت المجهر آفة الـ Mucositis عبارة عن منطقة التهاب مرتبة ومحددة بصف الـ junctional/pocket epithelium متروسة أوعية دموية و plasma cells و lymphocytes. وأهم شي بالامتحان إن هاي الآفة ما تنزل apical للـ supracrestal connective tissue zone يعني بعدهة محصورة فوك وما واصلة للعظم",
          focusPoints: [
            "آفة الـ Mucositis تكون well-defined وموقعها lateral to the junctional/pocket epithelium",
            "تتكون من: vascular structures + plasma cells + lymphocytes",
            "قاعدة ذهبية: لا تمتد apical أبعد من الـ junctional/pocket epithelium ولا تدخل الـ supracrestal connective tissue zone"
          ],
          terms: [
            {
              en: "Supracrestal connective tissue zone",
              iq: "منطقة النسيج الضام الواقعة فوق قمة العظم الحافي مباشرة والتي تبقى سليمة خالية من الالتهاب في حالة الـ Mucositis"
            },
            {
              en: "Well-defined inflammatory lesion",
              iq: "بؤرة التهاب واضحة الحدود متوضعة جانبياً بجانب ظهارة الجيب دون غزو عميق"
            }
          ],
          compare: {
            title: "مقارنة الخلايا والامتداد: Mucositis vs Peri-implantitis",
            aLabel: "Peri-implant Mucositis",
            aText: "محصورة lateral للـ JE ولا تعبر apical للـ supracrestal CT وتضم vessels + plasma cells + lymphocytes"
            ,
            bLabel: "Peri-implantitis",
            bText: "أكبر حجماً وتمتد apical عبر الـ JE وتضم كثافة عالية من plasma cells + macrophages + neutrophils"
          }
        }
      }
    ]
  },
  {
    pageNumber: 6,
    titleEn: "Peri-Implant Mucositis: Diagnosis & Non-Surgical Management",
    titleAr: "التهاب الغشاء المخاطي حول الزرعة: التشخيص والعلاج غير الجراحي",
    subtitle: "Periodontology & Implantology · Slides 17–18 · Module 6",
    topics: [
      {
        id: "p6-t1",
        indexLabel: "الموضوع 1 · المحور 6 (الشريحة 17)",
        titleEn: "Diagnostic Criteria for Peri-Implant Mucositis",
        titleAr: "المعايير التشخيصية الثلاثة لالتهاب الغشاء المخاطي حول الزرعة",
        simId: "p6-mucositis-dx-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تشخيص الـ Mucositis سريرياً وشعاعياً بدون فقدان عظم",
        segments: [
          {
            enHtml: `<h4>Diagnosis of peri-implant mucositis requires: (Slide 17)</h4>
              <ul>
                <li><mark class="hl-warn" data-pair="1">visual signs of inflammation (erythema and swelling)</mark></li>
                <li><mark class="hl-exam" data-pair="2">Presence of bleeding and/or suppuration on gentle probing with or without increased probing depth compared to previous examinations.</mark></li>
                <li><mark class="hl-def" data-pair="3">Absence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.</mark></li>
              </ul>`,
            iqHtml: `<p>هسه نجي لورقة التشخيص بالسلايد 17: دكتور شوكت تكتب بملف المراجع إن عنده <strong>Peri-implant mucositis</strong>؟ لازم تشوف هاي الشروط الثلاثة مجتمعة:</p>
              <ol>
                <li><mark class="hl-warn" data-pair="1">علامات بصرية واضحة للالتهاب باللثة وهي الاحمرار والتورم (erythema and swelling).</mark></li>
                <li><mark class="hl-exam" data-pair="2">وجود نزيف (bleeding) و/أو قيح (suppuration) عند الفحص اللطيف بالمسبار سواء اكو زيادة بعمق الجيب (PD) أو بدون زيادة مقارنة بالفحوصات السابقة (with or without increased probing depth)</mark> وهنا كلش انتبه لـ "with or without" لأنها تجي صح وخطأ!</li>
                <li><mark class="hl-def" data-pair="3">غياب أي فقدان عظمي يتجاوز تغيرات العظم الحافي الناتجة عن إعادة التشكيل الأولية (initial bone remodeling)</mark> يعني بالأشعة العظم بعده واكف بمكانه الطبيعي.</li>
              </ol>`
          }
        ],
        helperNote: "كلمة السر بالامتحان للتفريق بين تشخيص Mucositis و Peri-implantitis: في الـ Mucositis قد يزيد الـ PD أو لا يزيد (with or without) والأهم عدم وجود bone loss إضافي.",
        review: {
          simpleWay: "تشخيص الـ Mucositis بـ 3 نقاط سريعة: (1) تشوف بعينك erythema + swelling (2) من تفحص بـ gentle probing تشوف bleeding و/أو suppuration سواء زاد الـ PD أو ما زاد (3) بالأشعة ماكو bone loss أكثر من الـ initial bone remodeling",
          focusPoints: [
            "علامات الالتهاب البصرية المطلوبة: erythema و swelling",
            "النزيف و/أو القيح عند gentle probing مع عبارة مهمة جداً: with or without increased probing depth",
            "شرط النفي الحاسم: Absence of bone loss بعد الـ initial bone remodeling"
          ],
          terms: [
            {
              en: "With or without increased PD",
              iq: "وجود زيادة بعمق الجيب ليس شرطاً إجبارياً في الـ Mucositis فقد يزيد بسبب التورم أو يبقى كما هو"
            },
            {
              en: "Gentle probing",
              iq: "الفحص اللطيف بمسبار اللثة دون قوة مفرطة حتى لا نجرح الأنسجة السليمة ونحصل نزيفاً كاذباً"
            }
          ],
          compare: {
            title: "الحد الفاصل في التشخيص: Mucositis vs Health",
            aLabel: "Peri-implant Health",
            aText: "غياب علامات الالتهاب وغياب BOP/suppuration وعدم زيادة الـ PD وغياب فقدان العظم"
            ,
            bLabel: "Peri-implant Mucositis",
            bText: "وجود erythema و swelling و BOP/suppuration مع أو بدون زيادة PD وغياب فقدان العظم"
          }
        }
      },
      {
        id: "p6-t2",
        indexLabel: "الموضوع 2 · المحور 6 (الشريحة 18)",
        titleEn: "Treatment of Peri-Implant Mucositis: Non-Surgical Mechanical Tools & Adjunctive Therapies",
        titleAr: "علاج التهاب الغشاء المخاطي: الأدوات الميكانيكية غير الجراحية والعلاجات المساعدة",
        simId: "p6-nonsurgical-tools-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): أدوات تنظيف الزرعة غير الجراحية ومحدودية العلاجات المساعدة",
        segments: [
          {
            enHtml: `<h4>Treatment (Slide 18)</h4>
              <p>1. <mark class="hl-func" data-pair="1">Non-surgical mechanical therapy and oral hygiene measures are useful in treating peri-implant mucositis.</mark></p>
              <p><mark class="hl-class" data-pair="2">The non-surgical mechanical therapy tools are metal (e.g. titanium) curettes, and ultrasonic curettes with the plastic sleeve, power-driven air-polishing devices.</mark></p>
              <p><mark class="hl-warn" data-pair="3">The additional use of adjunctive therapies (such as antiseptic, antibiotic, antimicrobial, laser-assisted and probiotic therapies) provides only minimal clinical improvements in bleeding tendency and pocket reduction.</mark></p>
              <p>2. <mark class="hl-func" data-pair="4">Maintenance care</mark></p>`,
            iqHtml: `<p>هسه شخصنا المريض عنده Mucositis شلون نعالجه بسلايد 18؟ هل نفتح جراحة؟ لا دكتور نبدأ بعلاج بسيط وفعال:</p>
              <ol>
                <li><mark class="hl-func" data-pair="1">العلاج الميكانيكي غير الجراحي (Non-surgical mechanical therapy) وإجراءات نظافة الفم (oral hygiene measures) كلش مفيدات بعلاج الـ peri-implant mucositis.</mark></li>
                <li>شنو الأدوات اللي ننظف بيها الزرعة بدون ما نشخط سطح التيتانيوم ونخربه؟ احفظهن ثلاثتهن زين: <mark class="hl-class" data-pair="2">مجارف معدنية مثل مجارف التيتانيوم (titanium curettes) ورؤوس الألتراسونيك اللي بيها غلاف بلاستيكي (ultrasonic curettes with the plastic sleeve) وأجهزة التلميع بالهواء والباودر (power-driven air-polishing devices).</mark></li>
                <li>زين دكتور إذا واحد كالك خل أنطي للمريض مضاد حيوي أو غسول مطهر أو ليزر أو بروبايوتك ويا التنظيف حتى يطيب أسرع؟ شوف المحاضرة شتكلك: <mark class="hl-warn" data-pair="3">الاستخدام الإضافي للعلاجات المساعدة (adjunctive therapies) مثل المطهرات والمضادات الحيوية ومضادات الميكروبات والليزر والبروبايوتك ينطي تحسن سريري قليل كلش (minimal clinical improvements) بتقليل النزيف وتقليص الجيب</mark> يعني الأساس هو التنظيف الميكانيكي وتفريش المريض!</li>
                <li>والخطوة الثانية بعد ما يطيب؟ <mark class="hl-func" data-pair="4">نخليه على برنامج العناية والصيانة الدورية (Maintenance care)</mark> حتى ما يرجع الالتهاب.</li>
              </ol>`
          }
        ],
        helperNote: "انتبه لهذا السؤال المتكرر بالامتحانات: استخدام الـ laser أو antibiotics أو probiotics كـ adjunctive مع التنظيف بالـ Mucositis يعطي minimal clinical improvements فقط وليس بديلاً عن التنظيف الميكانيكي.",
        review: {
          simpleWay: "علاج الـ Mucositis ما يحتاج جراحة: (1) تنظيف non-surgical mechanical + تعليم المريض الـ oral hygiene. الأدوات الخاصة اللي ما تجرح الزرعة 3: titanium curettes و ultrasonic مع plastic sleeve و power-driven air-polishing. ولا تدوخ روحك بالـ adjunctive therapies مثل الـ laser والـ antibiotics والـ probiotics لأن فائدتها بالـ bleeding والـ pocket reduction بس minimal. و(2) نكمل ويا الـ maintenance care",
          focusPoints: [
            "الأساس العلاجي هو non-surgical mechanical therapy + oral hygiene measures",
            "الأدوات المخصصة: metal (e.g. titanium) curettes + ultrasonic curettes with plastic sleeve + power-driven air-polishing devices",
            "العلاجات المساعدة (antiseptic / antibiotic / antimicrobial / laser-assisted / probiotic) تعطي minimal clinical improvements فقط",
            "الخطوة الثانية بعد العلاج هي Maintenance care"
          ],
          terms: [
            {
              en: "Ultrasonic curettes with plastic sleeve",
              iq: "رؤوس جهاز التنظيف الفوق صوتي المغطاة بغلاف بلاستيكي خاص لمنع خدش معدن الزرعة"
            },
            {
              en: "Minimal clinical improvements",
              iq: "الفائدة السريرية المحدودة جداً التي تضيفها العلاجات المساعدة مقارنة بالتنظيف الميكانيكي وحده"
            }
          ],
          compare: {
            title: "تأثير العلاج الأساسي vs العلاجات المساعدة في الـ Mucositis",
            aLabel: "Mechanical + Oral Hygiene",
            aText: "حجر الأساس الفعال لإزالة البيوفيلم وعكس التهاب الغشاء المخاطي بالكامل"
            ,
            bLabel: "Adjunctive (Laser / Antibiotic / Probiotic)",
            bText: "تضيف فقط minimal clinical improvements في تقليل النزيف وعمق الجيب"
          }
        }
      }
    ]
  },
  {
    pageNumber: 7,
    titleEn: "Peri-Implantitis: Definition, Histology, Progression & Risk Indicators",
    titleAr: "التهاب ما حول الزرعة: التعريف والنسيجيات ونمط التطور ومؤشرات الخطر",
    subtitle: "Periodontology & Implantology · Slides 19–24 · Module 7",
    topics: [
      {
        id: "p7-t1",
        indexLabel: "الموضوع 1 · المحور 7 (الشرائح 19–21)",
        titleEn: "Definition, Clinical & Histological Features, and Non-Linear Accelerating Progression",
        titleAr: "تعريف التهاب ما حول الزرعة وخصائصه السريرية والنسيجية ونمط تقدمه المتسارع",
        simId: "p7-periimplantitis-histo-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): امتداد الآفة العميقة في الـ Peri-implantitis وتآكل العظم المتسارع",
        segments: [
          {
            enHtml: `<h4>Peri-implantitis (Slides 19–21)</h4>
              <p><mark class="hl-def" data-pair="1">Peri-implantitis was defined as a plaque-associated pathologic condition occurring in the tissue around dental implants.</mark> <mark class="hl-cause" data-pair="2">Peri-implant mucositis is assumed to precede peri-implantitis.</mark></p>
              <p>The following characteristics should be considered:</p>
              <p>1- <mark class="hl-warn" data-pair="3">Peri-implantitis sites exhibit clinical signs of inflammation: a) bleeding on probing and/or suppuration, b) increased probing depths and/or recession of the mucosal margin c) radiographic bone loss.</mark></p>
              <p>2- <mark class="hl-def" data-pair="4">The histological characteristics of peri-implantitis: Peri-implantitis lesions extend apical of the junctional/pocket epithelium and contain large numbers and densities of plasma cells, macrophages and neutrophils. In addition, peri-implantitis lesions are larger than those at peri-implant mucositis sites.</mark></p>
              <p>3- <mark class="hl-exam" data-pair="5">The onset and progression pattern of peri-implantitis: The onset of peri-implantitis may occur early during follow-up as indicated by radiographic data.</mark> <mark class="hl-warn" data-pair="6">Peri-implantitis, in the absence of treatment, seems to progress in a non-linear and accelerating pattern.</mark> <mark class="hl-diff" data-pair="7">Data suggest that the progression of peri-implantitis appears to be faster than that observed in periodontitis.</mark></p>`,
            iqHtml: `<p>هسه وصلنا للخطر الكبير وهو القسم الثالث: <strong>التهاب ما حول الزرعة (Peri-implantitis)</strong>.</p>
              <p><mark class="hl-def" data-pair="1">يتعرف الـ Peri-implantitis على إنه حالة مرضية مرتبطة بالبلاك (plaque-associated pathologic condition) تصير بالأنسجة المحيطة بالزرعات السنية.</mark> <mark class="hl-cause" data-pair="2">ونفترض سريرياً إن الـ peri-implant mucositis يسبق حدوث الـ peri-implantitis</mark> يعني يبدأ باللثة أول بعدين ينزل للعظم.</p>
              <p>1- <mark class="hl-warn" data-pair="3">مواقع الـ Peri-implantitis تطلع بيها علامات الالتهاب السريرية التالية: أولاً نزيف عند الفحص و/أو قيح (BOP and/or suppuration) ثانياً زيادة بعمق الجيوب و/أو انحسار بحافة الغشاء المخاطي (recession of the mucosal margin) وثالثاً فقدان عظمي واضح بالأشعة (radiographic bone loss).</mark></p>
              <p>2- تحت المجهر بسلايد 20 شوف الفرق الكارثي عن الـ Mucositis: <mark class="hl-def" data-pair="4">آفات الـ Peri-implantitis تمتد للأسفل (extend apical) أبعد من الـ junctional/pocket epithelium وتحتوي على أعداد وكثافات كبيرة من خلايا البلازما (plasma cells) والبلعميات الكبيرة (macrophages) والعدلات (neutrophils) وفوك هذا حجم الآفة يكون أكبر (larger) من آفات الـ mucositis.</mark></p>
              <p>3- وسلايد 21 هذا كله يجي أسئلة وزارية ركزلي بيه: <mark class="hl-exam" data-pair="5">بداية الـ peri-implantitis ممكن تصير بوقت مبكر خلال المتابعة حسب ما تبين الأشعة (occur early during follow-up).</mark> <mark class="hl-warn" data-pair="6">وإذا عيفناه بدون علاج فهذا المرض يتطور بنمط غير خطي ومتسارع (non-linear and accelerating pattern)</mark> يعني مو يمشي شوية شوية لا يتسارع فجأة! <mark class="hl-diff" data-pair="7">والبيانات تكول إن سرعة تطور الـ peri-implantitis أسرع من التهاب النسج الداعمة حول الأسنان (faster than periodontitis).</mark></p>`
          }
        ],
        helperNote: "اربط 3 مصطلحات ذكية من سلايد 20 و 21: (1) الخلايا الجديدة بالـ Peri-implantitis هي Macrophages و Neutrophils مع Plasma cells (2) نمط التقدم Non-linear and accelerating (3) أسرع من الـ Periodontitis.",
        review: {
          simpleWay: "الـ Peri-implantitis هو مرض مرتبط بالـ plaque ويسبقه Mucositis دائماً. يتميز بـ BOP/pus + زيادة PD أو recession + radiographic bone loss. وتحت المجهر الآفة أكبر وتعبر apical للـ junctional epi وبيها plasma cells و macrophages و neutrophils بكثافة. والأخطر إن بدايته قد تكون early بالـ follow-up ويتطور بطريقة non-linear and accelerating وأسرع من الـ periodontitis",
          focusPoints: [
            "تعريفه: plaque-associated pathologic condition ويسبقه peri-implant mucositis",
            "ثلاثة أعراض: BOP/suppuration + زيادة PD و/أو mucosal recession + radiographic bone loss",
            "النسيجيات: أكبر حجماً وتمتد apical للـ JE وتضم أعداد كثيفة من plasma cells + macrophages + neutrophils",
            "البداية قد تكون early during follow-up ونمط التقدم non-linear and accelerating وأسرع من periodontitis"
          ],
          terms: [
            {
              en: "Non-linear and accelerating pattern",
              iq: "نمط تطور المرض إذا تُرك بدون علاج حيث يتسارع ذوبان العظم بمعدل متزايد وليس بخط ثابت بطيء"
            },
            {
              en: "Macrophages & Neutrophils",
              iq: "خلايا مناعية حادة ومزمنة تظهر بأعداد وكثافات عالية عند تحول الالتهاب إلى peri-implantitis مدمر للعظم"
            }
          ],
          compare: {
            title: "سرعة التقدم: Peri-implantitis vs Periodontitis",
            aLabel: "Periodontitis (Natural Tooth)",
            aText: "وجود الـ PDL والـ cementum والألياف المنغرزة والتروية الغنية يبطئ غزو الالتهاب"
            ,
            bLabel: "Peri-implantitis (Implant)",
            bText: "يتقدم بنمط non-linear accelerating pattern وبسرعة أكبر (faster) من الـ periodontitis"
          }
        }
      },
      {
        id: "p7-t2",
        indexLabel: "الموضوع 2 · المحور 7 (الشرائح 22–24)",
        titleEn: "Risk Indicators (Major, Inconclusive, Limited, Undetermined) & Iatrogenic Bone Loss",
        titleAr: "مؤشرات الخطر الرئيسية والمحدودة وغير المحسومة وفقدان العظم علاجي المنشأ",
        simId: "p7-risk-cement-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): الإسمنت المتبقي تحت اللثة وسوء التموضع وعوامل الخطر",
        segments: [
          {
            enHtml: `<h4>4- The major risk indicators for peri-implantitis: (Slides 22–23)</h4>
              <ol type="a">
                <li><mark class="hl-exam" data-pair="1">history of severe periodontitis</mark></li>
                <li><mark class="hl-exam" data-pair="2">poor plaque control</mark></li>
                <li><mark class="hl-exam" data-pair="3">no regular maintenance care after implant therapy.</mark></li>
              </ol>
              <p><mark class="hl-diff" data-pair="4">Data identifying smoking and diabetes as potential risk indicators for peri-implantitis are inconclusive.</mark></p>
              <p><mark class="hl-cause" data-pair="5">There is some limited evidence linking peri-implantitis to factors such as post-restorative presence of submucosal cement and positioning of implants that does not facilitate oral hygiene and maintenance.</mark></p>
              <p><mark class="hl-class" data-pair="6">The role of a) peri-implant keratinized mucosa b) occlusal overload c) titanium particles d) bone compression necrosis e) micromotion and biocorrosion as risk indicators for peri-implantitis remains to be determined.</mark></p>
              <h4>5- Bone Loss Associated With Inflammation vs Iatrogenic Factors (Slide 24)</h4>
              <p><mark class="hl-def" data-pair="7">Observational studies have indicated that crestal bone level changes at implants are typically associated with clinical signs of inflammation.</mark></p>
              <p><mark class="hl-warn" data-pair="8">However, there are situations in which peri-implant bone loss may occur due to iatrogenic factors, including malpositioning of the implant or surgical trauma.</mark></p>`,
            iqHtml: `<p>هسه نجي لسلايدات 22 و 23 و 24 وهذني منجم أسئلة MCQ لأن يقسمن عوامل الخطر حسب قوة الدليل العلمي:</p>
              <p><strong>أولاً: المؤشرات الرئيسية القوية المؤكدة للـ peri-implantitis (ثلاثة لازم تحفظهن):</strong></p>
              <ol>
                <li><mark class="hl-exam" data-pair="1">تاريخ مرضي بالتهاب نسج داعمة شديد (history of severe periodontitis)</mark></li>
                <li><mark class="hl-exam" data-pair="2">ضعف السيطرة عالبلاك (poor plaque control)</mark></li>
                <li><mark class="hl-exam" data-pair="3">عدم وجود صيانة دورية منتظمة بعد علاج الزراعة (no regular maintenance care after implant therapy).</mark></li>
              </ol>
              <p><strong>ثانياً انتبه للخدعة:</strong> <mark class="hl-diff" data-pair="4">البيانات اللي تحدد التدخين والسكري كمؤشرات خطر للـ peri-implantitis هي بيانات غير حاسمة (inconclusive)</mark> شوف بالـ Mucositis كال modify condition أما بالـ Peri-implantitis كال inconclusive!</p>
              <p><strong>ثالثاً: عوامل بأدلة محدودة (limited evidence):</strong> <mark class="hl-cause" data-pair="5">مثل وجود إسمنت متبقي تحت اللثة بعد التلبيس (submucosal cement) أو وضع الزرعة بمكان وزاوية ما تسهل التنظيف والصيانة.</mark></p>
              <p><strong>رابعاً: عوامل دورها بعده قيد التحديد (remains to be determined) وعددها 5:</strong> <mark class="hl-class" data-pair="6">(a) اللثة المتقرنة حول الزرعة (b) الحمل الإطباقي الزائد (occlusal overload) (c) جزيئات التيتانيوم (titanium particles) (d) نخر ضغط العظم (bone compression necrosis) (e) الحركة الدقيقة والتآكل الحيوي (micromotion and biocorrosion).</mark></p>
              <p>وبسلايد 24 نختمها بملاحظة عيادة دقيقة: <mark class="hl-def" data-pair="7">الدراسات تبين إن تغيرات العظم الحافي عادة ترافقها علامات التهاب</mark> <mark class="hl-warn" data-pair="8">بس أحياناً يصير فقدان عظم بسبب أخطاء طبية (iatrogenic factors) مثل سوء تموضع الزرعة (malpositioning) أو الرض الجراحي (surgical trauma).</mark></p>`
          }
        ],
        helperNote: "فرّق بدقة في الامتحان بين 4 مستويات من الأدلة في سلايدات 22–23: (1) Major/Strong: تاريخ severe periodontitis + poor plaque + عدم وجود regular maintenance. (2) Inconclusive: smoking & diabetes. (3) Limited: submucosal cement + سوء تموضع يعيق التنظيف. (4) Remains to be determined: 5 عوامل.",
        review: {
          simpleWay: "أقوى 3 أسباب للـ peri-implantitis هي: مريض كان عنده severe periodontitis و poor plaque control وما يجي للـ maintenance. أما التدخين والسكري هنا أدلتهم inconclusive! والإسمنت الجوا اللثة (submucosal cement) ومكان الزرعة الغلط أدلتهم limited. والباقيين الـ 5 (الـ keratinized mucosa والـ occlusal overload وجزيئات التيتانيوم ونخر الضغط والـ micromotion/biocorrosion) بعدهم remains to be determined. وبعض المرات يذوب العظم مو من بكتيريا بل iatrogenic بسبب malpositioning أو surgical trauma",
          focusPoints: [
            "الـ 3 Major risk indicators: history of severe periodontitis + poor plaque control + no regular maintenance care",
            "التدخين والسكري في الـ Peri-implantitis أدلتهما inconclusive",
            "أدلة محدودة (limited evidence): post-restorative submucosal cement + implant positioning غير المسهل للتنظيف",
            "دوره لا يزال قيد التحديد (5 عوامل): keratinized mucosa + occlusal overload + titanium particles + bone compression necrosis + micromotion & biocorrosion",
            "فقدان العظم الـ iatrogenic قد يحدث بسبب malpositioning of the implant أو surgical trauma"
          ],
          terms: [
            {
              en: "Submucosal cement",
              iq: "بقايا إسمنت التثبيت الفائض المتسرب تحت اللثة حول التاج مما يحجز البكتيريا ويهيج الأنسجة"
            },
            {
              en: "Iatrogenic bone loss",
              iq: "فقدان عظمي ناتج عن إجراء الطبيب نفسه مثل وضع الزرعة بزاوية خاطئة أو تسخين العظم والرض الجراحي"
            }
          ],
          compare: {
            title: "تصنيف قوة الدليل العلمي لعوامل الخطر",
            aLabel: "Major Risk Indicators (Strong)",
            aText: "History of severe periodontitis + poor plaque control + no regular maintenance care"
            ,
            bLabel: "Inconclusive vs Limited",
            bText: "Inconclusive (Smoking & Diabetes) vs Limited (Submucosal cement & poor hygiene positioning)"
          }
        }
      }
    ]
  },
  {
    pageNumber: 8,
    titleEn: "Peri-Implantitis: Diagnosis (With/Without Baseline), Treatment & Clinical Cases",
    titleAr: "التهاب ما حول الزرعة: التشخيص بوجود أو غياب السجلات والعلاج الجراحي وغير الجراحي والحالات السريرية",
    subtitle: "Periodontology & Implantology · Slides 25–32 · Module 8",
    topics: [
      {
        id: "p8-t1",
        indexLabel: "الموضوع 1 · المحور 8 (الشرائح 25–26 و 31)",
        titleEn: "Diagnosis of Peri-Implantitis (With vs Without Previous Data) & Clinical Case 1a–1d",
        titleAr: "معايير تشخيص التهاب ما حول الزرعة مع أو بدون فحوصات سابقة وتطبيق الحالة السريرية 1a–1d",
        simId: "p8-case-dx-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): تشخيص ≥6 mm و ≥3 mm وصور الأشعة والقيح بالحالة 1a–1d",
        segments: [
          {
            enHtml: `<h4>Diagnosis of peri-implantitis requires: (Slide 25)</h4>
              <ul>
                <li><mark class="hl-warn" data-pair="1">Visual signs of inflammation.</mark></li>
                <li><mark class="hl-warn" data-pair="2">Presence of bleeding and/or suppuration on gentle probing.</mark></li>
                <li><mark class="hl-exam" data-pair="3">Increased probing depth compared to previous examinations.</mark></li>
                <li><mark class="hl-exam" data-pair="4">Presence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.</mark></li>
              </ul>
              <h4>In the absence of previous examination data diagnosis of peri-implantitis can be based on the combination of: (Slide 26)</h4>
              <ul>
                <li><mark class="hl-warn" data-pair="5">Presence of bleeding and/or suppuration on gentle probing.</mark></li>
                <li><mark class="hl-num" data-pair="6">Probing depths of ≥6 mm.</mark></li>
                <li><mark class="hl-num" data-pair="7">Bone levels ≥3 mm apical of the most coronal portion of the intraosseous part of the implant.</mark></li>
              </ul>
              <h4>Clinical &amp; Radiographic Case Correlation (Slide 31: 1a–1d)</h4>
              <p><mark class="hl-class" data-pair="8">Panels 1a &amp; 1b: periapical radiographs showing progressive crestal bone loss around two splinted mandibular implants. Panels 1c &amp; 1d: profuse bleeding and purulent suppuration around the prosthesis with a periodontal probe demonstrating a deep pocket (≥6 mm).</mark></p>`,
            iqHtml: `<p>هسه نجي لأهم سلايدين بالمحاضرة كلها (سلايد 25 و 26) ومعاهن الحالة السريرية الحقيقية بسلايد 31!</p>
              <p><strong>الحالة الأولى: إذا عندك فحوصات وأشعة قديمة للمريض (Baseline موجود — سلايد 25) تشخيص الـ Peri-implantitis يتطلب 4 شغلات:</strong></p>
              <ol>
                <li><mark class="hl-warn" data-pair="1">علامات بصرية للالتهاب.</mark></li>
                <li><mark class="hl-warn" data-pair="2">نزيف و/أو قيح عند الفحص اللطيف بالمسبار.</mark></li>
                <li><mark class="hl-exam" data-pair="3">زيادة في عمق الجيب (PD) مقارنة بالفحوصات السابقة.</mark></li>
                <li><mark class="hl-exam" data-pair="4">وجود فقدان عظمي يتجاوز تغيرات العظم الحافي الناتجة عن إعادة التشكيل الأولية.</mark></li>
              </ol>
              <p><strong>الحالة الثانية (وهي الأهم بالامتحان!) إذا المراجع جايك أول مرة وما عنده لا أشعة ولا فحوصات قديمة (In the absence of previous examination data — سلايد 26):</strong> هنا نشخصه بالجمع بين 3 شروط وأرقام ثابتة احفظهن صم:</p>
              <ol>
                <li><mark class="hl-warn" data-pair="5">وجود نزيف و/أو قيح عند الفحص اللطيف بالمسبار.</mark></li>
                <li><mark class="hl-num" data-pair="6">عمق الجيب (Probing depths) يكون 6 ملم فما فوق (≥6 mm).</mark></li>
                <li><mark class="hl-num" data-pair="7">مستوى العظم يكون نازل 3 ملم فما فوق للأسفل (≥3 mm apical) من أعلى نقطة بالجزء المغروز بالعظم من الزرعة.</mark></li>
              </ol>
              <p>وشوف تطبيق هاي الأرقام بحالة سريرية حقيقية بسلايد 31: <mark class="hl-class" data-pair="8">بالصور 1a و 1b الأشعة تبين ذوبان عظمي واضح حول زرعتين بالفك السفلي وبصورة 1c اللثة حمرة وتنزف وتطلع قيح أبيض غزير وبصورة 1d المسبار غايص بالجيب لحد 6 ملم وأكثر!</mark></p>`
          }
        ],
        helperNote: "الرقمان الذهبيان في غياب الـ baseline data (سلايد 26): PD ≥ 6 mm + Bone level ≥ 3 mm apical من أعلى الجزء الـ intraosseous للزرعة + وجود BOP/suppuration.",
        review: {
          simpleWay: "إذا عندنا سجلات قديمة نشخص الـ Peri-implantitis بـ: علامات التهاب + BOP/pus + زيادة PD + bone loss بعد الـ initial remodeling. وإذا اجه مريض غريب ما عنده baseline؟ نحفظ معادلة 6 و 3: وجود BOP/pus + عمق جيب ≥6 mm + نزول العظم ≥3 mm apical عن أعلى نقطة بجزء الزرعة داخل العظم. وهذا كله واضح بصور الحالة 1a–1d",
          focusPoints: [
            "مع وجود سجل قديم: visual inflammation + BOP/suppuration + increased PD + bone loss beyond initial remodeling",
            "مع غياب السجل القديم (No previous data): BOP/suppuration + PD ≥ 6 mm + Bone level ≥ 3 mm apical of most coronal intraosseous part",
            "صور سلايد 31 (1a–1d) تطبق المعايير على الواقع: radiographic bone loss + profuse suppuration & bleeding + deep pocket probing"
          ],
          terms: [
            {
              en: "PD ≥ 6 mm & Bone ≥ 3 mm",
              iq: "العتبتان التشخيصيتان الحاسمتان لتشخيص الـ peri-implantitis عند عدم توفر فحوصات وأشعة سابقة"
            },
            {
              en: "Most coronal intraosseous part",
              iq: "أعلى نقطة في الجزء العظمي الخشن المغروز داخل العظم من الزرعة والتي يُقاس منها هبوط العظم ≥3 mm"
            }
          ],
          compare: {
            title: "تشخيص الـ Peri-implantitis: مع السجلات vs بدونها",
            aLabel: "With Previous Data",
            aText: "نقارن الزيادة في الـ PD وفقدان العظم الإضافي عن مستوى الـ baseline مع الالتهاب والنزيف"
            ,
            bLabel: "Without Previous Data",
            bText: "نعتمد على الثلاثي الصارم: BOP/suppuration + PD ≥6 mm + Bone level ≥3 mm apical"
          }
        }
      },
      {
        id: "p8-t2",
        indexLabel: "الموضوع 2 · المحور 8 (الشرائح 27–30 و 32)",
        titleEn: "Treatment of Peri-Implantitis (Non-Surgical, Resective & Regenerative Surgery, Maintenance & Slide 32)",
        titleAr: "علاج التهاب ما حول الزرعة: غير الجراحي والجراحة الاستئصالية مقابل التجديدية والصيانة وحالة الشريحة 32",
        simId: "p8-treatment-surg-sim",
        simMode: "studio",
        simTitle: "استوديو تشريحي تفاعلي (4 طبقات): المقارنة الجراحية بين Resective و Regenerative والشريحة 32",
        segments: [
          {
            enHtml: `<h4>Treatment (Slides 27–30)</h4>
              <p>The treatment includes:</p>
              <p>1. <mark class="hl-func" data-pair="1">Non-surgical therapy: it usually provides clinical improvements, but may not be sufficient to treat advanced cases. It allows the clinician time to evaluate the healing response of the tissues and the patient’s ability to perform effective oral hygiene measures. Mechanical therapy can be supplemented with locally delivered antibiotics and anti-septics.</mark></p>
              <p>2. <mark class="hl-class" data-pair="2">Surgical interventions: surgical approaches usually include either resective or regenerative procedures.</mark></p>
              <ul>
                <li><mark class="hl-diff" data-pair="3">Resective treatment involves removing the infected tissue around the implant and smoothing the surface of the implant to remove any residual bacteria. This approach can be effective in stopping the progression of periimplantitis, but it does not typically result in new bone growth.</mark></li>
                <li><mark class="hl-func" data-pair="4">Regenerative treatment, aims to restore the lost bone and soft tissue around the implant. This may involve the use of bone grafts, membrane barriers, growth factors, or other techniques to promote the growth of new bone and tissue. While regenerative treatment can be more complex and costly than resective treatment, it may offer a more long-lasting solution by addressing the underlying bone loss.</mark></li>
              </ul>
              <p><mark class="hl-exam" data-pair="5">The choice of treatment approach will depend on a) the severity of the periimplantitis b) the amount of bone loss c) other factors specific to the individual patient</mark></p>
              <p>3. <mark class="hl-func" data-pair="6">Maintenance care</mark></p>
              <h4>Intraoperative Surgical Defect View (Slide 32)</h4>
              <p><mark class="hl-warn" data-pair="7">Clinical surgical flap reflection around an anterior implant demonstrating exposed titanium threads and a deep osseous defect requiring decontamination and resective or regenerative surgical therapy.</mark></p>`,
            iqHtml: `<p>وصلنا لنهاية المحاضرة شلون نعالج مريض الـ <strong>Peri-implantitis</strong>؟ شوف الخطة تمشي بـ 3 مراحل واضحة:</p>
              <p><strong>1- العلاج غير الجراحي (Non-surgical therapy — سلايد 27):</strong> <mark class="hl-func" data-pair="1">عادةً ينطي تحسن سريري بس قد ما يكون كافي لعلاج الحالات المتقدمة (advanced cases). فائدته ينطي للطبيب وقت حتى يقيم شفاء الأنسجة وقدرة المريض على تنظيف فمه بصورة فعالة ونكدر ندعم التنظيف الميكانيكي بمضادات حيوية موضعية ومطهرات (locally delivered antibiotics and anti-septics).</mark></p>
              <p><strong>2- التدخلات الجراحية (Surgical interventions — سلايدات 28–29):</strong> <mark class="hl-class" data-pair="2">وتشمل غالباً نوعين: إما جراحة استئصالية (resective) أو جراحة تجديدية (regenerative).</mark></p>
              <ul>
                <li><mark class="hl-diff" data-pair="3">العلاج الاستئصالي (Resective treatment): نشيل الأنسجة المصابة حول الزرعة وننعم سطح الزرعة (implantoplasty / smoothing) حتى نشيل أي بكتيريا باقية. هاي الطريقة فعالة بتوكيف تطور المرض بس انتبه ما ينتج عنها نمو عظم جديد عادةً!</mark></li>
                <li><mark class="hl-func" data-pair="4">العلاج التجديدي (Regenerative treatment): يهدف لترجيع العظم المفقود والأنسجة الرخوة حول الزرعة باستخدام طعوم عظمية (bone grafts) وأغشية حاجزة (membrane barriers) وعوامل نمو (growth factors) وغيرها. صحيح هي أكثر تعقيداً وتكلفة من الاستئصالي بس تنطي حل طويل الأمد أكثر لأنها تعالج نقص العظم الأساسي.</mark></li>
              </ul>
              <p><mark class="hl-exam" data-pair="5">وعلى شنو نعتمد باختيار نوع العلاج؟ على 3 أشياء: (a) شدة الـ peri-implantitis و(b) كمية فقدان العظم و(c) عوامل أخرى خاصة بكل مريض.</mark></p>
              <p><strong>3- الرعاية والصيانة (Maintenance care — سلايد 30):</strong> <mark class="hl-func" data-pair="6">المتابعة المستمرة حتى لا يرجع المرض.</mark></p>
              <p>وشوف سلايد 32 صورة حقيقية من غرفة العمليات: <mark class="hl-warn" data-pair="7">رفعنا شريحة لثوية كاملة (flap) حول زرعة أمامية وانكشفت خيوط التيتانيوم وحفرة العظم العميقة اللي نحتاج نعقمها ونقرر لها علاج استئصالي أو تجديدي!</mark></p>`
          }
        ],
        helperNote: "الفرق الجوهري بالامتحان بين الجراحتين: Resective توقف تقدم المرض وتنعم السطح لكن لا تبني عظماً جديداً بينما Regenerative أغلى وأعقد لكنها تبني عظماً وأنسجة جديدة بالـ bone grafts و membrane barriers و growth factors.",
        review: {
          simpleWay: "علاج الـ Peri-implantitis يبدأ بـ non-surgical (مع locally delivered antibiotics/antiseptics) حتى نقيم التزام المريض والشفاء بس بالحالات المتقدمة ما يكفي فنحول على الجراحة: يا إما Resective (نشيل اللثة المصابة وننعم سطح الزرعة فتوقف المرض بس ما ترجع عظم) أو Regenerative (نحط bone grafts و membrane barriers و growth factors فترجع العظم المفقود ولو هي أعقد وأغلى). والاختيار يعتمد عالـ severity وكمية الـ bone loss وظروف المريض ثم نكمل بـ Maintenance care",
          focusPoints: [
            "Non-surgical therapy: تحسن سريري وتقييم الـ healing والـ oral hygiene ويدعم بـ locally delivered antibiotics & antiseptics لكن لا يكفي للمتقدمة",
            "Resective surgery: إزالة الأنسجة المصابة + smoothing implant surface -> توقف المرض لكن does not typically result in new bone growth",
            "Regenerative surgery: bone grafts + membrane barriers + growth factors -> تعيد العظم واللثة المفقودة وأطول أمداً لكن أعقد وأغلى",
            "اختيار العلاج يعتمد على: severity + amount of bone loss + patient-specific factors"
          ],
          terms: [
            {
              en: "Resective treatment",
              iq: "جراحة لإزالة النسيج الملتهب وتنعيم سطح الزرعة لوقف تقدم المرض دون بناء عظم جديد"
            },
            {
              en: "Regenerative treatment",
              iq: "جراحة تعويضية تستخدم الطعوم والأغشية وعوامل النمو لإعادة بناء العظم والأنسجة المفقودة"
            }
          ],
          compare: {
            title: "مقارنة الجراحة الاستئصالية vs التجديدية",
            aLabel: "Resective Treatment",
            aText: "إزالة النسيج المصاب وتنعيم سطح الزرعة لإيقاف المرض لكن بدون نمو عظم جديد عادة"
            ,
            bLabel: "Regenerative Treatment",
            bText: "أعقد وأغلى عبر bone grafts و membranes و growth factors لكنها تعيد بناء العظم المفقود"
          }
        }
      }
    ]
  }
];

const PAGE_REVIEWS = {
  "1": {
    title: "مراجعة مركزة المحور 1: تطور المرض وتصنيف J. G. Caton et al 2017",
    simpleWay: "أول 4 شرائح تشرح الرحلة كاملة: قبل المرض عدنا Healthy tissues بعدين مع تراكم الـ plaque يبدأ المرض كـ Peri-implant mucositis باللثة فقط وإذا استمر يتطور إلى Peri-implantitis مع ذوبان العظم. وبسنة 2017 صنفت ورشة عمل Caton الحالة حول الزرعة إلى 3 فئات لا رابع لها: peri-implant health و peri-implant mucositis و peri-implantitis",
    takeaways: [
      "الـ continuum يبدأ من Healthy peri-implant tissues ثم disease onset (mucositis) ثم disease progression (peri-implantitis)",
      "التصنيف الحديث وضعته ورشة J. G. Caton et al 2017",
      "الفئات الثلاث: (1) peri-implant health (2) peri-implant mucositis (3) peri-implantitis"
    ],
    traps: [
      "لا تخلط بين تصنيف الأسنان (gingivitis / periodontitis) وتصنيف الزرعات المعتمد من Caton 2017"
    ]
  },
  "2": {
    title: "مراجعة مركزة المحور 2: الصفات السريرية للصحة وارتفاع الـ Papilla وطرق الفحص",
    simpleWay: "الزرعة الصحية بالعيادة لا بيها erythema ولا BOP ولا swelling ولا suppuration. وبالشكل الخارجي ما تفرق عن السن بس بالـ probe الـ PD عادة يكون أكبر والـ papillae أقصر. وارتفاع الـ papilla بين زرعة وسن يحدده السن الجار بينما بين زرعتين يحدده الـ bone crest",
    takeaways: [
      "علامات الصحة: غياب erythema و BOP و swelling و suppuration",
      "الاختلاف السريري بالصحة: لا فرق بصري ولكن PD أكبر والـ papillae أقصر يم الزرعة",
      "كشف الالتهاب: visual inspection + periodontal probing (بدون range PD ثابت للصحة) + digital palpation"
    ],
    traps: [
      "وجود PD أكبر نسبياً حول الزرعة بدون علامات التهاب لا يعني مرضاً ولا يوجد range ثابت للـ PD متوافق مع الصحة"
    ]
  },
  "3": {
    title: "مراجعة مركزة المحور 3: الصحة مع نقص العظم والخصائص النسيجية للزرعة vs السن",
    simpleWay: "الصحة ممكن تصير حتى مع reduced bone support إذا استقر الالتهاب. وتحت المجهر الغشاء المخاطي ارتفاعه 3 to 4 mm (فوك sulcular + thin junctional epi وجواه CT يلامس الزرعة مباشرة). وبالمقارنة ويا السن الزرعة ما بيها cementum ولا PDL ولا inserting fibers والـ epithelium أطول والتروية الدموية أقل",
    takeaways: [
      "متوسط ارتفاع الـ healthy peri-implant mucosa هو 3 to 4 mm",
      "معظم الجزء داخل العظم يلامس mineralized bone والبقية تواجه bone marrow و vascular structures و fibrous tissue",
      "أهم 4 فروقات نسيجية عن السن: غياب cementum و PDL + epithelium أطول + عدم وجود inserting fibers + أقل vascularization"
    ],
    traps: [
      "تذكر أن النسيج الضام يحمل ارتشاحاً صغيراً من الخلايا الالتهابية جانبياً للـ sulcular epi حتى في الحالة السليمة تماماً"
    ]
  },
  "4": {
    title: "مراجعة مركزة المحور 4: تشخيص الصحة والمعالم النسيجية وبروتوكول الصيانة",
    simpleWay: "تشخيص الـ Health يحتاج 4 غيابات (التهاب + BOP/pus + زيادة PD + bone loss بعد الـ initial remodeling). ومعالم الشريحة 12 هي IS و BC و fBic و %BL و %BIC. وبزيارات الصيانة نراجع المريض كل 6 months أو أقصر ونفحص probe + BOP وأشعة عند الحاجة ونسوي mechanical biofilm removal إلزامياً",
    takeaways: [
      "Initial bone remodeling تغير فسلجي أولي لا يُعد فقدان عظم مرضي",
      "تكرار زيارات الصيانة يعتمد على: patient risk indicators + homecare compliance + prosthetic design",
      "إزالة الـ biofilm بالـ mechanical instrumentation هي إجراء mandatory"
    ],
    traps: [
      "الأشعة في زيارة الصيانة ليست روتيناً إجبارياً في كل زيارة بل تُطلب if warranted بينما تنظيف الـ biofilm إجباري"
    ]
  },
  "5": {
    title: "مراجعة مركزة المحور 5: خصائص الـ Peri-implant mucositis وعوامل خطره ونسيجياته",
    simpleWay: "الـ Mucositis سببه الـ plaque accumulation وهو reversible بإزالة البلاك لكن اختفاء الأعراض قد يطول more than 3 weeks. علامته الرئيسية BOP بـ gentle probing وارتفاع الـ PD هنا سببه swelling + decrease in probing resistance. وتحت المجهر الآفة محصورة جانبياً ولا تدخل الـ supracrestal CT",
    takeaways: [
      "المسبب الأساسي plaque accumulation وعلامته الأبرز bleeding on gentle probing",
      "زيادة الـ PD بالـ Mucositis ناتجة عن swelling ونقص probing resistance",
      "عوامل الخطر: host response + smoking + diabetes mellitus + radiation therapy",
      "نسيجياً: vascular structures + plasma cells + lymphocytes ولا تعبر apical للـ supracrestal CT"
    ],
    traps: [
      "انتبه للمدة: تراجع الالتهاب يأخذ أكثر من 3 weeks وليس 3 أيام بعد إعادة السيطرة على البلاك"
    ]
  },
  "6": {
    title: "مراجعة مركزة المحور 6: تشخيص الـ Mucositis وعلاجه غير الجراحي",
    simpleWay: "لتشخيص الـ Mucositis لازم نشوف erythema + swelling ووجود BOP/suppuration مع أو بدون زيادة الـ PD وغياب فقدان العظم. وعلاجه يكون non-surgical mechanical بـ titanium curettes و ultrasonic بـ plastic sleeve و air-polishing أما الـ adjunctive therapies مثل الليزر والمضادات والبروبايوتك فتعطي minimal improvements فقط",
    takeaways: [
      "التشخيص: visual inflammation + BOP/suppuration (with or without increased PD) + absence of bone loss",
      "أدوات التنظيف: metal (titanium) curettes + ultrasonic with plastic sleeve + power-driven air-polishing",
      "الـ adjunctive therapies تعطي تحسناً ضئيلاً جداً فقط في النزيف وتقليص الجيب"
    ],
    traps: [
      "في الـ Mucositis زيادة الـ PD غير إجبارية (with or without) والغلاف البلاستيكي على رأس الألتراسونيك ضروري لحماية التيتانيوم"
    ]
  },
  "7": {
    title: "مراجعة مركزة المحور 7: تعريف الـ Peri-implantitis ونسيجياته وتطوره وعوامل خطره",
    simpleWay: "الـ Peri-implantitis آفة أكبر تمتد apical للـ JE وتضم plasma cells + macrophages + neutrophils. يتطور بسرعة أكبر من الـ periodontitis بنمط non-linear and accelerating. أقوى 3 عوامل خطر له: severe periodontitis سابق و poor plaque control وغياب الصيانة المنتظمة بينما التدخين والسكري هنا أدلتهم inconclusive",
    takeaways: [
      "الـ Mucositis يُفترض أنه يسبق الـ Peri-implantitis",
      "سريرياً: BOP/suppuration + زيادة PD أو mucosal recession + radiographic bone loss",
      "التدخين والسكري inconclusive في الـ Peri-implantitis أما الـ submucosal cement وسوء التموضع فأدلتهم limited",
      "العظم قد يذوب iatrogenic بسبب malpositioning أو surgical trauma"
    ],
    traps: [
      "لا تخلط: في الـ Mucositis يعدّان Smoking و Diabetes عوامل معدِّلة واضحة أما في الـ Peri-implantitis فالبيانات حولهما inconclusive"
    ]
  },
  "8": {
    title: "مراجعة مركزة المحور 8: تشخيص الـ Peri-implantitis وعلاجه الجراحي وغير الجراحي والحالات",
    simpleWay: "عند غياب السجل القديم نشخص الـ Peri-implantitis بالثلاثي: BOP/pus + PD ≥6 mm + نزول العظم ≥3 mm apical. العلاج يبدأ non-surgical مع locally delivered antibiotics/antiseptics ثم جراحة: Resective توقف المرض بتنعيم السطح بدون نمو عظم جديد بينما Regenerative تعيد العظم بـ bone grafts و membranes و growth factors",
    takeaways: [
      "في غياب الفحوصات السابقة: BOP/suppuration + PD ≥ 6 mm + bone level ≥ 3 mm apical of most coronal intraosseous part",
      "العلاج غير الجراحي قد لا يكفي للحالات المتقدمة لكنه يقيّم الشفاء والنظافة الفموية",
      "الجراحة الاستئصالية Resective توقف المرض دون نمو عظم جديد أما التجديدية Regenerative فتعوض العظم والأنسجة"
    ],
    traps: [
      "احفظ الرقمين بالعكس لا توكع بيهن: عمق الجيب 6 mm فما فوق (≥6 mm) ومستوى نزول العظم 3 mm فما فوق (≥3 mm)"
    ]
  }
};

export {
  ACADEMY_PAGES,
  PAGE_REVIEWS
};
