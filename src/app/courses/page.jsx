"use client";

// السطر اللي تحت ده هو اللي هيحل المشكلة (تأكدي من كتابته في أول الملف)
import CourseCard from '@/components/CourseCard';

export default function Coursepage() {
  return (
    <main className="p-10 flex flex-wrap gap-6 justify-center bg-gray-50 min-h-screen pt-24">
      <CourseCard 
        title="تعلم تطوير الويب من الصفر" 
        instructor="أمل مصطفى محمود" 
        image="/image/image1.png" 
      />
    </main>
  );
}