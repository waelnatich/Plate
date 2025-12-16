import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Plus, 
  Trash2, 
  Edit2, 
  Database, 
  ShieldCheck, 
  ShieldAlert, 
  Shield, 
  Delete, 
  X,
  AlertCircle,
  FileText,
  Upload,
  Clipboard,
  FileInput,
  ArrowDownAZ,
  Clock
} from 'lucide-react';

// --- Initial Data ---
const INITIAL_DATA = [
  { id: '1', number: '1', owner: 'Verified User 1', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '2', number: '2', owner: 'Verified User 2', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '3', number: '7', owner: 'Verified User 3', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '4', number: '11', owner: 'Verified User 4', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '5', number: '21', owner: 'Verified User 5', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '6', number: '30', owner: 'Verified User 6', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '7', number: '40', owner: 'Verified User 7', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '8', number: '75', owner: 'Verified User 8', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '9', number: '100', owner: 'Verified User 9', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '10', number: '2796', owner: 'Verified User 10', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '11', number: '6117', owner: 'Verified User 11', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '12', number: '8642', owner: 'Verified User 12', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '13', number: '10749', owner: 'Verified User 13', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '14', number: '10766', owner: 'Verified User 14', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '15', number: '14324', owner: 'Verified User 15', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '16', number: '14942', owner: 'Verified User 16', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '17', number: '15816', owner: 'Verified User 17', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '18', number: '15853', owner: 'Verified User 18', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '19', number: '15880', owner: 'Verified User 19', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '20', number: '18478', owner: 'Verified User 20', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '21', number: '22272', owner: 'Verified User 21', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '22', number: '25474', owner: 'Verified User 22', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '23', number: '29469', owner: 'Verified User 23', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '24', number: '33316', owner: 'Verified User 24', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '25', number: '34841', owner: 'Verified User 25', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '26', number: '63820', owner: 'Verified User 26', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '27', number: '65398', owner: 'Verified User 27', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '28', number: '68597', owner: 'Verified User 28', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '29', number: '72091', owner: 'Verified User 29', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '30', number: '73085', owner: 'Verified User 30', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '31', number: '73097', owner: 'Verified User 31', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '32', number: '73874', owner: 'Verified User 32', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '33', number: '74058', owner: 'Verified User 33', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '34', number: '74197', owner: 'Verified User 34', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '35', number: '74365', owner: 'Verified User 35', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '36', number: '77310', owner: 'Verified User 36', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '37', number: '80246', owner: 'Verified User 37', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '38', number: '82629', owner: 'Verified User 38', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '39', number: '87831', owner: 'Verified User 39', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '40', number: '88150', owner: 'Verified User 40', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '41', number: '88178', owner: 'Verified User 41', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '42', number: '88181', owner: 'Verified User 42', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '43', number: '88192', owner: 'Verified User 43', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '44', number: '90447', owner: 'Verified User 44', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '45', number: '90619', owner: 'Verified User 45', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '46', number: '91067', owner: 'Verified User 46', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
  { id: '47', number: '92313', owner: 'Verified User 47', model: 'Standard Vehicle', status: 'authorized', notes: 'Pre-Approved List Import' },
];

interface Plate {
  id: string;
  number: string;
  owner: string;
  model: string;
  status: string;
  notes: string;
}

const STATUS_CONFIG: Record<string, { color: string; ring: string; icon: React.ElementType; label: string }> = {
  authorized: { color: 'bg-green-100 text-green-800 border-green-500', ring: 'ring-green-500', icon: ShieldCheck, label: 'Authorized' },
  banned: { color: 'bg-red-100 text-red-800 border-red-500', ring: 'ring-red-500', icon: ShieldAlert, label: 'Banned' },
  guest: { color: 'bg-blue-100 text-blue-800 border-blue-500', ring: 'ring-blue-400', icon: Shield, label: 'Guest' },
  emergency: { color: 'bg-orange-100 text-orange-800 border-orange-500', ring: 'ring-orange-800', icon: AlertCircle, label: 'Emergency' },
};

interface KeypadButtonProps {
  children?: React.ReactNode;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const KeypadButton: React.FC<KeypadButtonProps> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const baseStyles = "h-12 rounded-xl text-xl font-bold transition-all duration-100 active:scale-95 flex items-center justify-center select-none touch-manipulation";
  const variants = {
    primary: "bg-white hover:bg-black hover:text-white text-black border-2 border-black",
    secondary: "bg-transparent hover:bg-gray-100 text-black border border-transparent",
  };
  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>{children}</button>
  );
};

