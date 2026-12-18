import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="glass-panel flex flex-col gap-8 border-t border-white/10 mt-20 mb-10 print:hidden">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-8">
        <div>
          <div className="flex items-center gap-4 mb-4">
            <img src="/profile_pic.jpeg" alt="Lajos Maurer" className="w-16 h-16 rounded-full border-2 border-accent object-cover grayscale-[20%]" />
            <h3 className="tracking-[2px] m-0">
              LAJOS<span className="text-accent">.</span>MAURER
            </h3>
          </div>
          <p className="max-w-[400px]">
            {t('footerCredits')}
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase text-white tracking-[1px]">
            {t('footerContactTitle')}
          </h4>
          <div className="flex items-center gap-3 text-gray-400">
            <Mail size={18} className="text-accent" />
            <a href="mailto:maurerlajos1@gmail.com" className="text-inherit no-underline">maurerlajos1@gmail.com</a>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <Phone size={18} className="text-accent" />
            <a href="tel:+36302685650" className="text-inherit no-underline">+36 30 268 5650</a>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <MapPin size={18} className="text-accent" />
            <span>Hungary</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-sm font-bold uppercase text-white tracking-[1px]">
            {t('footerSocialTitle')}
          </h4>
          <a 
            href="https://www.linkedin.com/in/maurer-lajos-a46300126/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-gray-400 no-underline"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="var(--color-accent)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
            <span>LinkedIn Profile</span>
          </a>
          <a
            href="https://github.com/maurerlajos1"
            target="_blank"
            rel="me noopener noreferrer"
            className="flex items-center gap-3 text-gray-400 no-underline"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="var(--color-accent)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
              <path d="M9 18c-4.51 2-5-2-7-2"></path>
            </svg>
            <span>GitHub Profile</span>
          </a>
          <a
            href="https://maurerlajos1.github.io/"
            target="_blank"
            rel="me noopener"
            className="flex items-center gap-3 text-gray-400 no-underline"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="var(--color-accent)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
              <path d="m8 7-5 5 5 5"></path>
              <path d="m16 7 5 5-5 5"></path>
            </svg>
            <span>Open-Source Projects</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 pt-6 flex justify-between items-center flex-wrap gap-4 text-sm text-gray-400">
        <span>© 2026 Lajos Maurer. {t('footerRights')}</span>
        <span>{t('footerPreach')}</span>
      </div>
    </footer>
  );
}
