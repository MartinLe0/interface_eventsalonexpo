
import React, { useState, useRef } from 'react';
import { EventConfig, ProgramItem, Exhibitor, NextEventItem } from '../types';
import { Save, X, Lock, Image as ImageIcon, Layout, Settings, Plus, Trash2, Calendar, Users, Upload, MapPin, Map, MessageSquare, Star, Monitor, Globe, QrCode, Edit, Check } from 'lucide-react';

interface AdminPanelProps {
  config: EventConfig;
  onUpdateConfig: (newConfig: EventConfig) => void;
  onClose: () => void;
}

type TabType = 'general' | 'modules' | 'map' | 'program' | 'exhibitors' | 'feedbacks' | 'next';

// --- Helper Component for Drag & Drop Image Upload ---
const ImageDropZone = ({ label, value, onUpdate }: { label: string, value: string, onUpdate: (val: string) => void }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdate(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <div className="flex flex-col gap-2">
        {/* Drop Zone */}
        <div 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative w-full h-32 rounded-lg border-2 border-dashed flex items-center justify-center cursor-pointer transition-all
            ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100'}
            ${value ? 'border-solid' : ''}
          `}
        >
          {/* Hidden File Input */}
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="image/*" 
            className="hidden" 
          />

          {value ? (
            <div className="relative w-full h-full p-2 group">
               <img src={value} alt="Preview" className="w-full h-full object-contain rounded" />
               <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded">
                  <Upload className="text-white mb-2" size={24} />
                  <span className="text-white text-xs font-bold uppercase">Changer l'image</span>
               </div>
            </div>
          ) : (
            <div className="text-center p-4">
               <Upload className="mx-auto text-slate-400 mb-2" size={24} />
               <p className="text-sm text-slate-500 font-medium">Glisser une image ici</p>
               <p className="text-xs text-slate-400">ou cliquer pour parcourir</p>
            </div>
          )}
        </div>
        
        {/* Fallback URL Input */}
        <div className="flex items-center gap-2">
           <span className="text-[10px] uppercase font-bold text-slate-400 min-w-max">OU via URL :</span>
           <input 
             value={value} 
             onChange={(e) => onUpdate(e.target.value)} 
             placeholder="https://..."
             className="w-full p-2 text-xs border rounded bg-white focus:ring-1 focus:ring-blue-500 outline-none text-slate-600" 
           />
        </div>
      </div>
    </div>
  );
};


export const AdminPanel: React.FC<AdminPanelProps> = ({ config, onUpdateConfig, onClose }) => {
  const [localConfig, setLocalConfig] = useState<EventConfig>(config);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('general');

  // Temporary States for New Items
  const [newProgram, setNewProgram] = useState<Partial<ProgramItem>>({ date: new Date().toISOString().split('T')[0], time: '', title: '', speaker: '', location: '' });
  const [newExhibitor, setNewExhibitor] = useState<Partial<Exhibitor>>({ name: '', description: '', location: '', category: '' });
  const [newNextEvent, setNewNextEvent] = useState<Partial<NextEventItem>>({ city: '', date: '', description: '' });

  // Edit States
  const [editingProgramId, setEditingProgramId] = useState<string | null>(null);
  const [editProgramData, setEditProgramData] = useState<ProgramItem | null>(null);

  const [editingExhibitorId, setEditingExhibitorId] = useState<string | null>(null);
  const [editExhibitorData, setEditExhibitorData] = useState<Exhibitor | null>(null);

  const [editingNextEventId, setEditingNextEventId] = useState<string | null>(null);
  const [editNextEventData, setEditNextEventData] = useState<NextEventItem | null>(null);

  const handleLogin = () => {
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Mot de passe incorrect');
    }
  };

  const handleSave = () => {
    onUpdateConfig(localConfig);
    alert('Configuration sauvegardée avec succès.');
    onClose();
  };

  const updateText = (field: keyof EventConfig, value: string) => {
    setLocalConfig({ ...localConfig, [field]: value });
  };

  const updateNextEvents = (field: keyof typeof localConfig.nextEvents, value: any) => {
     setLocalConfig({
        ...localConfig,
        nextEvents: {
           ...localConfig.nextEvents,
           [field]: value
        }
     });
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Calculate percentage coordinates
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLocalConfig({ ...localConfig, mapKioskLocation: { x, y } });
  };

  const handleResetFeedbacks = () => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer tous les avis ? Cette action est irréversible.")) {
      setLocalConfig({ ...localConfig, feedbacks: [] });
    }
  };

  // --- CRUD HELPERS ---

  // Modules
  const updateModuleImage = (id: string, url: string) => {
    const updatedModules = localConfig.modules.map(m => 
      m.id === id ? { ...m, backgroundImageUrl: url } : m
    );
    setLocalConfig({ ...localConfig, modules: updatedModules });
  };

  // Program
  const addProgramItem = () => {
    if (!newProgram.time || !newProgram.title) return;
    const item: ProgramItem = {
      id: Date.now().toString(),
      date: newProgram.date || new Date().toISOString().split('T')[0],
      time: newProgram.time || '',
      title: newProgram.title || '',
      speaker: newProgram.speaker || '',
      location: newProgram.location || ''
    };
    // Sort by date then time
    const newItems = [...localConfig.programItems, item].sort((a,b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return a.time.localeCompare(b.time);
    });
    setLocalConfig({ ...localConfig, programItems: newItems });
    setNewProgram({ date: new Date().toISOString().split('T')[0], time: '', title: '', speaker: '', location: '' });
  };

  const handleEditProgram = (item: ProgramItem) => {
    setEditingProgramId(item.id);
    setEditProgramData({ ...item });
  };

  const handleSaveProgram = () => {
    if (!editProgramData) return;
    const updated = localConfig.programItems.map(i => i.id === editProgramData.id ? editProgramData : i)
        .sort((a,b) => {
            if (a.date !== b.date) return a.date.localeCompare(b.date);
            return a.time.localeCompare(b.time);
        });
    setLocalConfig({ ...localConfig, programItems: updated });
    setEditingProgramId(null);
    setEditProgramData(null);
  };

  const deleteProgramItem = (id: string) => {
    if (window.confirm("Supprimer cet élément ?")) {
        setLocalConfig({ ...localConfig, programItems: localConfig.programItems.filter(i => i.id !== id) });
    }
  };

  // Exhibitors
  const addExhibitor = () => {
    if (!newExhibitor.name) return;
    const item: Exhibitor = {
      id: Date.now().toString(),
      name: newExhibitor.name || '',
      description: newExhibitor.description || '',
      location: newExhibitor.location || '',
      category: newExhibitor.category || ''
    };
    setLocalConfig({ ...localConfig, exhibitors: [...localConfig.exhibitors, item] });
    setNewExhibitor({ name: '', description: '', location: '', category: '' });
  };

  const handleEditExhibitor = (item: Exhibitor) => {
     setEditingExhibitorId(item.id);
     setEditExhibitorData({ ...item });
  };

  const handleSaveExhibitor = () => {
     if (!editExhibitorData) return;
     const updated = localConfig.exhibitors.map(i => i.id === editExhibitorData.id ? editExhibitorData : i);
     setLocalConfig({ ...localConfig, exhibitors: updated });
     setEditingExhibitorId(null);
     setEditExhibitorData(null);
  };

  const deleteExhibitor = (id: string) => {
     if (window.confirm("Supprimer cet exposant ?")) {
        setLocalConfig({ ...localConfig, exhibitors: localConfig.exhibitors.filter(i => i.id !== id) });
     }
  };

  // Next Events
  const addNextEventItem = () => {
    if (!newNextEvent.city) return;
    const item: NextEventItem = {
       id: Date.now().toString(),
       city: newNextEvent.city || '',
       date: newNextEvent.date || '',
       description: newNextEvent.description || ''
    };
    const updatedItems = [...localConfig.nextEvents.items, item];
    updateNextEvents('items', updatedItems);
    setNewNextEvent({ city: '', date: '', description: '' });
  };

  const handleEditNextEvent = (item: NextEventItem) => {
     setEditingNextEventId(item.id);
     setEditNextEventData({ ...item });
  };

  const handleSaveNextEvent = () => {
     if (!editNextEventData) return;
     const updated = localConfig.nextEvents.items.map(i => i.id === editNextEventData.id ? editNextEventData : i);
     updateNextEvents('items', updated);
     setEditingNextEventId(null);
     setEditNextEventData(null);
  };

  const deleteNextEventItem = (id: string) => {
     if (window.confirm("Supprimer cet événement ?")) {
        const updatedItems = localConfig.nextEvents.items.filter(i => i.id !== id);
        updateNextEvents('items', updatedItems);
     }
  };


  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-100 p-8">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md animate-slide-up">
          <div className="flex justify-center mb-6 text-slate-800">
            <Lock size={48} />
          </div>
          <h2 className="text-2xl font-bold text-center mb-6 text-slate-800">Accès Administrateur</h2>
          <input
            type="password"
            placeholder="Mot de passe (admin123)"
            className="w-full p-4 border rounded-xl mb-4 text-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex gap-4">
            <button onClick={onClose} className="flex-1 p-4 rounded-xl bg-slate-200 text-slate-700 font-bold">Annuler</button>
            <button onClick={handleLogin} className="flex-1 p-4 rounded-xl bg-blue-600 text-white font-bold">Connexion</button>
          </div>
        </div>
      </div>
    );
  }

  const TabButton = ({ id, label, icon: Icon }: { id: TabType, label: string, icon: any }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex-1 py-4 font-bold text-xs md:text-sm uppercase tracking-wider flex flex-col md:flex-row items-center justify-center gap-2 min-w-[80px]
        ${activeTab === id ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' : 'text-slate-500 hover:bg-slate-50'}`}
    >
      <Icon size={16} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="h-full bg-slate-50 flex flex-col animate-fade-in">
      <div className="bg-slate-900 text-white p-6 flex justify-between items-center shadow-md">
        <h2 className="text-xl font-bold flex items-center gap-2">
           <Settings className="w-6 h-6" /> Administration
        </h2>
        <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full"><X /></button>
      </div>
      
      {/* Tabs */}
      <div className="flex bg-white border-b border-slate-200 overflow-x-auto">
         <TabButton id="general" label="Général" icon={Settings} />
         <TabButton id="modules" label="Modules" icon={Layout} />
         <TabButton id="map" label="Plan" icon={Map} />
         <TabButton id="program" label="Programme" icon={Calendar} />
         <TabButton id="exhibitors" label="Exposants" icon={Users} />
         <TabButton id="next" label="Proch. Édition" icon={Globe} />
         <TabButton id="feedbacks" label="Avis" icon={MessageSquare} />
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-8 max-w-5xl mx-auto w-full">
        
        {/* TAB: GENERAL */}
        {activeTab === 'general' && (
          <div className="space-y-8 animate-slide-up">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-400 uppercase mb-4 tracking-wider flex items-center gap-2">
                 Info Événement
              </h3>
              <div className="grid gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Nom de l'événement</label>
                  <input value={localConfig.eventName} onChange={(e) => updateText('eventName', e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Dates</label>
                  <input value={localConfig.eventDate} onChange={(e) => updateText('eventDate', e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Message d'accueil</label>
                  <textarea value={localConfig.welcomeMessage} onChange={(e) => updateText('welcomeMessage', e.target.value)} className="w-full p-3 border rounded-lg h-24 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                 <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Infos Pratiques (Texte libre)</label>
                  <textarea value={localConfig.infoContent} onChange={(e) => updateText('infoContent', e.target.value)} className="w-full p-3 border rounded-lg h-32 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-400 uppercase mb-4 tracking-wider flex items-center gap-2">
                Visuels
              </h3>
              <div className="grid gap-6">
                <ImageDropZone 
                  label="Logo de l'événement" 
                  value={localConfig.logoUrl} 
                  onUpdate={(val) => updateText('logoUrl', val)} 
                />
                
                <ImageDropZone 
                  label="Image de fond (Écran d'accueil)" 
                  value={localConfig.homeBackgroundImageUrl} 
                  onUpdate={(val) => updateText('homeBackgroundImageUrl', val)} 
                />
              </div>
            </section>

            {/* NEW SECTION: DISPLAY / KIOSK MODE */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
               <h3 className="text-lg font-bold text-slate-400 uppercase mb-4 tracking-wider flex items-center gap-2">
                 Système
               </h3>
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                     <h4 className="font-bold text-slate-700 flex items-center gap-2">Mode Kiosque</h4>
                     <p className="text-sm text-slate-500 mt-1">Activer ou désactiver le mode plein écran du navigateur.</p>
                  </div>
                  <button 
                    onClick={() => {
                        if (!document.fullscreenElement) {
                            document.documentElement.requestFullscreen().catch(err => {
                                alert(`Erreur lors du passage en plein écran: ${err.message}`);
                            });
                        } else {
                            if (document.exitFullscreen) {
                                document.exitFullscreen();
                            }
                        }
                    }}
                    className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 font-bold border border-blue-200 flex items-center gap-2 transition-colors"
                  >
                    <Monitor size={18} />
                    <span>Basculer Plein Écran</span>
                  </button>
               </div>
            </section>
          </div>
        )}

        {/* TAB: MODULES */}
        {activeTab === 'modules' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-slide-up">
            {localConfig.modules.map((mod) => (
              <div key={mod.id} className="flex flex-col p-4 border rounded-xl bg-white shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <Layout size={20} className="text-slate-400" />
                      <span className="font-semibold text-slate-700">{mod.label}</span>
                   </div>
                </div>
                {/* Image upload is still available if module is enabled by default config */}
                {mod.isEnabled && (
                  <ImageDropZone 
                    label="Image de fond du module" 
                    value={mod.backgroundImageUrl || ''} 
                    onUpdate={(val) => updateModuleImage(mod.id, val)}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB: MAP (PLAN) */}
        {activeTab === 'map' && (
           <div className="space-y-6 animate-slide-up">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
               <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
                 <Map size={24} className="text-blue-600"/>
                 Configuration du Plan
               </h3>
               
               <ImageDropZone 
                 label="Image du Plan" 
                 value={localConfig.mapImageUrl} 
                 onUpdate={(val) => updateText('mapImageUrl', val)} 
               />

               <div className="mt-8">
                 <h4 className="font-bold text-slate-700 mb-2">Position de la Borne</h4>
                 <p className="text-sm text-slate-500 mb-4">Cliquez sur l'image ci-dessous pour indiquer où se trouve cette borne ("Vous êtes ici").</p>
                 
                 <div 
                   className="relative w-full border-4 border-slate-300 rounded-xl overflow-hidden cursor-crosshair group shadow-inner bg-slate-100"
                   onClick={handleMapClick}
                 >
                    {localConfig.mapImageUrl ? (
                       <img src={localConfig.mapImageUrl} alt="Map Config" className="w-full h-auto object-contain" />
                    ) : (
                       <div className="h-64 flex items-center justify-center text-slate-400">Aucune image sélectionnée</div>
                    )}
                    
                    {/* The Marker Preview */}
                    {localConfig.mapImageUrl && localConfig.mapKioskLocation && (
                       <div 
                         className="absolute w-8 h-8 -translate-x-1/2 -translate-y-full text-red-600 pointer-events-none drop-shadow-md"
                         style={{ 
                            left: `${localConfig.mapKioskLocation.x}%`, 
                            top: `${localConfig.mapKioskLocation.y}%` 
                         }}
                       >
                          <MapPin size={32} fill="currentColor" />
                       </div>
                    )}

                    {/* Hover Hint */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                       <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold shadow">Cliquer pour placer</span>
                    </div>
                 </div>
                 
                 <div className="flex gap-4 mt-4 text-xs text-slate-400 font-mono">
                    <span>X: {localConfig.mapKioskLocation?.x.toFixed(1)}%</span>
                    <span>Y: {localConfig.mapKioskLocation?.y.toFixed(1)}%</span>
                 </div>
               </div>
             </div>
           </div>
        )}

        {/* TAB: PROGRAM */}
        {activeTab === 'program' && (
           <div className="space-y-6 animate-slide-up">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                 <h4 className="font-bold text-slate-700 mb-3">Ajouter une session</h4>
                 <div className="flex flex-col md:flex-row gap-3">
                    <input type="date" className="p-3 rounded-lg border flex-1" value={newProgram.date} onChange={e => setNewProgram({...newProgram, date: e.target.value})} />
                    <input placeholder="Heure (ex: 10:00)" className="p-3 rounded-lg border flex-1" value={newProgram.time} onChange={e => setNewProgram({...newProgram, time: e.target.value})} />
                    <input placeholder="Titre" className="p-3 rounded-lg border flex-[2]" value={newProgram.title} onChange={e => setNewProgram({...newProgram, title: e.target.value})} />
                    <input placeholder="Intervenant" className="p-3 rounded-lg border flex-1" value={newProgram.speaker} onChange={e => setNewProgram({...newProgram, speaker: e.target.value})} />
                    <input placeholder="Lieu" className="p-3 rounded-lg border flex-1" value={newProgram.location} onChange={e => setNewProgram({...newProgram, location: e.target.value})} />
                    <button onClick={addProgramItem} className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700"><Plus size={20} /></button>
                 </div>
              </div>
              <div className="space-y-2">
                {localConfig.programItems.map(item => (
                   <div key={item.id} className="flex flex-col md:flex-row items-center gap-4 p-4 border rounded-xl bg-white hover:bg-slate-50 transition-colors">
                      {editingProgramId === item.id && editProgramData ? (
                         // EDIT MODE
                         <>
                             <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-5 gap-2">
                                <input 
                                  type="date"
                                  value={editProgramData.date} 
                                  onChange={e => setEditProgramData({...editProgramData, date: e.target.value})} 
                                  className="p-2 border rounded font-mono text-sm"
                                />
                                <input 
                                  value={editProgramData.time} 
                                  onChange={e => setEditProgramData({...editProgramData, time: e.target.value})} 
                                  className="p-2 border rounded font-mono text-blue-600"
                                  placeholder="Heure"
                                />
                                <input 
                                  value={editProgramData.title} 
                                  onChange={e => setEditProgramData({...editProgramData, title: e.target.value})} 
                                  className="p-2 border rounded md:col-span-3 font-bold"
                                  placeholder="Titre"
                                />
                                <input 
                                  value={editProgramData.speaker} 
                                  onChange={e => setEditProgramData({...editProgramData, speaker: e.target.value})} 
                                  className="p-2 border rounded md:col-span-2 text-sm"
                                  placeholder="Intervenant"
                                />
                                <input 
                                  value={editProgramData.location} 
                                  onChange={e => setEditProgramData({...editProgramData, location: e.target.value})} 
                                  className="p-2 border rounded md:col-span-2 text-sm"
                                  placeholder="Lieu"
                                />
                             </div>
                             <div className="flex gap-2">
                                <button onClick={handleSaveProgram} className="bg-green-100 text-green-700 p-2 rounded hover:bg-green-200"><Check size={20} /></button>
                                <button onClick={() => setEditingProgramId(null)} className="bg-slate-100 text-slate-500 p-2 rounded hover:bg-slate-200"><X size={20} /></button>
                             </div>
                         </>
                      ) : (
                         // VIEW MODE
                         <>
                            <div className="flex flex-col items-center md:items-start w-24">
                                <div className="font-mono text-xs text-slate-400">{item.date}</div>
                                <div className="font-mono font-bold text-blue-600">{item.time}</div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                               <div className="font-bold">{item.title}</div>
                               <div className="text-sm text-slate-500">{item.speaker} • {item.location}</div>
                            </div>
                            <div className="flex gap-2">
                               <button onClick={() => handleEditProgram(item)} className="text-blue-400 hover:text-blue-600 p-2"><Edit size={18} /></button>
                               <button onClick={() => deleteProgramItem(item.id)} className="text-red-400 hover:text-red-600 p-2"><Trash2 size={18} /></button>
                            </div>
                         </>
                      )}
                   </div>
                ))}
              </div>
           </div>
        )}

        {/* TAB: EXHIBITORS */}
        {activeTab === 'exhibitors' && (
           <div className="space-y-6 animate-slide-up">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                 <h4 className="font-bold text-slate-700 mb-3">Ajouter un exposant</h4>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <input placeholder="Nom de l'entreprise" className="p-3 rounded-lg border" value={newExhibitor.name} onChange={e => setNewExhibitor({...newExhibitor, name: e.target.value})} />
                    <input placeholder="Catégorie (ex: Tech, Cloud...)" className="p-3 rounded-lg border" value={newExhibitor.category} onChange={e => setNewExhibitor({...newExhibitor, category: e.target.value})} />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <input placeholder="Emplacement (ex: Stand A1)" className="p-3 rounded-lg border" value={newExhibitor.location} onChange={e => setNewExhibitor({...newExhibitor, location: e.target.value})} />
                    <input placeholder="Description courte" className="p-3 rounded-lg border" value={newExhibitor.description} onChange={e => setNewExhibitor({...newExhibitor, description: e.target.value})} />
                 </div>
                 <button onClick={addExhibitor} className="w-full mt-3 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-bold flex justify-center items-center gap-2"><Plus size={20} /> Ajouter l'exposant</button>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {localConfig.exhibitors.map(item => (
                   <div key={item.id} className="p-4 border rounded-xl bg-white hover:bg-slate-50 shadow-sm transition-colors">
                      {editingExhibitorId === item.id && editExhibitorData ? (
                        // EDIT MODE
                        <div className="space-y-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                               <input 
                                  value={editExhibitorData.name} 
                                  onChange={e => setEditExhibitorData({...editExhibitorData, name: e.target.value})}
                                  className="p-2 border rounded font-bold"
                                  placeholder="Nom"
                               />
                               <input 
                                  value={editExhibitorData.category} 
                                  onChange={e => setEditExhibitorData({...editExhibitorData, category: e.target.value})}
                                  className="p-2 border rounded"
                                  placeholder="Catégorie"
                               />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                               <input 
                                  value={editExhibitorData.location} 
                                  onChange={e => setEditExhibitorData({...editExhibitorData, location: e.target.value})}
                                  className="p-2 border rounded"
                                  placeholder="Emplacement"
                               />
                               <input 
                                  value={editExhibitorData.description} 
                                  onChange={e => setEditExhibitorData({...editExhibitorData, description: e.target.value})}
                                  className="p-2 border rounded"
                                  placeholder="Description"
                               />
                            </div>
                            <div className="flex gap-2 justify-end mt-2">
                                <button onClick={handleSaveExhibitor} className="bg-green-100 text-green-700 px-4 py-2 rounded hover:bg-green-200 flex items-center gap-2 font-bold"><Check size={16} /> Enregistrer</button>
                                <button onClick={() => setEditingExhibitorId(null)} className="bg-slate-100 text-slate-500 px-4 py-2 rounded hover:bg-slate-200 flex items-center gap-2 font-bold"><X size={16} /> Annuler</button>
                            </div>
                        </div>
                      ) : (
                        // VIEW MODE
                        <div className="flex justify-between items-start">
                           <div>
                              <div className="font-bold text-lg">{item.name}</div>
                              <div className="text-xs uppercase font-bold text-blue-600 mb-1">{item.category} • {item.location}</div>
                              <div className="text-sm text-slate-500 line-clamp-2">{item.description}</div>
                           </div>
                           <div className="flex gap-2 flex-shrink-0 ml-4">
                              <button onClick={() => handleEditExhibitor(item)} className="text-blue-400 hover:text-blue-600 p-2"><Edit size={18} /></button>
                              <button onClick={() => deleteExhibitor(item.id)} className="text-red-400 hover:text-red-600 p-2"><Trash2 size={18} /></button>
                           </div>
                        </div>
                      )}
                   </div>
                ))}
              </div>
           </div>
        )}

        {/* TAB: NEXT EVENTS (PROCHAINE EDITION) */}
        {activeTab === 'next' && (
           <div className="space-y-8 animate-slide-up">
             {/* General Info */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
               <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
                 <Globe size={24} className="text-blue-600"/>
                 En-tête et Visuel
               </h3>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Label Supérieur</label>
                    <input 
                       value={localConfig.nextEvents.topLabel} 
                       onChange={(e) => updateNextEvents('topLabel', e.target.value)} 
                       placeholder="L'Expérience Continue"
                       className="w-full p-3 border rounded-lg" 
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Titre Principal</label>
                    <input 
                       value={localConfig.nextEvents.mainTitle} 
                       onChange={(e) => updateNextEvents('mainTitle', e.target.value)} 
                       placeholder="WORLD TOUR"
                       className="w-full p-3 border rounded-lg font-bold" 
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Texte en Or (Année)</label>
                    <input 
                       value={localConfig.nextEvents.highlightText} 
                       onChange={(e) => updateNextEvents('highlightText', e.target.value)} 
                       placeholder="2026"
                       className="w-full p-3 border rounded-lg text-amber-600 font-bold" 
                    />
                 </div>
               </div>

               <ImageDropZone 
                 label="Image de fond du module" 
                 value={localConfig.nextEvents.backgroundImageUrl} 
                 onUpdate={(val) => updateNextEvents('backgroundImageUrl', val)} 
               />
             </div>

             {/* QR Code Config */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
               <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
                 <QrCode size={24} className="text-blue-600"/>
                 Configuration du QR Code
               </h3>
               <p className="text-sm text-slate-500 mb-4">Laissez l'URL vide pour masquer entièrement le bloc QR code sur la borne.</p>
               
               <div className="grid gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">URL de destination (Lien web)</label>
                    <input 
                       value={localConfig.nextEvents.qrCodeUrl} 
                       onChange={(e) => updateNextEvents('qrCodeUrl', e.target.value)} 
                       placeholder="https://..."
                       className="w-full p-3 border rounded-lg" 
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Label (ex: Avant-Première)</label>
                       <input 
                          value={localConfig.nextEvents.qrCodeLabel} 
                          onChange={(e) => updateNextEvents('qrCodeLabel', e.target.value)} 
                          className="w-full p-3 border rounded-lg" 
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-1">Instruction (ex: Scannez pour...)</label>
                       <input 
                          value={localConfig.nextEvents.qrCodeInstruction} 
                          onChange={(e) => updateNextEvents('qrCodeInstruction', e.target.value)} 
                          className="w-full p-3 border rounded-lg" 
                       />
                     </div>
                  </div>
               </div>
             </div>

             {/* Cities / Dates Cards */}
             <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
               <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">
                 <MapPin size={24} className="text-blue-600"/>
                 Villes & Dates
               </h3>
               
               <div className="flex flex-col md:flex-row gap-3 mb-4">
                  <div className="flex-1">
                    <input 
                       placeholder="Ville (ex: NEW YORK)" 
                       className="p-3 w-full rounded-lg border" 
                       value={newNextEvent.city} 
                       onChange={e => setNewNextEvent({...newNextEvent, city: e.target.value})} 
                    />
                  </div>
                  <div className="flex-1">
                     <input 
                        placeholder="Date (ex: Printemps 2026)" 
                        className="p-3 w-full rounded-lg border" 
                        value={newNextEvent.date} 
                        onChange={e => setNewNextEvent({...newNextEvent, date: e.target.value})} 
                     />
                  </div>
                  <div className="flex-[2]">
                     <input 
                        placeholder="Description (ex: Javits Center)" 
                        className="p-3 w-full rounded-lg border" 
                        value={newNextEvent.description} 
                        onChange={e => setNewNextEvent({...newNextEvent, description: e.target.value})} 
                     />
                  </div>
                  <button onClick={addNextEventItem} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-bold self-start md:self-auto h-[50px]">
                     <Plus size={20} />
                  </button>
               </div>

               <div className="space-y-3">
                  {localConfig.nextEvents.items.map(item => (
                     <div key={item.id} className="flex flex-col md:flex-row items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-slate-100 gap-4">
                        {editingNextEventId === item.id && editNextEventData ? (
                          // EDIT MODE
                          <>
                             <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                                <input 
                                  value={editNextEventData.city}
                                  onChange={e => setEditNextEventData({...editNextEventData, city: e.target.value})}
                                  className="p-2 border rounded font-bold"
                                  placeholder="Ville"
                                />
                                <input 
                                  value={editNextEventData.date}
                                  onChange={e => setEditNextEventData({...editNextEventData, date: e.target.value})}
                                  className="p-2 border rounded font-mono text-blue-600"
                                  placeholder="Date"
                                />
                                <input 
                                  value={editNextEventData.description}
                                  onChange={e => setEditNextEventData({...editNextEventData, description: e.target.value})}
                                  className="p-2 border rounded italic"
                                  placeholder="Description"
                                />
                             </div>
                             <div className="flex gap-2">
                                <button onClick={handleSaveNextEvent} className="bg-green-100 text-green-700 p-2 rounded hover:bg-green-200"><Check size={20} /></button>
                                <button onClick={() => setEditingNextEventId(null)} className="bg-slate-100 text-slate-500 p-2 rounded hover:bg-slate-200"><X size={20} /></button>
                             </div>
                          </>
                        ) : (
                          // VIEW MODE
                          <>
                            <div className="flex flex-col gap-1 w-full">
                               <div className="flex items-center gap-3">
                                   <span className="font-bold text-lg text-slate-800">{item.city}</span>
                                   <span className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">{item.date}</span>
                               </div>
                               <span className="text-sm text-slate-500 italic">{item.description}</span>
                            </div>
                            <div className="flex gap-2 flex-shrink-0">
                               <button onClick={() => handleEditNextEvent(item)} className="text-blue-400 hover:text-blue-600 p-2"><Edit size={18} /></button>
                               <button onClick={() => deleteNextEventItem(item.id)} className="text-red-400 hover:text-red-600 p-2"><Trash2 size={18} /></button>
                            </div>
                          </>
                        )}
                     </div>
                  ))}
                  {localConfig.nextEvents.items.length === 0 && (
                     <p className="text-slate-400 italic text-center py-4">Aucune ville configurée.</p>
                  )}
               </div>
             </div>
           </div>
        )}

        {/* TAB: FEEDBACKS */}
        {activeTab === 'feedbacks' && (
          <div className="space-y-6 animate-slide-up">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
               <div className="flex justify-between items-center mb-6">
                 <div>
                   <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
                     <MessageSquare size={20} className="text-blue-600" />
                     Avis Utilisateurs
                   </h3>
                   <p className="text-sm text-slate-500 mt-1">{localConfig.feedbacks?.length || 0} avis reçus</p>
                 </div>
                 
                 {localConfig.feedbacks && localConfig.feedbacks.length > 0 && (
                   <button 
                     onClick={handleResetFeedbacks}
                     className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-bold text-sm flex items-center gap-2 transition-colors"
                   >
                     <Trash2 size={16} />
                     Tout supprimer
                   </button>
                 )}
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {(!localConfig.feedbacks || localConfig.feedbacks.length === 0) ? (
                   <div className="col-span-2 text-center py-12 text-slate-400 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                      <MessageSquare size={48} className="mx-auto mb-3 opacity-20" />
                      <p>Aucun avis pour le moment.</p>
                   </div>
                 ) : (
                   localConfig.feedbacks.map((fb) => (
                     <div key={fb.id} className="p-4 border border-slate-200 rounded-xl bg-slate-50 hover:bg-white transition-colors">
                        <div className="flex justify-between items-start mb-2">
                           <div className="flex items-center gap-1">
                             {[...Array(5)].map((_, i) => (
                               <Star key={i} size={14} fill={i < fb.rating ? "#fbbf24" : "none"} className={i < fb.rating ? "text-amber-400" : "text-slate-300"} />
                             ))}
                           </div>
                           <span className="text-[10px] uppercase font-bold text-slate-400">{fb.date}</span>
                        </div>
                        <p className="text-slate-700 text-sm italic">"{fb.comment}"</p>
                     </div>
                   ))
                 )}
               </div>
            </div>
          </div>
        )}

      </div>

      <div className="p-6 bg-white border-t border-slate-200 flex justify-end gap-4 z-20">
        <button onClick={onClose} className="px-8 py-4 rounded-xl text-slate-600 font-bold hover:bg-slate-100">Annuler</button>
        <button onClick={handleSave} className="px-8 py-4 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg active:scale-95 transition-transform">
          <Save size={20} />
          Sauvegarder
        </button>
      </div>
    </div>
  );
};
