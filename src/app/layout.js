import {Roboto} from "next/font/google";  //importing font styles from google fonts
import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { ThemeProvider } from "@/context/ThemeContext";
import AuthProvider from "@/components/AuthProvider/AuthProvider";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

// export const metadata = {
//   title: "Next dev",
//   description: "A next Js tutorial project",
// };



export default function RootLayout({ children }) {
  return (
    <html lang="en" className={roboto.variable}>
      <body >
        <ThemeProvider>
          <AuthProvider>
            <div className="container">
              <Navbar/>
              {children}
              <Footer/>
            </div>  
          </AuthProvider>
        </ThemeProvider>
        
      </body>
    </html>
  );
}
