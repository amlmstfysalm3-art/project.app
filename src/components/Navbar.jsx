import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between flex-row-reverse">
        
        {/* اللوجو أو اسم المشروع */}
        <div className="text-xl font-bold text-blue-600">
          منصتي التعليمية
        </div>

        {/* روابط التنقل */}
        <div className="flex gap-8 items-center flex-row-reverse">
          <Link 
            href="/" 
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            الرئيسية
          </Link>
          
          <Link 
            href="/courses" 
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            الكورسات
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;