import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

const Toast = ({ id, message, type = 'info', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(id);
        }, 5000);

        return () => clearTimeout(timer);
    }, [id, onClose]);

    const variants = {
        initial: { opacity: 0, y: -20, scale: 0.9 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
    };

    const styles = {
        success: 'bg-white border-l-4 border-green-500 text-slate-800',
        error: 'bg-white border-l-4 border-red-500 text-slate-800',
        info: 'bg-white border-l-4 border-blue-500 text-slate-800',
    };

    const icons = {
        success: <CheckCircle className="w-5 h-5 text-green-500" />,
        error: <XCircle className="w-5 h-5 text-red-500" />,
        info: <Info className="w-5 h-5 text-blue-500" />,
    };

    return (
        <motion.div
            layout
            initial="initial"
            animate="animate"
            exit="exit"
            variants={variants}
            className={`${styles[type]} shadow-lg rounded-lg p-4 mb-3 flex items-start gap-3 w-full max-w-sm pointer-events-auto`}
        >
            <div className="shrink-0 mt-0.5">{icons[type]}</div>
            <p className="text-sm font-medium flex-1">{message}</p>
            <button onClick={() => onClose(id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <X className="w-4 h-4" />
            </button>
        </motion.div>
    );
};

export default Toast;
