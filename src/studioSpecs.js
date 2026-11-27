const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-continuum-sim",
    imageUrl: "./src/assets/images/p1_t1_real_clinical_v2.jpg",
    xrayImageUrl: "./src/assets/images/p1_t1_real_xray_1795806665656.jpg",
    supportsXray: true,
    imageAlt: "Three-panel real intraoral clinical macro photography showing healthy peri-implant crown and gingiva, peri-implant mucositis with bleeding on probing, and peri-implantitis with suppuration and exposed threads",
    hudTitleAr: "مسار تطور أمراض ما حول الزرعات (قبل المرض → البداية → التقدم)",
    hudBadgeEn: "Health · Disease Onset (Mucositis) · Progression (Peri-Implantitis)",
    interactiveParam: {
      labelAr: "تدرج مسار المرض عبر الزرعات الثلاث:",
      minLabel: "سليم 0%",
      maxLabel: "ذوبان عظم 100%",
      defaultVal: 50,
      formatReadout: (v) => {
        if (v < 33) return { text: `أنسجة سليمة حول الزرعة (${Math.round(v)}%)`, tone: "ok" };
        if (v < 68) return { text: `بداية المرض: Mucositis (${Math.round(v)}%)`, tone: "info" };
        return { text: `تقدم المرض: Peri-implantitis (${Math.round(v)}%)`, tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.17, y: 0.25 },
      p1: { x: 0.83, y: 0.25 },
      handleLabel: "اسحب عبر المراحل ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الزرعة السليمة قبل المرض",
        titleEn: "Healthy Peri-Implant Tissues",
        descIq: "قبل بداية المرض اللثة وردية مشدودة والعظم الحافي واصل لعنق الزرعة بدون أي بلاك أو التهاب.",
        syncKeywords: ["healthy peri-implant tissues", "prior to disease onset"],
        posPct: { x: 17, y: 38 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "بداية المرض (Mucositis)",
        titleEn: "Peri-Implant Disease Onset",
        descIq: "بداية المرض بتجمع البلاك عالحافة واحمرار وتورم الغشاء المخاطي مع بقاء العظم سليماً تماماً.",
        syncKeywords: ["disease onset", "peri-implant mucositis"],
        posPct: { x: 50, y: 55 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "تقدم المرض (Peri-Implantitis)",
        titleEn: "Peri-Implant Disease Progression",
        descIq: "استمرار البلاك يدفع الالتهاب ذروياً ويحفر العظم الحافي ليكشف خيوط التيتانيوم العلوية.",
        syncKeywords: ["disease progression", "peri-implantitis"],
        posPct: { x: 78, y: 54 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-onset",
        labelAr: "1. قبل المرض وبداية الـ Mucositis",
        badgeEn: "Prior to Onset → Mucositis",
        duration: 8,
        focus: { cx: 0.35, cy: 0.48, scale: 1.2 },
        highlightTargetId: "t2",
        defaultParam: 45,
        seeIq: "الزرعة اليسرى بلثة وردية سليمة وعظم كامل والزرعة الوسطى بصفار البلاك واحمرار اللثة دون هبوط عظمي.",
        whyIq: "الـ Mucositis هو بداية المرض باللثة فقط بسبب البلاك وإذا شلنا البلاك هنا يرجع النسيج سليم بدون خسارة عظم.",
        tipIq: "الفرق الجوهري: بالـ Mucositis اكو التهاب لثوي بس العظم الحافي بعده واصل للعنق ومو ذايب.",
        tipEn: "PRIOR to DISEASE ONSET = Healthy tissues -> Disease onset = Peri-implant mucositis (no bone loss).",
        drawCue: "onset"
      },
      {
        id: "sc-progression",
        labelAr: "2. التحول إلى Peri-implantitis وتآكل العظم",
        badgeEn: "Disease Progression · Bone Loss",
        duration: 8,
        focus: { cx: 0.72, cy: 0.5, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "الزرعة اليمنى تبين التهاب ما حول الزرعة بالقيح والاحمرار وانكشاف الحلقات المعدنية وذوبان العظم بالأشعة.",
        whyIq: "إذا بقى البلاك بدون تنظيف ينزل الالتهاب عميقاً ويفعل ذوبان العظم فتتحول الحالة إلى Peri-implantitis.",
        tipIq: "سلايد 3: تقدم المرض (Disease progression) يظهر على شكل Peri-implantitis مع ذوبان عظمي.",
        tipEn: "Disease progression (e.g. peri-implantitis) destroys crestal bone and exposes implant threads.",
        drawCue: "progression"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const cxNorm = u < 0.33 ? 0.17 : u < 0.68 ? 0.50 : 0.78;
      const cyNorm = u < 0.33 ? 0.42 : u < 0.68 ? 0.54 : 0.54;
      const col = u < 0.33 ? "#2DD4BF" : u < 0.68 ? "#FBBF24" : "#FB7185";
      h2.drawFocusAperture(ctx, { x: cxNorm, y: cyNorm }, 0.22, 0.38);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.17, 0.34), toPx(0.50, 0.42), toPx(0.78, 0.46)],
        t,
        col,
        { width: 2.6, speed: 0.9, pulseCount: 2, dashed: true, showTip: true }
      );
      const cp = toPx(cxNorm, cyNorm);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 28, col);
      if (u >= 0.68) {
        h2.drawFixedGuide(ctx, toPx(0.78, 0.42), toPx(0.78, 0.60), "Saucer Bone Loss", "#FB7185", false);
      } else if (u >= 0.33) {
        h2.drawFixedGuide(ctx, toPx(0.45, 0.48), toPx(0.56, 0.48), "Plaque Onset · Intact Bone", "#FBBF24", true);
      } else {
        h2.drawFixedGuide(ctx, toPx(0.12, 0.38), toPx(0.22, 0.38), "Prior to Disease Onset", "#2DD4BF", false);
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-caton-sim",
    imageUrl: "./src/assets/images/p1_t2_caton_class_1795691629344.jpg",
    supportsXray: false,
    imageAlt: "Three-panel intraoral clinical photography illustrating Caton 2017 classification: peri-implant health, peri-implant mucositis, and peri-implantitis",
    hudTitleAr: "تصنيف ورشة J. G. Caton et al 2017 للفئات الثلاث",
    hudBadgeEn: "Caton 2017 · Health · Mucositis · Peri-Implantitis",
    interactiveParam: {
      labelAr: "اختيار الفئة التشخيصية في تصنيف 2017:",
      minLabel: "1. Health",
      maxLabel: "3. Peri-implantitis",
      defaultVal: 15,
      formatReadout: (v) => {
        if (v < 34) return { text: "الفئة 1: Peri-implant health", tone: "ok" };
        if (v < 67) return { text: "الفئة 2: Peri-implant mucositis", tone: "info" };
        return { text: "الفئة 3: Peri-implantitis", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.16, y: 0.82 },
      p1: { x: 0.84, y: 0.82 },
      handleLabel: "اختر الفئة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "1. صحة ما حول الزرعة",
        titleEn: "1. Peri-implant health",
        descIq: "الفئة الأولى في تصنيف Caton 2017: لثة وردية متماسكة بدون أي احمرار أو نزيف.",
        syncKeywords: ["peri-implant health"],
        posPct: { x: 17, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "2. التهاب الغشاء المخاطي",
        titleEn: "2. Peri-implant mucositis",
        descIq: "الفئة الثانية: احمرار وتورم ونزيف بحافة الغشاء المخاطي دون فقدان عظمي.",
        syncKeywords: ["peri-implant mucositis"],
        posPct: { x: 50, y: 46 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "3. التهاب ما حول الزرعة",
        titleEn: "3. Peri-implantitis",
        descIq: "الفئة الثالثة: التهاب شديد وقيح وانحسار وانكشاف الخيوط مع ذوبان العظم.",
        syncKeywords: ["peri-implantitis"],
        posPct: { x: 83, y: 48 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-caton-all",
        labelAr: "1. استعراض فئات Caton 2017 الثلاث",
        badgeEn: "Caton et al 2017 Classification",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1 },
        highlightTargetId: "t1",
        defaultParam: 15,
        seeIq: "ثلاث صور سريرية حقيقية من اليسار لليمين تمثل الصحة ثم الـ Mucositis ثم الـ Peri-implantitis.",
        whyIq: "ورشة J. G. Caton et al 2017 وحدت التسمية عالمياً بثلاث حالات واضحة لكل أطباء الأسنان.",
        tipIq: "احفظ اسم الورشة والسنة بدقة: J. G. Caton et al 2017 وفئاتها الثلاث فقط.",
        tipEn: "Workshop J. G. Caton et al 2017 classified peri-implant condition into: 1) health 2) mucositis 3) peri-implantitis.",
        drawCue: "overview"
      },
      {
        id: "sc-caton-disease",
        labelAr: "2. التمييز السريري بين المرضين",
        badgeEn: "Mucositis vs Peri-Implantitis",
        duration: 8,
        focus: { cx: 0.67, cy: 0.5, scale: 1.28 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "التركيز ينتقل بين الحافة الحمرة بالوسط إلى القيح والانحسار وانكشاف المعدن باليمين.",
        whyIq: "حول الزرعة لا نستخدم مصطلح gingivitis بل mucositis ولا نستخدم periodontitis بل peri-implantitis.",
        tipIq: "مصيدة الـ MCQ: خيار peri-implant gingivitis خطأ لأنه غير موجود بتصنيف 2017.",
        tipEn: "Never confuse tooth terms with implant terms: Mucositis (soft tissue) vs Peri-implantitis (supporting bone).",
        drawCue: "disease"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const cxNorm = u < 0.34 ? 0.17 : u < 0.67 ? 0.50 : 0.83;
      const cyNorm = u < 0.34 ? 0.52 : u < 0.67 ? 0.46 : 0.48;
      const col = u < 0.34 ? "#2DD4BF" : u < 0.67 ? "#FBBF24" : "#FB7185";
      h2.drawFocusAperture(ctx, { x: cxNorm, y: cyNorm }, 0.21, 0.36);
      const cp = toPx(cxNorm, cyNorm);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 26, col);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.17, 0.72), toPx(0.50, 0.72), toPx(0.83, 0.72)],
        t,
        col,
        { width: 2.2, speed: 0.8, pulseCount: 2, dashed: true, showTip: true }
      );
      const pill = toPx(cxNorm, 0.22);
      h2.drawCanvasPill(
        ctx,
        pill.x,
        pill.y,
        u < 0.34 ? "1. Health" : u < 0.67 ? "2. Mucositis" : "3. Peri-Implantitis",
        col
      );
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-health-clinical-sim",
    imageUrl: "./src/assets/images/p2_t1_health_clinical_1795691629294.jpg",
    xrayImageUrl: "./src/assets/images/p2_t1_real_xray_1795806666016.jpg",
    supportsXray: true,
    imageAlt: "Intraoral clinical macro photograph of a healthy zirconia implant crown next to a natural premolar showing pink stippled gingiva and shorter papilla",
    hudTitleAr: "الصفات السريرية لصحة ما حول الزرعة والاختلاف عن السن الطبيعي",
    hudBadgeEn: "Zero Erythema/BOP/Swelling/Pus · Greater PD · Shorter Papilla",
    interactiveParam: {
      labelAr: "مقارنة مظهر الصحة وعمق المسبار:",
      minLabel: "فحص بصري",
      maxLabel: "مقارنة الـ PD",
      defaultVal: 30,
      formatReadout: (v) => v < 50
        ? { text: "غياب الاحمرار والنزيف والتورم والقيح", tone: "ok" }
        : { text: "لا فرق بصري مع PD أكبر و Papilla أقصر", tone: "info" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.35 },
      p1: { x: 0.57, y: 0.48 },
      handleLabel: "قارن الزرعة بالسن ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "غشاء مخاطي سليم 100%",
        titleEn: "Absence of Erythema, Swelling & Pus",
        descIq: "اللثة وردية مرقطة بدون أي احمرار أو تورم أو نزيف أو قيح حول تاج الزرعة.",
        syncKeywords: ["erythema", "swelling", "suppuration"],
        posPct: { x: 43, y: 34 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "عمق الجيب الأكبر عادةً",
        titleEn: "PD Usually Greater at Implants",
        descIq: "رغم إن المظهر البصري مطابق للسن لكن عمق الفحص (PD) يكون عادةً أكبر حول الزرعة السليمة.",
        syncKeywords: ["usually greater", "no visual differences"],
        posPct: { x: 47, y: 50 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الحليمة الأقصر يم الزرعة",
        titleEn: "Shorter Interproximal Papillae",
        descIq: "المثلث اللثوي بين تاج الزرعة والضاحك الطبيعي يكون أقصر مقارنة بالأسنان الطبيعية المتجاورة.",
        syncKeywords: ["shorter at implant", "papillae"],
        posPct: { x: 56, y: 47 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-health-signs",
        labelAr: "1. غياب العلامات الأربع للالتهاب",
        badgeEn: "4 Clinical Absences in Health",
        duration: 8,
        focus: { cx: 0.45, cy: 0.45, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "غشاء مخاطي وردي فاتح متماسك حول تاج الزرعة الخزفي بدون أي قطرة دم أو تورم أو قيح.",
        whyIq: "سلايد 5 يحدد تعريف الصحة السريرية بغياب 4 علامات بالضبط: erythema و BOP و swelling و suppuration.",
        tipIq: "صحة ما حول الزرعة تتعرف سريرياً ونسيجياً وتشترط غياب: الاحمرار والنزيف والتورم والقيح.",
        tipEn: "Healthy peri-implant site: absence of erythema, BOP, swelling, and suppuration.",
        drawCue: "health"
      },
      {
        id: "sc-health-diff",
        labelAr: "2. الفروقات السريرية أمام السن الطبيعي",
        badgeEn: "Implant vs Tooth in Health",
        duration: 8,
        focus: { cx: 0.53, cy: 0.46, scale: 1.38 },
        highlightTargetId: "t3",
        defaultParam: 75,
        seeIq: "اللثة حول الزرعة والضاحك المجاور متشابهة باللون لكن الحليمة بينهما أقصر وجيب الزرعة أعمق نسبياً.",
        whyIq: "عدم وجود ألياف منغرزة بالزرعة يخلي المسبار يدخل أعمق فيسجل PD أكبر حتى في الصحة الكاملة.",
        tipIq: "بحالة الصحة: لا فرق بصري بالعين ولكن الـ PD أكبر والـ interproximal papillae أقصر يم الزرعة.",
        tipEn: "In health: no visual differences, PD are usually greater, and interproximal papillae are shorter at implant.",
        drawCue: "diff"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const focusPt = u < 0.5 ? { x: 0.43, y: 0.38 } : { x: 0.55, y: 0.46 };
      h2.drawFocusAperture(ctx, focusPt, 0.22, 0.34);
      const sp = toPx(focusPt.x, focusPt.y);
      h2.drawShockRings(ctx, sp.x, sp.y, t, 26, u < 0.5 ? "#2DD4BF" : "#38BDF8");
      if (u < 0.5) {
        h2.drawFixedGuide(ctx, toPx(0.36, 0.34), toPx(0.50, 0.34), "Zero Erythema / BOP / Pus", "#2DD4BF", false);
      } else {
        h2.drawFlowTrack(
          ctx,
          [toPx(0.46, 0.36), toPx(0.47, 0.53)],
          t,
          "#38BDF8",
          { width: 2.4, speed: 0.9, reciprocate: true, showTip: true }
        );
        h2.drawFixedGuide(ctx, toPx(0.56, 0.38), toPx(0.56, 0.52), "Shorter Papilla", "#FBBF24", false);
      }
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-papilla-probe-sim",
    imageUrl: "./src/assets/images/p2_t2_papilla_probe_1795691629957.jpg",
    supportsXray: false,
    imageAlt: "Clinical photograph of periodontal probe measuring sulcus around an implant crown adjacent to a natural tooth and a second implant",
    hudTitleAr: "محددات ارتفاع الحليمة اللثوية وطرق كشف الالتهاب الثلاث",
    hudBadgeEn: "Papilla Determinants · Visual + Probing + Digital Palpation",
    interactiveParam: {
      labelAr: "موقع الفحص (بين زرعة وسن ↔ بين زرعتين):",
      minLabel: "زرعة + سن",
      maxLabel: "زرعة + زرعة",
      defaultVal: 25,
      formatReadout: (v) => v < 50
        ? { text: "يحددها مستوى أنسجة السن المجاور", tone: "ok" }
        : { text: "يحددها الـ Bone Crest بين الزرعتين", tone: "info" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.45, y: 0.62 },
      p1: { x: 0.68, y: 0.56 },
      handleLabel: "انقل الفحص ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الحليمة بين زرعة وسن",
        titleEn: "Papilla: Implant & Adjacent Tooth",
        descIq: "ارتفاع الحليمة بين الزرعة والسن الطبيعي يتأثر بمستوى الأنسجة الداعمة على السن المجاور.",
        syncKeywords: ["teeth adjacent", "between implants and teeth"],
        posPct: { x: 45, y: 60 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "الفحص بمسبار اللثة",
        titleEn: "Probing With Periodontal Probe",
        descIq: "لا يمكن تحديد مدى ثابت من الـ PD يُعد متوافقاً مع صحة ما حول الزرعة لوحده.",
        syncKeywords: ["periodontal probe", "not possible to define"],
        posPct: { x: 49, y: 50 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "الحليمة بين زرعتين",
        titleEn: "Papilla: Between Two Implants",
        descIq: "ارتفاع الحليمة بين زرعتين متجاورتين يتحدد بمستوى قمة العظم (bone crest) بين الزرعتين.",
        syncKeywords: ["bone crest", "between implants"],
        posPct: { x: 67, y: 54 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-papilla",
        labelAr: "1. الفرق بين حليمة (زرعة-سن) و(زرعة-زرعة)",
        badgeEn: "Papilla Height Determinants",
        duration: 8,
        focus: { cx: 0.56, cy: 0.54, scale: 1.2 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "المسبار يفحص المنطقة بين الضاحك الطبيعي والزرعة وبصفها المنطقة الفاصلة بين الزرعتين.",
        whyIq: "السن الطبيعي عنده ألياف داعمة تحافظ على العظم والحليمة بينما بين زرعتين ماكو رباط فيعتمد كله على الـ bone crest.",
        tipIq: "بين زرعة وسن = أنسجة السن المجاور أما بين زرعتين = مستوى الـ bone crest بين الزرعتين.",
        tipEn: "Papilla between implant & tooth depends on adjacent tooth tissues; between implants depends on inter-implant bone crest.",
        drawCue: "papilla"
      },
      {
        id: "sc-detect-3",
        labelAr: "2. طرق كشف الالتهاب الثلاث وقاعدة الـ PD",
        badgeEn: "3 Detection Methods · No Fixed PD Range",
        duration: 8,
        focus: { cx: 0.48, cy: 0.56, scale: 1.38 },
        highlightTargetId: "t2",
        defaultParam: 65,
        seeIq: "طرف المسبار المرقّم يدخل الميزاب بلطف مع معاينة اللون والتجهيز للجس بالأصبع.",
        whyIq: "لا يوجد رقم PD سحري ثابت للصحة حول الزرعات لأن سماكة اللثة وعمق وضع الزرعة يختلفان.",
        tipIq: "طرق الكشف 3: المعاينة البصرية + المسبار اللثوي (بدون range PD ثابت) + الجس بالأصبع (digital palpation).",
        tipEn: "Detection methods: a) visual inspection b) probing (no single healthy PD range) c) digital palpation.",
        drawCue: "probing"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const targetPt = u < 0.5 ? { x: 0.46, y: 0.56 } : { x: 0.67, y: 0.54 };
      h2.drawFocusAperture(ctx, targetPt, 0.22, 0.35);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.51, 0.32), toPx(0.49, 0.55)],
        t,
        "#38BDF8",
        { width: 2.6, speed: 0.85, reciprocate: true, showTip: true }
      );
      const cp = toPx(targetPt.x, targetPt.y);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 24, u < 0.5 ? "#2DD4BF" : "#FBBF24");
      if (u < 0.5) {
        h2.drawFixedGuide(ctx, toPx(0.45, 0.48), toPx(0.45, 0.63), "Tooth Tissue Height", "#2DD4BF", false);
      } else {
        h2.drawFixedGuide(ctx, toPx(0.68, 0.46), toPx(0.68, 0.62), "Inter-Implant Bone Crest", "#FBBF24", true);
      }
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-mucosa-histology-sim",
    imageUrl: "./src/assets/images/p3_t1_mucosa_histology_1795691631132.jpg",
    supportsXray: false,
    imageAlt: "Histological cross-section illustration of healthy 3-4 mm peri-implant mucosa, sulcular and junctional epithelium, parallel CT, and mineralized bone",
    hudTitleAr: "التشريح النسيجي للغشاء المخاطي الصحي (3–4 mm) والعظم",
    hudBadgeEn: "3–4 mm Mucosa · SE/JE Coronal · CT Apical · Mineralized Bone",
    interactiveParam: {
      labelAr: "استكشاف الطبقات من الأعلى إلى العظم:",
      minLabel: "SE/JE تاجي",
      maxLabel: "عظم متمعدن",
      defaultVal: 35,
      formatReadout: (v) => {
        if (v < 35) return { text: "تاجياً: ظهارة ميزابية وارتباط رقيقة (3–4 mm)", tone: "ok" };
        if (v < 70) return { text: "الـ CT يلامس التيتانيوم + ارتشاح مناعي خفيف", tone: "info" };
        return { text: "أغلبه mineralized bone والباقي marrow/vessels", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.66, y: 0.22 },
      p1: { x: 0.66, y: 0.86 },
      handleLabel: "اسحب عمودياً ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "ظهارة الغشاء (3–4 mm)",
        titleEn: "Keratinized / Non-Keratinized Mucosa",
        descIq: "ارتفاع الغشاء المخاطي الصحي يبلغ 3 إلى 4 ملم ويغطى بظهارة متقرنة أو غير متقرنة.",
        syncKeywords: ["3 to 4 mm", "keratinized"],
        posPct: { x: 25, y: 30 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الظهارة الميزابية والارتباطية",
        titleEn: "Coronal Sulcular & Thin JE",
        descIq: "الجزء التاجي مقابل الزرعة مبطن بـ sulcular epithelium و thin junctional epithelium وبجانبه ارتشاح مناعي صغير.",
        syncKeywords: ["sulcular epithelium", "thin junctional", "small infiltrate"],
        posPct: { x: 56, y: 34 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "النسيج الضام المباشر",
        titleEn: "Apical CT in Direct Contact",
        descIq: "أسفل الظهارة يكون النسيج الضام (CT) بتماس مباشر مع سطح الزرعة.",
        syncKeywords: ["direct contact", "apical"],
        posPct: { x: 64, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t4",
        labelAr: "العظم المتمعدن والنخاع",
        titleEn: "Mineralized Bone & Marrow",
        descIq: "أغلب الجزء داخل العظم يلامس mineralized bone والبقية تواجه bone marrow أو أوعية أو نسيج ليفي.",
        syncKeywords: ["mineralized bone", "bone marrow"],
        posPct: { x: 56, y: 78 },
        color: "#F472B6"
      }
    ],
    scenarios: [
      {
        id: "sc-mucosa-zones",
        labelAr: "1. طبقات الغشاء المخاطي (3–4 mm)",
        badgeEn: "Coronal SE/JE → Apical CT",
        duration: 8,
        focus: { cx: 0.45, cy: 0.38, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 30,
        seeIq: "فوك مقابل الدعامة اكو ظهارة ميزابية وظهارة ارتباط رقيقة وجواها مباشرة النسيج الضام يلامس التيتانيوم.",
        whyIq: "حتى بالحالة السليمة اكو small infiltrate من الخلايا الالتهابية بجانب الـ sulcular epithelium كخط دفاع أول.",
        tipIq: "الـ Healthy mucosa معدل ارتفاعها 3–4 mm وتتكون من coronal (sulcular + thin JE) و apical (CT بتماس مباشر).",
        tipEn: "Healthy mucosa averages 3–4 mm; coronal = sulcular + thin JE (with small lateral infiltrate); apical = CT direct contact.",
        drawCue: "mucosa"
      },
      {
        id: "sc-intrabony",
        labelAr: "2. تماس العظم المتمعدن والصحة مع نقص العظم",
        badgeEn: "Intrabony Contact & Reduced Bone",
        duration: 8,
        focus: { cx: 0.62, cy: 0.72, scale: 1.3 },
        highlightTargetId: "t4",
        defaultParam: 82,
        seeIq: "خيوط الزرعة السفلية ملتحمة بالعظم المتمعدن الوردي بينما الفراغات البيضاء تمثل نخاع العظم والأوعية.",
        whyIq: "لو هبط العظم الحافي سابقاً ثم تعالجت اللثة واستقرت فتتحقق الصحة حتى مع وجود reduced bone support.",
        tipIq: "أغلب الجزء المغروز يلامس mineralized bone والباقي يواجه bone marrow أو vascular structures أو fibrous tissue.",
        tipEn: "Health can exist with reduced bone support; intrabony implant contacts mostly mineralized bone + marrow/vessels/fibrous tissue.",
        drawCue: "bone"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const zoneY = u < 0.35 ? 0.32 : u < 0.70 ? 0.50 : 0.75;
      const zoneCol = u < 0.35 ? "#38BDF8" : u < 0.70 ? "#2DD4BF" : "#F472B6";
      h2.drawFocusAperture(ctx, { x: 0.55, y: zoneY }, 0.24, 0.35);
      h2.drawFixedGuide(ctx, toPx(0.18, 0.18), toPx(0.18, 0.52), "3-4 mm Mucosa", "#FBBF24", false);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.56, 0.24), toPx(0.60, 0.52), toPx(0.56, 0.82)],
        t,
        zoneCol,
        { width: 2.5, speed: 0.8, showTip: true }
      );
      const cp = toPx(0.58, zoneY);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 26, zoneCol);
      h2.drawRegionFilter(
        ctx,
        { x: 0.24, y: zoneY - 0.10, w: 0.52, h: 0.20 },
        "brightness(1.12) saturate(1.15)",
        { alpha: 0.55, radiusPx: 10 }
      );
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-tooth-vs-implant-sim",
    imageUrl: "./src/assets/images/p3_t2_implant_vs_tooth_1795691632105.jpg",
    supportsXray: false,
    imageAlt: "Side-by-side histological comparison of natural tooth periodontium with cementum, PDL and rich vessels versus dental implant with longer epithelium and no inserting fibers",
    hudTitleAr: "الاختلافات النسيجية الأربعة: السن الطبيعي مقابل الزرعة",
    hudBadgeEn: "No Cementum/PDL · Longer Epithelium · No Inserting Fibers · Less Vascular",
    interactiveParam: {
      labelAr: "التركيز التفاعلي للمقارنة التشريحية:",
      minLabel: "السن الطبيعي (يسار)",
      maxLabel: "الزرعة (يمين)",
      defaultVal: 50,
      formatReadout: (v) => v < 45
        ? { text: "السن: Cementum + PDL + تروية غنية", tone: "ok" }
        : v <= 55
        ? { text: "مقارنة الفروقات الأربعة الحاسمة", tone: "info" }
        : { text: "الزرعة: بدون PDL + ألياف موازية + تروية أقل", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.24, y: 0.5 },
      p1: { x: 0.76, y: 0.5 },
      handleLabel: "قارن بين الجانبين ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الرباط والملاط بالسن فقط",
        titleEn: "No Cementum & No PDL at Implant",
        descIq: "على اليسار السن يملك ملاط جذري وألياف شاربي بالرباط بينما على اليمين الزرعة تخلو منهما تماماً.",
        syncKeywords: ["cementum", "pdl"],
        posPct: { x: 35, y: 52 },
        color: "#2DD4BF"
      },
      {
        id: "t2",
        labelAr: "ظهارة أطول حول الزرعة",
        titleEn: "Longer Peri-Implant Epithelium",
        descIq: "ظهارة الارتباط حول الزرعة تكون غالباً أطول مقارنة بالسن الطبيعي.",
        syncKeywords: ["longer", "epithelium"],
        posPct: { x: 64, y: 36 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "غياب الألياف المنغرزة",
        titleEn: "No Inserting CT Fibers",
        descIq: "في منطقة النسيج الضام بالزرعة لا تنغرز أي ألياف بالسطح بل تسير موازية له فقط.",
        syncKeywords: ["no inserting fibers", "ct zone"],
        posPct: { x: 66, y: 50 },
        color: "#FB7185"
      },
      {
        id: "t4",
        labelAr: "تروية دموية أقل حول الزرعة",
        titleEn: "Less Vascularized Tissues",
        descIq: "لاحظ الشبكة الدموية الكثيفة يم السن اليسار مقابل قلتها الشديدة يم الزرعة اليمين.",
        syncKeywords: ["less vascularized"],
        posPct: { x: 28, y: 68 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-fibers-pdl",
        labelAr: "1. غياب الـ Cementum والـ PDL والألياف المنغرزة",
        badgeEn: "Missing Cementum, PDL & Inserting Fibers",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1.15 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "على اليسار ألياف شاربي تدخل عمودياً بالملاط بينما على اليمين الألياف تمشي بموازاة معدن الزرعة دون انغراز.",
        whyIq: "عدم وجود الملاط والرباط يعني غياب الألياف المنغرزة فيكون الحاجز اللثوي أضعف أمام البكتيريا والمسبار.",
        tipIq: "أربع نقاط نسيجية تفرق الزرعة عن السن: لا cementum ولا PDL ولا inserting fibers وظهارة أطول وتروية أقل.",
        tipEn: "Compared to periodontium: no cementum/PDL, longer epithelium, no inserting fibers in CT, less vascularized.",
        drawCue: "fibers"
      },
      {
        id: "sc-vascular",
        labelAr: "2. فرق التروية الدموية وطول الظهارة",
        badgeEn: "Longer Epithelium & Reduced Vascularity",
        duration: 8,
        focus: { cx: 0.5, cy: 0.55, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 28,
        seeIq: "الأوعية الحمراء والزرقاء غزيرة حول جذر السن الطبيعي لأنها تأتي من ثلاث مصادر بينها الـ PDL بينما تقل بالزرعة.",
        whyIq: "قلة التروية الدموية (less vascularized) تجعل مقاومة الأنسجة حول الزرعة للعدوى أضعف من السن الطبيعي.",
        tipIq: "تذكر: تروية أقل (less vascularized) + ألياف غير منغرزة = دفاع مناعي أضعف حول الزرعة.",
        tipEn: "Peri-implant tissues are less vascularized and have a longer epithelium than periodontal tissues.",
        drawCue: "vascular"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const focusX = u < 0.45 ? 0.30 : u <= 0.55 ? 0.50 : 0.68;
      h2.drawFocusAperture(ctx, { x: focusX, y: 0.50 }, 0.26, 0.34);
      if (u <= 0.55) {
        h2.drawFlowTrack(
          ctx,
          [toPx(0.24, 0.80), toPx(0.28, 0.60), toPx(0.32, 0.42)],
          t,
          "#38BDF8",
          { width: 2.6, speed: 1.1, pulseCount: 3, showTip: true }
        );
        h2.drawFixedGuide(ctx, toPx(0.24, 0.52), toPx(0.37, 0.52), "PDL + Inserting Fibers", "#2DD4BF", false);
      }
      if (u >= 0.45) {
        h2.drawFlowTrack(
          ctx,
          [toPx(0.66, 0.38), toPx(0.66, 0.56)],
          t,
          "#FB7185",
          { width: 2.4, speed: 0.7, dashed: true, showTip: true }
        );
        h2.drawFixedGuide(ctx, toPx(0.58, 0.50), toPx(0.74, 0.50), "Parallel Fibers · Less Vascular", "#FB7185", true);
      }
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-histomorphometry-sim",
    imageUrl: "./src/assets/images/p4_t1_histomorphometry_1795691632343.jpg",
    supportsXray: false,
    imageAlt: "Histomorphometric ground section of titanium implant in pink trabecular bone showing IS, BC, fBic, and %BIC landmarks",
    hudTitleAr: "تشخيص الصحة ومعالم القياس النسيجي (IS و BC و fBic و %BIC)",
    hudBadgeEn: "IS · BC · fBic · Initial Bone Remodeling vs Pathologic Loss",
    interactiveParam: {
      labelAr: "مستوى العظم من الكتف IS نحو أول تماس fBic:",
      minLabel: "إعادة تشكيل أولية",
      maxLabel: "فقدان عظمي مرضي",
      defaultVal: 20,
      formatReadout: (v) => v <= 35
        ? { text: `تأقلم طبيعي بعد الزرع (Remodeling ${Math.round(v)}%)`, tone: "ok" }
        : { text: `تجاوز خط الـ Remodeling -> فقدان عظمي (${Math.round(v)}%)`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.4, y: 0.28 },
      p1: { x: 0.4, y: 0.72 },
      handleLabel: "حرك مستوى العظم ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "كتف الزرعة (IS)",
        titleEn: "IS: Implant Shoulder",
        descIq: "النقطة المرجعية العليا في المخطط النسيجي (Slide 12) التي تبدأ منها كل قياسات هبوط العظم.",
        syncKeywords: ["implant shoulder", "is"],
        posPct: { x: 54, y: 26 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "قمة العظم (BC)",
        titleEn: "BC: Bone Crest",
        descIq: "أعلى نقطة للعظم الحافي المحيط بالزرعة وتستقر بعد فترة الـ initial bone remodeling.",
        syncKeywords: ["bone crest", "initial bone remodeling"],
        posPct: { x: 34, y: 36 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "أول تماس عظمي (fBic)",
        titleEn: "fBic: First Bone-to-Implant Contact",
        descIq: "أول نقطة يلمس بيها العظم المتمعدن سطح الزرعة ويُقاس تحتها نسبة التماس العظمي (%BIC).",
        syncKeywords: ["fbic", "%bic"],
        posPct: { x: 46, y: 45 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-dx-health",
        labelAr: "1. شروط تشخيص الصحة الأربعة",
        badgeEn: "4 Diagnostic Criteria for Health",
        duration: 8,
        focus: { cx: 0.48, cy: 0.4, scale: 1.2 },
        highlightTargetId: "t2",
        defaultParam: 20,
        seeIq: "خطوط القياس تبين استقرار قمة العظم BC بعد التغير الأولي الطبيعي وغياب الالتهاب.",
        whyIq: "لتشخيص الصحة لازم يغيب الالتهاب والـ BOP والقيح وما يزيد الـ PD عن الفحص السابق وما يذوب العظم بعد الـ remodeling.",
        tipIq: "سلايد 11: الصحة = لا التهاب + لا BOP/قيح + لا زيادة PD عن السابق + لا فقدان عظم بعد initial bone remodeling.",
        tipEn: "Health Diagnosis: No inflammation + No BOP/suppuration + No PD increase vs prior + No bone loss beyond initial remodeling.",
        drawCue: "landmarks"
      },
      {
        id: "sc-histo-metrics",
        labelAr: "2. قراءة مخطط سلايد 12 (IS / BC / fBic / %BIC)",
        badgeEn: "Slide 12 Histomorphometry",
        duration: 8,
        focus: { cx: 0.52, cy: 0.54, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "المسافة بين IS و BC تمثل العظم المفقود بينما الخط المتعرج على طول الخيوط يمثل نسبة التماس العظمي %BIC.",
        whyIq: "هاي القياسات من جهة L (Lingual) و B (Buccal) تثبت بالأدلة النسيجية بقاء الالتحام العظمي واستقرار الزرعة.",
        tipIq: "احفظ رموز سلايد 12: IS كتف الزرعة و BC قمة العظم و fBic أول تماس و %BL الفقدان و %BIC الالتحام.",
        tipEn: "Slide 12 landmarks: IS (implant shoulder), BC (bone crest), fBic (first bone-to-implant contact), %BL, %BIC.",
        drawCue: "bic"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const isY = 0.25;
      const bcY = 0.31 + u * 0.34;
      const isPathologic = u > 0.35;
      if (isPathologic) {
        const lossH = Math.max(0.06, bcY - 0.28);
        h2.drawRegionFilter(ctx, { x: 0.22, y: 0.26, w: 0.56, h: lossH }, "brightness(0.75) saturate(0.45)", {
          alpha: 0.78,
          tint: "rgba(22, 32, 48, 0.28)"
        });
      }
      h2.drawFixedGuide(ctx, toPx(0.24, isY), toPx(0.78, isY), "IS (Shoulder)", "#FBBF24", false);
      h2.drawFixedGuide(ctx, toPx(0.24, bcY), toPx(0.78, bcY), isPathologic ? "BC Pathologic Loss" : "BC / fBic Intact", isPathologic ? "#FB7185" : "#2DD4BF", true);
      h2.drawFixedGuide(ctx, toPx(0.35, isY), toPx(0.35, bcY), `IS-BC ${(0.8 + u * 4.5).toFixed(1)} mm`, isPathologic ? "#FB7185" : "#38BDF8", false);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.46, bcY), toPx(0.46, 0.76)],
        t,
        "#2DD4BF",
        { width: 2.5, speed: 0.75, showTip: true }
      );
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-maintenance-sim",
    imageUrl: "./src/assets/images/p4_t2_maintenance_care_1795691633112.jpg",
    supportsXray: false,
    imageAlt: "Living dental patient receiving supportive peri-implant maintenance therapy with titanium curette and dental mirror",
    hudTitleAr: "برنامج الصيانة الدورية للحفاظ على صحة الزرعة (كل 6 أشهر أو أقصر)",
    hudBadgeEn: "6-Month Interval · Probing · BOP · Oral Hygiene · Biofilm Removal",
    interactiveParam: {
      labelAr: "تكرار زيارة الصيانة حسب خطورة المريض:",
      minLabel: "كل 3 أشهر (خطر عالٍ)",
      maxLabel: "كل 6 أشهر (قياسي)",
      defaultVal: 70,
      formatReadout: (v) => v < 50
        ? { text: `فترة أقصر: كل ${Math.max(3, Math.round(3 + v / 25))} أشهر للمريض عالي الخطورة`, tone: "warn" }
        : { text: "الفترة القياسية المفضلة: كل 6 أشهر أو أقصر", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.42, y: 0.45 },
      p1: { x: 0.62, y: 0.45 },
      handleLabel: "عدّل فترة المتابعة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "فحص المسبار والـ BOP",
        titleEn: "Probing & BOP Assessment",
        descIq: "بكل زيارة صيانة نقيس عمق الجيب ونفحص النزيف عند الفحص ونطلب أشعة إذا استدعت الحاجة.",
        syncKeywords: ["probing", "bleeding on probing", "radiographic"],
        posPct: { x: 52, y: 42 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "إزالة البيوفيلم إلزامياً",
        titleEn: "Mandatory Mechanical Instrumentation",
        descIq: "التنظيف الميكانيكي لمواقع الزرعة لإزالة البيوفيلم إجراء إلزامي (mandatory) بكل زيارة.",
        syncKeywords: ["mandatory", "remove biofilm"],
        posPct: { x: 57, y: 45 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "تقييم نظافة المريض",
        titleEn: "Patient-Administered Plaque Control",
        descIq: "تقييم التزام المريض بالتفريش والخيط وتصحيح تعليمات العناية المنزلية وتصميم التركيبة.",
        syncKeywords: ["oral hygiene assessment", "homecare compliance"],
        posPct: { x: 46, y: 38 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-interval",
        labelAr: "1. عوامل تحديد مدة الـ 6 أشهر أو أقصر",
        badgeEn: "Risk Indicators · Compliance · Prosthesis",
        duration: 8,
        focus: { cx: 0.5, cy: 0.44, scale: 1.2 },
        highlightTargetId: "t3",
        defaultParam: 75,
        seeIq: "الطبيب يفحص الزرعة في فم المريض بالمرآة والمسبار لتحديد جدول الصيانة المناسب لحالته.",
        whyIq: "مدة الصيانة تتحدد بـ 3 عوامل: صحة المريض والتدخين + التزامه بالبيت + تصميم التركيبة وتُفضل كل 6 أشهر أو أقصر.",
        tipIq: "سلايد 13: زيارات الصيانة يحددها 3 عوامل والموعد المفضل هو 6-month visit interval or shorter.",
        tipEn: "Frequency based on: a) patient risk indicators b) homecare compliance c) prosthetic design. Preferred: <= 6 months.",
        drawCue: "interval"
      },
      {
        id: "sc-mandatory",
        labelAr: "2. خطوات الزيارة الإلزامية وإزالة البيوفيلم",
        badgeEn: "Mandatory Biofilm Instrumentation",
        duration: 8,
        focus: { cx: 0.54, cy: 0.44, scale: 1.45 },
        highlightTargetId: "t2",
        defaultParam: 35,
        seeIq: "تركيز مقرب على أداة التنظيف الميكانيكية أثناء إزالة البيوفيلم من حول عنق الزرعة.",
        whyIq: "الـ Mechanical instrumentation لإزالة البيوفيلم هي خطوة mandatory بينما الأشعة تُؤخذ only if warranted.",
        tipIq: "فرق امتحاني: تنظيف البيوفيلم الميكانيكي إلزامي بكل زيارة صيانة أما الأشعة فعند الحاجة فقط.",
        tipEn: "Mandatory: mechanical instrumentation to remove biofilm + probing + BOP + OHI. Radiograph: if warranted.",
        drawCue: "mandatory"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const col = u < 0.5 ? "#FBBF24" : "#2DD4BF";
      const cp = toPx(0.55, 0.44);
      h2.drawFocusAperture(ctx, { x: 0.53, y: 0.44 }, 0.23, 0.32);
      h2.drawOrbitPath(ctx, cp.x, cp.y, 44, 28, t, {
        startAngle: -Math.PI * 0.9,
        spanAngle: Math.PI * 1.8,
        color: col,
        showCursor: true
      });
      h2.drawFlowTrack(
        ctx,
        [toPx(0.51, 0.42), toPx(0.58, 0.46)],
        t,
        "#38BDF8",
        { width: 2.5, speed: u < 0.5 ? 1.3 : 0.8, reciprocate: true, showTip: true }
      );
      h2.drawShockRings(ctx, cp.x, cp.y, t, 24, col);
      const pill = toPx(0.53, 0.24);
      h2.drawCanvasPill(
        ctx,
        pill.x,
        pill.y,
        u < 0.5 ? "High-Risk Recall (<6 mo)" : "Standard Recall (<=6 mo)",
        col
      );
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-mucositis-clinical-sim",
    imageUrl: "./src/assets/images/p5_t1_mucositis_clinical_1795691633551.jpg",
    supportsXray: false,
    imageAlt: "Clinical intraoral view of peri-implant mucositis showing plaque biofilm, red swollen mucosa, and bleeding on gentle probing",
    hudTitleAr: "الصفات السريرية للـ Peri-implant mucositis وسبب زيادة عمق الجيب",
    hudBadgeEn: "Plaque-Induced · Reversible · BOP · Swelling & Low Resistance · >3 Weeks",
    interactiveParam: {
      labelAr: "مراحل الاستجابة بعد إزالة البلاك (الأسابيع):",
      minLabel: "0 أسبوع (التهاب نشط)",
      maxLabel: ">3 أسابيع (شفاء كامل)",
      defaultVal: 15,
      formatReadout: (v) => {
        const wks = (v / 100) * 4;
        if (wks < 1.5) return { text: `التهاب نشط + BOP وتورم (${wks.toFixed(1)} أسبوع)`, tone: "warn" };
        if (wks <= 3.0) return { text: `تراجع تدريجي للالتهاب (${wks.toFixed(1)} أسبوع)`, tone: "info" };
        return { text: `شفاء كامل للعلامات السريرية (>3 أسابيع)`, tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.65 },
      p1: { x: 0.65, y: 0.65 },
      handleLabel: "تتبع الشفاء (>3 أسابيع) ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "تراكم البلاك المسبب",
        titleEn: "Major Etiology: Plaque Accumulation",
        descIq: "أقوى دليل يثبت أن المسبب الرئيسي للـ mucositis هو تراكم البلاك على حافة التاج والزرعة.",
        syncKeywords: ["plaque accumulation", "caused by plaque"],
        posPct: { x: 37, y: 49 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "النزيف عند الفحص اللطيف",
        titleEn: "Main Sign: Bleeding on Gentle Probing",
        descIq: "العلامة السريرية الأهم هي النزيف عند الفحص اللطيف بالمسبار مع احتمال احمرار وتورم وقيح.",
        syncKeywords: ["bleeding on gentle probing", "erythema"],
        posPct: { x: 46, y: 71 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "زيادة PD بدون فقدان عظم",
        titleEn: "Swelling & Decreased Probing Resistance",
        descIq: "يزداد عمق الجيب بسبب تورم الحافة اللثوية وقلة مقاومة النسيج الملتهب للمسبار.",
        syncKeywords: ["swelling", "probing resistance"],
        posPct: { x: 48, y: 58 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-muco-clinical",
        labelAr: "1. النزيف اللطيف وسبب زيادة الـ PD",
        badgeEn: "BOP + Swelling + Low Probing Resistance",
        duration: 8,
        focus: { cx: 0.45, cy: 0.58, scale: 1.3 },
        highlightTargetId: "t2",
        defaultParam: 15,
        seeIq: "بلاك أصفر عالحافة اللثوية حمرة ومنتفخة ونقطة دم تخرج مباشرة بمجرد تمرير المسبار بلطف.",
        whyIq: "ليش زاد عمق الجيب هنا رغم إن العظم سليم؟ بسبب التورم (swelling) وضعف مقاومة الأنسجة (decrease in probing resistance).",
        tipIq: "أهم علامة: bleeding on gentle probing. وسبب زيادة الـ PD: تورم + نقص مقاومة الفحص.",
        tipEn: "Main clinical sign: BOP on gentle probing. PD increase due to: a) swelling b) decrease in probing resistance.",
        drawCue: "bop"
      },
      {
        id: "sc-muco-3weeks",
        labelAr: "2. قابلية الشفاء ومدة >3 أسابيع",
        badgeEn: "Reversible · Resolution >3 Weeks",
        duration: 8,
        focus: { cx: 0.48, cy: 0.52, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "بإزالة طبقة البلاك وضبط العناية المنزلية يهدأ الاحمرار تدريجياً عبر الأسابيع دون أي خسارة عظمية.",
        whyIq: "التعافي مو فوري بيومين لأن اختفاء علامات الالتهاب السريرية قد يحتاج أكثر من 3 أسابيع بعد ضبط البيوفيلم.",
        tipIq: "عكس الالتهاب ممكن تماماً بإزالة البلاك لكن اختفاء الأعراض يحتاج أكثر من 3 weeks (والحالة تتعدل بالتدخين والسكري والإشعاع).",
        tipEn: "Reversible by eliminating plaque; resolution may take >3 weeks. Risk indicators: host response, smoking, diabetes, radiation.",
        drawCue: "heal"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const healAmt = Math.max(0, Math.min(1, (u - 0.28) / 0.58));
      const col = healAmt > 0.7 ? "#2DD4BF" : healAmt > 0.3 ? "#38BDF8" : "#FB7185";
      if (healAmt > 0.05) {
        h2.drawRegionFilter(
          ctx,
          { x: 0.28, y: 0.42, w: 0.34, h: 0.32 },
          "saturate(0.62) brightness(1.06)",
          { alpha: healAmt * 0.82, radiusPx: 22 }
        );
      }
      h2.drawFocusAperture(ctx, { x: 0.45, y: 0.58 }, 0.23, 0.34);
      const bp = toPx(0.46, 0.71);
      if (healAmt < 0.75) {
        h2.drawShockRings(ctx, bp.x, bp.y, t, 28, "#FB7185");
      }
      h2.drawFlowTrack(
        ctx,
        [toPx(0.37, 0.49), toPx(0.46, 0.71)],
        t,
        col,
        { width: 2.5, speed: 0.9, showTip: true }
      );
      const pill = toPx(0.48, 0.28);
      h2.drawCanvasPill(
        ctx,
        pill.x,
        pill.y,
        healAmt > 0.7 ? ">3 Weeks: Resolved" : "Active BOP + Swelling",
        col
      );
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-mucositis-histo-sim",
    imageUrl: "./src/assets/images/p5_t2_mucositis_histology_1795691634907.jpg",
    supportsXray: false,
    imageAlt: "Histological cross-section of peri-implant mucositis showing well-defined vascular, plasma cell and lymphocyte infiltrate lateral to JE without supracrestal CT extension",
    hudTitleAr: "الآفة النسيجية المحصورة في الـ Peri-implant mucositis",
    hudBadgeEn: "Lateral to JE · Vessels + Plasma Cells + Lymphocytes · Above Supracrestal CT",
    interactiveParam: {
      labelAr: "شدة الاحتقان الوعائي والارتشاح الجانبي:",
      minLabel: "محدود جانبياً",
      maxLabel: "حد أقصى فوق العظم",
      defaultVal: 45,
      formatReadout: (v) => ({ text: `آفة محددة فوق الـ Supracrestal CT (${Math.round(v)}%)`, tone: "info" })
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.6, y: 0.25 },
      p1: { x: 0.6, y: 0.62 },
      handleLabel: "تتبع حدود الآفة ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الأوعية والخلايا الالتهابية",
        titleEn: "Vessels + Plasma Cells + Lymphocytes",
        descIq: "الآفة المحددة تقع بصف ظهارة الارتباط/الجيب وممتلئة بأوعية دموية متوسعة وخلايا بلازما ولمفاويات.",
        syncKeywords: ["vascular structures", "plasma cells", "lymphocytes"],
        posPct: { x: 60, y: 42 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "خط الأمان فوق العظم",
        titleEn: "No Apical Extension into Supracrestal CT",
        descIq: "الارتشاح الالتهابي يتوقف هنا ولا يعبر ذروياً إلى منطقة النسيج الضام فوق قمة العظم.",
        syncKeywords: ["supracrestal connective tissue", "does not extend"],
        posPct: { x: 56, y: 66 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "العظم الحافي السليم",
        titleEn: "Intact Alveolar Bone Crest",
        descIq: "بفضل انحصار الآفة فوق النسيج الضام يبقى العظم الحافي سليماً ومحفوظاً بالكامل.",
        syncKeywords: ["lateral to the junctional"],
        posPct: { x: 64, y: 80 },
        color: "#FBBF24"
      }
    ],
    scenarios: [
      {
        id: "sc-muco-cells",
        labelAr: "1. مكونات الآفة الالتهابية المحصورة",
        badgeEn: "Vascular Structures + Plasma + Lymphocytes",
        duration: 8,
        focus: { cx: 0.58, cy: 0.44, scale: 1.32 },
        highlightTargetId: "t1",
        defaultParam: 55,
        seeIq: "بقعة حمراء واضحة الحدود بجانب الميزاب اللثوي تضم شعيرات دموية متوسعة وخلايا بلازما ولمفاويات.",
        whyIq: "انحصار الالتهاب بهذي البؤرة الواضحة جانبياً يفسر النزيف والتورم السريري بدون تدمير عظمي.",
        tipIq: "آفة الـ Mucositis: well-defined جانبية للـ JE/pocket epithelium وتضم أوعية + plasma cells + lymphocytes.",
        tipEn: "Well-defined inflammatory lesion lateral to junctional/pocket epithelium rich in vessels, plasma cells & lymphocytes.",
        drawCue: "cells"
      },
      {
        id: "sc-muco-barrier",
        labelAr: "2. عدم الامتداد إلى الـ Supracrestal CT",
        badgeEn: "Contained Above Supracrestal CT",
        duration: 8,
        focus: { cx: 0.58, cy: 0.65, scale: 1.35 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "الخط الأخضر يفصل الآفة الفوقية عن شريط النسيج الضام السليم اللي فوك العظم مباشرة.",
        whyIq: "ما دام الالتهاب ما نزل ذروياً (apical) للـ supracrestal connective tissue zone ما يصير ذوبان عظم أبداً.",
        tipIq: "عبارة امتحان حاسمة: بالـ Mucositis الارتشاح لا يمتد apical للـ JE نحو الـ supracrestal CT zone.",
        tipEn: "The inflammatory infiltrate does NOT extend apical of the junctional/pocket epithelium into the supracrestal CT zone.",
        drawCue: "barrier"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const cp = toPx(0.60, 0.44);
      h2.drawFocusAperture(ctx, { x: 0.59, y: 0.48 }, 0.23, 0.35);
      h2.drawRegionFilter(
        ctx,
        { x: 0.47, y: 0.28, w: 0.28, h: 0.32 },
        `saturate(${(1.08 + 0.25 * u).toFixed(2)})`,
        { alpha: 0.65, radiusPx: 18 }
      );
      h2.drawShockRings(ctx, cp.x, cp.y, t, 26 + u * 10, "#FB7185");
      h2.drawFlowTrack(
        ctx,
        [toPx(0.55, 0.30), toPx(0.62, 0.45), toPx(0.58, 0.60)],
        t,
        "#FB7185",
        { width: 2.3, speed: 0.75, dashed: true, showTip: true }
      );
      h2.drawFixedGuide(ctx, toPx(0.46, 0.63), toPx(0.84, 0.63), "Supracrestal CT Limit", "#2DD4BF", true);
    }
  },

  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-mucositis-dx-sim",
    imageUrl: "./src/assets/images/p6_t1_mucositis_dx_1795691635198.jpg",
    supportsXray: false,
    imageAlt: "Diagnostic split view of peri-implant mucositis: clinical erythema and bleeding on gentle probing on the left and periapical X-ray showing intact bone crest on the right",
    hudTitleAr: "معايير تشخيص الـ Mucositis سريرياً وشعاعياً",
    hudBadgeEn: "Visual Inflammation · BOP ± Increased PD · Zero Bone Loss",
    interactiveParam: {
      labelAr: "الجمع التشخيصي (سريري ↔ أشعة):",
      minLabel: "سريري (نزيف/ورم)",
      maxLabel: "شعاعي (عظم سليم)",
      defaultVal: 50,
      formatReadout: (v) => v < 50
        ? { text: "التهاب مرئي + BOP (مع أو بدون زيادة PD)", tone: "warn" }
        : { text: "الأشعة تثبت غياب فقدان العظم الإضافي", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.32, y: 0.5 },
      p1: { x: 0.78, y: 0.5 },
      handleLabel: "اربط السريري بالأشعة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "احمرار وتورم ونزيف",
        titleEn: "Visual Signs + BOP/Suppuration",
        descIq: "التهاب واضح بالعين (احمرار وتورم) مع نزيف أو قيح عند الفحص اللطيف مع أو بدون زيادة الـ PD.",
        syncKeywords: ["visual signs", "with or without"],
        posPct: { x: 26, y: 49 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "عظم حافي سليم بالأشعة",
        titleEn: "Absence of Pathologic Bone Loss",
        descIq: "الأشعة الذروية تؤكد بقاء مستوى العظم دون أي فقدان يتجاوز الـ initial bone remodeling.",
        syncKeywords: ["absence of bone loss", "initial bone remodeling"],
        posPct: { x: 76, y: 63 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-muco-dx-clin",
        labelAr: "1. الشروط السريرية وقاعدة with or without PD",
        badgeEn: "Erythema + Swelling + BOP ± PD",
        duration: 8,
        focus: { cx: 0.32, cy: 0.5, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "الجهة اليسرى تبين حافة لثوية حمرة ومنتفخة ونزيف لطيف عند ملامسة المسبار لعنق الزرعة.",
        whyIq: "مو شرط يزداد عمق الجيب حتى نشخص mucositis؛ يكفي وجود التهاب مرئي ونزيف/قيح مع أو بدون زيادة PD.",
        tipIq: "سلايد 17: تشخيص الـ Mucositis يشمل التهاب مرئي + BOP/قيح (with or without زيادة PD).",
        tipEn: "Mucositis Dx: visual inflammation (erythema/swelling) + bleeding/suppuration with or without increased PD.",
        drawCue: "clin"
      },
      {
        id: "sc-muco-dx-rad",
        labelAr: "2. إثبات سلامة العظم بالأشعة",
        badgeEn: "No Bone Loss Beyond Remodeling",
        duration: 8,
        focus: { cx: 0.76, cy: 0.52, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "على اليمين صورة الـ X-ray تبين العظم الحافي ملاصقاً لأعلى خيوط الزرعة بدون أي حفرة ذوبان.",
        whyIq: "الأشعة هي الحكم النهائي الذي يفرق الـ Mucositis عن الـ Peri-implantitis عبر نفي فقدان العظم الإضافي.",
        tipIq: "الشرط الثالث الحاسم: غياب فقدان عظمي يتجاوز تغيرات الـ initial bone remodeling.",
        tipEn: "Absence of bone loss beyond crestal bone level changes resulting from initial bone remodeling.",
        drawCue: "xray"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const focusPt = u < 0.5 ? { x: 0.28, y: 0.49 } : { x: 0.76, y: 0.58 };
      h2.drawFocusAperture(ctx, focusPt, 0.24, 0.35);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.28, 0.49), toPx(0.52, 0.54), toPx(0.76, 0.60)],
        t,
        u < 0.5 ? "#FB7185" : "#2DD4BF",
        { width: 2.5, speed: 0.85, dashed: true, showTip: true }
      );
      const cp = toPx(focusPt.x, focusPt.y);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 26, u < 0.5 ? "#FB7185" : "#2DD4BF");
      h2.drawFixedGuide(ctx, toPx(0.67, 0.56), toPx(0.92, 0.56), "Intact Bone Crest", "#2DD4BF", false);
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-nonsurgical-tools-sim",
    imageUrl: "./src/assets/images/p6_t2_nonsurgical_tools_1795691711551.jpg",
    supportsXray: false,
    imageAlt: "Clinical close-up of titanium curette, ultrasonic scaler tip with protective plastic sleeve, and power-driven air-polishing nozzle around an implant",
    hudTitleAr: "أدوات العلاج غير الجراحي الآمنة ومحدودية العلاجات المساعدة",
    hudBadgeEn: "Titanium Curettes · Plastic-Sleeve Ultrasonic · Air-Polishing",
    interactiveParam: {
      labelAr: "اختيار أداة التنظيف الميكانيكي الآمنة:",
      minLabel: "Titanium Curette",
      maxLabel: "Air-Polishing",
      defaultVal: 50,
      formatReadout: (v) => v < 34
        ? { text: "مجرفة تيتانيوم (لا تخدش سطح الزرعة)", tone: "ok" }
        : v < 67
        ? { text: "ألتراسونيك بغلاف بلاستيكي (Plastic Sleeve)", tone: "info" }
        : { text: "تلميع هوائي بالباودر (Air-Polishing)", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.45, y: 0.35 },
      p1: { x: 0.72, y: 0.55 },
      handleLabel: "بدّل الأداة ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "مجرفة التيتانيوم",
        titleEn: "Metal (Titanium) Curettes",
        descIq: "مجارف معدنية من التيتانيوم لإزالة التكلسات والبيوفيلم بدون إحداث خدوش قاسية بالزرعة.",
        syncKeywords: ["titanium) curettes", "mechanical therapy"],
        posPct: { x: 45, y: 39 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الألتراسونيك بغلاف بلاستيكي",
        titleEn: "Ultrasonic With Plastic Sleeve",
        descIq: "رأس الألتراسونيك مغطى بـ plastic sleeve يحمي التيتانيوم من التآكل والخدش أثناء التنظيف.",
        syncKeywords: ["plastic sleeve", "ultrasonic curettes"],
        posPct: { x: 36, y: 63 },
        color: "#38BDF8"
      },
      {
        id: "t3",
        labelAr: "جهاز التلميع الهوائي",
        titleEn: "Power-Driven Air-Polishing",
        descIq: "رذاذ هوائي ولطيف يزيل البيوفيلم من خيوط الزرعة والميزاب بكفاءة عالية.",
        syncKeywords: ["air-polishing", "adjunctive therapies"],
        posPct: { x: 70, y: 49 },
        color: "#2DD4BF"
      }
    ],
    scenarios: [
      {
        id: "sc-tools",
        labelAr: "1. الأدوات الثلاث غير الجراحية الآمنة",
        badgeEn: "Safe Mechanical Implant Tools",
        duration: 8,
        focus: { cx: 0.5, cy: 0.5, scale: 1.15 },
        highlightTargetId: "t2",
        defaultParam: 50,
        seeIq: "ثلاث أدوات متخصصة حول الزرعة: مجرفة تيتانيوم ورأس ألتراسونيك بغلاف بلاستيكي وفوهة air-polishing.",
        whyIq: "أدوات الفولاذ العادية تجرح التيتانيوم وتزيد خشونته لذلك نختار مواد متوافقة وآمنة لإزالة البيوفيلم.",
        tipIq: "أدوات سلايد 18: titanium curettes + ultrasonic with plastic sleeve + power-driven air-polishing devices.",
        tipEn: "Tools: metal (titanium) curettes, ultrasonic curettes with plastic sleeve, power-driven air-polishing devices.",
        drawCue: "tools"
      },
      {
        id: "sc-adjunctive",
        labelAr: "2. محدودية العلاجات المساعدة والصيانة",
        badgeEn: "Adjunctive Therapies = Minimal Benefit",
        duration: 8,
        focus: { cx: 0.62, cy: 0.5, scale: 1.28 },
        highlightTargetId: "t3",
        defaultParam: 82,
        seeIq: "تدفق الرذاذ اللطيف يزيل البكتيريا مباشرة دون الاعتماد على الليزر أو المضادات كبديل عن التنظيف.",
        whyIq: "إضافة المطهرات والمضادات الحيوية والليزر والبروبايوتك تعطي تحسناً ضئيلاً جداً فقط في النزيف وتقليص الجيب.",
        tipIq: "العلاجات المساعدة (antiseptic/antibiotic/laser/probiotic) تعطي minimal clinical improvements وبعدها لازم Maintenance care.",
        tipEn: "Adjunctive therapies give only minimal improvements in bleeding & pocket reduction; follow with maintenance care.",
        drawCue: "spray"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      if (u < 0.34) {
        h2.drawFocusAperture(ctx, { x: 0.45, y: 0.39 }, 0.22, 0.32);
        h2.drawFlowTrack(
          ctx,
          [toPx(0.35, 0.32), toPx(0.46, 0.40), toPx(0.50, 0.52)],
          t,
          "#FBBF24",
          { width: 2.8, speed: 1.0, reciprocate: true, showTip: true }
        );
        const cp = toPx(0.46, 0.40);
        h2.drawShockRings(ctx, cp.x, cp.y, t, 24, "#FBBF24");
      } else if (u < 0.67) {
        h2.drawFocusAperture(ctx, { x: 0.38, y: 0.62 }, 0.22, 0.32);
        const cp = toPx(0.44, 0.62);
        h2.drawShockRings(ctx, cp.x, cp.y, t, 28, "#38BDF8");
        h2.drawFlowTrack(
          ctx,
          [toPx(0.28, 0.65), toPx(0.45, 0.62)],
          t,
          "#38BDF8",
          { width: 2.6, speed: 1.4, reciprocate: true, showTip: true }
        );
      } else {
        h2.drawFocusAperture(ctx, { x: 0.66, y: 0.50 }, 0.23, 0.32);
        const origin = toPx(0.70, 0.50);
        h2.drawSprayStream(ctx, origin, Math.PI, 0.48, 86, t, "#67E8F9");
        h2.drawShockRings(ctx, origin.x - 52, origin.y, t, 22, "#2DD4BF");
      }
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-periimplantitis-histo-sim",
    imageUrl: "./src/assets/images/p7_t1_periimplantitis_histo_1795691636545.jpg",
    supportsXray: false,
    imageAlt: "Histological cross-section of peri-implantitis showing larger apical inflammatory lesion with plasma cells, macrophages, neutrophils and bone destruction",
    hudTitleAr: "امتداد الآفة النسيجية بالـ Peri-implantitis وتآكل العظم المتسارع",
    hudBadgeEn: "Apical Extension · Plasma/Macrophages/Neutrophils · Non-Linear Accelerating",
    interactiveParam: {
      labelAr: "الامتداد الذروي للآفة وتآكل العظم:",
      minLabel: "تجاوز الـ JE",
      maxLabel: "تسارع التآكل العظمي",
      defaultVal: 60,
      formatReadout: (v) => v < 50
        ? { text: "تجاوزت الآفة ظهارة الارتباط للأسفل", tone: "warn" }
        : { text: `تآكل متسارع غير خطي (${Math.round(v)}%)`, tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.56, y: 0.32 },
      p1: { x: 0.56, y: 0.8 },
      handleLabel: "اسحب الامتداد الذروي ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "الآفة تتجاوز الـ JE ذروياً",
        titleEn: "Apical Extension Beyond JE",
        descIq: "عكس الـ mucositis هنا الآفة أكبر وتعبر ذروياً بعد ظهارة الارتباط نحو العظم.",
        syncKeywords: ["extend apical", "larger"],
        posPct: { x: 61, y: 49 },
        color: "#FB7185"
      },
      {
        id: "t2",
        labelAr: "بلازما وبلعميات وعدلات",
        titleEn: "Plasma Cells, Macrophages & Neutrophils",
        descIq: "الكثافة العالية من خلايا البلازما والـ macrophages والـ neutrophils تقود تدمير الأنسجة والعظم.",
        syncKeywords: ["plasma cells", "macrophages", "neutrophils"],
        posPct: { x: 84, y: 52 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "التقدم غير الخطي المتسارع",
        titleEn: "Non-Linear Accelerating Progression",
        descIq: "بدون علاج يبدأ المرض قد يكون مبكراً ويتسارع تآكل العظم بوتيرة أسرع من الـ periodontitis.",
        syncKeywords: ["non-linear", "faster", "occur early"],
        posPct: { x: 43, y: 66 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-peri-histo",
        labelAr: "1. الغزو الذروي والخلايا المناعية الكثيفة",
        badgeEn: "Apical Lesion · Larger Size · High Cell Density",
        duration: 8,
        focus: { cx: 0.62, cy: 0.48, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 45,
        seeIq: "الارتشاح الأزرق الكثيف نزل لأسفل ظهارة الارتباط واخترق منطقة العظم مع ظهور البالعات والعدلات بالتكبير.",
        whyIq: "عدم وجود ألياف منغرزة وقلة التروية يسمحان للالتهاب بالانحدار السريع نحو العظم السنخي.",
        tipIq: "نسيجيات سلايد 20: آفة أكبر وتمتد apical للـ JE وتحوي أعداد كثيفة من plasma cells و macrophages و neutrophils.",
        tipEn: "Peri-implantitis lesions are larger, extend apical of JE, and have dense plasma cells, macrophages & neutrophils.",
        drawCue: "apical"
      },
      {
        id: "sc-peri-speed",
        labelAr: "2. البداية المبكرة والتسارع غير الخطي",
        badgeEn: "Early Onset · Non-Linear · Faster Than Periodontitis",
        duration: 8,
        focus: { cx: 0.5, cy: 0.62, scale: 1.28 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "الأسهم تتبع انحسار العظم العميق على طول خيوط الزرعة بمعدل يتزايد كلما نزل الالتهاب.",
        whyIq: "الـ Peri-implantitis قد يبدأ مبكراً بالمتابعة ويتسارع بشكل non-linear وأسرع من الـ periodontitis.",
        tipIq: "احفظ الثلاثي الذهبي بسلايد 21: قد يبدأ early + يتقدم بنمط non-linear and accelerating + أسرع من الـ periodontitis.",
        tipEn: "May occur early in follow-up; untreated progresses in a non-linear accelerating pattern, faster than periodontitis.",
        drawCue: "speed"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const yEnd = 0.44 + u * 0.30;
      h2.drawFocusAperture(ctx, { x: 0.56, y: yEnd - 0.05 }, 0.25, 0.34);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.56, 0.28), toPx(0.58, (0.28 + yEnd) * 0.5), toPx(0.54, yEnd)],
        t,
        "#FB7185",
        { width: 2.8, speed: 0.8 + u * 0.7, pulseCount: 3, showTip: true }
      );
      const cp = toPx(0.56, yEnd);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 28, "#FB7185");
      h2.drawFixedGuide(ctx, toPx(0.48, 0.28), toPx(0.48, yEnd), "Apical Invasion", "#FB7185", false);
    }
  },

  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-risk-cement-sim",
    imageUrl: "./src/assets/images/p7_t2_risk_cement_1795691638256.jpg",
    supportsXray: false,
    imageAlt: "Clinical and radiographic view of peri-implantitis risk factors showing extruded white submucosal cement debris and radiopaque excess cement with bone loss",
    hudTitleAr: "مؤشرات الخطر ودرجات الأدلة وفقدان العظم العلاجي (Iatrogenic)",
    hudBadgeEn: "Major Risks · Inconclusive Smoking/DM · Limited Cement/Position · Iatrogenic",
    interactiveParam: {
      labelAr: "التركيز بين الإسمنت المتبقي ومستوى الدليل:",
      minLabel: "سريري (إسمنت ظاهر)",
      maxLabel: "شعاعي (ظل معتم)",
      defaultVal: 45,
      formatReadout: (v) => v < 50
        ? { text: "إسمنت تحت اللثة + تموضع يعيق التنظيف (Limited)", tone: "warn" }
        : { text: "ظل الإسمنت المعتم بالأشعة + ذوبان العظم", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.26, y: 0.58 },
      p1: { x: 0.82, y: 0.48 },
      handleLabel: "تتبع الإسمنت سريرياً وشعاعياً ↔"
    },
    targets: [
      {
        id: "t1",
        labelAr: "إسمنت متبقي تحت اللثة",
        titleEn: "Submucosal Cement (Limited Evidence)",
        descIq: "بقايا إسمنت التلبيس تحت اللثة وسوء التموضع يملكان أدلة محدودة (limited evidence) لربطهما بالمرض.",
        syncKeywords: ["submucosal cement", "limited evidence"],
        posPct: { x: 28, y: 58 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "كشف الإسمنت بالأشعة",
        titleEn: "Radiopaque Cement & Bone Loss",
        descIq: "يظهر الإسمنت الفائض المعتم للأشعة ملاصقاً للزرعة مع تآكل عظمي واضح حوله.",
        syncKeywords: ["positioning", "poor plaque control"],
        posPct: { x: 82, y: 47 },
        color: "#FB7185"
      },
      {
        id: "t3",
        labelAr: "الأسباب العلاجية (Iatrogenic)",
        titleEn: "Malpositioning & Surgical Trauma",
        descIq: "أحياناً يذوب العظم بدون بكتيريا بسبب خطأ طبي مثل سوء التموضع أو الرض الجراحي.",
        syncKeywords: ["iatrogenic", "malpositioning", "surgical trauma"],
        posPct: { x: 75, y: 36 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-risk-tiers",
        labelAr: "1. تدرج الأدلة (Major vs Inconclusive vs Limited)",
        badgeEn: "Risk Evidence Hierarchy",
        duration: 8,
        focus: { cx: 0.34, cy: 0.54, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "بقايا إسمنت أبيض خارجة من تحت حافة التاج تسبب التهاباً ونزيفاً موضعياً باللثة.",
        whyIq: "أقوى 3 عوامل خطر هي: severe periodontitis سابق + poor plaque control + غياب الصيانة بينما التدخين والسكري inconclusive.",
        tipIq: "سلايد 22: Major = severe periodontitis + poor plaque + no maintenance. Smoking/diabetes = inconclusive. Cement/position = limited.",
        tipEn: "Major risks: severe periodontitis history, poor plaque control, no maintenance. Smoking/DM: inconclusive. Cement/position: limited.",
        drawCue: "cement"
      },
      {
        id: "sc-iatrogenic",
        labelAr: "2. العوامل الخمسة قيد التحديد والـ Iatrogenic",
        badgeEn: "Undetermined Factors & Iatrogenic Loss",
        duration: 8,
        focus: { cx: 0.76, cy: 0.46, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "الأشعة باليمين تظهر كتلة إسمنت واضحة وميلان الزرعة قرب جذر السن المجاور مع فقدان عظم.",
        whyIq: "الـ keratinized mucosa و occlusal overload وجزيئات التيتانيوم ونخر الضغط والـ micromotion/biocorrosion دورها بعده غير محسوم.",
        tipIq: "سلايد 24: فقدان العظم عادة يرافقه التهاب لكنه قد يحدث iatrogenic بسبب malpositioning أو surgical trauma.",
        tipEn: "5 undetermined factors (KM, occlusal overload, Ti particles, compression necrosis, micromotion/biocorrosion). Iatrogenic: malpositioning/trauma.",
        drawCue: "iatro"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const focusPt = u < 0.5 ? { x: 0.28, y: 0.56 } : { x: 0.80, y: 0.47 };
      h2.drawFocusAperture(ctx, focusPt, 0.23, 0.34);
      h2.drawFlowTrack(
        ctx,
        [toPx(0.28, 0.58), toPx(0.55, 0.52), toPx(0.82, 0.47)],
        t,
        "#FBBF24",
        { width: 2.5, speed: 0.85, dashed: true, showTip: true }
      );
      const cp = toPx(focusPt.x, focusPt.y);
      h2.drawShockRings(ctx, cp.x, cp.y, t, 26, u < 0.5 ? "#FBBF24" : "#FB7185");
      h2.drawFixedGuide(ctx, toPx(0.75, 0.41), toPx(0.84, 0.60), "Radiopaque Cement + Defect", "#FB7185", true);
    }
  },

  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-case-dx-sim",
    imageUrl: "./src/assets/images/p8_t1_periimplantitis_case_1795691638938.jpg",
    supportsXray: false,
    imageAlt: "Clinical and radiographic peri-implantitis diagnostic collage matching Slide 31: radiographs with >=3 mm bone loss, profuse suppuration, and >=6 mm probing depth",
    hudTitleAr: "تشخيص الـ Peri-implantitis (عتبة ≥6 mm و ≥3 mm) والحالة 1a–1d",
    hudBadgeEn: "No Baseline: BOP/Pus + PD ≥6 mm + Bone ≥3 mm Apical",
    interactiveParam: {
      labelAr: "محاكي عتبة التشخيص بدون سجلات قديمة:",
      minLabel: "جيب 3mm / عظم 1mm",
      maxLabel: "جيب 8mm / عظم 5mm",
      defaultVal: 72,
      formatReadout: (v) => {
        const pd = 2 + (v / 100) * 7;
        const bl = 0.5 + (v / 100) * 5;
        const pos = pd >= 6 && bl >= 3;
        return pos
          ? { text: `تشخيص مؤكد: PD ${pd.toFixed(1)}mm / Bone ${bl.toFixed(1)}mm`, tone: "warn" }
          : { text: `دون العتبة المجمعة: PD ${pd.toFixed(1)}mm / Bone ${bl.toFixed(1)}mm`, tone: "info" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.78, y: 0.55 },
      p1: { x: 0.75, y: 0.9 },
      handleLabel: "اسحب عمق المسبار ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "نزول العظم ≥3 mm بالأشعة",
        titleEn: "Bone Level ≥ 3 mm Apical",
        descIq: "في غياب السجلات القديمة لازم يكون مستوى العظم ≥3 ملم ذروياً من أعلى الجزء داخل العظم.",
        syncKeywords: ["≥3 mm", "intraosseous"],
        posPct: { x: 25, y: 55 },
        color: "#38BDF8"
      },
      {
        id: "t2",
        labelAr: "قيح ونزيف غزير (1c)",
        titleEn: "Bleeding & Suppuration on Probing",
        descIq: "التهاب مرئي مع قيح أبيض غزير ونزيف حول الزرعات كما في الصورة السريرية للحالة.",
        syncKeywords: ["suppuration", "bleeding"],
        posPct: { x: 68, y: 27 },
        color: "#FBBF24"
      },
      {
        id: "t3",
        labelAr: "عمق جيب ≥6 mm (1d)",
        titleEn: "Probing Depth ≥ 6 mm",
        descIq: "غوص مسبار اللثة المرقّم إلى 6 ملم فأكثر يحقق الشرط الثالث للتشخيص بدون baseline.",
        syncKeywords: ["≥6 mm", "1d"],
        posPct: { x: 77, y: 74 },
        color: "#FB7185"
      }
    ],
    scenarios: [
      {
        id: "sc-dx-nobaseline",
        labelAr: "1. معادلة 6 و 3 عند غياب الفحوصات السابقة",
        badgeEn: "Absence of Previous Data: PD ≥6 / Bone ≥3",
        duration: 8,
        focus: { cx: 0.28, cy: 0.52, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 75,
        seeIq: "الأشعة باليسار تظهر حفرة عظمية عمودية واضحة حول الزرعتين نازلة أكثر من 3 ملم عن الكتف العظمي.",
        whyIq: "لما ما عدنا أشعة وفحوصات قديمة نجمع ثلاث علامات صارمة: نزيف/قيح + PD ≥6 mm + هبوط عظم ≥3 mm.",
        tipIq: "احفظ معادلة سلايد 26: غياب السجلات = BOP/قيح + PD ≥6 mm + Bone levels ≥3 mm apical of coronal intraosseous part.",
        tipEn: "No previous data Dx = Bleeding/suppuration on gentle probing + PD >= 6 mm + Bone >= 3 mm apical.",
        drawCue: "xray-3mm"
      },
      {
        id: "sc-dx-case31",
        labelAr: "2. ربط الحالة السريرية 1c–1d (القيح والمسبار)",
        badgeEn: "Case 31: Suppuration & ≥6 mm Probe",
        duration: 8,
        focus: { cx: 0.74, cy: 0.52, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 80,
        seeIq: "باليمين فوق القيح والنزيف واضحان وتحت المسبار يغوص بعمق 6 ملم وأكثر حول دعامة الزرعة.",
        whyIq: "ولو كانت عدنا فحوصات قديمة فنشخص بزيادة الـ PD وفقدان عظمي يتجاوز الـ initial remodeling مع الالتهاب.",
        tipIq: "مع baseline = مقارنة الزيادة بالـ PD والعظم. بدون baseline = BOP/قيح + PD ≥6 mm + عظم ≥3 mm.",
        tipEn: "With baseline: compare PD increase & bone loss beyond initial remodeling. Without baseline: BOP/pus + PD>=6 + bone>=3.",
        drawCue: "probe-6mm"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const pd = 2 + u * 7;
      const bl = 0.5 + u * 5;
      const confirmed = pd >= 6 && bl >= 3;
      const boneY = 0.35 + u * 0.22;
      const col = confirmed ? "#FB7185" : "#38BDF8";
      h2.drawFixedGuide(ctx, toPx(0.11, 0.35), toPx(0.11, boneY), `Bone ${bl.toFixed(1)} mm`, col, false);
      const pusPt = toPx(0.68, 0.27);
      h2.drawShockRings(ctx, pusPt.x, pusPt.y, t, 24, "#FBBF24");
      h2.drawFlowTrack(
        ctx,
        [toPx(0.77, 0.56), toPx(0.76, 0.78)],
        t,
        col,
        { width: 2.6, speed: 0.9, reciprocate: true, showTip: true }
      );
      h2.drawFixedGuide(ctx, toPx(0.79, 0.56), toPx(0.79, 0.80), `PD ${pd.toFixed(1)} mm`, col, true);
    }
  },

  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-treatment-surg-sim",
    imageUrl: "./src/assets/images/p8_t2_surgical_regen_1795691638531.jpg",
    supportsXray: false,
    imageAlt: "Intraoperative full-thickness surgical flap around an anterior maxillary implant showing exposed threads and deep bony defect for resective or regenerative therapy",
    hudTitleAr: "العلاج الجراحي (Resective vs Regenerative) وحالة الشريحة 32",
    hudBadgeEn: "Non-Surgical Eval · Resective (Stop) · Regenerative (Restore Bone)",
    interactiveParam: {
      labelAr: "مقارنة مسار العلاج الجراحي على الحفرة العظمية:",
      minLabel: "Resective (توقف)",
      maxLabel: "Regenerative (ترميم)",
      defaultVal: 55,
      formatReadout: (v) => v < 50
        ? { text: "استئصالي: تنعيم السطح وتوقف المرض دون عظم جديد", tone: "info" }
        : { text: "تجديدي: طعوم وأغشية وعوامل نمو لبناء العظم", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.44, y: 0.36 },
      p1: { x: 0.56, y: 0.62 },
      handleLabel: "اختر الخطة الجراحية ⇅"
    },
    targets: [
      {
        id: "t1",
        labelAr: "خيوط الزرعة المكشوفة",
        titleEn: "Surface Decontamination & Resective",
        descIq: "بالعلاج الاستئصالي نزيل النسيج المصاب وننعم خيوط الزرعة لإيقاف تقدم المرض دون نمو عظم جديد.",
        syncKeywords: ["resective", "smoothing the surface"],
        posPct: { x: 50, y: 45 },
        color: "#FBBF24"
      },
      {
        id: "t2",
        labelAr: "الحفرة العظمية والتجديد",
        titleEn: "Osseous Defect & Regenerative Therapy",
        descIq: "بالعلاج التجديدي نملأ هذه الحفرة العظمية بالـ bone grafts و membrane barriers و growth factors لبناء عظم جديد.",
        syncKeywords: ["regenerative", "bone grafts", "membrane barriers"],
        posPct: { x: 57, y: 48 },
        color: "#2DD4BF"
      },
      {
        id: "t3",
        labelAr: "عوامل اختيار الخطة",
        titleEn: "Selection: Severity, Bone Loss & Patient",
        descIq: "قرار الجراحة يعتمد على شدة الحالة ومقدار فقدان العظم وعوامل خاصة بكل مريض ثم يتبعه maintenance care.",
        syncKeywords: ["severity", "amount of bone loss", "maintenance care"],
        posPct: { x: 35, y: 38 },
        color: "#38BDF8"
      }
    ],
    scenarios: [
      {
        id: "sc-resective",
        labelAr: "1. التقييم غير الجراحي والجراحة الاستئصالية",
        badgeEn: "Non-Surgical → Resective (No New Bone)",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1.25 },
        highlightTargetId: "t1",
        defaultParam: 25,
        seeIq: "الشريحة اللثوية مرفوعة في منطقة أمامية وتكشف بوضوح خيوط التيتانيوم الملوثة والحاجة لإزالة النسيج المصاب.",
        whyIq: "العلاج غير الجراحي قد لا يكفي للحالات المتقدمة والجراحة الاستئصالية تنعم السطح لتوقف المرض لكنها لا تبني عظماً جديداً.",
        tipIq: "الـ Resective يزيل النسيج المصاب وينعم سطح الزرعة -> يوقف المرض لكن does not typically result in new bone growth.",
        tipEn: "Resective removes infected tissue & smooths implant surface to stop progression without typical new bone growth.",
        drawCue: "resective"
      },
      {
        id: "sc-regenerative",
        labelAr: "2. الجراحة التجديدية وعوامل القرار والصيانة",
        badgeEn: "Regenerative: Grafts + Membranes + Growth Factors",
        duration: 8,
        focus: { cx: 0.54, cy: 0.48, scale: 1.35 },
        highlightTargetId: "t2",
        defaultParam: 85,
        seeIq: "الحفرة العظمية المحيطة بالزرعة جاهزة لاستقبال الطعم العظمي والغشاء الحاجز لاستعادة العظم واللثة المفقودة.",
        whyIq: "العلاج التجديدي أعقد وأغلى من الاستئصالي لكنه يعطي حلاً أطول أمداً عبر تعويض العظم المفقود وتتبعه الصيانة.",
        tipIq: "الـ Regenerative يستخدم bone grafts و membrane barriers و growth factors والاختيار يعتمد على الشدة وفقدان العظم والمريض.",
        tipEn: "Regenerative restores bone/soft tissue (grafts, membranes, growth factors); choice depends on severity, bone loss & patient.",
        drawCue: "regen"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const u = st.paramVal / 100;
      const cp = toPx(0.51, 0.47);
      if (u < 0.5) {
        h2.drawFocusAperture(ctx, { x: 0.50, y: 0.45 }, 0.22, 0.34);
        h2.drawFlowTrack(
          ctx,
          [toPx(0.46, 0.36), toPx(0.54, 0.44), toPx(0.46, 0.54)],
          t,
          "#FBBF24",
          { width: 2.6, speed: 1.0, reciprocate: true, showTip: true }
        );
        h2.drawShockRings(ctx, cp.x, cp.y, t, 24, "#FBBF24");
        h2.drawFixedGuide(ctx, toPx(0.44, 0.34), toPx(0.58, 0.34), "Resective: Smooth & Stop", "#FBBF24", false);
      } else {
        h2.drawFocusAperture(ctx, { x: 0.53, y: 0.47 }, 0.24, 0.34);
        h2.drawRegionFilter(
          ctx,
          { x: 0.40, y: 0.36, w: 0.24, h: 0.22 },
          "brightness(1.16) saturate(0.75)",
          { alpha: (u - 0.5) * 1.1, radiusPx: 14, tint: "rgba(248, 250, 252, 0.16)" }
        );
        h2.drawOrbitPath(ctx, cp.x, cp.y, 40, 26, t, {
          startAngle: -Math.PI,
          spanAngle: Math.PI * 2,
          color: "#2DD4BF",
          showCursor: true
        });
        h2.drawShockRings(ctx, cp.x, cp.y, t, 28, "#2DD4BF");
        h2.drawFixedGuide(ctx, toPx(0.40, 0.62), toPx(0.64, 0.62), "Regenerative: Graft + Membrane", "#2DD4BF", false);
      }
    }
  }
};

export {
  TOPIC_STUDIOS
};
