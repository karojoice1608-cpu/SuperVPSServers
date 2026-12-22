import React from 'react';

export interface ClientItem {
  id: string;
  name: string;
  group: 'international' | 'indian';
  darkCard?: boolean;
}

export const INTERNATIONAL_CLIENTS: ClientItem[] = [
  { id: 'vestas', name: 'Vestas', group: 'international' },
  { id: 'star-tower', name: 'Star Tower and Parts', group: 'international' },
  { id: 'microsoft', name: 'Microsoft', group: 'international' },
  { id: 'red-hat', name: 'Red Hat', group: 'international' },
  { id: 'suse', name: 'SUSE', group: 'international' },
  { id: 'esab', name: 'ESAB', group: 'international' },
  { id: 'valeo', name: 'Valeo', group: 'international' },
  { id: 'nvt-phybridge', name: 'NVT Phybridge', group: 'international' },
  { id: 'svm', name: 'SVM', group: 'international' },
  { id: 'western-union', name: 'Western Union', group: 'international' },
  { id: 'uzbekistan-airways', name: 'Uzbekistan Airways', group: 'international' },
  { id: 'irish-web', name: 'Irish Web Solutions', group: 'international' },
  { id: 'vtn-vcash', name: 'VTN VCASH', group: 'international' },
  { id: 'tph', name: 'TPH (The Printing House)', group: 'international', darkCard: true },
  { id: 'clean-cayman', name: 'Clean Cayman', group: 'international' },
];

export const INDIAN_CLIENTS: ClientItem[] = [
  { id: 'tvs', name: 'TVS Motor', group: 'indian' },
  { id: 'mercedes-benz', name: 'Mercedes-Benz', group: 'indian' },
  { id: 'hyundai', name: 'Hyundai India', group: 'indian' },
  { id: 'vestas-india', name: 'Vestas India', group: 'indian' },
  { id: 'hindustan-motors', name: 'Hindustan Motors', group: 'indian' },
  { id: 'zoho', name: 'Zoho', group: 'indian' },
  { id: 'coast-guard', name: 'Indian Coast Guard', group: 'indian' },
  { id: 'congress', name: 'Indian National Congress', group: 'indian' },
  { id: 'csk', name: 'Chennai Super Kings', group: 'indian' },
  { id: 'exnora', name: 'ExNoRa International', group: 'indian' },
  { id: 'witco', name: 'Witco', group: 'indian' },
  { id: 'tata-communications', name: 'Tata Communications', group: 'indian' },
  { id: 'sunbeam-schools', name: 'Sunbeam Schools', group: 'indian' },
  { id: 'chettinad', name: 'Chettinad Group of Companies', group: 'indian' },
  { id: 'govt-tn', name: 'Government of Tamil Nadu', group: 'indian' },
  { id: 'tnpcb', name: 'TNPCB', group: 'indian' },
  { id: 'anjappar', name: 'Anjappar', group: 'indian' },
  { id: 'sdb', name: 'SDB Since 1971', group: 'indian' },
];

