'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ContentSection() {
  const [isExpandedIntro, setIsExpandedIntro] = useState(false);
  const [isExpandedGoals, setIsExpandedGoals] = useState(false);



  return (
    <div dir="rtl" className="container mx-auto px-4 py-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card 4: Authors */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">المؤلفون</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-4">
        <div>
            <p>
            <strong> اعداد:</strong>
            <br />-   صدام حسين سيد
            <br />
            <br /> <strong> إشراف:</strong>
            <br />- أ.د/ أماني على السيد رجب
            <br />- أستاذ المناهج وطرق تدريس الدراسات الاجتماعية
            <br />- كلية التربية جامعة المنصورة           
            <br />
            <br /> <strong> إشراف:</strong>
            <br />- أ.د/ عاصم السيد إسماعيل
            <br />- أستاذ المناهج وطرق تدريس الدراسات الاجتماعية المتفرغ
            <br />- كلية التربية جامعة المنصورة
            </p>

        </div>
      </CardContent>
    </Card>

    {/* Card 1: Introduction */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">مقدمة</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-4">
        <div>
          <p>
            تُعَدّ عملية تدريس التاريخ من المجالات التي تتطلب استراتيجيات تعليمية حديثة تساعد المتعلمين على تجاوز حدود الحفظ والاستيعاب السطحي إلى الفهم العميق والتحليل الإبداعي للأحداث التاريخية. وفي هذا السياق، تبرز نظرية تجهيز المعلومات كإحدى النظريات المعرفية التي تركز على كيفية استقبال المتعلم للمعلومات، ومعالجتها، وتخزينها، واستدعائها بطريقة منظمة وفعّالة، مما يجعلها إطارًا مناسبًا لتصميم برامج تعليمية تسهم في تنمية قدرات التفكير بمستوياته العليا.

          
            {!isExpandedIntro && <span className="dot"> ...</span>}
            {isExpandedIntro && (
              <span className="moreText">
                ومن هذا المنطلق، يأتي البرنامج القائم على نظرية تجهيز المعلومات في تدريس التاريخ ليُعيد صياغة دور المتعلم من متلقٍ سلبي إلى مفكر ومنتج للمعرفة التاريخية. إذ يهدف هذا البرنامج إلى تنمية مهارات التفكير التوليدي لدى الطلاب، مثل الربط بين الأحداث، واستخلاص النتائج، وابتكار تفسيرات جديدة للوقائع التاريخية، بما يسهم في إعداد جيل قادر على تحليل الماضي بوعي نقدي واستثماره في فهم الحاضر وبناء المستقبل.
              </span>
            )}
          </p>
        </div>
        <div className="mt-auto flex justify-end pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpandedIntro(!isExpandedIntro)}
          >
            {isExpandedIntro ? "إخفاء" : "المزيد"}
          </Button>
        </div>
      </CardContent>
    </Card>

    {/* Card 2: Goals */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">الأهداف</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-4">
        <div>
          <p>
            <strong>	الأهداف العامة :</strong>
<br />- تنمية قدرة الطلاب على معالجة المعلومات التاريخية بطريقة منظمة وفعّالة وفق مبادئ نظرية تجهيز المعلومات.
<br />- تعزيز مهارات التفكير التوليدي لدى الطلاب، مثل الابتكار، والربط بين الأحداث، واستخلاص الأنماط التاريخية.
<br />- مساعدة الطلاب على التمييز بين الحقائق التاريخية والتفسيرات الشخصية للأحداث.
<br />- تنمية قدرة الطلاب على تحليل وتفسير البيانات التاريخية من مصادر متعددة.
<br />- تدريب الطلاب على استخدام الذاكرة طويلة المدى في استدعاء وربط المفاهيم التاريخية السابقة بالجديدة.
            {!isExpandedGoals && <span className="dot"> ...</span>}
            {isExpandedGoals && (
              <span className="moreText">
                <br />- تشجيع الطلاب على إعادة بناء المعرفة التاريخية بطرق جديدة ومبتكرة.
<br />- تطوير مهارات التفكير الناقد من خلال مقارنة وجهات النظر التاريخية المختلفة.
<br />- تنمية الاتجاهات الإيجابية نحو دراسة التاريخ بوصفه مادة لفهم الواقع وليس مجرد سرد للأحداث.
<br />- إكساب الطلاب مهارات تنظيم المعلومات وتصنيفها وتوظيفها في مواقف حياتية معاصرة.
<br />- إعداد الطالب ليصبح متعلّمًا نشطًا ومستقلًا قادرًا على البحث، والاستنتاج، وتوليد أفكار جديدة من خلال دراسة التاريخ.             <br />

            </span>
            )}
          </p>
        </div>
        <div className="mt-auto flex justify-end pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpandedGoals(!isExpandedGoals)}
          >
            {isExpandedGoals ? "إخفاء" : "المزيد"}
          </Button>
        </div>
      </CardContent>
    </Card>

    {/* Card 3: Content */}
    <Card className="flex flex-col h-full p-0">
      <CardHeader className="bg-gray-600 text-white text-center rounded-t-md p-2">
        <CardTitle className="text-base">المحتوى</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col flex-grow custom-font text-sm sm:text-base p-4">
        <div>
          <p>
<strong> تفاعل الحضارة العربية الإسلامية مع الحضارات الإنسانية وتأثيرها فيها </strong>
<br />- الدرس الأول: تأثير الحضارة العربية الإسلامية في الحضارات الانسانية.
<br />- الدرس الثاني: قنوات انتقال الحضارة العربية الاسلامية.
<br />- الدرس الثالث: تراجع الحضارة العربية الاسلامية.
    
 </p>
        </div>
      </CardContent>
    </Card>


  </div>
</div>

  );
}
