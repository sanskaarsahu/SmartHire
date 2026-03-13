import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-slate-900 py-6">
            <div className="container mx-auto px-4">
                <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-400">

                    {/* Brand / Copyright */}
                    <div className="flex items-center gap-1">
                        <span className="font-bold text-slate-800 dark:text-slate-300">Smarthire</span>
                        <span>© {new Date().getFullYear()}</span>
                    </div>

                    {/* Links */}
                    <FooterLink text="User Agreement" />
                    <FooterLink text="Privacy Policy" />
                    <FooterLink text="Community Guidelines" />
                    <FooterLink text="Cookie Policy" />
                    <FooterLink text="Copyright Policy" />
                    <FooterLink text="Send Feedback" />

                    {/* Language Selector (Static) */}
                    <div className="flex items-center gap-1 cursor-pointer hover:text-primary transition-colors ml-2">
                        <span>Language</span>
                        <ChevronDown className="w-3 h-3" />
                    </div>

                </div>
            </div>
        </footer>
    );
};

const FooterLink = ({ text, to = "#" }) => (
    <Link
        to={to}
        className="hover:text-primary hover:underline transition-colors"
    >
        {text}
    </Link>
);

export default Footer;