export const ClientLogoGraphic: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'vestas':
      return (
        <img
          src="/images/clients/vestas.png"
          alt="Vestas"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'star-tower':
      return (
        <img
          src="/images/clients/star-tower.png"
          alt="Star Tower and Parts Trading DMCC"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'microsoft':
      return (
        <svg viewBox="0 0 180 64" className="sls-client-svg" role="img" aria-label="Microsoft">
          <rect x="20" y="14" width="16" height="16" fill="#F25022" />
          <rect x="38" y="14" width="16" height="16" fill="#7FBA00" />
          <rect x="20" y="32" width="16" height="16" fill="#00A4EF" />
          <rect x="38" y="32" width="16" height="16" fill="#FFB900" />
          <text
            x="64"
            y="38"
            fontFamily="Segoe UI, Inter, Arial, sans-serif"
            fontSize="21"
            fontWeight="600"
            fill="#5E5E5E"
          >
            Microsoft
          </text>
        </svg>
      );

    case 'red-hat':
      return (
        <img
          src="/images/clients/red-hat.png"
          alt="Red Hat"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'suse':
      return (
        <img
          src="/images/clients/suse.png"
          alt="SUSE"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'esab':
      return (
        <img
          src="/images/clients/esab.png"
          alt="ESAB"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'valeo':
      return (
        <img
          src="/images/clients/valeo.png"
          alt="Valeo"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'nvt-phybridge':
      return (
        <img
          src="/images/clients/nvt-phybridge.png"
          alt="NVT Phybridge"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'svm':
      return (
        <img
          src="/images/clients/svm.png"
          alt="SVM"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'western-union':
      return (
        <img
          src="/images/clients/western-union.png"
          alt="Western Union"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'uzbekistan-airways':
      return (
        <img
          src="/images/clients/uzbekistan-airways.png"
          alt="Uzbekistan Airways"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'irish-web':
      return (
        <img
          src="/images/clients/irish-web.png"
          alt="Irish Web Solutions"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'vtn-vcash':
      return (
        <div className="sls-client-stacked" aria-label="VTN VCASH">
          <img
            src="/images/clients/vtn.png"
            alt="VTN"
            className="sls-client-img sls-client-img--stacked"
            loading="lazy"
          />
          <img
            src="/images/clients/vcash.png"
            alt="VCASH"
            className="sls-client-img sls-client-img--stacked"
            loading="lazy"
          />
        </div>
      );

    case 'tph':
      return (
        <img
          src="/images/clients/tph.png"
          alt="TPH The Printing House"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'clean-cayman':
      return (
        <img
          src="/images/clients/clean-cayman.png"
          alt="Clean Cayman"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'tvs':
      return (
        <img
          src="/images/clients/tvs.png"
          alt="TVS Motor"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'mercedes-benz':
      return (
        <img
          src="/images/clients/mercedes-benz.png"
          alt="Mercedes-Benz"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'hyundai':
      return (
        <img
          src="/images/clients/hyundai.png"
          alt="Hyundai India"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'vestas-india':
      return (
        <img
          src="/images/clients/vestas-india.png"
          alt="Vestas India"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'hindustan-motors':
      return (
        <img
          src="/images/clients/hindustan-motors.png"
          alt="Hindustan Motors"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'zoho':
      return (
        <img
          src="/images/clients/zoho.png"
          alt="Zoho"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'coast-guard':
      return (
        <img
          src="/images/clients/coast-guard.png"
          alt="Indian Coast Guard"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'congress':
      return (
        <img
          src="/images/clients/congress.png"
          alt="Indian National Congress"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'csk':
      return (
        <img
          src="/images/clients/csk.png"
          alt="Chennai Super Kings"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'exnora':
      return (
        <img
          src="/images/clients/exnora.png"
          alt="ExNoRa International"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'witco':
      return (
        <img
          src="/images/clients/witco.png"
          alt="Witco"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'tata-communications':
      return (
        <img
          src="/images/clients/tata-communications.png"
          alt="Tata Communications"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'sunbeam-schools':
      return (
        <img
          src="/images/clients/sunbeam-schools.png"
          alt="Sunbeam Schools"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'chettinad':
      return (
        <img
          src="/images/clients/chettinad.png"
          alt="Chettinad Group of Companies"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'govt-tn':
      return (
        <img
          src="/images/clients/govt-tn.png"
          alt="Government of Tamil Nadu"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'tnpcb':
      return (
        <svg viewBox="0 0 180 72" className="sls-client-svg" role="img" aria-label="TNPCB Tamil Nadu Pollution Control Board">
          <circle cx="34" cy="34" r="16" fill="none" stroke="#1E40AF" strokeWidth="2.5" />
          <ellipse cx="34" cy="34" rx="7" ry="16" fill="none" stroke="#1E40AF" strokeWidth="1.6" />
          <line x1="18" y1="34" x2="50" y2="34" stroke="#1E40AF" strokeWidth="1.6" />
          <text
            x="58"
            y="35"
            fontFamily="Poppins, Arial, sans-serif"
            fontSize="20"
            fontWeight="800"
            fill="#1E3A8A"
          >
            TNPCB
          </text>
          <text
            x="58"
            y="49"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="7.5"
            fontWeight="700"
            fill="#334155"
          >
            Tamil Nadu Pollution Control Board
          </text>
        </svg>
      );

    case 'anjappar':
      return (
        <img
          src="/images/clients/anjappar.png"
          alt="Anjappar"
          className="sls-client-img"
          loading="lazy"
        />
      );

    case 'sdb':
      return (
        <img
          src="/images/clients/sdb.png"
          alt="SDB Since 1971"
          className="sls-client-img"
          loading="lazy"
        />
      );

    default:
      return null;
  }
};
