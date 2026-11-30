"use client";

import React, { useState, useEffect, useCallback } from "react";
import { X, Check, Shield, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export function BookingModal({ isOpen, onClose, initialService }: BookingModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [service, setService] = useState(initialService || "Basic Home Cleaning");
  const [homeSize, setHomeSize] = useState("1 BHK");
  const [frequency, setFrequency] = useState("One-Time Cleaning");
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("8 AM – 10 AM");
  const [minDate, setMinDate] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  // Set minDate to today's date in local time (YYYY-MM-DD)
  useEffect(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    setMinDate(`${year}-${month}-${day}`);
  }, []);

  // Function to completely reset all form fields to pristine default values
  const resetForm = useCallback(() => {
    setName("");
    setPhone("");
    setEmail("");
    setArea("");
    setService(initialService || "Basic Home Cleaning");
    setHomeSize("1 BHK");
    setFrequency("One-Time Cleaning");
    setDate("");
    setTimeSlot("8 AM – 10 AM");
    setSubmitted(false);
    setWhatsappUrl("");
  }, [initialService]);

  // Handler for closing modal that always resets form state
  const handleClose = useCallback(() => {
    resetForm();
    onClose();
  }, [resetForm, onClose]);

  // Whenever modal opens or closes, sync service and reset if closed
  useEffect(() => {
    if (!isOpen) {
      resetForm();
    } else if (initialService) {
      setService(initialService);
    }
  }, [isOpen, initialService, resetForm]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const calculatePrice = () => {
    let base = 2000;
    if (service === "Deep Cleaning") base = 2500;
    if (service === "Kitchen Cleaning") base = 2500;
    if (service === "Bathroom Cleaning") base = 1500;
    if (service === "Move In / Move Out Cleaning") base = 5000;

    if (homeSize === "2 BHK") base += 500;
    if (homeSize === "3 BHK") base += 1000;
    if (homeSize === "3+ BHK") base += 2000;

    return `₹${base.toLocaleString("en-IN")}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const price = calculatePrice();

    let formattedDate = date;
    if (date) {
      try {
        const parts = date.split("-");
        if (parts.length === 3 && parts[1]) {
          const y = parts[0];
          const m = parseInt(parts[1], 10);
          const d = parts[2];
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          formattedDate = `${d} ${months[m - 1] || ""} ${y}`;
        }
      } catch {
        formattedDate = date;
      }
    }

    const messageLines = [
      "Hi CleanHome! I would like to book a cleaning service:",
      "",
      `*Full Name:* ${name.trim()}`,
      `*Mobile Number:* ${phone.trim()}`,
      email.trim() ? `*Email:* ${email.trim()}` : null,
      `*Area / Locality:* ${area.trim()}`,
      "",
      `*Cleaning Service:* ${service}`,
      `*Home Size:* ${homeSize}`,
      `*Frequency:* ${frequency}`,
      `*Preferred Date:* ${formattedDate}`,
      `*Preferred Time:* ${timeSlot}`,
      `*Estimated Price:* ${price}`,
      "",
      "Please confirm my booking slot. Thank you!"
    ].filter(Boolean).join("\n");

    const targetUrl = `https://wa.me/917338481383?text=${encodeURIComponent(messageLines)}`;
    setWhatsappUrl(targetUrl);

    // Open WhatsApp in a new tab / native application
    if (typeof window !== "undefined") {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }

    setSubmitted(true);
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      {/* 
        Outer Modal Shell:
        - rounded-3xl at all 4 sides
        - overflow-hidden so the 4 rounded corners are always crisp and never cut by scrollbars
      */}
      <div className="relative bg-white rounded-[22px] sm:rounded-[28px] max-w-lg w-full shadow-2xl border border-neutral-100 flex flex-col max-h-[92vh] sm:max-h-[88vh] overflow-hidden">

        {/* Fixed Header (Never scrolled, X button never overlapped) */}
        <div className="flex items-center justify-between px-5 sm:px-7 pt-4 sm:pt-5 pb-3.5 border-b border-[#EEF2EF] shrink-0 bg-white">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#48B900]">
              SCHEDULE YOUR CLEANING SERVICE
            </div>
            <h3 className="text-[18px] sm:text-[20px] font-extrabold text-[#102B4E]">
              Book a Cleaning
            </h3>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8 px-6">
            <div className="w-14 h-14 bg-[#EAF5E9] text-[#48B900] rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-7 h-7 stroke-[2.5]" />
            </div>
            <h4 className="text-xl font-bold text-[#102B4E] mb-2">Booking Request Sent!</h4>
            <p className="text-xs text-[#5D6560] leading-relaxed max-w-sm mx-auto mb-6">
              Thank you {name || "there"}! We are redirecting you to WhatsApp to confirm your request for <strong>{service}</strong> for your <strong>{homeSize}</strong> {area ? `in ${area} ` : ""}on <strong>{date || "your preferred date"}</strong> ({timeSlot}).
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-xs transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white text-white" />
                  <span>Open in WhatsApp</span>
                </a>
              )}
              <button
                onClick={handleClose}
                className="w-full sm:w-auto bg-[#48B900] hover:bg-[#3FA200] text-white text-xs font-semibold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* 
            Scrollable Body:
            - Slim custom scrollbar with rounded thumb
            - Padded interior so scrollbar never touches the modal corners
          */
          <div className="overflow-y-auto px-5 sm:px-7 py-4 flex-1 [scrollbar-width:thin] [scrollbar-color:#CAD8CE_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#CAD8CE] [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#9AB39F]">
            <form onSubmit={handleSubmit} className="space-y-3.5 pb-1">
              {/* 1. Contact & Location Details: Full Name, Mobile Number, Email Address (Optional), Area / Locality */}
              <div>
                <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                  Your Details
                </label>
                <div className="space-y-2">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] placeholder:text-gray-400 focus:outline-none focus:border-[#48B900]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Number *"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] placeholder:text-gray-400 focus:outline-none focus:border-[#48B900]"
                    />
                    <input
                      type="email"
                      placeholder="Email Address (Optional)"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] placeholder:text-gray-400 focus:outline-none focus:border-[#48B900]"
                    />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Area / Locality *"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] placeholder:text-gray-400 focus:outline-none focus:border-[#48B900]"
                  />
                </div>
              </div>

              {/* 2. Service Selection */}
              <div>
                <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                  Cleaning Service *
                </label>
                <select
                  required
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] focus:outline-none focus:border-[#48B900] cursor-pointer"
                >
                  <option>Basic Home Cleaning</option>
                  <option>Deep Cleaning</option>
                  <option>Kitchen Cleaning</option>
                  <option>Bathroom Cleaning</option>
                  <option>Move In / Move Out Cleaning</option>
                </select>
              </div>

              {/* 3. Home Size & Frequency Row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                    Home Size *
                  </label>
                  <select
                    required
                    value={homeSize}
                    onChange={(e) => setHomeSize(e.target.value)}
                    className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] focus:outline-none focus:border-[#48B900] cursor-pointer"
                  >
                    <option>1 BHK</option>
                    <option>2 BHK</option>
                    <option>3 BHK</option>
                    <option>3+ BHK</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                    Frequency *
                  </label>
                  <select
                    required
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] focus:outline-none focus:border-[#48B900] cursor-pointer"
                  >
                    <option>One-Time Cleaning</option>
                    <option>Weekly</option>
                    <option>Bi-Weekly</option>
                    <option>Monthly</option>
                  </select>
                </div>
              </div>

              {/* 4. Date & Time Selection (Side by Side) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    onChange={(e) => {
                      if (minDate && e.target.value < minDate) return;
                      setDate(e.target.value);
                    }}
                    className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] focus:outline-none focus:border-[#48B900]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#102B4E] mb-1.5">
                    Preferred Time *
                  </label>
                  <select
                    required
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full text-xs bg-[#F8FAF8] border border-[#CAD8CE] rounded-xl px-3 py-2.5 text-[#102B4E] focus:outline-none focus:border-[#48B900] cursor-pointer"
                  >
                    <option>8 AM – 10 AM</option>
                    <option>10 AM – 12 PM</option>
                    <option>12 PM – 2 PM</option>
                    <option>2 PM – 4 PM</option>
                    <option>4 PM – 6 PM</option>
                  </select>
                </div>
              </div>

              {/* 5. Estimated Quote Summary */}
              <div className="p-3 bg-[#EAF5E9] rounded-xl flex items-center justify-between border border-[#CAD8CE]/50">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#48B900] block">
                    Estimated Price
                  </span>
                  <span className="text-xs text-[#5D6560]">No payment required upfront</span>
                </div>
                <div className="text-xl font-extrabold text-[#48B900]">
                  {calculatePrice()}
                </div>
              </div>

              {/* 6. Submit CTA */}
              <button
                type="submit"
                className="w-full bg-[#48B900] hover:bg-[#3FA200] text-white text-xs font-bold py-3 rounded-full shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 cursor-pointer mt-1"
              >
                <span>Submit Booking Request</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="text-center text-[10.5px] text-[#5D6560] flex items-center justify-center gap-1.5 pt-0.5">
                <Shield className="w-3 h-3 text-[#48B900]" />
                <span>100% Satisfaction Guarantee</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
