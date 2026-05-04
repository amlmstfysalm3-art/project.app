"use client";


export default function Home() {
  return (
   <main className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-gradient-to-tr from-blue-100 via-white to-purple-100 text-center p-6">
      <div className="space-y-6">
        <h1 className="text-5xl font-extrabold text-gray-800 tracking-tight drop-shadow-md">
          مرحباً بكِ يا أمل
        </h1>
        <p className="text-xl text-gray-600 max-w-md mx-auto leading-relaxed">
         في منصتكِ التعليمية المتخصصة في تكنولوجيا التعليم. في تعلم تطوير الويب من الصفر.
        </p>
        <div className="pt-4">
          <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold shadow-lg hover:bg-blue-700 transition-all hover:scale-105">
            ابدأ الجولة
          </button>
        </div>
      </div>
    </main>
  );
}