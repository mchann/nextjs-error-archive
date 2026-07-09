import { Bug } from 'lucide-react';
import { FaGithub, FaXTwitter, FaLinkedin } from 'react-icons/fa6'; 
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-zinc-900 pt-16 pb-8 px-6 text-zinc-400">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Kolom 1: Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-bold text-xl text-white mb-4">
            <Bug className="w-6 h-6 text-amber-500" />
            <span>Error Archive</span>
          </div>
          <p className="text-sm max-w-sm leading-relaxed mb-6">
            The best error documentation platform for developers. 
            Log your bugs today, and help other developers find solutions tomorrow.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors"><FaXTwitter className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-white transition-colors"><FaGithub className="w-5 h-5" /></Link>
            <Link href="#" className="hover:text-white transition-colors"><FaLinkedin className="w-5 h-5" /></Link>
          </div>
        </div>

        {/* Kolom 2: Links */}
        <div>
          <h4 className="text-white font-bold mb-4">Product</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="#features" className="hover:text-white transition-colors">Features</Link></li>
            <li><Link href="/solve" className="hover:text-white transition-colors">Solve (Community)</Link></li>
            <li><Link href="#documentation" className="hover:text-white transition-colors">Documentation</Link></li>
          </ul>
        </div>

        {/* Kolom 3: Legal */}
        <div>
          <h4 className="text-white font-bold mb-4">Legal</h4>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Cookie Policy</Link></li>
          </ul>
        </div>

      </div>

    </footer>
  );
}