export interface ChatbotAnswer { text: string; suggestions?: string[]; }
type Entry = { keys: string[]; en: string; ar: string; group: string };
const knowledge: Entry[] = [
  {
    "keys": [
      "dejo",
      "what is dejo",
      "مشروع ديجو"
    ],
    "en": "Dejo is an image-processing web app with an Editor, Pipeline Studio, Art Collection, private My Gallery and Community.",
    "ar": "ديجو موقع لمعالجة الصور فيه محرر واستوديو عمليات ومجموعة لوحات ومعرض خاص ومجتمع.",
    "group": "About Dejo"
  },
  {
    "keys": [
      "section 04",
      "section 4",
      "سكشن 4",
      "سكشن 04"
    ],
    "en": "Section 04 covers Grayscale, Binary Threshold, Resize, Rotate, Image Properties and Pixel Information.",
    "ar": "سكشن 04 يغطي الرمادي والثنائي وتغيير الحجم والدوران وخصائص الصورة والبكسل.",
    "group": "Explore Sections"
  },
  {
    "keys": [
      "section 05",
      "section 5",
      "سكشن 5",
      "سكشن 05"
    ],
    "en": "Section 05 covers histogram counting, channel distributions, masks, 16 bins, pixel verification and combined analysis.",
    "ar": "سكشن 05 لتحليل توزيع شدة البكسلات والقنوات والماسك والتحقق من العدد والتحليل الشامل.",
    "group": "Explore Sections"
  },
  {
    "keys": [
      "section 06",
      "section 6",
      "سكشن 6",
      "سكشن 06"
    ],
    "en": "Section 06 covers CMY, CMYK, channel separation, RGB reconstruction, pixel conversion and accuracy.",
    "ar": "سكشن 06 لنماذج CMY وCMYK وفصل القنوات وإعادة RGB وقياس الدقة.",
    "group": "Explore Sections"
  },
  {
    "keys": [
      "section 07",
      "section 7",
      "سكشن 7",
      "سكشن 07"
    ],
    "en": "Section 07 reduces channel precision using NumPy quantization at 1–5 bits.",
    "ar": "سكشن 07 يقلل مستويات شدة كل قناة باستخدام NumPy من 1 إلى 5 بت.",
    "group": "Explore Sections"
  },
  {
    "keys": [
      "section 08",
      "section 8",
      "سكشن 8",
      "سكشن 08"
    ],
    "en": "Section 08 is not implemented yet.",
    "ar": "سكشن 08 لم يتم تنفيذه بعد.",
    "group": "Explore Sections"
  },
  {
    "keys": [
      "grayscale",
      "greyscale",
      "gray scale",
      "رمادي"
    ],
    "en": "cv2.cvtColor converts BGR to one grayscale channel.",
    "ar": "cv2.cvtColor تحول BGR لقناة رمادية واحدة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "binary threshold",
      "threshold",
      "ثنائي",
      "عتبة"
    ],
    "en": "cv2.threshold sets grayscale pixels above the threshold to 255 and the rest to 0.",
    "ar": "البكسل الأكبر من العتبة يصبح 255 والباقي صفر باستخدام cv2.threshold.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "resize",
      "interpolation",
      "تغيير الحجم"
    ],
    "en": "cv2.resize changes width and height; interpolation estimates new pixels.",
    "ar": "cv2.resize تغير العرض والارتفاع وتستخدم الاستيفاء لحساب البكسلات.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "rotate",
      "rotation",
      "دوران"
    ],
    "en": "cv2.rotate supports clockwise 90°, counterclockwise 90° and 180°.",
    "ar": "cv2.rotate تدعم دوران 90 يمين أو يسار و180 درجة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "image properties",
      "خصائص الصورة"
    ],
    "en": "Shows width, height, shape, channels and data type.",
    "ar": "تعرض العرض والارتفاع والأبعاد والقنوات ونوع البيانات.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "pixel information",
      "معلومات البكسل"
    ],
    "en": "Inspect BGR values at coordinates x,y; NumPy indexes image[y,x].",
    "ar": "تعرض قيم BGR عند x وy باستخدام image[y,x].",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "histogram",
      "هيستوجرام",
      "مدرج تكراري"
    ],
    "en": "A histogram counts pixel intensities; 256 bins cover 0–255.",
    "ar": "الهيستوجرام يحسب تكرار درجات الشدة من 0 إلى 255.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "matplotlib histogram",
      "plt hist"
    ],
    "en": "plt.hist(gray.ravel(), bins=256, range=(0,256)) plots grayscale frequencies.",
    "ar": "plt.hist ترسم تكرارات الصورة الرمادية بعد تحويلها لمصفوفة أحادية.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "manual histogram",
      "هيستوجرام يدوي"
    ],
    "en": "Nested loops increment a NumPy array of 256 counters for each pixel.",
    "ar": "حلقتان تمران على البكسلات وتزيدان عداد الشدة المناسب.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "grayscale histogram",
      "calchist"
    ],
    "en": "cv2.calcHist computes 256 grayscale intensity counts.",
    "ar": "cv2.calcHist تحسب تكرار 256 مستوى رمادي.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "color histogram",
      "هيستوجرام الالوان"
    ],
    "en": "Separate histograms count Blue, Green and Red intensities.",
    "ar": "هيستوجرام منفصل لكل قناة B وG وR.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "masked histogram",
      "fixed mask",
      "ماسك ثابت"
    ],
    "en": "The fixed mask selects rows and columns 50:150, clipped by image dimensions.",
    "ar": "الماسك الثابت يحدد الصفوف والأعمدة 50:150 حسب أبعاد الصورة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "16 bin histogram",
      "16 bins",
      "16 bin"
    ],
    "en": "Groups 256 intensities into 16 bins of width 16.",
    "ar": "يجمع 256 درجة في 16 مجموعة عرض كل منها 16.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "top half histogram",
      "top half",
      "النصف العلوي"
    ],
    "en": "A mask selects the upper half of the image.",
    "ar": "ماسك يحدد النصف العلوي للصورة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "verify pixel count",
      "pixel count",
      "عدد البكسلات"
    ],
    "en": "The full histogram sum should equal width × height.",
    "ar": "مجموع تكرارات الهيستوجرام الكامل يساوي العرض × الارتفاع.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "complete histogram analysis",
      "تحليل الهيستوجرام الشامل"
    ],
    "en": "Combines histogram plots and pixel-count verification in one view.",
    "ar": "يجمع الرسومات والتحقق من عدد البكسلات في عرض واحد.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "interactive mask selection",
      "interactive mask",
      "تحديد منطقة"
    ],
    "en": "Drag a rectangle on the image and apply to analyze that region.",
    "ar": "حددي مستطيلا على الصورة ثم Apply لتحليل المنطقة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "rgb",
      "bgr"
    ],
    "en": "RGB is additive Red, Green, Blue; OpenCV normally reads BGR.",
    "ar": "RGB نموذج ضوئي أحمر وأخضر وأزرق وOpenCV تقرأ BGR.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "cmy color model",
      "cmy"
    ],
    "en": "For normalized RGB: C=1-R, M=1-G, Y=1-B.",
    "ar": "بعد التطبيع: C=1-R وM=1-G وY=1-B.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "cmy split channels",
      "cmy split"
    ],
    "en": "cv2.split separates Cyan, Magenta and Yellow.",
    "ar": "cv2.split تفصل قنوات السماوي والأرجواني والأصفر.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "cmy merge channels",
      "cmy merge"
    ],
    "en": "cv2.merge combines the three CMY channels.",
    "ar": "cv2.merge تجمع قنوات CMY الثلاث.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "cmyk ink separations",
      "cmyk"
    ],
    "en": "K=1-max(R,G,B); C=(1-R-K)/(1-K+epsilon), similarly M and Y.",
    "ar": "K=1-max(R,G,B) وتحسب C وM وY بعد طرح الأسود والقسمة على 1-K مع epsilon.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "reconstructed rgb",
      "reconstruct rgb",
      "reconstruction"
    ],
    "en": "RGB is reconstructed using 255 × (1-CMY) × (1-K), rounded to uint8.",
    "ar": "إعادة RGB بضرب 255 في (1-CMY) وفي (1-K) ثم التقريب.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "single pixel cmyk converter",
      "pixel cmyk",
      "rgb to cmyk",
      "color picker"
    ],
    "en": "Enter RGB values 0–255 or select a color; the converter returns normalized CMYK.",
    "ar": "ادخلي RGB من 0 إلى 255 أو اختاري اللون لتحويله إلى CMYK مطبع.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "complete color model analysis",
      "تحليل الالوان الشامل"
    ],
    "en": "Displays the original, CMY representations, CMYK separations and reconstructed RGB together.",
    "ar": "يجمع الأصل وتمثيلات CMY وفصل CMYK وإعادة RGB.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "reconstruction accuracy",
      "mae",
      "دقة الاسترجاع"
    ],
    "en": "Compares original and reconstructed pixels using mean absolute error, maximum error and exact pixel matches.",
    "ar": "يقارن الأصل والمعاد بمتوسط الخطأ المطلق وأكبر خطأ والبكسلات المتطابقة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "quantization",
      "quantize",
      "تكميم"
    ],
    "en": "Quantization reduces channel intensity levels to at most 2^bits using linspace, digitize and vectorize.",
    "ar": "التكميم يقلل مستويات الشدة لكل قناة إلى 2 أس عدد البتات باستخدام NumPy.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "bit depth",
      "عمق اللون"
    ],
    "en": "Bit depth determines the number of possible levels: 2^bits.",
    "ar": "عدد البتات يحدد عدد المستويات الممكنة: 2 أس عدد البتات.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "compare all bit depths",
      "مقارنة البتات"
    ],
    "en": "Compares original and 5, 4, 3, 2, 1-bit results in one view.",
    "ar": "يعرض الأصل ونتائج 5 و4 و3 و2 و1 بت معا.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "quantization information and levels",
      "quantization information levels",
      "quantization levels"
    ],
    "en": "Shows levels derived from the image maximum using np.linspace.",
    "ar": "يعرض المستويات المحسوبة من أكبر قيمة بالصورة باستخدام np.linspace.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "linspace"
    ],
    "en": "np.linspace(0, image.max(), 2**bits) creates evenly spaced levels.",
    "ar": "تنشئ مستويات متساوية المسافات من صفر لأكبر قيمة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "digitize"
    ],
    "en": "np.digitize assigns each intensity a bin index; the code subtracts 1 to index the levels.",
    "ar": "تحدد رقم المجموعة لكل شدة ثم نطرح 1 للوصول لفهرس المستوى.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "vectorize"
    ],
    "en": "np.vectorize applies the level lookup to each index; it is not necessarily faster than loops.",
    "ar": "تطبق دالة اختيار المستوى على كل فهرس وليست بالضرورة أسرع من الحلقات.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "1 bit dark",
      "why does 1 bit quantization look dark",
      "1 bit quantization dark",
      "التكميم اسود"
    ],
    "en": "With two levels [0,max], only values equal to the global maximum map to max; most others become zero.",
    "ar": "مع مستويين صفر وأكبر قيمة، معظم القيم تصبح صفر إلا القيم المساوية لأكبر قيمة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "rgb and cmyk",
      "rgb vs cmyk",
      "فرق rgb cmyk"
    ],
    "en": "RGB adds light; CMYK models subtractive printing inks.",
    "ar": "RGB يجمع الضوء بينما CMYK يمثل أحبار الطباعة الطارحة.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "manual and opencv histogram",
      "manual vs opencv histogram"
    ],
    "en": "Both count intensities; manual uses loops, OpenCV uses calcHist.",
    "ar": "الاثنان يحسبان التكرارات لكن اليدوي يستخدم حلقات وOpenCV تستخدم calcHist.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "1 bit quantization",
      "1 bit",
      "1 بت"
    ],
    "en": "1-bit quantization uses 2 nominal levels per channel. The PNG remains uint8.",
    "ar": "التكميم 1 بت يستخدم 2 مستوى محتملا لكل قناة ويظل ملف PNG من نوع uint8.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "2 bit quantization",
      "2 bit",
      "2 بت"
    ],
    "en": "2-bit quantization uses 4 nominal levels per channel. The PNG remains uint8.",
    "ar": "التكميم 2 بت يستخدم 4 مستوى محتملا لكل قناة ويظل ملف PNG من نوع uint8.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "3 bit quantization",
      "3 bit",
      "3 بت"
    ],
    "en": "3-bit quantization uses 8 nominal levels per channel. The PNG remains uint8.",
    "ar": "التكميم 3 بت يستخدم 8 مستوى محتملا لكل قناة ويظل ملف PNG من نوع uint8.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "4 bit quantization",
      "4 bit",
      "4 بت"
    ],
    "en": "4-bit quantization uses 16 nominal levels per channel. The PNG remains uint8.",
    "ar": "التكميم 4 بت يستخدم 16 مستوى محتملا لكل قناة ويظل ملف PNG من نوع uint8.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "5 bit quantization",
      "5 bit",
      "5 بت"
    ],
    "en": "5-bit quantization uses 32 nominal levels per channel. The PNG remains uint8.",
    "ar": "التكميم 5 بت يستخدم 32 مستوى محتملا لكل قناة ويظل ملف PNG من نوع uint8.",
    "group": "Learn Multimedia"
  },
  {
    "keys": [
      "editor and pipeline studio",
      "editor vs pipeline",
      "فرق editor pipeline"
    ],
    "en": "Editor applies individual tools; Pipeline Studio chains operations.",
    "ar": "المحرر لأداة منفردة والاستوديو لسلسلة عمليات.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "editor",
      "image editor",
      "محرر"
    ],
    "en": "Upload an image, select a section and tool, set parameters and Apply.",
    "ar": "ارفعي الصورة واختاري السكشن والأداة والإعدادات ثم Apply.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "pipeline studio",
      "pipeline",
      "بايبلاين"
    ],
    "en": "Add operations in order and run the workflow. Image operations transform the working image; analysis operations visualize it.",
    "ar": "ضيفي العمليات بالترتيب وشغليها. عمليات الصور تغير الصورة والتحليل يعرض معلوماتها.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "before after",
      "comparison",
      "قبل وبعد"
    ],
    "en": "Compare the original and processed image side by side for supported operations.",
    "ar": "قارني الأصل والنتيجة بجانب بعض للعمليات المدعومة.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "art collection",
      "artworks",
      "لوحات"
    ],
    "en": "Choose an artwork and open it in Editor or Pipeline Studio.",
    "ar": "اختاري لوحة وافتحيها في المحرر أو الاستوديو.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "my gallery",
      "save image",
      "private",
      "حفظ",
      "خاص"
    ],
    "en": "Sign in and save a result to My Gallery. It remains private until published.",
    "ar": "سجلي الدخول واحفظي النتيجة في My Gallery وتظل خاصة حتى النشر.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "community",
      "publish",
      "likes",
      "نشر",
      "لايك"
    ],
    "en": "Publish a saved image to Community; users can like posts. Comments are not supported.",
    "ar": "انشري صورة محفوظة للمجتمع ويمكن الإعجاب بها. لا توجد تعليقات.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "login",
      "register",
      "profile",
      "account",
      "تسجيل",
      "حساب"
    ],
    "en": "Register or sign in to access personal gallery and profile features.",
    "ar": "أنشئي حسابا أو سجلي الدخول للوصول للمعرض الشخصي والبروفايل.",
    "group": "How to Use Dejo"
  },
  {
    "keys": [
      "upload error",
      "invalid image",
      "رفع الصورة مش شغال"
    ],
    "en": "Try a valid PNG or JPEG and check the backend is running.",
    "ar": "جربي PNG أو JPEG صالح وتأكدي أن الباك إند يعمل.",
    "group": "Troubleshooting"
  },
  {
    "keys": [
      "backend error",
      "failed to fetch",
      "network error",
      "السيرفر"
    ],
    "en": "Check the backend terminal, API address and browser network errors.",
    "ar": "راجعي تيرمنال الباك إند وعنوان API وأخطاء الشبكة.",
    "group": "Troubleshooting"
  },
  {
    "keys": [
      "chatbot",
      "assistant",
      "artificial intelligence",
      "ai",
      "شات بوت",
      "ذكاء اصطناعي"
    ],
    "en": "Dejo Assistant is a rule-based TypeScript chatbot using local knowledge, normalized text and weighted keyword matching. No external AI API is used.",
    "ar": "مساعد ديجو قائم على قواعد مكتوبة بـTypeScript وقاعدة معرفة محلية وتطبيع النص وترجيح الكلمات دون API ذكاء اصطناعي.",
    "group": "About Dejo"
  },
  {
    "keys": [
      "technology",
      "programming language",
      "architecture",
      "لغة البرمجة"
    ],
    "en": "React and TypeScript power the frontend; Python, FastAPI, OpenCV and NumPy handle image processing. The chatbot itself runs in the frontend.",
    "ar": "React وTypeScript للواجهة وPython وFastAPI وOpenCV وNumPy للمعالجة. الشات بوت يعمل في الواجهة.",
    "group": "About Dejo"
  }
];
export const chatbotTopics = ['Learn Multimedia','Explore Sections','How to Use Dejo','Troubleshooting','About Dejo'];
function normalize(s: string): string {
 return s.toLowerCase().normalize('NFKC').replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
function distance(a: string,b: string): number {
 let prev = Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const next=[i]; for(let j=1;j<=b.length;j++) next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+Number(a[i-1]!==b[j-1])); prev=next;} return prev[b.length];
}
export function getChatbotAnswer(message: string): ChatbotAnswer {
 const q=normalize(message), arabic=/[\u0600-\u06ff]/.test(message), words=q.split(' ');
 const topic=chatbotTopics.find(t=>normalize(t)===q);
 if(topic) return {text:arabic?'اختاري سؤالا:':'Choose a question:',suggestions:knowledge.filter(e=>e.group===topic).map(e=>e.keys[0])};
 if(['hi','hello','hey','السلام عليكم','اهلا'].map(normalize).includes(q)) return {text:arabic?'اهلا! اختاري موضوعا.':'Hello! Choose a topic.',suggestions:chatbotTopics};
 let best: Entry | undefined; let score=0;
 for(const entry of knowledge){for(const raw of entry.keys){const k=normalize(raw), tokens=k.split(' '); let n=0;
 if(q===k) n=1000+k.length; else if((' '+q+' ').includes(' '+k+' ')) n=100+tokens.length*25+k.length;
 else if(tokens.length===1 && k.length>=5 && words.some(w=>Math.abs(w.length-k.length)<=1 && distance(w,k)<=1)) n=30+k.length;
 if(n>score){score=n;best=entry;}}}
 if(best) return {text:arabic?best.ar:best.en,suggestions:knowledge.filter(e=>e.group===best.group&&e!==best).slice(0,3).map(e=>arabic?(e.keys.find(k=>/[\u0600-\u06ff]/.test(k))||e.keys[0]):e.keys[0])};
 return {text:arabic?'لم أجد إجابة مؤكدة. اختاري موضوعا من القائمة.':'I could not find a matching answer. Choose a topic below.',suggestions:chatbotTopics};
}
