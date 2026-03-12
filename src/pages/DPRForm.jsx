import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PROJECTS, WEATHER_OPTIONS } from '../constants';
import { validateDPR } from '../utils/validation';
import PageWrapper from '../components/layout/PageWrapper';
import { 
  ArrowLeft, 
  Upload, 
  X, 
  CheckCircle2, 
  ImagePlus,
  Loader2,
  CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';

const DPRForm = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    projectId: searchParams.get('projectId') || '',
    date: new Date().toISOString().split('T')[0],
    weather: '',
    workDescription: '',
    workerCount: '',
    photos: []
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (formData.photos.length + files.length > 3) {
      toast.error('Maximum 3 images allowed', { className: 'font-body text-[12px] bg-bg-secondary text-text-primary border border-border rounded-none' });
      return;
    }

    const compressImage = (file) => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (event) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 800;
            const MAX_HEIGHT = 800;
            let width = img.width;
            let height = img.height;

            if (width > height) {
              if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
              }
            } else {
              if (height > MAX_HEIGHT) {
                width *= MAX_HEIGHT / height;
                height = MAX_HEIGHT;
              }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            resolve(canvas.toDataURL('image/jpeg', 0.7));
          };
          img.src = event.target.result;
        };
        reader.readAsDataURL(file);
      });
    };

    const newPhotos = await Promise.all(
      files.map(async (file) => {
        const base64Str = await compressImage(file);
        return { file, preview: base64Str };
      })
    );

    setFormData(prev => ({ ...prev, photos: [...prev.photos, ...newPhotos] }));
  };

  const removePhoto = (index) => {
    setFormData(prev => {
      const updatedPhotos = [...prev.photos];
      updatedPhotos.splice(index, 1);
      return { ...prev, photos: updatedPhotos };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateDPR(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Save report to session history
    try {
      const currentReports = JSON.parse(sessionStorage.getItem('reports') || '[]');
      const newReport = {
        id: Date.now(),
        ...formData,
        timestamp: new Date().toISOString(),
        photos: formData.photos.map(p => p.preview)
      };
      sessionStorage.setItem('reports', JSON.stringify([newReport, ...currentReports]));
    } catch (e) {
      console.error("Failed to save report to session", e);
    }
    
    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-sm w-full bg-bg-elevated border-l-[3px] border-success border-y border-r border-border p-4 flex items-start gap-4 shadow-2xl`}>
        <CheckCircle className="text-success mt-0.5" size={18} />
        <div>
          <p className="font-body font-medium text-[14px] text-text-primary">Report Submitted</p>
          <p className="font-data text-[11px] text-text-secondary mt-1 tracking-widest leading-none">
            {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </p>
        </div>
      </div>
    ), { position: 'bottom-right' });
    
    setIsSubmitting(false);
    navigate('/projects');
  };

  const selectedProject = PROJECTS.find(p => p.id === parseInt(formData.projectId));

  const checklist = [
    { label: 'Project selected', completed: !!formData.projectId },
    { label: 'Date set', completed: !!formData.date },
    { label: 'Weather condition', completed: !!formData.weather },
    { label: 'Work description (min. 20 chars)', completed: formData.workDescription.length >= 20 },
    { label: 'Worker count', completed: !!formData.workerCount && formData.workerCount > 0 },
    { label: 'At least 1 photo', completed: formData.photos.length > 0 },
  ];

  return (
    <PageWrapper className="pt-[80px] md:pt-[100px] flex flex-col items-start px-0 max-w-none">
      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full flex flex-col">
        {/* Header Section */}
        <div className="mb-8 md:mb-12">
          <button 
            onClick={() => navigate('/projects')}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors font-body text-[11px] md:text-[12px] mb-4"
          >
            <ArrowLeft size={14} /> Projects / {selectedProject ? selectedProject.name : 'Select Project'}
          </button>
          <h1 className="text-[30px] md:text-[38px] font-display italic text-text-primary leading-none mb-2">
            Daily Progress Report
          </h1>
          <p className="font-data text-[11px] md:text-[12px] text-text-secondary">
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] border-t border-border mt-2 md:mt-6">
          {/* Left Column: Info Panel */}
          <div className="lg:border-r border-border p-6 md:p-8 lg:sticky lg:top-[100px] h-fit bg-bg-primary order-2 lg:order-1 border-t lg:border-t-0 mt-8 lg:mt-0">
            <div className="space-y-10 md:space-y-12">
              <section className="space-y-4">
                <span className="label-mono font-data text-[10px] text-text-muted uppercase tracking-widest">PROJECT CONTEXT</span>
                <div className="space-y-1">
                   <p className="text-[16px] md:text-[18px] font-body font-medium text-text-primary">
                     {selectedProject ? selectedProject.name : 'No selection'}
                   </p>
                   {selectedProject && (
                     <p className="font-data text-[10px] md:text-[11px] text-text-secondary uppercase">
                       {selectedProject.location}
                     </p>
                   )}
                </div>
                {selectedProject && (
                  <div className={`status-pill !text-[10px] w-fit text-success bg-success/10 border-success/40`}>
                    {selectedProject.status.toUpperCase()}
                  </div>
                )}
              </section>

              <section className="space-y-4">
                <span className="label-mono font-data text-[10px] text-text-muted uppercase tracking-widest">SUBMISSION CHECKLIST</span>
                <div className="space-y-3">
                  {checklist.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className={`w-4 h-4 border border-border flex items-center justify-center transition-colors duration-300 ${item.completed ? 'border-accent bg-accent/10' : ''}`}>
                         {item.completed && <CheckCircle2 size={10} className="text-accent" />}
                      </div>
                      <span className={`font-body text-[11px] md:text-[12px] ${item.completed ? 'text-text-primary' : 'text-text-muted'}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="p-4 md:p-10 order-1 lg:order-2">
            <form onSubmit={handleSubmit} className="space-y-12">
              <section className="space-y-8">
                <div className="flex items-center gap-4">
                  <span className="font-data text-[9px] md:text-[10px] text-text-muted tracking-[0.2em] whitespace-nowrap uppercase">01 LOGISTICS</span>
                  <div className="h-px w-full bg-border-strong"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                  <div className="space-y-1">
                    <label className="label-mono text-text-secondary">SELECT PROJECT</label>
                    <select
                      name="projectId"
                      value={formData.projectId}
                      onChange={handleChange}
                      className="input-field appearance-none cursor-pointer"
                    >
                      <option value="" disabled>CHOOSE FROM REPOSITORY...</option>
                      {PROJECTS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                    </select>
                    {errors.projectId && <span className="text-error font-body text-[11px] md:text-[12px] mt-1">⚠ {errors.projectId}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="label-mono text-text-secondary">WEATHER CONDITION</label>
                    <select
                      name="weather"
                      value={formData.weather}
                      onChange={handleChange}
                      className="input-field appearance-none cursor-pointer"
                    >
                      <option value="" disabled>--- SELECT STATUS ---</option>
                      {WEATHER_OPTIONS.map(opt => <option key={opt} value={opt}>{opt.toUpperCase()}</option>)}
                    </select>
                    {errors.weather && <span className="text-error font-body text-[11px] md:text-[12px] mt-1">⚠ {errors.weather}</span>}
                  </div>

                  <div className="space-y-1">
                    <label className="label-mono text-text-secondary">OPERATIONAL DATE</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="input-field font-data"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="label-mono text-text-secondary">WORKER COUNT</label>
                    <input
                      type="number"
                      name="workerCount"
                      value={formData.workerCount}
                      onChange={handleChange}
                      placeholder="E.G. 125"
                      className="input-field font-data"
                    />
                    {errors.workerCount && <span className="text-error font-body text-[11px] md:text-[12px] mt-1">⚠ {errors.workerCount}</span>}
                  </div>
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4">
                  <span className="font-data text-[9px] md:text-[10px] text-text-muted tracking-[0.2em] whitespace-nowrap uppercase">02 FIELD OBSERVATIONS</span>
                  <div className="h-px w-full bg-border-strong"></div>
                </div>
                <div className="space-y-1 relative">
                  <label className="label-mono text-text-secondary">WORK DESCRIPTION</label>
                  <textarea
                    name="workDescription"
                    value={formData.workDescription}
                    onChange={handleChange}
                    className="input-field min-h-[120px] resize-none"
                    placeholder="Describe major work performed today..."
                  ></textarea>
                  <div className={`absolute bottom-3 right-3 font-data text-[9px] md:text-[10px] ${formData.workDescription.length >= 20 ? 'text-success' : 'text-text-muted'}`}>
                    {formData.workDescription.length} chars (min. 20)
                  </div>
                  {errors.workDescription && <span className="text-error font-body text-[11px] md:text-[12px] mt-1">⚠ {errors.workDescription}</span>}
                </div>
              </section>

              <section className="space-y-8">
                <div className="flex items-center gap-4">
                  <span className="font-data text-[9px] md:text-[10px] text-text-muted tracking-[0.2em] whitespace-nowrap uppercase">03 VISUAL EVIDENCE</span>
                  <div className="h-px w-full bg-border-strong"></div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {formData.photos.map((photo, idx) => (
                    <div key={idx} className="relative aspect-square border border-border group overflow-hidden">
                      <img src={photo.preview} alt="Site" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                      <button 
                        type="button"
                        onClick={() => removePhoto(idx)}
                        className="absolute top-2 right-2 p-1.5 bg-bg-primary/80 text-text-primary backdrop-blur-sm opacity-100 transition-opacity"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  
                  {formData.photos.length < 3 && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="aspect-square border border-dashed border-border flex flex-col items-center justify-center gap-3 hover:bg-bg-secondary hover:border-accent transition-all group"
                    >
                      <ImagePlus size={20} className="text-text-muted group-hover:text-accent transition-colors" />
                      <span className="font-data text-[8px] md:text-[9px] text-text-muted uppercase tracking-widest text-center">ATTACH<br/>PHOTO</span>
                    </button>
                  )}
                </div>

                <div className="hidden">
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    accept="image/*" 
                    multiple 
                  />
                </div>
              </section>

              <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                   <div className="hidden sm:flex flex-col">
                      <span className="font-data text-[9px] text-text-muted uppercase tracking-[0.2em]">VERSION</span>
                      <span className="font-data text-[11px] text-text-secondary">v1.4.02-B</span>
                   </div>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full md:w-auto px-10 py-4 bg-accent text-bg-primary font-body font-semibold text-[12px] md:text-[13px] uppercase tracking-widest hover:bg-white transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      ANALYZING DATA...
                    </>
                  ) : (
                    'SUBMIT FIELD REPORT'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
};

export default DPRForm;