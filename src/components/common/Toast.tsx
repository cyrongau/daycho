import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

interface ToastProps {
    message: string;
    type: ToastType;
    duration?: number;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, duration = 3000, onClose }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            setTimeout(onClose, 300); // Wait for fade out animation
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const bgColors = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        info: 'bg-blue-500',
        warning: 'bg-yellow-500',
    };

    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ',
        warning: '⚠',
    };

    return (
        <div
            className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-white transform transition-all duration-300 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
                } ${bgColors[type]}`}
        >
            <span className="font-bold text-lg">{icons[type]}</span>
            <p className="font-medium">{message}</p>
            <button onClick={() => setIsVisible(false)} className="ml-2 hover:opacity-75">
                ✕
            </button>
        </div>
    );
};

// Toast Manager
const toastContainerId = 'daycho-toasts';

export const toast = {
    show: (message: string, type: ToastType = 'info', duration = 3000) => {
        let container = document.getElementById(toastContainerId);
        if (!container) {
            container = document.createElement('div');
            container.id = toastContainerId;
            document.body.appendChild(container);
        }

        const toastElement = document.createElement('div');
        container.appendChild(toastElement);

        const root = createRoot(toastElement);
        const cleanup = () => {
            root.unmount();
            if (toastElement.parentNode === container) {
                container.removeChild(toastElement);
            }
        };

        root.render(<Toast message={message} type={type} duration={duration} onClose={cleanup} />);
    },
    success: (msg: string) => toast.show(msg, 'success'),
    error: (msg: string) => toast.show(msg, 'error'),
    info: (msg: string) => toast.show(msg, 'info'),
    warning: (msg: string) => toast.show(msg, 'warning'),
};