export default function App() {
  const [view, setView] = useState('checker'); // 'checker' | 'admin'
  const [input, setInput] = useState('');
  const [plates, setPlates] = useState<Plate[]>(INITIAL_DATA);
  const [searchResult, setSearchResult] = useState<{found: boolean, data?: Plate} | null>(null);
  const [isAfterSearch, setIsAfterSearch] = useState(false);
  const [sortMode, setSortMode] = useState<'newest' | 'alpha'>('newest');
  
  // Modal States
  const [isEditing, setIsEditing] = useState(false);
  const [isBulkAdding, setIsBulkAdding] = useState(false);
  const [currentPlate, setCurrentPlate] = useState<Plate | null>(null);
  
  // Bulk Import State
  const [bulkText, setBulkText] = useState('');
  
  const [flash, setFlash] = useState('');

  // Persist data
  const STORAGE_KEY = 'plateguard_db_v3'; 

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPlates(JSON.parse(saved));
    } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plates));
  }, [plates]);

  // --- Sound Logic ---
  const playSound = (type: 'success' | 'error') => {
    if (!window.AudioContext && !(window as any).webkitAudioContext) return;
    const context = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    if (type === 'success') {
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(context.destination);
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(700, context.currentTime);
      gainNode.gain.setValueAtTime(0, context.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.5, context.currentTime + 0.01);
      gainNode.gain.linearRampToValueAtTime(0, context.currentTime + 0.15);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.15);
    } else if (type === 'error') {
      const oscillator1 = context.createOscillator();
      const gainNode1 = context.createGain();
      oscillator1.connect(gainNode1);
      gainNode1.connect(context.destination);
      oscillator1.type = 'sawtooth';
      oscillator1.frequency.setValueAtTime(150, context.currentTime);
      gainNode1.gain.setValueAtTime(0, context.currentTime);
      gainNode1.gain.linearRampToValueAtTime(0.4, context.currentTime + 0.01);
      gainNode1.gain.linearRampToValueAtTime(0, context.currentTime + 0.35);
      oscillator1.start();
      oscillator1.stop(context.currentTime + 0.35);
    }
  };

  // --- Keypad Logic ---
  const handleKeypadPress = (key: string) => {
    if (key !== 'search') {
      setSearchResult(null);
    }

    if (key === 'clear') {
      setInput('');
      setIsAfterSearch(false);
    } else if (key === 'back') {
      setInput(prev => prev.slice(0, -1));
      setIsAfterSearch(false);
    } else if (key === 'search') {
      performSearch();
    } else {
      if (isAfterSearch) {
         setInput(key);
         setIsAfterSearch(false);
      } else {
         if (input.length < 8) {
            setInput(prev => prev + key);
         }
      }
    }
  };

  const performSearch = (overrideInput?: string) => {
    const term = overrideInput !== undefined ? overrideInput : input;
    if (!term) return;
    
    // Normalize logic for searching
    const found = plates.find(p => p.number.toLowerCase() === term.toLowerCase());
    
    if (found) {
      setSearchResult({ found: true, data: found });
      setFlash('success');
      playSound('success');
    } else {
      setSearchResult({ found: false });
      setFlash('error');
      playSound('error');
    }
    setIsAfterSearch(true);
    setTimeout(() => setFlash(''), 300);
  };

  // --- Admin Logic ---
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this plate?')) {
      setPlates(plates.filter(p => p.id !== id));
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newNumber = (formData.get('number') as string).trim();
    
    // Duplicate check
    const duplicate = plates.find(p => p.number.toLowerCase() === newNumber.toLowerCase() && p.id !== currentPlate?.id);
    if (duplicate) {
      alert(`Plate number "${newNumber}" already exists in the database.`);
      return;
    }

    const newPlate: Plate = {
      id: currentPlate ? currentPlate.id : Date.now().toString(),
      number: newNumber,
      owner: (formData.get('owner') as string) || 'Unknown',
      model: (formData.get('model') as string) || 'Unknown',
      status: formData.get('status') as string,
      notes: formData.get('notes') as string,
    };

    if (currentPlate) {
      setPlates(plates.map(p => p.id === currentPlate.id ? newPlate : p));
    } else {
      setPlates([...plates, newPlate]);
    }
    setIsEditing(false);
    setCurrentPlate(null);
  };

  const handleBulkAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!bulkText) return;

    const lines = bulkText.split('\n');
    let skippedCount = 0;
    const newEntries: Plate[] = [];

    lines
      .map(line => line.trim())
      .filter(line => line.length > 0)
      .forEach((line, idx) => {
        const parts = line.split(',');
        const num = parts[0]?.trim() || '';
        
        if (num.length > 0) {
           // Check if exists in existing plates OR in the new batch being processed
           const existsInDb = plates.some(p => p.number.toLowerCase() === num.toLowerCase());
           const existsInBatch = newEntries.some(p => p.number.toLowerCase() === num.toLowerCase());

           if (!existsInDb && !existsInBatch) {
             newEntries.push({
                id: `${Date.now()}-${idx}`,
                number: num,
                owner: parts[1]?.trim() || 'Imported User',
                model: parts[2]?.trim() || 'Unknown Vehicle',
                status: 'guest',
                notes: 'Imported via Bulk Add'
             });
           } else {
             skippedCount++;
           }
        }
      });

    if (newEntries.length > 0) {
      setPlates([...plates, ...newEntries]);
      if (skippedCount > 0) {
        alert(`Imported ${newEntries.length} plates. Skipped ${skippedCount} duplicates.`);
      }
      setIsBulkAdding(false);
      setBulkText('');
    } else {
      alert('No valid new plates found (all duplicates or empty).');
    }
  };

  const handleClipboardPaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setBulkText(prev => prev + (prev ? '\n' : '') + text);
    } catch (err) {
      console.error('Failed to read clipboard', err);
      try {
        const textarea = document.getElementById('bulkTextarea');
        textarea?.focus();
        document.execCommand('paste');
      } catch (e) {
        console.warn('Browser blocked automatic paste.');
      }
    }
  };

  const insertDemoData = () => {
    const demo = "5566, Alice Wonderland, Tesla Model Y\n7788, Bob Builder, Ford F150\n9900, Charlie Brown, Mini Cooper";
    setBulkText(prev => prev + (prev ? '\n' : '') + demo);
  };

  const getSortedPlates = () => {
    const sorted = [...plates];
    if (sortMode === 'alpha') {
      sorted.sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true, sensitivity: 'base' }));
    } else {
      // For "Last Added", we essentially want the array reversed because new items are appended
      sorted.reverse();
    }
    return sorted;
  };

  return (
    <div className="h-screen bg-white text-black font-sans selection:bg-gray-200 flex flex-col overflow-hidden">
      
      {/* --- Navigation Bar --- */}
      <nav className="shrink-0 w-full bg-white border-b-2 border-black z-50">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <ShieldCheck size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-black">PlateGuard</span>
          </div>
          <button 
            onClick={() => setView(view === 'checker' ? 'admin' : 'checker')}
            className={`p-2 rounded-full transition-all border-2 ${view === 'admin' ? 'bg-black text-white border-black' : 'bg-white text-black border-black hover:bg-gray-100'}`}
          >
            {view === 'checker' ? <Database size={20} /> : <Search size={20} />}
          </button>
        </div>
      </nav>

      {/* --- Main Content Area --- */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 flex flex-col overflow-hidden min-h-0">
        
        {view === 'checker' ? (
          /* --- Checker View --- */
          <div className="flex-1 flex flex-col py-2 gap-2 justify-center">
            
            {/* Display Screen (Flexible Height) */}
            <div className={`
                flex-1 w-full bg-white border-2 border-black rounded-2xl 
                flex flex-col justify-center items-center relative overflow-hidden transition-all duration-300
                min-h-[140px]
                ${flash === 'success' ? 'bg-green-500 border-green-600' : ''}
                ${flash === 'error' ? 'bg-red-500 border-red-600' : ''}
            `}>
                <div className={`w-full px-4 flex flex-col items-center justify-center z-10 ${flash === 'success' || flash === 'error' ? 'text-white' : 'text-black'}`}>
                    <span className={`text-xs font-bold uppercase tracking-wider mb-1 ${(flash === 'success' || flash === 'error') ? 'text-white/80' : 'text-gray-400'}`}>License Plate</span>
                    
                    {input ? (
                        <span className="text-5xl font-mono font-bold tracking-widest leading-tight text-center break-all">{input}</span>
                    ) : (
                        <span className="text-5xl font-mono font-bold tracking-widest opacity-20 select-none">----</span>
                    )}

                    {/* Result Overlay */}
                    {searchResult && (
                        <div className="mt-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
                            {searchResult.found ? (
                                <div className={`flex flex-col items-center px-4 py-2 rounded-xl ${STATUS_CONFIG[searchResult.data!.status].color} border-2`}>
                                    <div className="flex items-center gap-2 mb-1">
                                      {React.createElement(STATUS_CONFIG[searchResult.data!.status].icon, { size: 20 })}
                                      <span className="font-bold text-xs uppercase tracking-wide">
                                          {STATUS_CONFIG[searchResult.data!.status].label}
                                      </span>
                                    </div>
                                    <h3 className="text-lg font-bold leading-tight text-center">{searchResult.data!.owner}</h3>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center text-black">
                                    <div className="px-4 py-2 bg-red-100 border-2 border-red-500 text-red-800 rounded-xl flex items-center gap-2">
                                        <X size={20} />
                                        <h3 className="text-lg font-bold">ACCESS DENIED</h3>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Background Pattern for styling */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            </div>

            {/* Keypad & Action (Fixed Height) */}
            <div className="shrink-0 pb-1">
                <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <KeypadButton key={num} onClick={() => handleKeypadPress(num.toString())}>
                            {num}
                        </KeypadButton>
                    ))}
                    <KeypadButton onClick={() => handleKeypadPress('clear')} variant="secondary" className="text-black">
                        C
                    </KeypadButton>
                    <KeypadButton onClick={() => handleKeypadPress('0')}>
                        0
                    </KeypadButton>
                    <KeypadButton onClick={() => handleKeypadPress('back')} variant="secondary">
                        <Delete size={20} />
                    </KeypadButton>
                </div>

                <button 
                    onClick={() => handleKeypadPress('search')}
                    className="mt-2 w-full h-14 bg-black hover:bg-gray-900 active:scale-[0.98] rounded-xl flex items-center justify-center gap-2 transition-all font-bold text-lg text-white"
                >
                    <Search size={20} />
                    CHECK PLATE
                </button>
            </div>

          </div>
        ) : (
          /* --- Admin View --- */
          <div className="flex-1 flex flex-col py-6 animate-in slide-in-from-right-8 duration-300 min-h-0">
            <div className="flex flex-col gap-4 mb-4 shrink-0">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-black">Database ({plates.length})</h2>
                <div className="flex gap-2">
                    <button 
                    onClick={() => setSortMode(sortMode === 'newest' ? 'alpha' : 'newest')}
                    className="flex items-center gap-2 bg-white border border-gray-300 hover:bg-gray-50 px-3 py-1.5 rounded-xl text-sm font-bold transition-colors text-black"
                    >
                    {sortMode === 'newest' ? <Clock size={16} /> : <ArrowDownAZ size={16} />}
                    {sortMode === 'newest' ? 'Last Added' : 'Ordered'}
                    </button>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setIsBulkAdding(true)}
                  className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-black hover:bg-gray-100 px-3 py-2 rounded-xl text-sm font-bold transition-colors text-black"
                >
                  <Upload size={16} />
                  Import
                </button>
                <button 
                  onClick={() => { setCurrentPlate(null); setIsEditing(true); }}
                  className="flex-1 flex items-center justify-center gap-2 bg-black hover:bg-gray-800 px-3 py-2 rounded-xl text-sm font-bold transition-colors text-white"
                >
                  <Plus size={16} />
                  Add New
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto -mx-4 px-4 pb-2">
              <div className="space-y-3">
                {plates.length === 0 ? (
                  <div className="text-center py-20 text-gray-400">
                    <Database size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Database is empty.</p>
                  </div>
                ) : (
                  getSortedPlates().map((plate) => (
                    <div key={plate.id} className="group bg-white border border-black rounded-xl p-3 flex items-center justify-between transition-all hover:shadow-md shadow-sm">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-base font-bold shrink-0 border border-black/10 ${STATUS_CONFIG[plate.status].color}`}>
                          {plate.number.slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-mono font-bold text-base text-black truncate">{plate.number}</h4>
                          <p className="text-xs text-gray-500 truncate">{plate.owner}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`hidden sm:inline-block px-2 py-0.5 rounded-md text-xs uppercase font-bold tracking-wider border-2 ${STATUS_CONFIG[plate.status].color}`}>
                          {plate.status}
                        </span>
                        <div className="flex gap-1">
                          <button 
                            onClick={() => { setCurrentPlate(plate); setIsEditing(true); }}
                            className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button 
                            onClick={() => handleDelete(plate.id)}
                            className="p-1.5 text-gray-400 hover:text-black hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* --- Modals (Edit & Bulk Add) --- */}
      {isEditing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsEditing(false)} />
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 overflow-hidden border-2 border-black">
            <div className="p-5 border-b-2 border-black flex items-center justify-between">
              <h3 className="text-lg font-bold text-black">{currentPlate ? 'Edit Plate' : 'New Entry'}</h3>
              <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-black">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Plate Number</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <span className="font-mono text-xs">#</span>
                  </div>
                  <input name="number" defaultValue={currentPlate?.number} required autoFocus placeholder="e.g. 8055" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-8 pr-4 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black font-mono text-lg transition-all" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Owner</label>
                  <input name="owner" defaultValue={currentPlate?.owner} placeholder="Name" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Model</label>
                  <input name="model" defaultValue={currentPlate?.model} placeholder="Vehicle" className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Status</label>
                <select name="status" defaultValue={currentPlate?.status || 'guest'} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 text-black focus:outline-none focus:ring-2 focus:ring-black appearance-none transition-all">
                  {Object.entries(STATUS_CONFIG).map(([key, config]) => (
                    <option key={key} value={key}>{config.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Notes</label>
                <textarea name="notes" defaultValue={currentPlate?.notes} rows={2} placeholder="Additional details..." className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black resize-none transition-all" />
              </div>
              <button type="submit" className="w-full py-2.5 bg-black hover:bg-gray-800 text-white rounded-xl font-bold transition-colors mt-2">Save Entry</button>
            </form>
          </div>
        </div>
      )}

      {isBulkAdding && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsBulkAdding(false)} />
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative z-10 animate-in zoom-in-95 duration-200 overflow-hidden border-2 border-black">
             <div className="p-5 border-b-2 border-black flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-black" />
                <h3 className="text-lg font-bold text-black">Bulk Import</h3>
              </div>
              <button onClick={() => setIsBulkAdding(false)} className="text-gray-400 hover:text-black">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleBulkAdd} className="p-5">
              <div className="flex gap-2 mb-3">
                <button type="button" onClick={handleClipboardPaste} className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 hover:bg-gray-200 text-black rounded-lg text-sm font-bold transition-colors">
                  <Clipboard size={14} /> Paste
                </button>
                <button type="button" onClick={insertDemoData} className="flex-1 flex items-center justify-center gap-2 py-2 bg-gray-100 hover:bg-gray-200 text-black rounded-lg text-sm font-bold transition-colors">
                  <FileInput size={14} /> Demo Data
                </button>
              </div>
              <div className="relative mb-4">
                <textarea id="bulkTextarea" name="bulkText" value={bulkText} onChange={(e) => setBulkText(e.target.value)} rows={7} placeholder={`8055, John Doe, Toyota\n911, Emergency\n1234`} className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black font-mono text-sm resize-none" autoFocus />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setIsBulkAdding(false)} className="flex-1 py-2.5 bg-white border-2 border-black hover:bg-gray-50 text-black rounded-xl font-bold transition-colors">Cancel</button>
                <button type="submit" className="flex-1 py-2.5 bg-black hover:bg-gray-800 text-white rounded-xl font-bold transition-colors">Import All</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}