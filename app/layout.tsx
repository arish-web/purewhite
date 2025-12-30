import "./globals.css";
import { Toaster, toast } from "react-hot-toast";
import 'react-phone-number-input/style.css';


export const metadata = {
  title: "PureWhite",
  description: "PureWhite – Fresh Milk Direct from Farmers",
};

// import PublicNavbar from "@/components/layout/PublicNavbar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        {/* <PublicNavbar /> */}
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
