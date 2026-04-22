import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ToastType } from './Toast';
// Re-using the DOM-based toast manager from Toast.tsx might be simpler for non-React contexts (like services),
// but a Context is better for React components.
// Actually, let's stick to the simple event-based or direct DOM manipulation approach in Toast.tsx for simplicity 
// and creating a wrapper if needed.
//
// However, to make it "React-way" and handle animations/state better, let's make a Provider.

interface ToastMessage {
    id: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    showToast: (message: string, type: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const showToast = useCallback((message: string, type: ToastType) => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts((prev) => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 3000);
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="fixed top-20 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} {...toast} onClose={() => setToasts(prev => prev.filter(t => t.id !== toast.id))} />
                ))}
            </div>
        </ToastContext.Provider>
    );
};

const ToastItem: React.FC<ToastMessage & { onClose: () => void }> = ({ message, type, onClose }) => {
    const bgColors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500',
    };
    const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };

    return (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white animate-slideIn pointer-events-auto ${bgColors[type]}`}>
            <span className="font-bold">{icons[type]}</span>
            <p className="font-medium">{message}</p>
            <button onClick={onClose} className="ml-2 hover:opacity-75">✕</button>
        </div>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast must be used within a ToastProvider');
    return context;
};
