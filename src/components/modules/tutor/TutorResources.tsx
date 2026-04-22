import React from 'react';

const TutorResources: React.FC = () => {
    return (
        <div className="space-y-8 animate-in fade-in">
            <header className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black text-slate-800">Resources</h2>
                    <p className="text-slate-500 font-medium">Share worksheets and reading materials.</p>
                </div>
                <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-lg shadow-indigo-200">
                    <span className="material-symbols-outlined">upload_file</span>
                    Upload
                </button>
            </header>

            <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
                <div className="bg-indigo-50 size-20 rounded-full flex items-center justify-center mb-6">
                    <span className="material-symbols-outlined text-4xl text-indigo-500">folder_open</span>
                </div>
                <h3 className="text-xl font-black text-slate-800 mb-2">My Library</h3>
                <p className="text-slate-400 font-medium max-w-sm mb-8">
                    You haven't uploaded any resources yet. Worksheets uploaded here can be shared with your students easily.
                </p>
                <button className="text-indigo-600 font-bold hover:underline">
                    Browse Template Library
                </button>
            </div>
        </div>
    );
};

export default TutorResources;
