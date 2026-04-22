import React from 'react';
import TalentShowcase from './talent/TalentShowcase';

interface TalentModuleProps {
    onBack: () => void;
}

const TalentModule: React.FC<TalentModuleProps> = ({ onBack }) => {
    return <TalentShowcase onBack={onBack} />;
};

export default TalentModule;
