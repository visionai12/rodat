import React, { useState } from 'react';
import {
  Dog,
  Clock,
  MapPin,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  Phone,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Heart,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { Translations } from '../../types';

interface ArticleTaxiMascotasProps {
  t?: Translations;
  onNavigate?: (page: string, target?: string) => void;
}

export const ArticleTaxiMascotas: React.FC<ArticleTaxiMascotasProps> = ({ onNavigate }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleLinkClick = (e: React.MouseEvent, page: string, target?: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, target);
    }
  };

  const faqs = [
    {
      q: '¿Se puede viajar legalmente con perro o gato en un taxi de Barcelona?',
      a: 'Sí. De acuerdo con el Reglamento del Taxi del AMB y la Ley de Bienestar Animal, los taxistas pueden admitir animales de compañía en sus vehículos siempre que viajen debidamente controlados (con arnés de seguridad homologado, en transportín o sobre una manta protectora). En el caso de perros guía o de asistencia para personas con discapacidad visual o movilidad reducida, su admisión es obligatoria por ley en el 100% de los taxis sin ningún recargo.',
    },
    {
      q: '¿Tiene algún suplemento económico llevar a mi mascota en el taxi?',
      a: 'No. Las tarifas oficiales reguladas por el AMB no contemplan ningún suplemento por transportar animales de compañía. El precio del servicio se rige exclusivamente por el taxímetro oficial o el precio cerrado pactado.',
    },
    {
      q: '¿Cómo debo preparar a mi perro o gato antes de subir al taxi?',
      a: 'Recomendamos llevar una toalla o manta limpia para colocar en el asiento o suelo, un arnés con enganche para el cinturón de seguridad del coche o un transportín rígido si se trata de gatos o cachorros. Asimismo, es aconsejable evitar que el animal ingiera abundante comida o agua justo antes de salir para prevenir mareos.',
    },
    {
      q: '¿Hacen traslados a urgencias del Hospital Veterinario de Bellvitge o de la UAB?',
      a: 'Sí, es uno de los servicios más solicitados. Si tu mascota sufre un cólico, traumatismo o urgencia médica nocturna, en RodaTaxi enviamos un vehículo pet-friendly inmediato en 3 a 5 minutos para acudir rápidamente al Hospital Clínic Veterinari o a clínicas 24 horas de L’Hospitalet y Barcelona.',
    },
    {
      q: '¿Cómo reservo un taxi pet friendly en RodaTaxi?',
      a: 'Simplemente contacta por WhatsApp al +34 687 71 84 47 indicando el tamaño aproximado de tu mascota (perro pequeño, mediano, grande o gato en transportín) y te asignaremos un conductor 100% amante de los animales con protector de tapicería.',
    },
  ];

  return (
    <div className="space-y-10 text-[#d5c4ad] font-manrope text-base leading-relaxed">
      {/* Lead Paragraph */}
      <div className="bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 rounded-3xl space-y-4">
        <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
          Nuestras mascotas son parte indispensable de la familia. Sin embargo, trasladarse con un perro o gato por Barcelona o L'Hospitalet en transporte público (con horarios estrictos de acceso, obligación de bozal y restricciones en horas punta) puede ser muy estresante para el animal. Disponer de un servicio de <strong>taxi mascotas barcelona pet friendly</strong> garantiza que tu compañero viaje cómodo, seguro y bienvenido, sin miradas de reproche ni complicaciones.
        </p>
        <p>
          En <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">RodaTaxi</a> contamos con conductores pet-friendly y vehículos equipados con fundas protectoras. Si necesitas trasladarte a urgencias veterinarias cerca de nuestra base en L'Hospitalet, consulta nuestro servicio de <a href="/blog/taxi-lhospitalet-de-llobregat" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-lhospitalet-de-llobregat')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi en L'Hospitalet 24h</a> o lee sobre el <a href="/blog/taxi-nocturn-barcelona-caps-de-setmana" onClick={(e) => handleLinkClick(e, 'blog', 'taxi-nocturn-barcelona-caps-de-setmana')} className="text-[#ffc247] underline underline-offset-2 hover:text-white font-semibold">taxi nocturno para urgencias</a>.
        </p>
      </div>

      {/* H2: Normativa AMB para Animales */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Dog className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Normativa del Taxi en Barcelona: ¿Cómo viajar legalmente con tu mascota?</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Sin Suplementos de Precio</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              El AMB no cobra ningún recargo por viajar con perro o gato. El importe que ves en el taxímetro o en tu presupuesto cerrado es exactamente el mismo que si viajaras solo.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Seguridad Vial Homologada</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              El animal debe viajar sujeto con arnés de seguridad al cinturón del vehículo o dentro de un transportín en el suelo o maletero abierto para cumplir con la DGT.
            </p>
          </div>

          <div className="bg-[#151619] border border-[#25262c] p-6 rounded-2xl space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffc247]/10 flex items-center justify-center text-[#ffc247]">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-outfit font-bold text-white">Perros Guía 100% Obligatorios</h3>
            <p className="text-xs text-[#d5c4ad] leading-relaxed">
              Los perros guía y de asistencia tienen derecho de acceso garantizado por ley en cualquier taxi del área metropolitana sin excepción.
            </p>
          </div>
        </div>
      </section>

      {/* H2: Visitas Veterinarias y Traslados Frecuentes */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <Clock className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Servicios habituales: Urgencias veterinarias, viajes y peluquería canina</span>
        </h2>
        <div className="bg-[#151619] border border-[#25262c] rounded-2xl p-5 sm:p-6 space-y-4">
          <ul className="text-xs sm:text-sm text-[#d5c4ad] space-y-3">
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Urgencias Veterinarias 24h:</strong> Si tu mascota enferma de noche o sufre un accidente, te recogemos en 3-5 minutos en L'Hospitalet y Barcelona para trasladaros a clínicas de referencia con urgencias abiertas.
              </div>
            </li>
            <li className="flex items-start gap-3 border-b border-[#25262c] pb-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Traslado a Estaciones y Aeropuerto:</strong> Enlaces hacia la Estación de Sants o al Aeropuerto El Prat con transportines IATA aprobados para volar o viajar en trenes AVE.
              </div>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-white">Excursiones a la Naturaleza:</strong> Traslados a playas para perros (Platja de Llevant de Barcelona o Platja de les Salines de Cubelles) y rutas por Collserola los fines de semana.
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-4 border-t border-[#2a2b30] pt-8">
        <h2 className="text-2xl sm:text-3xl font-outfit font-black text-white flex items-center gap-3">
          <HelpCircle className="w-7 h-7 text-[#ffc247] shrink-0" />
          <span>Preguntas frecuentes sobre el taxi para mascotas</span>
        </h2>
        <div className="space-y-3 pt-2">
          {faqs.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl bg-[#151619] border border-[#25262c] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-outfit font-bold text-white hover:text-[#ffc247] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#ffc247] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#d5c4ad] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-[#d5c4ad] border-t border-[#25262c]/60 pt-3 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1f1a14] via-[#1b1b1f] to-[#151619] border border-[#ffc247]/30 space-y-4">
        <h3 className="text-xl sm:text-2xl font-outfit font-black text-white">
          ¿Necesitas un taxi pet friendly para ti y tu mascota?
        </h3>
        <p className="text-sm text-[#d5c4ad]">
          Escríbenos por WhatsApp y te asignaremos un taxi con conductor amante de los animales para viajar con total tranquilidad.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://wa.me/34687718447?text=Hola%20RodaTaxi,%20necesito%20un%20taxi%20pet%20friendly%20para%20viajar%20con%20mi%20mascota"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-black" />
            <span>Pedir taxi pet-friendly por WhatsApp</span>
          </a>
          <a
            href="tel:+34687718447"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1b1b1f] border border-[#2a2b30] text-[#ffc247] hover:bg-[#25262c] font-bold text-xs sm:text-sm transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>Llamar ahora 24h</span>
          </a>
        </div>
      </div>
    </div>
  );
};
