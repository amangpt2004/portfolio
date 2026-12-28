/**
 * Medico Interactive 360 Experience - Chapters & Feature Timeline Data
 * Verified against the authentic Medico native Android screen recording (medico-showcase-recording.mp4).
 * Screen resolution: 864x1936 | AMOLED 20:9 | 60.1s native runtime.
 */

export const MEDICO_DEVICE_SPECS = {
  name: 'POCO F6',
  finish: 'Dark Black / Obsidian Matte Titanium',
  chipset: 'Snapdragon® 8s Gen 3 Mobile Platform',
  display: '6.67" CrystalRes 1.5K Flow AMOLED (120Hz, 2400 nits)',
  screenResolution: '2712 × 1220 pixels',
  screenAspectRatio: '20:9 (864 × 1936 video aspect)',
  bezels: '1.35mm Ultra-Slim Symmetrical',
  cameraModule: '50MP Sony IMX882 OIS + 8MP Ultra-Wide + PPG Sensor Array',
  dimensions: {
    width: 2.42,
    height: 5.22,
    depth: 0.22,
  },
}

export const MEDICO_CHAPTERS = [
  {
    id: 'auth-access',
    number: '01',
    name: 'Access & Auth',
    subtitle: 'Secure Android Google Sign-In & Offline Credentials',
    category: 'Authentication & Security',
    accentColor: '#10b981', // Emerald
    theme: 'emerald',
    screenImage: '/assets/medico-reminder-home.webp',
    fallbackImage: '/assets/medico-reminder-home.webp',
    videoTime: { start: 0.0, end: 5.0 },
    preferredRotation: { x: 0.04, y: 0.0 }, // Front-facing
    cameraFov: 38,
    telemetry: {
      badge: 'SECURE ENCRYPTED',
      metric: 'OAuth 2.0',
      label: 'Google Identity Services',
      status: 'Token Encrypted',
    },
    specs: [
      { label: 'Security Layer', value: 'Android Keystore AES-256 encrypted credential storage' },
      { label: 'Authentication', value: 'One-tap Google Identity Services with local token refresh' },
      { label: 'Architecture', value: 'Kotlin Jetpack Compose Material 3 dark neo-glass design' },
    ],
    hotspots: [
      {
        id: 'auth-badge',
        label: 'Platform Android',
        detail: 'Hardware-backed biometric and credential encryption running locally.',
        position: { x: -1.65, y: 1.2, z: 0.2 },
        align: 'left',
      },
      {
        id: 'auth-google',
        label: 'Google Sign-In Trigger',
        detail: 'Seamless OAuth authentication with zero-friction device account sync.',
        position: { x: 1.65, y: -0.9, z: 0.2 },
        align: 'right',
      },
    ],
  },
  {
    id: 'health-hub',
    number: '02',
    name: 'Health Hub',
    subtitle: "Today's Schedule & Room DB Routine Engine",
    category: 'Central Command',
    accentColor: '#10b981', // Emerald
    theme: 'emerald',
    screenImage: '/assets/medico-reminder-home.webp',
    fallbackImage: '/assets/medico-reminder-home.webp',
    videoTime: { start: 5.5, end: 11.0 },
    preferredRotation: { x: 0.04, y: 0.0 }, // Front-facing
    cameraFov: 38,
    telemetry: {
      badge: 'OFFLINE-FIRST ROOM DB',
      metric: 'Zero-Latency',
      label: 'Local SQLite Reactive Flow',
      status: 'Synchronized',
    },
    specs: [
      { label: 'Schedule Engine', value: 'Room DAO reactive Flow streams with instant UI updates' },
      { label: 'Alarm System', value: 'Android AlarmManager exact alarms with Doze bypass' },
      { label: 'Navigation', value: 'Persistent bottom navigation connecting Home, Clinical, Wellness & Profile' },
    ],
    hotspots: [
      {
        id: 'hh-schedule',
        label: "Today's Schedule",
        detail: "Real-time medication queue from local Room DB with 'Set your schedule' trigger.",
        position: { x: -1.65, y: 0.9, z: 0.2 },
        align: 'left',
      },
      {
        id: 'hh-news',
        label: 'Live News Feed',
        detail: 'Dynamic health advisory aggregation with pull-to-refresh coroutines.',
        position: { x: 1.65, y: -0.4, z: 0.2 },
        align: 'right',
      },
    ],
  },
  {
    id: 'clinical-suite',
    number: '03',
    name: 'Clinical Suite',
    subtitle: 'Diagnostic Modules, Daily Reports & Hardware PPG',
    category: 'Clinical Intelligence',
    accentColor: '#06b6d4', // Cyan
    theme: 'cyan',
    screenImage: '/assets/medico-reminder-ai-health-buddy.webp',
    fallbackImage: '/assets/medico-reminder-ai-health-buddy.webp',
    videoTime: { start: 11.0, end: 14.5 },
    preferredRotation: { x: 0.05, y: 0.10 }, // Subtle 3/4 right
    cameraFov: 38,
    telemetry: {
      badge: 'CLINICAL TELEMETRY',
      metric: '120Hz Flow',
      label: 'Dynamic Card Carousel',
      status: 'Ready',
    },
    specs: [
      { label: 'Diagnostic Suite', value: 'Unified clinical module launcher (AI Buddy, Daily Reports, PPG Monitor)' },
      { label: 'Status Carousel', value: 'Horizontal pager syncing hydration, steps, and compliance' },
      { label: 'State Management', value: 'Android Jetpack ViewModel with immutable UiState data classes' },
    ],
    hotspots: [
      {
        id: 'cs-carousel',
        label: 'Intake Carousel',
        detail: 'Hydration 2.5L volume tracker with real-time intake verification.',
        position: { x: 1.65, y: 1.1, z: 0.2 },
        align: 'right',
      },
      {
        id: 'cs-reports',
        label: 'Daily Reports',
        detail: 'Longitudinal biomarker trends and patient analytics.',
        position: { x: -1.65, y: -0.6, z: 0.2 },
        align: 'left',
      },
    ],
  },
  {
    id: 'water-protocol',
    number: '04',
    name: 'Water Protocol',
    subtitle: 'Dynamic 2.5L Hydration Tracking & Sleep Detection',
    category: 'Hydration & Recovery',
    accentColor: '#38bdf8', // Light Blue
    theme: 'cyan',
    screenImage: '/assets/medico-reminder-screenshot-4.webp',
    fallbackImage: '/assets/medico-reminder-screenshot-4.webp',
    videoTime: { start: 14.5, end: 18.5 },
    preferredRotation: { x: 0.04, y: -0.08 }, // Subtle left angle
    cameraFov: 38,
    telemetry: {
      badge: 'METABOLIC HYDRATION',
      metric: '2.5 L Daily',
      label: 'Volume Target Protocol',
      status: 'Active Tracking',
    },
    specs: [
      { label: 'Context Modes', value: 'Normal, Work, Workout, Hot Day, and Recovery fluid algorithms' },
      { label: 'Volume Increments', value: 'Quick one-tap logging (250ml fractions) with local persistence' },
      { label: 'Sleep Quality', value: 'Circadian shift detection coordinating nightly rest protocols' },
    ],
    hotspots: [
      {
        id: 'wp-add',
        label: '+ Add Water Action',
        detail: 'Instant logging button triggering reactive fluid recalculation.',
        position: { x: 1.65, y: 0.2, z: 0.2 },
        align: 'right',
      },
      {
        id: 'wp-sleep',
        label: 'Sleep Quality Intelligence',
        detail: 'Background shift detection monitoring nighttime circadian stability.',
        position: { x: -1.65, y: -1.1, z: 0.2 },
        align: 'left',
      },
    ],
  },
  {
    id: 'ai-health-buddy',
    number: '05',
    name: 'AI Health Buddy',
    subtitle: 'Neural Sync Active with Dynamic Pulse Orb Visualizer',
    category: 'Conversational Intelligence',
    accentColor: '#06b6d4', // Cyan
    theme: 'cyan',
    screenImage: '/assets/medico-reminder-ai-health-buddy.webp',
    fallbackImage: '/assets/medico-reminder-ai-health-buddy.webp',
    videoTime: { start: 18.5, end: 23.0 },
    preferredRotation: { x: 0.05, y: 0.12 }, // Slight right angle
    cameraFov: 38,
    telemetry: {
      badge: 'NEURAL SYNC: ACTIVE',
      metric: '< 240ms',
      label: 'LLM Inference Latency',
      status: 'Live Connected',
    },
    specs: [
      { label: 'Conversational Core', value: 'Low-latency Groq / Gemini medical guardrail inference' },
      { label: 'Visualizer Orb', value: 'Real-time Canvas-rendered chromatic shader pulsating with connection state' },
      { label: 'Voice Processing', value: 'Android SpeechRecognizer voice-to-text input with medical dictionary' },
    ],
    hotspots: [
      {
        id: 'ai-orb',
        label: 'Chromatic Neural Orb',
        detail: 'Multi-hue pulsating visualizer indicating active AI readiness and neural sync.',
        position: { x: 1.65, y: 0.9, z: 0.2 },
        align: 'right',
      },
      {
        id: 'ai-mic',
        label: 'Speech / Audio Input',
        detail: 'Microphone integration allowing hands-free patient symptom reporting.',
        position: { x: -1.65, y: -1.2, z: 0.2 },
        align: 'left',
      },
    ],
  },
  {
    id: 'ai-chat',
    number: '06',
    name: 'AI Clinical Chat',
    subtitle: 'Interactive Natural Language Medical Querying',
    category: 'Conversational Intelligence',
    accentColor: '#10b981', // Emerald
    theme: 'emerald',
    screenImage: '/assets/medico-reminder-ai-health-buddy.webp',
    fallbackImage: '/assets/medico-reminder-ai-health-buddy.webp',
    videoTime: { start: 23.0, end: 26.5 },
    preferredRotation: { x: 0.04, y: 0.06 },
    cameraFov: 38,
    telemetry: {
      badge: 'STREAMING INFERENCE',
      metric: 'Token Stream',
      label: 'Guardrailed Medical Output',
      status: 'Streaming',
    },
    specs: [
      { label: 'Async Coroutines', value: 'Kotlin Flow token-by-token text streaming into Compose LazyColumn' },
      { label: 'Clinical Guardrails', value: 'Automated safety classification filtering unverified medical advice' },
      { label: 'IME Integration', value: 'Smooth Android keyboard avoidance and IME insets animation' },
    ],
    hotspots: [
      {
        id: 'chat-bubble',
        label: 'Patient Query Bubble',
        detail: "Interactive chat history with verified clinical responses.",
        position: { x: 1.65, y: 1.2, z: 0.2 },
        align: 'right',
      },
    ],
  },
  {
    id: 'predictive-adherence',
    number: '07',
    name: 'Predictive Adherence',
    subtitle: 'EOD Forecast Score & Daily 8,000 Steps Counter',
    category: 'Activity & Movement',
    accentColor: '#14b8a6', // Teal
    theme: 'teal',
    screenImage: '/assets/medico-reminder-health-adherence.webp',
    fallbackImage: '/assets/medico-reminder-health-adherence.webp',
    videoTime: { start: 26.5, end: 32.0 },
    preferredRotation: { x: 0.03, y: -0.10 }, // Subtle left angle
    cameraFov: 38,
    telemetry: {
      badge: 'HARDWARE STEP COUNTER',
      metric: '8,000 Goal',
      label: 'Sensor.TYPE_STEP_COUNTER',
      status: 'Tracking Active',
    },
    specs: [
      { label: 'Hardware Sensor', value: 'Low-power Android Step Counter sensor running in background daemon' },
      { label: 'Caloric Estimation', value: 'Metabolic Equivalent of Task (MET) calculations for distance & kcal' },
      { label: 'Adherence Model', value: 'End-of-day predictive compliance forecasting based on hourly habits' },
    ],
    hotspots: [
      {
        id: 'adh-forecast',
        label: 'EOD Forecast Score',
        detail: 'Predictive AI calculating probability of completing all daily medical doses.',
        position: { x: -1.65, y: 1.1, z: 0.2 },
        align: 'left',
      },
      {
        id: 'adh-steps',
        label: 'Step Tracking Ring',
        detail: 'Hardware accelerometer calculating steps, kilometers walked, and calories burned.',
        position: { x: 1.65, y: -0.4, z: 0.2 },
        align: 'right',
      },
    ],
  },
  {
    id: 'ppg-heart-rate',
    number: '08',
    name: 'PPG Heart Rate & Diagnostics',
    subtitle: 'CameraX Optical Pulse Sensor & Daily Reports Suite',
    category: 'Hardware Sensor Sensing',
    accentColor: '#f43f5e', // Rose/Ruby
    theme: 'rose',
    screenImage: '/assets/medico-reminder-ai-health-buddy.webp',
    fallbackImage: '/assets/medico-reminder-ai-health-buddy.webp',
    videoTime: { start: 32.0, end: 38.5 },
    preferredRotation: { x: 0.05, y: Math.PI }, // 180° REAR VIEW - showcases the POCO F6 rear camera and pulsing PPG sensor!
    cameraFov: 38,
    telemetry: {
      badge: 'OPTICAL PPG SENSOR',
      metric: '30 FPS CameraX',
      label: 'Red-Channel Blood Oscillation',
      status: '72 BPM Synchronized',
    },
    specs: [
      { label: 'Sensing Technology', value: 'CameraX photoplethysmography sampling micro-luminescence variations' },
      { label: 'Hardware Array', value: 'POCO F6 50MP Sony IMX882 + flash illuminating capillary beds' },
      { label: 'Signal Processing', value: 'Fast Fourier Transform (FFT) peak detection extracting pulse rate in BPM' },
    ],
    hotspots: [
      {
        id: 'ppg-rear-lens',
        label: '50MP OIS Camera Module',
        detail: 'POCO F6 primary sensor capturing 30fps red-channel vascular pulse variations.',
        position: { x: -1.65, y: 1.2, z: 0.2 },
        align: 'left',
      },
      {
        id: 'ppg-diode',
        label: 'Rear Ring Flash & PPG Diode',
        detail: 'High-intensity dual LED array illuminating fingertip for optical absorption analysis.',
        position: { x: 1.65, y: 0.6, z: 0.2 },
        align: 'right',
      },
    ],
  },
  {
    id: 'news-quick-actions',
    number: '09',
    name: 'Health Alerts & Actions',
    subtitle: 'FDA/WHO Ingestion, Add Medication & Rx Scanner',
    category: 'Public Health & Ingestion',
    accentColor: '#f59e0b', // Amber
    theme: 'amber',
    screenImage: '/assets/medico-reminder-home.webp',
    fallbackImage: '/assets/medico-reminder-home.webp',
    videoTime: { start: 38.5, end: 46.5 },
    preferredRotation: { x: 0.04, y: 0.0 }, // Front-facing
    cameraFov: 38,
    telemetry: {
      badge: 'LIVE CDC / FDA RECALLS',
      metric: 'Real-Time Feed',
      label: 'Public Advisory Ingestion',
      status: 'Updated',
    },
    specs: [
      { label: 'Alert Feeds', value: 'Coroutines-based RSS/JSON parser consuming FDA recall advisories and WHO alerts' },
      { label: 'Quick Actions', value: 'One-tap triggers for Add Medication, Scan Prescription, and Medical Reports' },
      { label: 'Prescription OCR', value: 'ML Kit on-device Text Recognition reading medication dosage labels' },
    ],
    hotspots: [
      {
        id: 'qa-fda',
        label: 'FDA Recall Alerts',
        detail: 'Real-time safety cards alerting patients to contaminated medications or recalls.',
        position: { x: 1.65, y: 0.8, z: 0.2 },
        align: 'right',
      },
      {
        id: 'qa-scan',
        label: 'Scan Prescription',
        detail: 'On-device camera OCR parsing doctor handwriting and prescription dosages.',
        position: { x: -1.65, y: -0.7, z: 0.2 },
        align: 'left',
      },
    ],
  },
  {
    id: 'wellness-protocol',
    number: '10',
    name: 'Wellness Protocol',
    subtitle: 'Personalized Exercises, Diet & Recovery Plans',
    category: 'Holistic Wellness',
    accentColor: '#10b981', // Emerald
    theme: 'emerald',
    screenImage: '/assets/medico-reminder-health-adherence.webp',
    fallbackImage: '/assets/medico-reminder-health-adherence.webp',
    videoTime: { start: 46.5, end: 51.5 },
    preferredRotation: { x: 0.04, y: -0.06 },
    cameraFov: 38,
    telemetry: {
      badge: 'PERSONALIZED WELLNESS',
      metric: 'Daily Plans',
      label: 'Tailored Recovery Guidance',
      status: 'Optimized',
    },
    specs: [
      { label: 'Personalized Plans', value: 'Workouts and nutrition regimens customized for chronic disease recovery' },
      { label: 'Diet Coaching', value: 'Low sodium, balanced glycemic nutrition recommendations per patient profile' },
      { label: 'Progress Tracking', value: 'Longitudinal wellness scoring encouraging sustained healthy habits' },
    ],
    hotspots: [
      {
        id: 'well-plans',
        label: 'Personalized Exercises',
        detail: 'Low-impact stretches and cardiovascular movements tailored to blood pressure stability.',
        position: { x: -1.65, y: 0.6, z: 0.2 },
        align: 'left',
      },
    ],
  },
  {
    id: 'body-mind',
    number: '11',
    name: 'Body & Mind Suite',
    subtitle: 'Stress Management, Sleep Hygiene & Missions',
    category: 'Mental & Sleep Hygiene',
    accentColor: '#818cf8', // Indigo
    theme: 'indigo',
    screenImage: '/assets/medico-reminder-screenshot-4.webp',
    fallbackImage: '/assets/medico-reminder-screenshot-4.webp',
    videoTime: { start: 51.5, end: 55.0 },
    preferredRotation: { x: 0.04, y: 0.08 },
    cameraFov: 38,
    telemetry: {
      badge: 'CIRCADIAN HYGIENE',
      metric: 'Rest Protocol',
      label: 'Guided Breath & Relaxation',
      status: 'Standby',
    },
    specs: [
      { label: 'Stress Management', value: 'Guided resonant breathing patterns reducing sympathetic nervous arousal' },
      { label: 'Sleep Hygiene', value: 'Evening notifications coordinating room dimming and bedtime pill doses' },
      { label: 'Gamification Missions', value: 'Milestone rewards boosting long-term patient medication adherence' },
    ],
    hotspots: [
      {
        id: 'bm-stress',
        label: 'Stress Management',
        detail: 'Breathing timer synchronizing heart-rate deceleration.',
        position: { x: 1.65, y: 0.5, z: 0.2 },
        align: 'right',
      },
      {
        id: 'bm-missions',
        label: 'Gamification Missions',
        detail: 'Daily streak rewards encouraging consistent adherence.',
        position: { x: -1.65, y: -0.8, z: 0.2 },
        align: 'left',
      },
    ],
  },
  {
    id: 'settings-ecosystem',
    number: '12',
    name: 'Settings & Ecosystem',
    subtitle: 'OLED Theme, Cloud Backup & Developer Telemetry',
    category: 'Ecosystem & Customization',
    accentColor: '#10b981', // Emerald
    theme: 'emerald',
    screenImage: '/medico-schedule.png',
    fallbackImage: '/medico-schedule.png',
    videoTime: { start: 55.0, end: 58.0 },
    preferredRotation: { x: 0.05, y: 0.14 },
    cameraFov: 38,
    telemetry: {
      badge: 'ECOSYSTEM CONFIG',
      metric: 'Pure Dark OLED',
      label: 'Flow AMOLED Optimization',
      status: 'Active',
    },
    specs: [
      { label: 'OLED Dark Mode', value: 'Pure #000000 true-black styling saving POCO F6 AMOLED battery power' },
      { label: 'Data & Privacy', value: 'Encrypted local SQLite backup & restore with biometric access lock' },
      { label: 'Developer Info', value: 'Aman Gupta engineering credits, contact bridges, and pet buddy selector' },
    ],
    hotspots: [
      {
        id: 'set-theme',
        label: 'Theme Customization',
        detail: 'Dynamic Jetpack Compose runtime theme switcher.',
        position: { x: -1.65, y: 0.9, z: 0.2 },
        align: 'left',
      },
      {
        id: 'set-backup',
        label: 'Backup & Restore',
        detail: 'Secure encrypted export of patient vitals and medication history.',
        position: { x: 1.65, y: -0.3, z: 0.2 },
        align: 'right',
      },
    ],
  },
]
