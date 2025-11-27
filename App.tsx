import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import DiseaseReview from './components/DiseaseReview';
import PharmaGuide from './components/PharmaGuide';
import PrescriptionMaker from './components/PrescriptionMaker';
import Calculators from './components/Calculators';
import AiAssistant from './components/AiAssistant';
import PatientRecords from './components/PatientRecords';
import StudentGuide from './components/StudentGuide';
import MedicalIndex from './components/MedicalIndex';
import SymptomChecker from './components/SymptomChecker';
import Dashboard from './components/Dashboard';
import BackupRestore from './components/BackupRestore';
import { Menu } from 'lucide-react';
import { PrescriptionItem, Disease } from './types';
import { diseases as staticDiseases } from './data/medicalData';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Navigation State
  const [targetId, setTargetId] = useState<string | undefined>(undefined);

  // Disease State (Static + Custom)
  const [allDiseases, setAllDiseases] = useState<Disease[]>(staticDiseases);

  // --- CUSTOM PROTOCOLS LOADING ---
  useEffect(() => {
    const saved = localStorage.getItem('custom_protocols');
    if (saved) {
      try {
        const customs = JSON.parse(saved);
        if (Array.isArray(customs)) {
            setAllDiseases([...staticDiseases, ...customs]);
        }
      } catch (e) {
        console.error("Failed to load custom protocols", e);
      }
    }
  }, []);

  const handleAddCustomProtocol = (newProtocol: Disease) => {
    const saved = localStorage.getItem('custom_protocols');
    let customs: Disease[] = [];
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            if(Array.isArray(parsed)) customs = parsed;
        } catch(e) { console.error(e); }
    }
    customs.push(newProtocol);
    localStorage.setItem('custom_protocols', JSON.stringify(customs));
    setAllDiseases([...staticDiseases, ...customs]);
  };

  // --- NAVIGATION HANDLER (Simple State) ---
  const handleNavigation = (tab: string, id?: string) => {
      setActiveTab(tab);
      setTargetId(id);
      setIsSidebarOpen(false);
      window.scrollTo(0, 0);
  };

  // Global Prescription Draft State
  const [draftRx, setDraftRx] = useState<{
    patient: { name: string; age: string; sex: string; bp: string };
    diagnosis: string;
    chiefComplaint: string;
    history: string;
    investigations: string;
    medications: PrescriptionItem[];
  }>({
    patient: { name: '', age: '', sex: 'Male', bp: '' },
    diagnosis: '',
    chiefComplaint: '',
    history: '',
    investigations: '',
    medications: []
  });

  const addToDraft = (med: PrescriptionItem, diagnosis?: string) => {
    setDraftRx(prev => ({
      ...prev,
      diagnosis: diagnosis ? diagnosis : prev.diagnosis,
      medications: [...prev.medications, med]
    }));
  };

  const removeFromDraft = (med: PrescriptionItem) => {
    setDraftRx(prev => ({
      ...prev,
      medications: prev.medications.filter(m => {
         const mName = m.drugName.toLowerCase();
         const checkName = med.drugName.toLowerCase();
         // Remove if fuzzy match is true (consistent with isDrugAdded logic)
         return !(mName.includes(checkName) || checkName.includes(mName));
      })
    }));
  };

  const loadPrescription = (rx: any) => {
    if (!rx) return;
    
    // Robust mapping for medications
    // Ensure we create new objects to trigger re-renders
    const mappedMedications = (Array.isArray(rx.medications) ? rx.medications : []).map((m: any) => ({
        drugName: m.drugName || m.name || m.genericName || 'Unknown Drug',
        dosage: m.dosage || '',
        frequency: m.frequency || '',
        duration: m.duration || '',
        notes: m.notes || ''
    }));

    setDraftRx({
        patient: { 
            name: rx.patientName || rx.name || '', 
            age: rx.age || '', 
            sex: rx.sex || 'Male', 
            bp: rx.bp || '' 
        },
        diagnosis: rx.diagnosis || '',
        chiefComplaint: rx.chiefComplaint || '',
        history: rx.history || '',
        investigations: rx.investigations || '',
        medications: mappedMedications
    });

    // Navigate to Rx Maker
    handleNavigation('prescription');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigation} onLoadRx={loadPrescription} diseases={allDiseases} />;
      case 'disease': 
        return <DiseaseReview addToDraft={addToDraft} removeFromDraft={removeFromDraft} goToRx={() => handleNavigation('prescription')} initialDiseaseId={targetId} currentMeds={draftRx.medications} diseases={allDiseases} onAddProtocol={handleAddCustomProtocol} />;
      case 'pharma': 
        return <PharmaGuide addToDraft={addToDraft} removeFromDraft={removeFromDraft} goToRx={() => handleNavigation('prescription')} initialDrugId={targetId} currentMeds={draftRx.medications} />;
      case 'prescription': 
        return <PrescriptionMaker draftData={draftRx} setDraftData={setDraftRx} diseases={allDiseases} />;
      case 'symptom_checker':
        return <SymptomChecker 
                  diseases={allDiseases}
                  onPrescribe={(data) => {
                      setDraftRx(prev => ({
                          ...prev,
                          patient: { ...prev.patient, age: data.age, sex: data.sex },
                          history: data.history,
                          diagnosis: data.diagnosis,
                          medications: data.medications
                      }));
                      handleNavigation('prescription');
                  }} 
               />;
      case 'calculators': 
        return <Calculators />;
      case 'ai': 
        return <AiAssistant />;
      case 'records': 
        return <PatientRecords onLoadRx={loadPrescription} />;
      case 'student': 
        return <StudentGuide />;
      case 'index':
        return <MedicalIndex onNavigate={handleNavigation} diseases={allDiseases} />;
      case 'backup':
        return <BackupRestore />;
      default: 
        return <Dashboard onNavigate={handleNavigation} onLoadRx={loadPrescription} diseases={allDiseases} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => handleNavigation(tab)} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <main className="flex-1 md:ml-64 h-screen flex flex-col relative">
        {/* Floating Mobile Menu Button */}
        {!isSidebarOpen && (
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="md:hidden fixed bottom-6 right-6 z-50 bg-slate-800 text-white p-4 rounded-full shadow-lg hover:bg-slate-700 hover:scale-105 transition-all no-print"
            aria-label="Open Menu"
          >
            <Menu size={24} />
          </button>
        )}

        <div className="flex-1 p-4 md:p-8 overflow-hidden">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;