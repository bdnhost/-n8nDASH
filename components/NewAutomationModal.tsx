import React, { useState } from 'react';
import { X, Plus, Zap, FileText, Settings } from 'lucide-react';
import { Automation } from '../types';
import { CATEGORIES } from '../constants';

interface NewAutomationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (automation: Omit<Automation, 'id'>) => void;
}

export const NewAutomationModal: React.FC<NewAutomationModalProps> = ({
    isOpen,
    onClose,
    onSave
}) => {
    const [formData, setFormData] = useState({
        name: '',
        category: CATEGORIES[1], // Default to first category (excluding "All")
        webhookUrl: '',
        status: 'active' as 'active' | 'inactive'
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) return;

        const newAutomation: Omit<Automation, 'id'> = {
            name: formData.name,
            category: formData.category,
            status: formData.status,
            lastRun: 'מעולם לא',
            executionCount: 0,
            errorCount: 0,
            lastExecutionStatus: 'success',
            webhookUrl: formData.webhookUrl || undefined
        };

        onSave(newAutomation);
        setFormData({
            name: '',
            category: CATEGORIES[1],
            webhookUrl: '',
            status: 'active'
        });
        onClose();
    };

    const handleClose = () => {
        setFormData({
            name: '',
            category: CATEGORIES[1],
            webhookUrl: '',
            status: 'active'
        });
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                role="dialog"
                aria-modal="true"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-tr from-primary-600 to-indigo-400 p-2 rounded-lg">
                            <Plus className="text-white" size={20} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">אוטומציה חדשה</h3>
                            <p className="text-sm text-slate-400">צור תהליך אוטומציה חדש</p>
                        </div>
                    </div>
                    <button
                        onClick={handleClose}
                        className="text-slate-500 hover:text-white hover:bg-slate-800 p-2 rounded-lg transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Name Field */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            שם האוטומציה
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="לדוגמה: סינכרון לידים מ-Facebook"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                            required
                        />
                    </div>

                    {/* Category Field */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            קטגוריה
                        </label>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50 cursor-pointer"
                        >
                            {CATEGORIES.filter(cat => cat !== 'הכל').map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* Webhook URL Field */}
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">
                            כתובת Webhook (אופציונלי)
                        </label>
                        <input
                            type="url"
                            value={formData.webhookUrl}
                            onChange={(e) => setFormData(prev => ({ ...prev, webhookUrl: e.target.value }))}
                            placeholder="https://example.com/webhook"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                        />
                    </div>

                    {/* Status Field */}
                    <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                        <label className="text-sm font-medium text-slate-300">
                            סטטוס
                        </label>
                        <div className="flex items-center gap-3">
                            <span className={`text-sm ${formData.status === 'active' ? 'text-emerald-400' : 'text-slate-500'}`}>
                                {formData.status === 'active' ? 'פעיל' : 'מושבת'}
                            </span>
                            <button
                                type="button"
                                onClick={() => setFormData(prev => ({ ...prev, status: prev.status === 'active' ? 'inactive' : 'active' }))}
                                className={`
                  relative w-12 h-6 rounded-full transition-colors duration-200
                  ${formData.status === 'active' ? 'bg-emerald-500' : 'bg-slate-600'}
                `}
                            >
                                <div className={`
                  absolute top-1 start-1 w-4 h-4 bg-white rounded-full transition-transform duration-200
                  ${formData.status === 'active' ? 'translate-x-6' : 'translate-x-0'}
                `} />
                            </button>
                        </div>
                    </div>

                    {/* Info Cards */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-800/30 p-3 rounded-lg border border-slate-700">
                            <div className="flex items-center gap-2 mb-1">
                                <Zap size={14} className="text-primary-400" />
                                <span className="text-xs text-slate-400">הרצות</span>
                            </div>
                            <div className="text-sm text-slate-200">0</div>
                        </div>
                        <div className="bg-slate-800/30 p-3 rounded-lg border border-slate-700">
                            <div className="flex items-center gap-2 mb-1">
                                <FileText size={14} className="text-slate-400" />
                                <span className="text-xs text-slate-400">שגיאות</span>
                            </div>
                            <div className="text-sm text-slate-200">0</div>
                        </div>
                    </div>
                </form>

                {/* Footer */}
                <div className="flex gap-3 p-6 border-t border-slate-800 bg-slate-900/50">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="flex-1 px-4 py-3 text-sm font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        ביטול
                    </button>
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        disabled={!formData.name.trim()}
                        className="flex-1 px-4 py-3 text-sm font-medium text-white bg-primary-600 hover:bg-primary-500 disabled:bg-slate-600 disabled:cursor-not-allowed rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                        <Plus size={16} />
                        צור אוטומציה
                    </button>
                </div>
            </div>
        </div>
    );
};