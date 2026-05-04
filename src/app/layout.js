import Navbar from "@/components/Navbar"; // السطر ده هو اللي بيربط الملف
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navbar /> 
        <div className="pt-16"> {/* الـ pt-16 مهمة عشان المحتوى ميتداراش ورا الشريط */}
          {children}
        </div>
      </body>
    </html>
  );
}
