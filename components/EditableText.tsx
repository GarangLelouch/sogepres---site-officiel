import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { AppContent } from '../types';

interface EditableTextProps {
  section: keyof AppContent;
  contentKey: string;
  value: string;
  className?: string;
  multiline?: boolean;
}

export const EditableText: React.FC<EditableTextProps> = ({ section, contentKey, value, className, multiline }) => {
  const { isAdmin, updateContent } = useContent();
  const [isEditing, setIsEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  const handleSave = () => {
    updateContent(section, contentKey, tempValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
  };

  if (!isAdmin) {
    return <span className={className}>{value}</span>;
  }

  if (isEditing) {
    return (
      <div className="flex flex-col gap-2 p-2 bg-white border border-blue-500 rounded shadow-lg z-10 relative">
        {multiline ? (
          <textarea
            className="w-full p-1 border rounded text-black text-sm"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            rows={4}
          />
        ) : (
          <input
            className="w-full p-1 border rounded text-black text-sm"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
          />
        )}
        <div className="flex gap-2 justify-end">
           <button onClick={handleCancel} className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300">Annuler</button>
           <button onClick={handleSave} className="px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700">Enregistrer</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative group inline-block cursor-pointer border border-dashed border-transparent hover:border-blue-400 p-0.5 rounded ${className}`} onClick={() => setIsEditing(true)}>
      {value}
      <span className="absolute -top-3 -right-3 bg-blue-500 text-white text-[8px] px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
        Modifier
      </span>
    </div>
  );
};
