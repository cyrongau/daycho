import React from 'react';
import SocialHub from './social/SocialHub';

interface SocialModuleProps {
    onBack: () => void;
}

const SocialModule: React.FC<SocialModuleProps> = ({ onBack }) => {
    return <SocialHub onBack={onBack} />;
};

export default SocialModule;
