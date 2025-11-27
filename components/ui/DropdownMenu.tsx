import React, { useState, useRef, useEffect } from 'react';
import { Edit, Copy, Trash2, MoreVertical, Settings, FileText } from 'lucide-react';

interface DropdownMenuProps {
    automation: {
        id: string;
        name: string;
        status: 'active' | 'inactive';
    };
    onEdit: (id: string) => void;
    onDuplicate: (id: string) => void;
    onDelete: (id: string) => void;
    onViewDetails: (id: string) => void;
    onViewLogs: (id: string) => void;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({
    automation,
    onEdit,
    onDuplicate,
    onDelete,
    onViewDetails,
    onViewLogs
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleAction = (action: () => void) => {
        action();
        setIsOpen(false);
    };

    const menuItems = [
        {
            icon: Settings,
            label: 'פרטים מלאים',
            onClick: () => handleAction(() => onViewDetails(automation.id)),
            className: 'text-slate-300 hover:text-white hover:bg-slate-700'
        },
        {
            icon: FileText,
            label: 'צפה בלוגים',
            onClick: () => handleAction(() => onViewLogs(automation.id)),
            className: 'text-slate-300 hover:text-white hover:bg-slate-700'
        },
        {
            icon: Edit,
            label: 'ערוך אוטומציה',
            onClick: () => handleAction(() => onEdit(automation.id)),
            className: 'text-slate-300 hover:text-white hover:bg-slate-700'
        },
        {
            icon: Copy,
            label: 'שכפל אוטומציה',
            onClick: () => handleAction(() => onDuplicate(automation.id)),
            className: 'text-slate-300 hover:text-white hover:bg-slate-700'
        },
        {
            icon: Trash2,
            label: 'מחק אוטומציה',
            onClick: () => handleAction(() => onDelete(automation.id)),
            className: 'text-rose-400 hover:text-rose-300 hover:bg-rose-500/10'
        }
    ];

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-500 hover:text-white hover:bg-slate-700 p-1.5 rounded transition-colors"
                title="פעולות נוספות"
                aria-label="פעולות נוספות"
            >
                <MoreVertical size={18} />
            </button>

            {isOpen && (
                <div className="absolute end-0 top-full mt-1 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 animate-in fade-in-0 zoom-in-95 duration-200">
                    <div className="py-1">
                        {menuItems.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={index}
                                    onClick={item.onClick}
                                    className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${item.className}`}
                                >
                                    <Icon size={16} />
                                    <span className="text-right flex-1">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
};