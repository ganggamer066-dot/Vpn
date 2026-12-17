import { LanguageCode } from '../types/vpn';

export interface TranslationStrings {
  notConnected: string;
  tapToSecure: string;
  connecting: string;
  connectingDesc: string;
  connected: string;
  connectedDesc: string;
  download: string;
  upload: string;
  loginTitle: string;
  loginEmail: string;
  loginPassword: string;
  loginError: string;
  loginBtn: string;
  loginOr: string;
  loginGoogle: string;
  mainTitle: string;
  premiumTitle: string;
  upgradePlus: string;
  upgradeDesc: string;
  feat1: string;
  feat2: string;
  feat3: string;
  feat4: string;
  month1: string;
  year1: string;
  save49: string;
  payUpi: string;
  utrPlaceholder: string;
  verifyBtn: string;
  privacyTitle: string;
  privacyDesc: string;
  iAgree: string;
  paymentVerified: string;
  welcomePlus: string;
  continueBtn: string;
  biometricLock: string;
  biometricLockDesc: string;
  dataUsage: string;
  downloaded: string;
  uploaded: string;
  totalUsage: string;
  autoReconnect: string;
  autoReconnectDesc: string;
  highPingWarning: string;
  systemTheme: string;
  systemThemeDesc: string;
  dnsSettings: string;
  dnsSettingsDesc: string;
  dnsAutomatic: string;
  faqTitle: string;
  faqDesc: string;
  faqQ1: string;
  faqA1: string;
  faqQ2: string;
  faqA2: string;
  faqQ3: string;
  faqA3: string;
  faqQ4: string;
  faqA4: string;
  closeBtn: string;
  runSpeedTest: string;
  speedTestRunning: string;
  fastest: string;
  recentServers: string;
  allServers: string;
  latency: string;
  connectionMap: string;
  currentServer: string;
  smartProxy: string;
  smartProxyDesc: string;
  killSwitch: string;
  killSwitchDesc: string;
  batterySaver: string;
  batterySaverDesc: string;
  launchStartup: string;
  launchStartupDesc: string;
  language: string;
  languageDesc: string;
  selectServer: string;
  searchPlaceholder: string;
  load: string;
  biometricFailed: string;
  notConnectedToast: string;
}

