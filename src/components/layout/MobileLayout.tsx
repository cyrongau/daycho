import React from 'react';
import BottomNav from './BottomNav';
import MobileHeader from './MobileHeader';
import { useMediaQuery } from '../../hooks/useMediaQuery'; // We might need to create this hook if it doesnt exist, or just use css

// Simplified layout wrapper
const MobileLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Check if we are on mobile view
    // Ideally we use CSS media queries to show/hide the navs, so logic is handled visually

    return (
        <div className="min-h-screen bg-slate-50 pb-24 pt-20 md:pb-0 md:pt-0">
            {/* Mobile Header & Nav are hidden on MD+ screens via CSS in their components */}
            <MobileHeader />

            <main className="px-safe">
                {children}
            </main>

            <BottomNav />
        </div>
    );
};

export default MobileLayout;
