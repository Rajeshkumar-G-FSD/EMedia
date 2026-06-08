import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Trash2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Inquiry } from '../types';

interface BookingFormProps {
  selectedCategory: string;
}

export default function BookingForm({ selectedCategory }: BookingFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    eventType: '',
    anticipatedDate: '',
    details: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiries, setSubmittedInquiries] = useState<Inquiry[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [recentSubmission, setRecentSubmission] = useState<Inquiry | null>(null);

  // Sync category pre-selection from Bento Grid
  useEffect(() => {
    if (selectedCategory) {
      setFormData((prev) => ({ ...prev, eventType: selectedCategory }));
    }
  }, [selectedCategory]);

  // Load past consultations from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('aura_events_consultations');
      if (saved) {
        setSubmittedInquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load inquiries from storage', e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear key item error immediately
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) nextErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) nextErrors.lastName = 'Last name is required';
    if (!formData.eventType) nextErrors.eventType = 'Please select an event design theme';
    if (!formData.anticipatedDate.trim()) {
      nextErrors.anticipatedDate = 'Please state an anticipated date';
    } else if (!/^\d{2}\/\d{4}$/.test(formData.anticipatedDate.trim())) {
      nextErrors.anticipatedDate = 'Format must be exact MM/YYYY (e.g. 10/2026)';
    }
    if (!formData.details.trim()) nextErrors.details = 'Details regarding your vision are essential';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate luxury API call with timeout
    setTimeout(() => {
      const newInquiry: Inquiry = {
        id: 'AURA-' + Math.floor(1000 + Math.random() * 9000),
        firstName: formData.firstName,
        lastName: formData.lastName,
        eventType: formData.eventType,
        anticipatedDate: formData.anticipatedDate,
        details: formData.details,
        timestamp: new Date().toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        status: 'Pending',
      };

      const updated = [newInquiry, ...submittedInquiries];
      setSubmittedInquiries(updated);
      localStorage.setItem('aura_events_consultations', JSON.stringify(updated));

      setRecentSubmission(newInquiry);
      setShowSuccess(true);
      setIsSubmitting(false);

      // Clear layout inputs
      setFormData({
        firstName: '',
        lastName: '',
        eventType: '',
        anticipatedDate: '',
        details: '',
      });
    }, 1200);
  };

  const handleDeleteInquiry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = submittedInquiries.filter((item) => item.id !== id);
    setSubmittedInquiries(updated);
    localStorage.setItem('aura_events_consultations', JSON.stringify(updated));
    if (recentSubmission?.id === id) {
      setRecentSubmission(null);
    }
  };

  const eventLabelMap: Record<string, string> = {
    wedding: 'Fairytale Wedding',
    corporate: 'Corporate Gala',
    balloon: 'Bespoke Balloon Installation',
    milestone: 'Milestone Celebration',
  };

  return (
    <section id="booking" className="py-24 bg-[#F4FEFF] relative select-text">
      {/* Glow highlight orb behind form */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#6FA9FF]/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 select-none">
          <Calendar className="w-8 h-8 text-[#0E2F76] mx-auto mb-4 opacity-90" />
          <h2 className="font-display font-semibold text-3xl md:text-[40px] text-[#0E2F76] mb-4">
            Begin Your Narrative
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#4A5568]">
            Reserve a private consultation to discuss your vision.
          </p>
        </div>

        {/* Floating Success Indicator / Form block */}
        <div className="bg-white/45 glass-card p-8 md:p-12 rounded-xl shadow-lg border border-[#0E2F76]/10 relative overflow-hidden transition-all duration-300">
          
          <AnimatePresence mode="wait">
            {!showSuccess ? (
              <motion.form
                key="booking-form-item"
                onSubmit={handleSubmit}
                className="space-y-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Name fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* First Name */}
                  <div className="relative group">
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder=" "
                      autoComplete="off"
                      className="w-full bg-transparent border-0 royal-border-bottom text-[#4A5568] font-sans text-sm px-0 py-3 focus:outline-none focus:ring-0 input-royal-focus transition-all peer"
                    />
                    <label
                      htmlFor="firstName"
                      className={`absolute left-0 -top-3.5 text-[#4A5568]/70 text-xs font-accent font-bold tracking-wider transition-all cursor-text
                        peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4A5568]/50 peer-placeholder-shown:top-3
                        peer-focus:-top-3.5 peer-focus:text-[#0E2F76] peer-focus:text-xs`}
                    >
                      FIRST NAME
                    </label>
                    {errors.firstName && (
                      <span className="text-[10px] text-red-500 font-medium absolute -bottom-4.5 left-0">
                        {errors.firstName}
                      </span>
                    )}
                  </div>

                  {/* Last Name */}
                  <div className="relative group">
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder=" "
                      autoComplete="off"
                      className="w-full bg-transparent border-0 royal-border-bottom text-[#4A5568] font-sans text-sm px-0 py-3 focus:outline-none focus:ring-0 input-royal-focus transition-all peer"
                    />
                    <label
                      htmlFor="lastName"
                      className={`absolute left-0 -top-3.5 text-[#4A5568]/70 text-xs font-accent font-bold tracking-wider transition-all cursor-text
                        peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4A5568]/50 peer-placeholder-shown:top-3
                        peer-focus:-top-3.5 peer-focus:text-[#0E2F76] peer-focus:text-xs`}
                    >
                      LAST NAME
                    </label>
                    {errors.lastName && (
                      <span className="text-[10px] text-red-500 font-medium absolute -bottom-4.5 left-0">
                        {errors.lastName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Event Type Select */}
                <div className="relative pt-2">
                  <select
                    id="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full bg-transparent border-0 royal-border-bottom text-[#4A5568] font-sans text-sm px-0 py-3 focus:outline-none focus:ring-0 input-royal-focus transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled className="bg-white text-[#4A5568]/50">
                      SELECT EVENT TYPE
                    </option>
                    <option value="wedding" className="bg-white text-[#4A5568]">
                      Wedding
                    </option>
                    <option value="corporate" className="bg-white text-[#4A5568]">
                      Corporate Gala
                    </option>
                    <option value="balloon" className="bg-white text-[#4A5568]">
                      Bespoke Balloon Installation
                    </option>
                    <option value="milestone" className="bg-white text-[#4A5568]">
                      Milestone Celebration
                    </option>
                  </select>
                  <div className="absolute right-0 top-6 pointer-events-none text-[#0E2F76]">
                    <span className="text-xs uppercase font-accent font-black">↓</span>
                  </div>
                  {errors.eventType && (
                    <span className="text-[10px] text-red-500 font-medium absolute -bottom-2 left-0">
                      {errors.eventType}
                    </span>
                  )}
                </div>

                {/* Event Date Custom Input */}
                <div className="relative pt-2 group">
                  <input
                    type="text"
                    id="anticipatedDate"
                    value={formData.anticipatedDate}
                    onChange={handleChange}
                    placeholder=" "
                    autoComplete="off"
                    className="w-full bg-transparent border-0 royal-border-bottom text-[#4A5568] font-sans text-sm px-0 py-3 focus:outline-none focus:ring-0 input-royal-focus transition-all peer"
                  />
                  <label
                    htmlFor="anticipatedDate"
                    className={`absolute left-0 -top-3.5 text-[#4A5568]/70 text-xs font-accent font-bold tracking-wider transition-all cursor-text
                      peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4A5568]/50 peer-placeholder-shown:top-3
                      peer-focus:-top-3.5 peer-focus:text-[#0E2F76] peer-focus:text-xs`}
                  >
                    ANTICIPATED DATE (MM/YYYY)
                  </label>
                  {errors.anticipatedDate && (
                    <span className="text-[10px] text-red-500 font-medium absolute -bottom-4.5 left-0">
                      {errors.anticipatedDate}
                    </span>
                  )}
                </div>

                {/* Event Details Text Area */}
                <div className="relative pt-2 group">
                  <textarea
                    id="details"
                    value={formData.details}
                    onChange={handleChange}
                    placeholder=" "
                    rows={4}
                    className="w-full bg-transparent border-0 royal-border-bottom text-[#4A5568] font-sans text-sm px-0 py-3 focus:outline-none focus:ring-0 input-royal-focus transition-all peer resize-none"
                  />
                  <label
                    htmlFor="details"
                    className={`absolute left-0 -top-3.5 text-[#4A5568]/70 text-xs font-accent font-bold tracking-wider transition-all cursor-text
                      peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#4A5568]/50 peer-placeholder-shown:top-10
                      peer-focus:-top-3.5 peer-focus:text-[#0E2F76] peer-focus:text-xs`}
                  >
                    BRIEF DETAILS OF YOUR VISION
                  </label>
                  {errors.details && (
                    <span className="text-[10px] text-red-500 font-medium absolute -bottom-4.5 left-0">
                      {errors.details}
                    </span>
                  )}
                </div>

                {/* Submission CTA button */}
                <div className="pt-6 text-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center px-10 py-4 bg-[#0E2F76] hover:bg-[#6FA9FF] text-white text-xs font-accent font-bold uppercase tracking-widest rounded transition-all duration-300 w-full sm:w-auto shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                    id="booking-submit-button"
                  >
                    {isSubmitting ? 'TRANSMITTING INQUIRY...' : 'REQUEST CONSULTATION'}
                  </button>
                </div>
              </motion.form>
            ) : (
              /* Success Board rendering */
              <motion.div
                key="success-form-board"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-6"
              >
                <CheckCircle className="w-16 h-16 text-[#0E2F76] mx-auto mb-6" />
                <h3 className="font-display font-bold text-2xl text-[#0E2F76] mb-3">Narrative Initiated</h3>
                <p className="font-sans text-xs sm:text-sm text-[#4A5568] max-w-md mx-auto mb-8 leading-relaxed">
                  Thank you, <span className="font-bold text-[#0E2F76]">{recentSubmission?.firstName}</span>. Your bespoke consultation file <span className="font-mono bg-[#EBF5F6] px-2 py-0.5 rounded text-[#0E2F76] font-bold">{recentSubmission?.id}</span> has been securely entered. Our lead designer will review your vision checklist shortly.
                </p>

                {recentSubmission && (
                  <div className="glass-card bg-[#EBF5F6]/40 p-6 rounded-lg text-left max-w-md mx-auto mb-8 text-xs space-y-2.5 border border-[#0E2F76]/10 shadow-inner">
                    <div className="flex justify-between">
                      <span className="font-accent font-bold text-[9px] text-[#4A5568]/70">DESIGN SECTOR</span>
                      <span className="font-bold text-[#0E2F76]">{eventLabelMap[recentSubmission.eventType]}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-accent font-bold text-[9px] text-[#4A5568]/70">SCHEDULE ESTIMATE</span>
                      <span>{recentSubmission.anticipatedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-accent font-bold text-[9px] text-[#4A5568]/70">ENTRANCE RECORD</span>
                      <span>{recentSubmission.timestamp}</span>
                    </div>
                    <div className="border-t border-[#0E2F76]/5 pt-2 mt-2">
                      <p className="font-accent font-bold text-[9px] text-[#4A5568]/70 mb-1">VISION PROFILE:</p>
                      <p className="italic text-[#4A5568] leading-normal line-clamp-3 bg-white/20 p-2 rounded">{recentSubmission.details}</p>
                    </div>
                  </div>
                )}

                <div className="space-x-4">
                  <button
                    onClick={() => setShowSuccess(false)}
                    className="inline-flex items-center justify-center px-6 py-3 border border-[#0E2F76]/20 hover:bg-[#0E2F76]/5 text-[#0E2F76] text-xs font-accent font-bold uppercase tracking-wider rounded transition-all cursor-pointer"
                  >
                    Submit Another Option
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Existing Consultation Tracker Board */}
        {submittedInquiries.length > 0 && (
          <div className="mt-12 bg-white/25 rounded-xl border border-[#0E2F76]/5 p-6 shadow-sm overflow-hidden animate-fade-in-up">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#0E2F76]/10">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0E2F76]" />
                <h4 className="font-accent font-bold text-[10px] tracking-widest text-[#00144a] uppercase">My Consultation Inquiries ({submittedInquiries.length})</h4>
              </div>
              <span className="text-[10px] text-zinc-500 font-sans italic">Track state offline</span>
            </div>

            <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
              {submittedInquiries.map((inq) => (
                <div key={inq.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-lg bg-white/50 border border-[#0E2F76]/5 hover:bg-white/80 transition-colors">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[11px] font-bold text-[#0E2F76] bg-zinc-200/50 px-1.5 py-0.5 rounded">{inq.id}</span>
                      <span className="font-sans font-bold text-xs text-[#0a152e]">{inq.firstName} {inq.lastName}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[10px] text-zinc-600">
                      <span>• {eventLabelMap[inq.eventType]}</span>
                      <span>• Est: {inq.anticipatedDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <span className="px-2 py-0.5 rounded text-[9px] font-accent uppercase tracking-wider font-bold bg-[#EBF5F6] text-[#0E2F76]">
                      {inq.status}
                    </span>
                    <button
                      onClick={(e) => handleDeleteInquiry(inq.id, e)}
                      className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors cursor-pointer"
                      title="Withdraw consultation entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
