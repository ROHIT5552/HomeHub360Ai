import Image from "next/image";
import Link from "next/link";
import { Twitter, Github, Linkedin, Mail, Heart } from "lucide-react";
import homeLogo from "../assets/images/Home_Hub_icon_white_Ttansparent.svg";

const Footer = () => {
  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <footer className="bg-gray-900 text-white py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <Image src={homeLogo} alt="Home Hub Logo" className="h-26 w-auto" />
            <div>
              <h4 className="text-lg font-semibold">AI-Powered Home</h4>
              <p className="text-xs text-gray-400">Management App</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-gray-400 text-sm">
              <span>© {new Date().getFullYear()} Home Hub 360. All rights reserved.</span>
              <div className="flex space-x-6">
                <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
              </div>
            </div>
      </div>
    </footer>
  );
};

export default Footer;
