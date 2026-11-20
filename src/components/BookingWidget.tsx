import React, { useState, useRef } from 'react';
import { Calendar, Clock, ChevronDown, AlertCircle, Sparkles } from 'lucide-react';
import { Translations } from '../types';

interface BookingWidgetProps {
  t: Translations;
  className?: string;
}

export const BookingWidget: React.FC<BookingWidgetProps> = ({ t, className = '' }) => {
  const bw = t.bookingWidget;
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [whenType, setWhenType] = useState<'Now' | 'Reserve'>('Now');
  const [reserveDateTime, setReserveDateTime] = useState('');
  const [passengerCount, setPassengerCount] = useState<number>(1);
  const [luggageCount, setLuggageCount] = useState<number>(1);
  const dateTimeInputRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<{
    pickup?: string;
    dropoff?: string;
    dateTime?: string;
    passengers?: string;
    luggage?: string;
  }>({});

  const getDefaultReserveDateTime = (hoursAhead = 1) => {
    const d = new Date();
    d.setHours(d.getHours() + hoursAhead);
    // Round to nearest 15 minutes for cleaner display
    const remainder = d.getMinutes() % 15;
    if (remainder !== 0) {
      d.setMinutes(d.getMinutes() + (15 - remainder));
    }
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  };

  const getTomorrowAt = (hour: number) => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(hour, 0, 0, 0);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = '00';
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  };

  const formatHumanDateTime = (isoVal: string) => {
    if (!isoVal) return '';
    try {
      const [datePart, timePart] = isoVal.split('T');
      if (!datePart || !timePart) return isoVal;
      const [yyyy, mm, dd] = datePart.split('-');
      return `${dd}/${mm}/${yyyy} • ${timePart} h`;
    } catch {
      return isoVal;
    }
  };

  const formatWhenValue = () => {
    if (whenType === 'Now') {
      return bw.now;
    }
    if (!reserveDateTime) return '';
    try {
      const [datePart, timePart] = reserveDateTime.split('T');
      if (!datePart || !timePart) return `${bw.reserve}: ${reserveDateTime}`;
      const [yyyy, mm, dd] = datePart.split('-');
      return `${bw.reserve}: ${dd}/${mm}/${yyyy} ${timePart} h`;
    } catch {
      return `${bw.reserve}: ${reserveDateTime}`;
    }
  };

  const validate = () => {
    const newErrors: {
      pickup?: string;
      dropoff?: string;
      dateTime?: string;
      passengers?: string;
      luggage?: string;
    } = {};

    if (!pickup.trim()) {
      newErrors.pickup = bw.errorPickup;
    }
    if (!dropoff.trim()) {
      newErrors.dropoff = bw.errorDropoff;
    }
    if (whenType === 'Reserve' && !reserveDateTime) {
      newErrors.dateTime = bw.errorDateTime;
    }
    if (!passengerCount) {
      newErrors.passengers = bw.errorRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const whenFormatted = formatWhenValue();
    const paxText = `${passengerCount} ${bw.passengersPax}`;
    const luggageText =
      luggageCount === 0
        ? `0 ${bw.luggageBags}`
        : luggageCount === 1
        ? `1 ${bw.luggageBag}`
        : `${luggageCount} ${bw.luggageBags}`;

    const message = `🚖 ${bw.messageHeader}
📍 ${bw.messagePickup}: ${pickup.trim()}
🏁 ${bw.messageDropoff}: ${dropoff.trim()}
🕐 ${bw.messageTime}: ${whenFormatted}
👥 ${bw.messagePax}: ${paxText}
🧳 ${bw.messageLuggage}: ${luggageText}

${bw.messageRequest}`;

    const whatsappUrl = `https://wa.me/34687718447?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setMinutes(now.getMinutes() + 15);
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
  };

  const openDateTimePicker = () => {
    if (dateTimeInputRef.current) {
      try {
        dateTimeInputRef.current.showPicker?.();
      } catch {
        dateTimeInputRef.current.focus();
      }
    }
  };

  return (
    <div id="booking-widget" className={`w-full ${className}`}>
      <div className="bg-[#18191d] border border-[#2a2b32] rounded-2xl p-4 sm:p-5 lg:p-6 shadow-2xl">
        <form onSubmit={handleBookingSubmit} noValidate className="space-y-3.5 sm:space-y-4">
          {/* Pickup Field (User writes location manually - no GPS icon) */}
          <div>
            <label htmlFor="booking-pickup" className="block text-sm font-semibold text-[#f0f0f2] font-manrope mb-1.5">
              {bw.pickup}
            </label>
            <input
              id="booking-pickup"
              type="text"
              value={pickup}
              onChange={(e) => {
                setPickup(e.target.value);
                if (errors.pickup) setErrors((prev) => ({ ...prev, pickup: undefined }));
              }}
              placeholder={bw.pickupPlaceholder}
              className={`w-full px-4 py-3 rounded-xl bg-[#222328] text-white text-sm font-manrope placeholder-[#787a85] border transition-colors focus:outline-none ${
                errors.pickup ? 'border-[#ff5c5c]' : 'border-[#34363f] focus:border-[#22c55e]'
              }`}
            />
            {errors.pickup && (
              <p className="flex items-center gap-1 text-xs text-[#ff5c5c] font-manrope mt-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.pickup}</span>
              </p>
            )}
          </div>

          {/* Drop-off Field */}
          <div>
            <label htmlFor="booking-dropoff" className="block text-sm font-semibold text-[#f0f0f2] font-manrope mb-1.5">
              {bw.dropoff}
            </label>
            <input
              id="booking-dropoff"
              type="text"
              value={dropoff}
              onChange={(e) => {
                setDropoff(e.target.value);
                if (errors.dropoff) setErrors((prev) => ({ ...prev, dropoff: undefined }));
              }}
              placeholder={bw.dropoffPlaceholder}
              className={`w-full px-4 py-3 rounded-xl bg-[#222328] text-white text-sm font-manrope placeholder-[#787a85] border transition-colors focus:outline-none ${
                errors.dropoff ? 'border-[#ff5c5c]' : 'border-[#34363f] focus:border-[#22c55e]'
              }`}
            />
            {errors.dropoff && (
              <p className="flex items-center gap-1 text-xs text-[#ff5c5c] font-manrope mt-1">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.dropoff}</span>
              </p>
            )}
          </div>

          {/* 3 Columns Row: When?, Passengers, Luggage */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {/* When? */}
            <div>
              <label htmlFor="booking-when" className="block text-sm font-semibold text-[#f0f0f2] font-manrope mb-1.5 truncate">
                {bw.when}
              </label>
              <div className="relative">
                <select
                  id="booking-when"
                  value={whenType}
                  onChange={(e) => {
                    const val = e.target.value as 'Now' | 'Reserve';
                    setWhenType(val);
                    if (val === 'Reserve') {
                      if (!reserveDateTime) {
                        setReserveDateTime(getDefaultReserveDateTime(1));
                      }
                      if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                      // Trigger picker after state update
                      setTimeout(() => openDateTimePicker(), 100);
                    } else {
                      setReserveDateTime('');
                      if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                    }
                  }}
                  className="w-full pl-3.5 pr-8 py-3 rounded-xl bg-[#222328] text-white text-sm font-manrope border border-[#34363f] focus:border-[#22c55e] focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="Now">{bw.now}</option>
                  <option value="Reserve">{bw.reserve}</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#8a8b92] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Passengers */}
            <div>
              <label htmlFor="booking-passengers" className="block text-sm font-semibold text-[#f0f0f2] font-manrope mb-1.5 truncate">
                {bw.passengers}
              </label>
              <div className="relative">
                <select
                  id="booking-passengers"
                  value={passengerCount}
                  onChange={(e) => {
                    setPassengerCount(Number(e.target.value));
                    if (errors.passengers) setErrors((prev) => ({ ...prev, passengers: undefined }));
                  }}
                  className={`w-full pl-3 pr-8 py-3 rounded-xl bg-[#222328] text-white text-sm font-manrope border focus:outline-none appearance-none cursor-pointer ${
                    errors.passengers ? 'border-[#ff5c5c]' : 'border-[#34363f] focus:border-[#22c55e]'
                  }`}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>
                      {n} {bw.passengersPax}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#8a8b92] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
              {errors.passengers && (
                <p className="flex items-center gap-1 text-[11px] text-[#ff5c5c] font-manrope mt-1">
                  <span>{errors.passengers}</span>
                </p>
              )}
            </div>

            {/* Luggage */}
            <div>
              <label htmlFor="booking-luggage" className="block text-sm font-semibold text-[#f0f0f2] font-manrope mb-1.5 truncate">
                {bw.luggage}
              </label>
              <div className="relative">
                <select
                  id="booking-luggage"
                  value={luggageCount}
                  onChange={(e) => {
                    setLuggageCount(Number(e.target.value));
                    if (errors.luggage) setErrors((prev) => ({ ...prev, luggage: undefined }));
                  }}
                  className={`w-full pl-3 pr-8 py-3 rounded-xl bg-[#222328] text-white text-sm font-manrope border focus:outline-none appearance-none cursor-pointer ${
                    errors.luggage ? 'border-[#ff5c5c]' : 'border-[#34363f] focus:border-[#22c55e]'
                  }`}
                >
                  <option value={0}>0 {bw.luggageBags}</option>
                  <option value={1}>1 {bw.luggageBag}</option>
                  {[2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {bw.luggageBags}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#8a8b92] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
              {errors.luggage && (
                <p className="flex items-center gap-1 text-[11px] text-[#ff5c5c] font-manrope mt-1">
                  <span>{errors.luggage}</span>
                </p>
              )}
            </div>
          </div>

          {/* Date & Time picker when "Reserve" selected */}
          {whenType === 'Reserve' && (
            <div className="pt-2 p-3 sm:p-4 rounded-xl bg-[#1e2025] border border-[#ffc247]/40 space-y-2.5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <label htmlFor="booking-reserve-datetime" className="flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#ffc247] font-manrope">
                  <Calendar className="w-4 h-4 text-[#ffc247]" />
                  <span>{bw.dateTime}</span>
                </label>
                <button
                  type="button"
                  onClick={openDateTimePicker}
                  className="text-[11px] text-[#a0a3af] hover:text-[#ffc247] flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Clock className="w-3 h-3 text-[#22c55e]" />
                  <span>{bw.chooseDateTimeHelper || 'Clica per triar data i hora'}</span>
                </button>
              </div>

              {/* Clickable Date/Time Input with showPicker */}
              <div className="relative flex items-center">
                <input
                  ref={dateTimeInputRef}
                  id="booking-reserve-datetime"
                  type="datetime-local"
                  min={getMinDateTime()}
                  value={reserveDateTime}
                  onClick={openDateTimePicker}
                  onChange={(e) => {
                    setReserveDateTime(e.target.value);
                    if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                  }}
                  className={`w-full pl-4 pr-10 py-3 rounded-xl bg-[#222328] text-white text-sm font-manrope border transition-colors cursor-pointer focus:outline-none ${
                    errors.dateTime ? 'border-[#ff5c5c]' : 'border-[#ffc247] focus:border-[#22c55e]'
                  }`}
                />
                <button
                  type="button"
                  onClick={openDateTimePicker}
                  className="absolute right-3 text-[#ffc247] hover:text-white transition-colors cursor-pointer p-1"
                  title={bw.openCalendarTitle || 'Obrir calendari'}
                  aria-label={bw.openCalendarTitle || 'Obrir calendari'}
                >
                  <Calendar className="w-4 h-4" />
                </button>
              </div>

              {/* Quick shortcut pills to easily set time */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                <span className="text-[11px] text-[#8a8b92] mr-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#ffc247]" />
                  <span>{bw.quickSelect || 'Ràpid:'}</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReserveDateTime(getDefaultReserveDateTime(1));
                    if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#272930] hover:bg-[#ffc247] text-white hover:text-black text-xs font-semibold font-manrope transition-colors cursor-pointer border border-[#383a44]"
                >
                  +1h
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReserveDateTime(getDefaultReserveDateTime(2));
                    if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#272930] hover:bg-[#ffc247] text-white hover:text-black text-xs font-semibold font-manrope transition-colors cursor-pointer border border-[#383a44]"
                >
                  +2h
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReserveDateTime(getTomorrowAt(8));
                    if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#272930] hover:bg-[#ffc247] text-white hover:text-black text-xs font-semibold font-manrope transition-colors cursor-pointer border border-[#383a44]"
                >
                  {bw.tomorrow || 'Demà'} 08:00
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReserveDateTime(getTomorrowAt(14));
                    if (errors.dateTime) setErrors((prev) => ({ ...prev, dateTime: undefined }));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#272930] hover:bg-[#ffc247] text-white hover:text-black text-xs font-semibold font-manrope transition-colors cursor-pointer border border-[#383a44]"
                >
                  {bw.tomorrow || 'Demà'} 14:00
                </button>
              </div>

              {/* Selected date confirmation badge */}
              {reserveDateTime && (
                <div className="flex items-center justify-between p-2 rounded-lg bg-[#22c55e]/10 border border-[#22c55e]/30 text-xs font-manrope text-[#22c55e]">
                  <span className="flex items-center gap-1.5 font-bold">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {bw.bookingFixedFor || 'Reserva fixada per a:'} {formatHumanDateTime(reserveDateTime)}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={openDateTimePicker}
                    className="text-[11px] underline hover:text-white font-semibold cursor-pointer"
                  >
                    {bw.change || 'Canviar'}
                  </button>
                </div>
              )}

              {errors.dateTime && (
                <p className="flex items-center gap-1 text-xs text-[#ff5c5c] font-manrope mt-1">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{errors.dateTime}</span>
                </p>
              )}
            </div>
          )}

          {/* WhatsApp Submit Button */}
          <div className="pt-2">
            <button
              id="booking-submit-whatsapp-btn"
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-[#22c55e] hover:bg-[#1ebd54] text-neutral-950 font-bold text-base font-outfit shadow-md transition-all active:scale-[0.99] flex items-center justify-center cursor-pointer"
            >
              {bw.submitBtn}
            </button>
            <p className="text-xs sm:text-sm text-[#8a8b92] font-manrope mt-2 text-left">
              {bw.confirmationNote}
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
