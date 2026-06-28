import React, { useState } from 'react';
import type { FormData } from '../types/index.ts';
import { supabase } from '../lib/supabase';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '', school: '', city: '', email: '', phone: '', guardianEmail: '', guardianPhone: ''
  });
  const [showGuardian, setShowGuardian] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const { error } = await supabase
        .from('waitlist_users')
        .insert([
          {
            name: formData.name,
            school: formData.school,
            city: formData.city,
            email: formData.email,
            phone: formData.phone || null,
            guardian_email: formData.guardianEmail || null,
            guardian_phone: formData.guardianPhone || null,
          },
        ]);

      if (error) {
        if (error.code === '23505') {
          throw new Error('This email is already registered in our pioneer waitlist pipeline.');
        }
        throw error;
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Something went sideways. Please check inputs and retry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#FFDE4D] border-3 border-black p-6 shadow-[8px_8px_0px_0px_#000000] relative">
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 bg-white border-2 border-black w-7 h-7 flex items-center justify-center font-black hover:bg-stone-100"
        >
          ✕
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="border-b-2 border-black pb-2">
              <h3 className="font-black text-2xl uppercase">Join the Herd</h3>
              <p className="text-xs font-bold text-stone-800">Secure early alpha tracking access instantly.</p>
            </div>

            {errorMsg && (
              <div className="bg-red-400 border-2 border-black p-2 text-xs font-black uppercase text-black">
                ⚠ {errorMsg}
              </div>
            )}

            <div className="flex flex-col space-y-1">
              <label className="text-xs font-black uppercase">Full Name *</label>
              <input type="text" name="name" required value={formData.name} onChange={handleInputChange} placeholder="Hania Khan" className="bg-white border-2 border-black p-2 text-sm font-bold focus:outline-none" />
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-xs font-black uppercase">School / College *</label>
              <input type="text" name="school" required value={formData.school} onChange={handleInputChange} placeholder="Grammar School / KGS" className="bg-white border-2 border-black p-2 text-sm font-bold focus:outline-none" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col space-y-1">
                <label className="text-xs font-black uppercase">City *</label>
                <select name="city" required value={formData.city} onChange={handleInputChange} className="bg-white border-2 border-black p-2 text-sm font-bold focus:outline-none bg-none">
                  <option value="">Select...</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Islamabad">Islamabad</option>
                </select>
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-xs font-black uppercase">Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="03001234567" className="bg-white border-2 border-black p-2 text-sm font-bold focus:outline-none" />
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-xs font-black uppercase">Email Address *</label>
              <input type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="hania@domain.com" className="bg-white border-2 border-black p-2 text-sm font-bold focus:outline-none" />
            </div>

            <div className="border-2 border-black bg-white">
              <button type="button" onClick={() => setShowGuardian(!showGuardian)} className="w-full p-2 flex justify-between items-center font-black text-xs uppercase bg-[#FBF9F4]">
                <span>{showGuardian ? "− Hide" : "＋ Add"} Guardian Matrix</span>
              </button>
              {showGuardian && (
                <div className="p-3 border-t-2 border-black space-y-3 bg-white">
                  <input type="email" name="guardianEmail" value={formData.guardianEmail} onChange={handleInputChange} placeholder="parent@domain.com" className="w-full bg-white border-2 border-black p-1.5 text-xs font-bold" />
                  <input type="tel" name="guardianPhone" value={formData.guardianPhone} onChange={handleInputChange} placeholder="03211234567" className="w-full bg-white border-2 border-black p-1.5 text-xs font-bold" />
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-[#00FFCC] text-black font-black uppercase py-3 border-2 border-black brutal-shadow-sm brutal-btn-active tracking-wider text-sm disabled:opacity-50"
            >
              {loading ? "Synchronizing Herd..." : "Claim Early Access →"}
            </button>
          </form>
        ) : (
          <div className="space-y-4 text-center py-4 bg-[#00FFCC] border-2 border-black p-4">
            <h3 className="font-black text-2xl uppercase">You're Checked In!</h3>
            <p className="text-sm font-bold text-stone-800">Welcome to the future of teen fintech ecosystem.</p>
            <button onClick={onClose} className="bg-white border-2 border-black font-black px-4 py-1.5 uppercase text-xs brutal-btn-active shadow-[2px_2px_0px_0px_#000000]">Done</button>
          </div>
        )}
      </div>
    </div>
  );
};