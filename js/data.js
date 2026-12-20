// ---------- Data (grounded specs + generated imagery) ----------
    const IMG_HELLCAT = 'images/hellcat-widebody.jpg';
    const IMG_DAYTONA = 'images/charger-daytona.jpg';
    const IMG_CHARGER = 'images/charger-scatpack.jpg';
    const IMG_DURANGO = 'images/durango-hellcat.jpg';

    const PAINTS = [
      { id: 'torred', name: 'TorRed', hex: '#b91c2c', metalness: 0.42, roughness: 0.22 },
      { id: 'white', name: 'White Knuckle', hex: '#e8e8e4', metalness: 0.22, roughness: 0.20 },
      { id: 'b5blue', name: 'B5 Blue', hex: '#1d56a8', metalness: 0.52, roughness: 0.20 },
      { id: 'f8green', name: 'F8 Green', hex: '#1f4030', metalness: 0.52, roughness: 0.24 },
      { id: 'destroyer', name: 'Destroyer Gray', hex: '#6c7178', metalness: 0.28, roughness: 0.26 },
      { id: 'black', name: 'Pitch Black', hex: '#1a1c20', metalness: 0.65, roughness: 0.16 },
    ];

    const MODELS = [
      { id: 'challenger-hellcat', name: 'Challenger SRT Hellcat', year: '2023', category: 'muscle', drivetrain: 'RWD · 8-spd Auto', engine: '6.2L Supercharged V8', hp: '717 hp', torque: '656 lb-ft', zeroToSixty: '3.7 s', extraLabel: 'Top Speed', extraVal: '200 mph', desc: 'Supercharged 6.2L HEMI V8 with a 2.4L twin-screw supercharger, 6-piston front Brembo brakes, and dual-key power modes (500 hp black / 717 hp red key).', swatchId: 'torred', img: IMG_HELLCAT, featured: true },
      { id: 'charger-daytona', name: 'Charger Daytona Scat Pack', year: '2025/26', category: 'ev', drivetrain: 'AWD · Dual Motor', engine: '400V Electric Propulsion', hp: '670 hp', torque: '627 lb-ft', zeroToSixty: '3.3 s', extraLabel: '1/4 Mile', extraVal: '11.5 s', desc: 'All-electric muscle fastback featuring PowerShot (+40 hp burst for 10 seconds), 100.5 kWh battery pack, and near-50/50 weight distribution.', swatchId: 'white', img: IMG_DAYTONA, featured: true },
      { id: 'charger-scatpack', name: 'Charger Scat Pack', year: '2026', category: 'muscle', drivetrain: 'AWD / Switchable RWD', engine: '3.0L SIXPACK HO Twin-Turbo I6', hp: '550 hp', torque: '531 lb-ft', zeroToSixty: '3.9 s', extraLabel: '1/4 Mile', extraVal: '12.2 s', desc: 'High-output twin-turbo straight-six paired with standard AWD that switches to 100% rear-wheel drive at the press of a button.', swatchId: 'b5blue', img: IMG_CHARGER, featured: true },
      { id: 'durango-hellcat', name: 'Durango SRT Hellcat', year: '2026', category: 'suv', drivetrain: 'AWD · 8-spd Auto', engine: '6.2L Supercharged HEMI V8', hp: '710 hp', torque: '645 lb-ft', zeroToSixty: '3.5 s', extraLabel: 'Max Towing', extraVal: '8,700 lb', desc: 'Three-row family SUV with supercharged V8 power, 295/45 performance tires, and best-in-class 8,700 lb towing capability.', swatchId: 'f8green', img: IMG_DURANGO, featured: false },
      { id: 'charger-rt', name: 'Charger R/T', year: '2026', category: 'muscle', drivetrain: 'AWD / Switchable RWD', engine: '3.0L SIXPACK SO Twin-Turbo I6', hp: '420 hp', torque: '468 lb-ft', zeroToSixty: '4.6 s', extraLabel: '1/4 Mile', extraVal: '12.9 s', desc: 'Balanced twin-turbo straight-six daily driver available in both two-door and four-door body styles with a rigid chassis.', swatchId: 'destroyer', img: IMG_CHARGER, featured: false },
      { id: 'challenger-ss', name: 'Challenger SRT Super Stock', year: '2023', category: 'muscle', drivetrain: 'RWD · 8-spd Auto', engine: '6.2L Supercharged V8', hp: '807 hp', torque: '707 lb-ft', zeroToSixty: '3.3 s', extraLabel: 'Body Style', extraVal: 'Widebody', desc: 'Drag-calibrated evolution of the Hellcat platform engineered specifically for low-elapsed-time quarter-mile launches.', swatchId: 'black', img: IMG_HELLCAT, featured: false },
    ];

    const HERITAGE_FULL = [
      { year: '1897–1903', era: 'origins', title: 'Bicycles to Automotive Parts', text: 'Before building cars, John and Horace Dodge founded the Evans & Dodge Bicycle Company (1897) and later supplied precision engines, transmissions, and axles to Oldsmobile and Ford.' },
      { year: '1914', era: 'origins', title: 'The First Dodge Automobile', text: 'Parting ways with Ford, the brothers introduced their own all-steel body vehicle on November 14, 1914. By year-end, 249 Dodge cars had rolled off the line.' },
      { year: '1919', era: 'origins', title: 'Rapid Growth & First Sedan', text: 'Dodge built its 400,000th vehicle and launched its first four-door sedan, climbing to become the second best-selling car brand in America.' },
      { year: '1928', era: 'origins', title: 'Acquired by Chrysler', text: 'After passing 1 million vehicles built and opening its first Canadian plant, Dodge was acquired by the Chrysler Corporation.' },
      { year: '1930s', era: 'origins', title: 'Eight-Cylinder Era & Fastbacks', text: 'Dodge debuted its first eight-cylinder engine, introduced factory car radios, passed 3 million vehicles built, and embraced streamlined fastback styling.' },
      { year: '1949', era: 'origins', title: 'Postwar Revival', text: 'Following wartime manufacturing, Dodge reached 5 million total automobiles and unveiled the full-size Meadowbrook and Coronet.' },
      { year: '1952', era: 'classic', title: 'Birth of the Red Ram HEMI V8', text: 'The legendary “Red Ram” HEMI arrived as Dodge’s first V8 engine, laying the foundation for generations of high-output hemispherical-chamber power.' },
      { year: '1964', era: 'classic', title: '50th Anniversary & Charger Concept', text: 'Dodge marked 50 years by revealing the first Dodge Charger concept alongside a returning Coronet.' },
      { year: '1970', era: 'classic', title: 'Dodge Challenger Debuts', text: 'Entering the pony-car wars at full throttle, the Dodge Challenger launched in 1970 and served as the official pace car of the Indianapolis 500.' },
      { year: '1989', era: 'modern', title: 'Dodge Viper Concept Reveal', text: 'For Dodge’s 75th anniversary, the Viper concept stunned audiences at the North American International Auto Show in Detroit.' },
      { year: '2006', era: 'modern', title: 'Modern Charger Revival', text: 'The Charger nameplate returned with modern HEMI V8 muscle, re-anchoring Dodge’s identity around rear-wheel-drive performance sedans.' },
      { year: '2025–2026', era: 'modern', title: 'SIXPACK & Charger Daytona Era', text: 'Dodge enters a new era combining twin-turbo 3.0L SIXPACK straight-six engines (420–550 hp) with the dual-motor AWD 670 hp Charger Daytona Scat Pack.' },
    ];

    const FAQS = [
      { q: 'How do I use a real 3D Dodge .glb file?', a: 'Download any free Dodge Challenger or Charger .glb from Sketchfab, then click “Load Real .GLB” on the Home page. It automatically scales and centers on the turntable.' },
      { q: 'Where should I put the .glb on GitHub Pages?', a: 'Save it in your repo as models/dodge.glb so Three.js GLTFLoader can load it automatically for every visitor.' },
      { q: 'Are these specifications real?', a: 'Yes — horsepower, torque, and 0–60 mph figures match published specs from Dodge and Car and Driver.' },
    ];
