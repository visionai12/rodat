import React from 'react';
import { X, Shield } from 'lucide-react';
import { Language } from '../types';

interface LegalModalProps {
  type: 'notice' | 'privacy' | 'cookies' | null;
  onClose: () => void;
  lang: Language;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose, lang }) => {
  if (!type) return null;

  const content = {
    notice: {
      ca: {
        title: 'Avís Legal',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              <strong>Titular del lloc web:</strong> RodaTaxi Barcelona<br />
              <strong>Domicili:</strong> L’Hospitalet de Llobregat, Barcelona, Espanya.<br />
              <strong>Telèfon de contacte / WhatsApp:</strong> +34 687 71 84 47<br />
              <strong>Activitat:</strong> Transport de viatgers en taxi i mobilitat urbana/interurbana.
            </p>
            <p>
              L’accés i ús d’aquest lloc web atribueix la condició d’usuari, acceptant des d’aquest accés els termes i condicions aquí reflectits.
            </p>
          </div>
        ),
      },
      es: {
        title: 'Aviso Legal',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              <strong>Titular del sitio web:</strong> RodaTaxi Barcelona<br />
              <strong>Domicilio:</strong> L’Hospitalet de Llobregat, Barcelona, España.<br />
              <strong>Teléfono / WhatsApp:</strong> +34 687 71 84 47<br />
              <strong>Actividad:</strong> Servicio de taxi y transporte urbano e interurbano de viajeros.
            </p>
            <p>
              El acceso a este sitio web implica la aceptación plena y sin reservas de las condiciones aquí expuestas.
            </p>
          </div>
        ),
      },
      en: {
        title: 'Legal Notice',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              <strong>Website Operator:</strong> RodaTaxi Barcelona<br />
              <strong>Address:</strong> L’Hospitalet de Llobregat, Barcelona, Spain.<br />
              <strong>Phone / WhatsApp:</strong> +34 687 71 84 47<br />
              <strong>Activity:</strong> Passenger taxi and metropolitan ground transit service.
            </p>
            <p>
              Access to and use of this website signifies full acceptance of these terms and conditions.
            </p>
          </div>
        ),
      },
      fr: {
        title: 'Mentions Légales',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              <strong>Éditeur du site :</strong> RodaTaxi Barcelona<br />
              <strong>Adresse :</strong> L’Hospitalet de Llobregat, Barcelone, Espagne.<br />
              <strong>Téléphone / WhatsApp :</strong> +34 687 71 84 47
            </p>
          </div>
        ),
      },
      de: {
        title: 'Impressum / Rechtliches',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              <strong>Betreiber der Website:</strong> RodaTaxi Barcelona<br />
              <strong>Anschrift:</strong> L’Hospitalet de Llobregat, Barcelona, Spanien.<br />
              <strong>Telefon / WhatsApp:</strong> +34 687 71 84 47
            </p>
          </div>
        ),
      },
      it: {
        title: 'Note Legali',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              <strong>Titolare del sito web:</strong> RodaTaxi Barcelona<br />
              <strong>Sede:</strong> L’Hospitalet de Llobregat, Barcellona, Spagna.<br />
              <strong>Telefono / WhatsApp:</strong> +34 687 71 84 47<br />
              <strong>Attività:</strong> Servizio taxi e trasporto passeggeri urbano ed extraurbano.
            </p>
            <p>
              L’accesso e l’utilizzo di questo sito web implicano la piena accettazione dei presenti termini e condizioni.
            </p>
          </div>
        ),
      },
    },
    privacy: {
      ca: {
        title: 'Política de Privacitat',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              A RodaTaxi protegim les teves dades personals en compliment del Reglament General de Protecció de Dades (RGPD) de la UE.
            </p>
            <p>
              <strong>Finalitat:</strong> Les dades facilitades exclusivament a través de trucada telefònica o WhatsApp (adreça de recollida, destinació, telèfon) s’utilitzen exclusivament per a la prestació del servei de taxi sol·licitat. Aquest lloc web no incorpora formularis de contacte ni emmagatzema bases de dades amb finalitats publicitàries.
            </p>
          </div>
        ),
      },
      es: {
        title: 'Política de Privacidad',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              RodaTaxi garantiza la protección de los datos personales en cumplimiento del RGPD europeo.
            </p>
            <p>
              <strong>Finalidad:</strong> Los datos proporcionados mediante llamada o mensaje de WhatsApp son utilizados única y exclusivamente para gestionar el servicio de taxi y el trayecto requerido. No se realizan cesiones a terceros ni campañas de spam.
            </p>
          </div>
        ),
      },
      en: {
        title: 'Privacy Policy',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              RodaTaxi strictly complies with European GDPR data privacy regulations.
            </p>
            <p>
              <strong>Purpose:</strong> Data provided via phone call or WhatsApp message is utilized solely to organize and dispatch your requested taxi journey. There is no web form or unsolicited marketing database.
            </p>
          </div>
        ),
      },
      fr: {
        title: 'Politique de Confidentialité',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Conformément au RGPD européen, les coordonnées partagées par téléphone ou WhatsApp sont uniquement utilisées pour l’exécution de votre course en taxi.
            </p>
          </div>
        ),
      },
      de: {
        title: 'Datenschutzerklärung',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Gemäß der europäischen DSGVO werden per Anruf oder WhatsApp mitgeteilte Daten ausschließlich zur Durchführung des gewünschten Fahrdienstes genutzt.
            </p>
          </div>
        ),
      },
      it: {
        title: 'Informativa sulla Privacy',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              RodaTaxi garantisce la protezione dei dati personali in piena conformità con il RGPD europeo.
            </p>
            <p>
              <strong>Finalità:</strong> I dati condivisi esclusivamente tramite chiamata telefonica o messaggio WhatsApp (punto di partenza, destinazione, recapito telefonico) vengono trattati al solo fine di eseguire il servizio di taxi richiesto. Questo sito non utilizza moduli online né archivi commerciali.
            </p>
          </div>
        ),
      },
    },
    cookies: {
      ca: {
        title: 'Política de Cookies',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Aquest lloc web només utilitza cookies tècniques estrictament necessàries per a la navegació i la preferència d’idioma seleccionada. No s’utilitzen cookies de rastreig de tercers ni publicitàries.
            </p>
          </div>
        ),
      },
      es: {
        title: 'Política de Cookies',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Este sitio web utiliza exclusivamente cookies técnicas necesarias para el correcto funcionamiento del portal y el idioma seleccionado. No se emplean cookies analíticas intrusivas ni publicitarias.
            </p>
          </div>
        ),
      },
      en: {
        title: 'Cookie Policy',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              This website solely utilizes technical functional cookies necessary to remember language preferences. We do not use third-party tracking or behavioral advertising cookies.
            </p>
          </div>
        ),
      },
      fr: {
        title: 'Politique de Cookies',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Ce site n’utilise que des cookies techniques indispensables à la navigation et à la mémorisation de la langue.
            </p>
          </div>
        ),
      },
      de: {
        title: 'Cookie-Richtlinie',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Diese Website verwendet ausschließlich notwendige technische Cookies zur Sprachauswahl. Es werden keine Tracking- oder Werbecookies eingesetzt.
            </p>
          </div>
        ),
      },
      it: {
        title: 'Informativa sui Cookie',
        text: (
          <div className="space-y-4 text-xs sm:text-sm text-[#d5c4ad]">
            <p>
              Questo sito web utilizza esclusivamente cookie tecnici essenziali per consentire la navigazione e memorizzare le preferenze dell’utente (come la lingua o il tema selezionati). Non vengono impiegati cookie pubblicitari né di profilazione.
            </p>
          </div>
        ),
      },
    },
  };

  const currentContent = content[type][lang] || content[type].ca;

  return (
    <div
      id="legal-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-3xl bg-[#1b1b1f] border border-[#2a2b30] p-6 sm:p-8 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-[#25262c] border border-[#34353d] text-[#d5c4ad] hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-2xl bg-[#25262c] border border-[#ffc247]/30 text-[#ffc247]">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="font-outfit font-extrabold text-lg sm:text-xl text-white">
            {currentContent.title}
          </h3>
        </div>

        <div className="max-h-[60vh] overflow-y-auto pr-2 text-[#d5c4ad] [&_div]:!text-[#d5c4ad] [&_strong]:text-white">
          {currentContent.text}
        </div>

        <div className="mt-6 pt-4 border-t border-[#25262c] text-right">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl bg-[#ffc247] hover:bg-[#e5a500] text-[#412d00] font-outfit font-bold text-xs shadow-md transition-all active:scale-95"
          >
            Tancar
          </button>
        </div>
      </div>
    </div>
  );
};
