import React, { useState } from 'react';
import { dbService } from '../../../services/dbService';
import { useAuth } from '../../../contexts/AuthProvider';

interface AuditionUploadProps {
    onClose: () => void;
    onUploadComplete: () => void;
}

const AuditionUpload: React.FC<AuditionUploadProps> = ({ onClose, onUploadComplete }) => {
    const { user } = useAuth();
    const [category, setCategory] = useState('Gospel Singing');
    const [videoUrl, setVideoUrl] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        if (!videoUrl) {
            setError('Please provide a video link.');
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            await dbService.registerForAudition(user.id, category, videoUrl);
            onUploadComplete();
            onClose();
        } catch (err: any) {
            console.error('Upload failed', err);
            setError('Failed to submit audition. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
                <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-6 text-white flex justify-between items-center">
                    <h3 className="text-2xl font-black flex items-center gap-2">
                        <span className="material-symbols-outlined">videocam</span>
                        Audition Stage
                    </h3>
                    <button onClick={onClose} className="hover:bg-white/20 rounded-full p-1 transition-colors">
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="p-8 space-y-6">
                    <p className="text-slate-600 font-bold">
                        Ready to shine? Submit your video link below!
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-black text-slate-800 uppercase tracking-wide">Category</label>
                            <div className="grid grid-cols-2 gap-4">
                                {['Gospel Singing', 'Instrumental', 'Dance', 'Spoken Word'].map((cat) => (
                                    <button
                                        type="button"
                                        key={cat}
                                        onClick={() => setCategory(cat)}
                                        className={`py-3 px-4 rounded-xl font-bold text-sm transition-all ${category === cat
                                                ? 'bg-purple-100 text-purple-700 ring-2 ring-purple-500'
                                                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-black text-slate-800 uppercase tracking-wide">Video URL</label>
                            <input
                                type="url"
                                placeholder="https://youtube.com/..."
                                value={videoUrl}
                                onChange={(e) => setVideoUrl(e.target.value)}
                                className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-3 font-bold text-slate-800 focus:border-purple-500 focus:outline-none transition-colors"
                            />
                            <p className="text-xs text-slate-400 font-bold">Paste a link to YouTube, Vimeo, or Google Drive.</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl font-bold text-sm flex items-center gap-2">
                                <span className="material-symbols-outlined text-lg">error</span>
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-slate-900 text-white py-4 rounded-xl font-black text-lg shadow-lg hover:bg-slate-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="material-symbols-outlined animate-spin">refresh</span>
                                    Submitting...
                                </>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined text-yellow-400">star</span>
                                    Submit Audition
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AuditionUpload;
