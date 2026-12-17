export function TestingCardIcon({ iconKey, size = 60, className = '' }) {
  if (iconKey === 'vitalgest-r1') {
    // Escudo E2E + navegador / inspección de manipulación de URLs
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Ventana de navegador */}
        <rect
          x="6"
          y="10"
          width="44"
          height="34"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.4"
          fill="rgba(255,255,255,0.06)"
        />
        <line x1="6" y1="20" x2="50" y2="20" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="15" r="1.6" fill="currentColor" />
        <circle cx="17" cy="15" r="1.6" fill="currentColor" />
        {/* Barra URL manipulada */}
        <rect
          x="22"
          y="13"
          width="23"
          height="4"
          rx="2"
          fill="rgba(110, 231, 249, 0.35)"
        />
        <path
          d="M15 29 L19 33 L15 37 M23 37 H31"
          stroke="#67e8f9"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Escudo de seguridad E2E superpuesto */}
        <path
          d="M45 27 L57 31.5 V41 C57 48.5 51.8 53.8 45 56 C38.2 53.8 33 48.5 33 41 V31.5 L45 27 Z"
          fill="rgba(12, 22, 44, 0.92)"
          stroke="#67e8f9"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M40.5 41.5 L43.8 44.8 L50 38.2"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (iconKey === 'vitalgest-r2') {
    // Tablero Checklist VitalGest en 3 niveles (Unitario, Integración, E2E)
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Portapapeles */}
        <rect
          x="12"
          y="12"
          width="38"
          height="46"
          rx="5"
          stroke="currentColor"
          strokeWidth="2.4"
          fill="rgba(255,255,255,0.06)"
        />
        {/* Clip superior */}
        <rect
          x="23"
          y="7"
          width="16"
          height="8"
          rx="3"
          fill="rgba(12, 22, 44, 0.95)"
          stroke="#34d399"
          strokeWidth="2.2"
        />
        {/* 3 niveles de pruebas con checkmarks */}
        <path
          d="M19 25.5 L21.8 28.2 L26.5 23.2"
          stroke="#34d399"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="31" y1="26" x2="43" y2="26" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

        <path
          d="M19 36.5 L21.8 39.2 L26.5 34.2"
          stroke="#34d399"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="31" y1="37" x2="43" y2="37" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

        <path
          d="M19 47.5 L21.8 50.2 L26.5 45.2"
          stroke="#34d399"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="31" y1="48" x2="40" y2="48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

        {/* Insignia de capas (3 niveles) */}
        <circle
          cx="49"
          cy="47"
          r="9"
          fill="rgba(12, 22, 44, 0.95)"
          stroke="#34d399"
          strokeWidth="2.2"
        />
        <path
          d="M45 45 L49 42.8 L53 45 L49 47.2 Z M45 48.5 L49 50.7 L53 48.5"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Default / 'pdf-generator': Documento PDF con pliegue e insignia de test verificado
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Hoja de documento con esquina doblada */}
      <path
        d="M14 8 H38 L48 18 V54 C48 55.7 46.7 57 45 57 H14 C12.3 57 11 55.7 11 54 V11 C11 9.3 12.3 8 14 8 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        fill="rgba(255,255,255,0.06)"
        strokeLinejoin="round"
      />
      <path
        d="M38 8 V18 H48"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Etiqueta PDF */}
      <rect
        x="16"
        y="24"
        width="24"
        height="11"
        rx="2.5"
        fill="rgba(192, 132, 252, 0.25)"
        stroke="#c084fc"
        strokeWidth="1.8"
      />
      <text
        x="28"
        y="32.3"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="8.2"
        fontWeight="700"
        fontFamily="monospace"
      >
        PDF
      </text>
      {/* Líneas HTML -> PDF */}
      <line x1="17" y1="42" x2="37" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <line x1="17" y1="48" x2="32" y2="48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

      {/* Medalla de verificación de pruebas */}
      <circle
        cx="47"
        cy="47"
        r="9.5"
        fill="rgba(12, 22, 44, 0.95)"
        stroke="#c084fc"
        strokeWidth="2.3"
      />
      <path
        d="M43 47.2 L45.8 50 L51.5 44.2"
        stroke="#ffffff"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
