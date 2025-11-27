import React, { useState } from 'react';
import { Settings, Bell, Shield, Database, Globe, User, Save, RotateCcw } from 'lucide-react';
import { Toggle } from './ui/Toggle';

interface SettingsPageProps {
    onBack: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ onBack }) => {
    const [settings, setSettings] = useState({
        // General Settings
        appName: 'N8N Manager',
        language: 'he',
        theme: 'dark',
        autoRefresh: true,
        refreshInterval: 30,

        // Notifications
        emailNotifications: true,
        pushNotifications: false,
        errorAlerts: true,
        successAlerts: false,

        // Security
        twoFactorAuth: false,
        sessionTimeout: 60,
        auditLog: true,

        // Data & Storage
        dataRetention: 365,
        autoBackup: true,
        backupFrequency: 'weekly',

        // API Settings
        apiEnabled: true,
        apiRateLimit: 1000,
        webhookTimeout: 30
    });

    const [isSaved, setIsSaved] = useState(false);

    const handleSave = () => {
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 3000);
    };

    const handleReset = () => {
        setSettings({
            appName: 'N8N Manager',
            language: 'he',
            theme: 'dark',
            autoRefresh: true,
            refreshInterval: 30,
            emailNotifications: true,
            pushNotifications: false,
            errorAlerts: true,
            successAlerts: false,
            twoFactorAuth: false,
            sessionTimeout: 60,
            auditLog: true,
            dataRetention: 365,
            autoBackup: true,
            backupFrequency: 'weekly',
            apiEnabled: true,
            apiRateLimit: 1000,
            webhookTimeout: 30
        });
    };

    const sections = [
        {
            id: 'general',
            title: 'הגדרות כלליות',
            icon: Settings,
            fields: [
                {
                    type: 'text',
                    label: 'שם האפליקציה',
                    value: settings.appName,
                    onChange: (value: string) => setSettings(prev => ({ ...prev, appName: value }))
                },
                {
                    type: 'select',
                    label: 'שפה',
                    value: settings.language,
                    options: [
                        { value: 'he', label: 'עברית' },
                        { value: 'en', label: 'English' }
                    ],
                    onChange: (value: string) => setSettings(prev => ({ ...prev, language: value }))
                },
                {
                    type: 'select',
                    label: 'ערכת נושא',
                    value: settings.theme,
                    options: [
                        { value: 'dark', label: 'כהה' },
                        { value: 'light', label: 'בהיר' }
                    ],
                    onChange: (value: string) => setSettings(prev => ({ ...prev, theme: value }))
                },
                {
                    type: 'toggle',
                    label: 'רענון אוטומטי',
                    value: settings.autoRefresh,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, autoRefresh: value }))
                },
                {
                    type: 'number',
                    label: 'מרווח רענון (שניות)',
                    value: settings.refreshInterval,
                    min: 10,
                    max: 300,
                    onChange: (value: number) => setSettings(prev => ({ ...prev, refreshInterval: value }))
                }
            ]
        },
        {
            id: 'notifications',
            title: 'התראות',
            icon: Bell,
            fields: [
                {
                    type: 'toggle',
                    label: 'התראות אימייל',
                    value: settings.emailNotifications,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, emailNotifications: value }))
                },
                {
                    type: 'toggle',
                    label: 'התראות דחיפה',
                    value: settings.pushNotifications,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, pushNotifications: value }))
                },
                {
                    type: 'toggle',
                    label: 'התראות שגיאות',
                    value: settings.errorAlerts,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, errorAlerts: value }))
                },
                {
                    type: 'toggle',
                    label: 'התראות הצלחה',
                    value: settings.successAlerts,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, successAlerts: value }))
                }
            ]
        },
        {
            id: 'security',
            title: 'אבטחה',
            icon: Shield,
            fields: [
                {
                    type: 'toggle',
                    label: 'אימות דו-שלבי',
                    value: settings.twoFactorAuth,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, twoFactorAuth: value }))
                },
                {
                    type: 'number',
                    label: 'זמן סיום סשן (דקות)',
                    value: settings.sessionTimeout,
                    min: 5,
                    max: 480,
                    onChange: (value: number) => setSettings(prev => ({ ...prev, sessionTimeout: value }))
                },
                {
                    type: 'toggle',
                    label: 'רישום אירועים',
                    value: settings.auditLog,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, auditLog: value }))
                }
            ]
        },
        {
            id: 'data',
            title: 'נתונים ואחסון',
            icon: Database,
            fields: [
                {
                    type: 'number',
                    label: 'שמירת נתונים (ימים)',
                    value: settings.dataRetention,
                    min: 30,
                    max: 1095,
                    onChange: (value: number) => setSettings(prev => ({ ...prev, dataRetention: value }))
                },
                {
                    type: 'toggle',
                    label: 'גיבוי אוטומטי',
                    value: settings.autoBackup,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, autoBackup: value }))
                },
                {
                    type: 'select',
                    label: 'תדירות גיבוי',
                    value: settings.backupFrequency,
                    options: [
                        { value: 'daily', label: 'יומי' },
                        { value: 'weekly', label: 'שבועי' },
                        { value: 'monthly', label: 'חודשי' }
                    ],
                    onChange: (value: string) => setSettings(prev => ({ ...prev, backupFrequency: value }))
                }
            ]
        },
        {
            id: 'api',
            title: 'הגדרות API',
            icon: Globe,
            fields: [
                {
                    type: 'toggle',
                    label: 'API פעיל',
                    value: settings.apiEnabled,
                    onChange: (value: boolean) => setSettings(prev => ({ ...prev, apiEnabled: value }))
                },
                {
                    type: 'number',
                    label: 'מגבלת קצב (בקשות לשעה)',
                    value: settings.apiRateLimit,
                    min: 100,
                    max: 10000,
                    onChange: (value: number) => setSettings(prev => ({ ...prev, apiRateLimit: value }))
                },
                {
                    type: 'number',
                    label: 'פסק זמן Webhook (שניות)',
                    value: settings.webhookTimeout,
                    min: 5,
                    max: 300,
                    onChange: (value: number) => setSettings(prev => ({ ...prev, webhookTimeout: value }))
                }
            ]
        }
    ];

    const renderField = (field: any) => {
        switch (field.type) {
            case 'toggle':
                return (
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-slate-300">{field.label}</span>
                        <Toggle
                            checked={field.value}
                            onChange={field.onChange}
                        />
                    </div>
                );

            case 'select':
                return (
                    <div>
                        <label className="block text-sm text-slate-300 mb-2">{field.label}</label>
                        <select
                            value={field.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                        >
                            {field.options.map((option: any) => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                );

            case 'number':
                return (
                    <div>
                        <label className="block text-sm text-slate-300 mb-2">{field.label}</label>
                        <input
                            type="number"
                            value={field.value}
                            min={field.min}
                            max={field.max}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                        />
                    </div>
                );

            case 'text':
                return (
                    <div>
                        <label className="block text-sm text-slate-300 mb-2">{field.label}</label>
                        <input
                            type="text"
                            value={field.value}
                            onChange={(e) => field.onChange(e.target.value)}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                        />
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen pb-12 px-4 md:px-8 max-w-6xl mx-auto font-sans">
            {/* Header */}
            <div className="flex items-center justify-between py-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-tr from-primary-600 to-indigo-400 p-2.5 rounded-xl">
                        <Settings className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">הגדרות</h1>
                        <p className="text-sm text-slate-500">ניהול הגדרות האפליקציה והמערכת</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleReset}
                        className="flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        <RotateCcw size={16} />
                        איפוס
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 text-white bg-primary-600 hover:bg-primary-500 rounded-lg transition-colors"
                    >
                        <Save size={16} />
                        שמור שינויים
                    </button>
                    <button
                        onClick={onBack}
                        className="px-4 py-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                    >
                        חזרה
                    </button>
                </div>
            </div>

            {/* Success Message */}
            {isSaved && (
                <div className="mt-4 p-4 bg-emerald-900/20 border border-emerald-500/30 text-emerald-400 rounded-lg flex items-center gap-2">
                    <Save size={16} />
                    <span>ההגדרות נשמרו בהצלחה</span>
                </div>
            )}

            {/* Settings Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                {sections.map((section) => {
                    const Icon = section.icon;
                    return (
                        <div key={section.id} className="bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-slate-700 p-2 rounded-lg">
                                    <Icon size={18} className="text-slate-300" />
                                </div>
                                <h3 className="text-lg font-semibold text-white">{section.title}</h3>
                            </div>

                            <div className="space-y-4">
                                {section.fields.map((field, index) => (
                                    <div key={index} className="p-3 bg-slate-900/30 rounded-lg border border-slate-700/50">
                                        {renderField(field)}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* System Information */}
            <div className="mt-6 bg-slate-800/50 rounded-xl border border-slate-700 p-6">
                <h3 className="text-lg font-semibold text-white mb-4">מידע מערכת</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-slate-700/50">
                        <span className="text-slate-400">גרסת אפליקציה</span>
                        <span className="text-slate-200">1.0.0</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-slate-700/50">
                        <span className="text-slate-400">מספר אוטומציות</span>
                        <span className="text-slate-200">8</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-900/30 rounded-lg border border-slate-700/50">
                        <span className="text-slate-400">זמן פעילות</span>
                        <span className="text-slate-200">3 ימים</span>
                    </div>
                </div>
            </div>
        </div>
    );
};