export const translations: Record<LanguageCode, TranslationStrings> = {
  en: {
    notConnected: 'Not Connected',
    tapToSecure: 'Tap the button to secure your connection.',
    connecting: 'Connecting...',
    connectingDesc: 'Securing your connection...',
    connected: 'Connected',
    connectedDesc: 'Your IP is hidden. Data is encrypted.',
    download: 'Download',
    upload: 'Upload',
    loginTitle: 'Secure VPN - Login',
    loginEmail: 'Email (Gmail) or Mobile Number',
    loginPassword: 'Password',
    loginError: 'Please enter email/mobile and password',
    loginBtn: 'Login',
    loginOr: 'OR',
    loginGoogle: 'Continue with Google',
    mainTitle: 'Secure VPN',
    premiumTitle: 'ProtonVPN Plus',
    upgradePlus: 'Upgrade to Plus',
    upgradeDesc: 'Get the most out of your privacy.',
    feat1: 'Highest speed servers (up to 10 Gbps)',
    feat2: 'Protect up to 10 devices at once',
    feat3: 'Strict no-logs policy',
    feat4: 'Access blocked content & streaming',
    month1: '1 Month',
    year1: '1 Year',
    save49: 'Save 49%',
    payUpi: 'Pay via UPI',
    utrPlaceholder: 'Enter UTR / Transaction ID',
    verifyBtn: 'Verify Payment',
    privacyTitle: 'Privacy Policy',
    privacyDesc:
      'We value your privacy. This VPN application does not log your browsing history, traffic destination, data content, or DNS queries. Your connection is highly secured and encrypted. We ensure high-speed data transmission while maintaining strict privacy standards.',
    iAgree: 'I Agree',
    paymentVerified: 'Payment Verified',
    welcomePlus: 'Welcome to Plus! Your premium plan is now active.',
    continueBtn: 'Continue',
    biometricLock: 'Biometric Lock',
    biometricLockDesc: 'Require fingerprint/face to toggle connection',
    dataUsage: 'Data Usage (Session)',
    downloaded: 'Downloaded',
    uploaded: 'Uploaded',
    totalUsage: 'Total',
    autoReconnect: 'Auto-Reconnect',
    autoReconnectDesc: 'Reconnect automatically if dropped',
    highPingWarning: 'High latency detected. Performance may be degraded.',
    systemTheme: 'System Theme',
    systemThemeDesc: 'Auto-switch between dark and light modes',
    dnsSettings: 'DNS Settings',
    dnsSettingsDesc: 'Select your preferred DNS resolver',
    dnsAutomatic: 'Automatic',
    faqTitle: 'FAQ',
    faqDesc: 'Common questions & support',
    faqQ1: 'How secure is my connection?',
    faqA1:
      'Your connection is secured with military-grade AES-256 encryption. We also support advanced protocols like WireGuard and OpenVPN to ensure your data remains completely private.',
    faqQ2: 'Do you keep any logs?',
    faqA2:
      'No. We have a strict zero-logs policy. We do not track, collect, or share your browsing history, traffic destination, or DNS queries.',
    faqQ3: 'Will the VPN slow down my internet?',
    faqA3:
      'While any VPN can slightly reduce speeds due to encryption overhead, our ultra-fast servers (up to 10 Gbps) ensure you experience minimal impact on speed or latency.',
    faqQ4: 'Connectivity Tips',
    faqA4:
      'If you experience high latency or connection drops, try switching your protocol (e.g., swapping between WireGuard and OpenVPN) in settings, or select a different server.',
    closeBtn: 'Close',
    runSpeedTest: 'Run Speed Test',
    speedTestRunning: 'Testing...',
    fastest: 'Fastest',
    recentServers: 'Recent Servers',
    allServers: 'All Servers',
    latency: 'Latency (ms) - Last 60s',
    connectionMap: 'Connection Map',
    currentServer: 'Current Server',
    smartProxy: 'Smart Proxy',
    smartProxyDesc: 'Route app traffic via proxy',
    killSwitch: 'Kill Switch',
    killSwitchDesc: 'Block internet if VPN drops',
    batterySaver: 'Battery Saver',
    batterySaverDesc: 'Reduce animations when disconnected',
    launchStartup: 'Launch at Startup',
    launchStartupDesc: 'Connect automatically on open',
    language: 'Language',
    languageDesc: 'Select app language',
    selectServer: 'Select Server',
    searchPlaceholder: 'Search by name or country...',
    load: 'Load',
    biometricFailed: 'Biometric authentication failed or was canceled.',
    notConnectedToast: 'Not Connected',
  },
  es: {
    notConnected: 'Desconectado',
    tapToSecure: 'Toca el botón para asegurar tu conexión.',
    connecting: 'Conectando...',
    connectingDesc: 'Conectando al servidor...',
    connected: 'Conectado de forma segura',
    connectedDesc: 'Tu tráfico está encriptado y enrutado de forma segura.',
    download: 'Descarga',
    upload: 'Carga',
    loginTitle: 'VPN Seguro - Iniciar Sesión',
    loginEmail: 'Correo o Número de Móvil',
    loginPassword: 'Contraseña',
    loginError: 'Por favor ingrese correo/móvil y contraseña',
    loginBtn: 'Iniciar sesión',
    loginOr: 'O',
    loginGoogle: 'Continuar con Google',
    mainTitle: 'VPN Seguro',
    premiumTitle: 'ProtonVPN Plus',
    upgradePlus: 'Actualizar a Plus',
    upgradeDesc: 'Obtenga el máximo provecho de su privacidad.',
    feat1: 'Servidores de más alta velocidad (hasta 10 Gbps)',
    feat2: 'Proteja hasta 10 dispositivos a la vez',
    feat3: 'Estricta política de no registros',
    feat4: 'Acceda a contenido bloqueado y streaming',
    month1: '1 Mes',
    year1: '1 Año',
    save49: 'Ahorre 49%',
    payUpi: 'Pagar vía UPI',
    utrPlaceholder: 'Ingrese UTR / ID de Transacción',
    verifyBtn: 'Verificar Pago',
    privacyTitle: 'Política de Privacidad',
    privacyDesc:
      'Valoramos su privacidad. Esta aplicación VPN no registra su historial de navegación, destino del tráfico, contenido de datos ni consultas DNS. Su conexión está altamente segura y encriptada. Garantizamos una transmisión de datos de alta velocidad mientras mantenemos estrictos estándares de privacidad.',
    iAgree: 'Acepto',
    paymentVerified: 'Pago Verificado',
    welcomePlus: '¡Bienvenido a Plus! Su plan premium ahora está activo.',
    continueBtn: 'Continuar',
    biometricLock: 'Bloqueo Biométrico',
    biometricLockDesc: 'Requerir huella/rostro para conectar',
    dataUsage: 'Uso de Datos (Sesión)',
    downloaded: 'Descargado',
    uploaded: 'Subido',
    totalUsage: 'Total',
    autoReconnect: 'Autoreconectar',
    autoReconnectDesc: 'Reconectar automáticamente si se cae',
    highPingWarning: 'Alta latencia detectada. El rendimiento puede degradarse.',
    systemTheme: 'Tema del sistema',
    systemThemeDesc: 'Cambiar automáticamente entre modo oscuro y claro',
    dnsSettings: 'Configuración de DNS',
    dnsSettingsDesc: 'Seleccione su resolutor de DNS preferido',
    dnsAutomatic: 'Automático',
    faqTitle: 'Preguntas Frecuentes',
    faqDesc: 'Preguntas comunes y soporte',
    faqQ1: '¿Qué tan segura es mi conexión?',
    faqA1:
      'Su conexión está asegurada con cifrado de grado militar AES-256. También admitimos protocolos avanzados como WireGuard y OpenVPN para garantizar que sus datos permanezcan completamente privados.',
    faqQ2: '¿Guardáis algún registro?',
    faqA2:
      'No. Tenemos una estricta política de no registros. No rastreamos, recopilamos ni compartimos su historial de navegación, destino de tráfico ni consultas DNS.',
    faqQ3: '¿La VPN ralentizará mi internet?',
    faqA3:
      'Aunque cualquier VPN puede reducir ligeramente la velocidad debido a la encriptación, nuestros servidores ultrarrápidos (hasta 10 Gbps) garantizan un impacto mínimo.',
    faqQ4: 'Consejos de conectividad',
    faqA4:
      'Si experimenta alta latencia o caídas, intente cambiar su protocolo (por ejemplo, de WireGuard a OpenVPN) en la configuración, o seleccione un servidor diferente.',
    closeBtn: 'Cerrar',
    runSpeedTest: 'Prueba de velocidad',
    speedTestRunning: 'Probando...',
    fastest: 'Más rápido',
    recentServers: 'Servidores recientes',
    allServers: 'Todos los servidores',
    latency: 'Latencia (ms) - Últimos 60s',
    connectionMap: 'Mapa de conexión',
    currentServer: 'Servidor actual',
    smartProxy: 'Proxy Inteligente',
    smartProxyDesc: 'Enrutar tráfico a través de proxy',
    killSwitch: 'Kill Switch',
    killSwitchDesc: 'Bloquear internet si el VPN cae',
    batterySaver: 'Ahorro de batería',
    batterySaverDesc: 'Reducir animaciones desconectado',
    launchStartup: 'Iniciar al arrancar',
    launchStartupDesc: 'Conectar automáticamente al abrir',
    language: 'Idioma',
    languageDesc: 'Seleccionar idioma',
    selectServer: 'Seleccionar servidor',
    searchPlaceholder: 'Buscar por nombre o país...',
    load: 'Carga',
    biometricFailed: 'La autenticación biométrica falló o fue cancelada.',
    notConnectedToast: 'Desconectado',
  },
  fr: {
    notConnected: 'Non Connecté',
    tapToSecure: 'Appuyez sur le bouton pour sécuriser.',
    connecting: 'Connexion...',
    connectingDesc: 'Connexion au serveur...',
    connected: 'Connecté en toute sécurité',
    connectedDesc: 'Votre trafic est crypté et sécurisé.',
    download: 'Télécharger',
    upload: 'Téléverser',
    loginTitle: 'VPN Sécurisé - Connexion',
    loginEmail: 'E-mail ou Numéro de Mobile',
    loginPassword: 'Mot de passe',
    loginError: 'Veuillez entrer e-mail/mobile et mot de passe',
    loginBtn: 'Se connecter',
    loginOr: 'OU',
    loginGoogle: 'Continuer avec Google',
    mainTitle: 'VPN Sécurisé',
    premiumTitle: 'ProtonVPN Plus',
    upgradePlus: 'Passer à Plus',
    upgradeDesc: 'Tirez le meilleur parti de votre confidentialité.',
    feat1: "Serveurs à très haut débit (jusqu'à 10 Gbps)",
    feat2: "Protégez jusqu'à 10 appareils à la fois",
    feat3: 'Politique stricte de non-journalisation',
    feat4: 'Accéder au contenu bloqué et au streaming',
    month1: '1 Mois',
    year1: '1 An',
    save49: 'Économisez 49%',
    payUpi: 'Payer via UPI',
    utrPlaceholder: 'Entrer UTR / ID de Transaction',
    verifyBtn: 'Vérifier le Paiement',
    privacyTitle: 'Politique de Confidentialité',
    privacyDesc:
      "Nous tenons à votre vie privée. Cette application VPN ne conserve pas d'historique de navigation, la destination du trafic, le contenu des données, ou requêtes DNS. Votre connexion est cryptée. Nous assurons la transmission à haute vitesse en respectant les normes de confidentialité.",
    iAgree: "J'accepte",
    paymentVerified: 'Paiement Vérifié',
    welcomePlus: 'Bienvenue dans Plus! Votre plan premium est maintenant actif.',
    continueBtn: 'Continuer',
    biometricLock: 'Verrouillage Biométrique',
    biometricLockDesc: 'Nécessite empreinte/visage pour connecter',
    dataUsage: 'Données Utilisées',
    downloaded: 'Téléchargé',
    uploaded: 'Téléversé',
    totalUsage: 'Total',
    autoReconnect: 'Reconnexion Auto',
    autoReconnectDesc: 'Reconnecter automatiquement si coupé',
    highPingWarning: 'Latence élevée détectée. Les performances peuvent être dégradées.',
    systemTheme: 'Thème du système',
    systemThemeDesc: 'Basculer auto. entre les modes sombre et clair',
    dnsSettings: 'Paramètres DNS',
    dnsSettingsDesc: 'Sélectionnez votre résolveur DNS préféré',
    dnsAutomatic: 'Automatique',
    faqTitle: 'FAQ',
    faqDesc: 'Questions courantes et support',
    faqQ1: 'Quelle est la sécurité de ma connexion ?',
    faqA1:
      'Votre connexion est sécurisée avec un cryptage militaire AES-256. Nous prenons également en charge des protocoles avancés comme WireGuard et OpenVPN.',
    faqQ2: 'Conservez-vous des journaux ?',
    faqA2:
      'Non. Nous avons une politique stricte de zéro journal. Nous ne suivons, ne collectons ni ne partageons votre historique de navigation.',
    faqQ3: 'Le VPN va-t-il ralentir mon internet ?',
    faqA3:
      "Bien que tout VPN puisse réduire légèrement les vitesses, nos serveurs ultra-rapides (jusqu'à 10 Gbps) garantissent un impact minimal.",
    faqQ4: 'Conseils de connectivité',
    faqA4:
      'Si vous rencontrez une latence élevée ou des interruptions, essayez de changer de protocole (par exemple, de WireGuard à OpenVPN) dans les paramètres, ou choisissez un autre serveur.',
    closeBtn: 'Fermer',
    runSpeedTest: 'Test de vitesse',
    speedTestRunning: 'Test...',
    fastest: 'Le plus rapide',
    recentServers: 'Serveurs récents',
    allServers: 'Tous les serveurs',
    latency: 'Latence (ms) - 60s',
    connectionMap: 'Carte de connexion',
    currentServer: 'Serveur actuel',
    smartProxy: 'Proxy intelligent',
    smartProxyDesc: 'Acheminer le trafic via un proxy',
    killSwitch: 'Kill Switch',
    killSwitchDesc: "Bloquer l'internet si le VPN tombe",
    batterySaver: 'Économiseur de batterie',
    batterySaverDesc: "Réduire l'animation déconnectée",
    launchStartup: 'Lancer au démarrage',
    launchStartupDesc: "Se connecter à l'ouverture",
    language: 'Langue',
    languageDesc: 'Choisir la langue',
    selectServer: 'Choisir un serveur',
    searchPlaceholder: 'Rechercher par nom ou pays...',
    load: 'Charge',
    biometricFailed: "L'authentification biométrique a échoué ou a été annulée.",
    notConnectedToast: 'Non Connecté',
  },
  de: {
    notConnected: 'Nicht verbunden',
    tapToSecure: 'Tippen Sie auf die Schaltfläche.',
    connecting: 'Verbinde...',
    connectingDesc: 'Verbinde mit Server...',
    connected: 'Sicher verbunden',
    connectedDesc: 'Ihr Datenverkehr ist verschlüsselt.',
    download: 'Download',
    upload: 'Upload',
    loginTitle: 'Sicheres VPN - Login',
    loginEmail: 'E-Mail oder Handynummer',
    loginPassword: 'Passwort',
    loginError: 'Bitte E-Mail/Handynummer und Passwort eingeben',
    loginBtn: 'Anmelden',
    loginOr: 'ODER',
    loginGoogle: 'Weiter mit Google',
    mainTitle: 'Sicheres VPN',
    premiumTitle: 'ProtonVPN Plus',
    upgradePlus: 'Auf Plus upgraden',
    upgradeDesc: 'Holen Sie das Beste aus Ihrer Privatsphäre.',
    feat1: 'Höchstgeschwindigkeitsserver (bis zu 10 Gbps)',
    feat2: 'Schützen Sie bis zu 10 Geräte gleichzeitig',
    feat3: 'Strikte No-Logs-Richtlinie',
    feat4: 'Zugriff auf blockierte Inhalte & Streaming',
    month1: '1 Monat',
    year1: '1 Jahr',
    save49: 'Sparen Sie 49%',
    payUpi: 'Über UPI bezahlen',
    utrPlaceholder: 'UTR / Transaktions-ID eingeben',
    verifyBtn: 'Zahlung überprüfen',
    privacyTitle: 'Datenschutzrichtlinie',
    privacyDesc:
      'Wir schätzen Ihre Privatsphäre. Diese VPN-Anwendung protokolliert nicht Ihren Browserverlauf, Ihr Verkehrsziel, Ihren Dateninhalt oder Ihre DNS-Anfragen. Ihre Verbindung ist hochgradig sicher und verschlüsselt.',
    iAgree: 'Ich stimme zu',
    paymentVerified: 'Zahlung bestätigt',
    welcomePlus: 'Willkommen bei Plus! Ihr Premium-Plan ist nun aktiv.',
    continueBtn: 'Weiter',
    biometricLock: 'Biometrische Sperre',
    biometricLockDesc: 'Fingerabdruck/Gesicht zum Verbinden erforderlich',
    dataUsage: 'Datenverbrauch',
    downloaded: 'Heruntergeladen',
    uploaded: 'Hochgeladen',
    totalUsage: 'Gesamt',
    autoReconnect: 'Auto-Wiederverbinden',
    autoReconnectDesc: 'Automatisch neu verbinden bei Abbruch',
    highPingWarning: 'Hohe Latenz erkannt. Leistung kann beeinträchtigt sein.',
    systemTheme: 'System-Design',
    systemThemeDesc: 'Automatisch zwischen Dunkel- und Hellmodus wechseln',
    dnsSettings: 'DNS-Einstellungen',
    dnsSettingsDesc: 'Wählen Sie Ihren bevorzugten DNS-Resolver',
    dnsAutomatic: 'Automatisch',
    faqTitle: 'FAQ',
    faqDesc: 'Häufige Fragen & Support',
    faqQ1: 'Wie sicher ist meine Verbindung?',
    faqA1:
      'Ihre Verbindung ist mit militärischer AES-256-Verschlüsselung gesichert. Wir unterstützen auch fortschrittliche Protokolle wie WireGuard und OpenVPN.',
    faqQ2: 'Führen Sie Protokolle?',
    faqA2:
      'Nein. Wir haben eine strikte Keine-Protokolle-Richtlinie. Wir verfolgen oder sammeln Ihren Browserverlauf nicht.',
    faqQ3: 'Wird das VPN mein Internet verlangsamen?',
    faqA3:
      'Obwohl jedes VPN die Geschwindigkeit leicht reduzieren kann, sorgen unsere ultraschnellen Server für minimale Auswirkungen.',
    faqQ4: 'Verbindungstipps',
    faqA4:
      'Bei hoher Latenz oder Verbindungsabbrüchen versuchen Sie, das Protokoll in den Einstellungen zu wechseln (z. B. von WireGuard zu OpenVPN) oder wählen Sie einen anderen Server.',
    closeBtn: 'Schließen',
    runSpeedTest: 'Geschwindigkeitstest',
    speedTestRunning: 'Testen...',
    fastest: 'Schnellster',
    recentServers: 'Letzte Server',
    allServers: 'Alle Server',
    latency: 'Latenz (ms) - Letzte 60s',
    connectionMap: 'Verbindungskarte',
    currentServer: 'Aktueller Server',
    smartProxy: 'Smart Proxy',
    smartProxyDesc: 'Verkehr über Proxy umleiten',
    killSwitch: 'Kill Switch',
    killSwitchDesc: 'Internet blockieren bei VPN-Abbruch',
    batterySaver: 'Energiesparmodus',
    batterySaverDesc: 'Animationen reduzieren',
    launchStartup: 'Beim Start ausführen',
    launchStartupDesc: 'Automatisch verbinden',
    language: 'Sprache',
    languageDesc: 'Sprache wählen',
    selectServer: 'Server auswählen',
    searchPlaceholder: 'Suche nach Name oder Land...',
    load: 'Auslastung',
    biometricFailed: 'Biometrische Authentifizierung fehlgeschlagen oder abgebrochen.',
    notConnectedToast: 'Nicht verbunden',
  },
};
