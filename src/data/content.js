// All copy is carried over from the current gajananindustries.in website.

export const company = {
  name: 'Gajanan Precision Industries',
  legal: 'Gajanan Precision Industries Engineering Pvt. Ltd.',
  short: 'Engineering Pvt. Ltd.',
  motto: 'Precision in Every Detail, Excellence in Every Product',
  address:
    'Hissa no.66, Ground Floor, Plot no.51, Sativali Rd, Waliv Phata, Vasai East, Vasai Virar, Maharashtra 401208',
  country: 'India',
  phone: '+91 98191 77806',
  phoneHref: 'tel:+919819177806',
  email: 'anand@gajananindustries.in',
  salesEmail: 'sales@gajananprecision.com',
  hrEmail: 'hr@gajananprecision.com',
  hours: ['Monday to Saturday: 9:00 AM to 6:00 PM', 'Sunday: Closed', '24/7 Production Operations'],
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d23796.370446173416!2d72.85927381605528!3d19.390287636441542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a9f569d4774d%3A0xe83bef10fade5775!2sGajanan%20Precision%20Industries%20Engineering%20Pvt.%20Ltd.!5e1!3m2!1sen!2sin!4v1771220180323!5m2!1sen!2sin',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Gajanan+Precision+Industries+Engineering+Pvt+Ltd+Vasai+East',
  // Social links are placeholders on the current site; replace with real profile URLs.
  social: { facebook: '#', linkedin: '#', twitter: '#', instagram: '#' },
}

// Set show: true to bring a page back. Pages with show: false stay in the menus as
// plain labels that cannot be clicked, and their URLs redirect to the home page.
export const allPages = [
  { to: '/', label: 'Home', show: true },
  { to: '/about', label: 'About Us', show: false },
  { to: '/facilities', label: 'Facilities', show: false },
  { to: '/clientele', label: 'Clientele', show: false },
  { to: '/awards', label: 'Awards', show: false },
  { to: '/products', label: 'Products', show: false },
  { to: '/contact', label: 'Contact', show: true },
]

export const nav = allPages.filter((p) => p.show)

/** True while a page is switched on in allPages. */
export const isShown = (to) => nav.some((p) => p.to === to.split('?')[0])

/** Path to a page, or the contact page while that page is hidden. */
export const pathTo = (to) => (nav.some((p) => p.to === to.split('?')[0]) ? to : '/contact')

/* ---------------------------------- HOME ---------------------------------- */

export const heroSlides = [
  { src: '/assets/hero/banner-1.webp', alt: 'Feeler FV 800 high precision CNC vertical machining center' },
  { src: '/assets/hero/banner-2.webp', alt: 'Winner CNC vertical machining center C5' },
  { src: '/assets/hero/banner-3.webp', alt: 'Pinnacle PK 650S advanced CNC vertical machining center' },
]

export const welcome = [
  'Gajanan Precision Industries Engineering Pvt. Ltd. is a leading manufacturer specializing in precision engineering components and solutions. Established with a vision to deliver excellence, we have built a reputation for quality, reliability, and innovation in the manufacturing industry.',
  'With decades of experience and state of the art facilities, we serve diverse industries including automotive, aerospace, defense, and industrial machinery. Our commitment to precision and quality has made us a trusted partner for leading companies worldwide.',
  'We combine traditional craftsmanship with modern technology to deliver products that meet the highest standards of quality and performance. Our team of skilled engineers and technicians work tirelessly to ensure every component meets exact specifications.',
]

export const commitments = [
  { icon: 'ShieldCheck', title: 'Quality First', text: 'We are committed to delivering products that exceed industry standards and customer expectations through rigorous quality control processes.' },
  { icon: 'Cpu', title: 'Innovation', text: 'Continuously investing in cutting edge technology and processes to stay ahead in the precision engineering industry.' },
  { icon: 'Handshake', title: 'Customer Satisfaction', text: 'Building long term relationships through exceptional service, timely delivery, and responsive support.' },
  { icon: 'Award', title: 'Excellence', text: 'Striving for perfection in every aspect of our operations, from design to delivery.' },
]

export const coreServices = [
  {
    img: '/assets/machines/machine-2.webp',
    title: 'Cosmos Feeler FV 800',
    points: ['3 axis, 4 axis and 5 axis CNC machining', 'Tolerance up to ±0.005mm', 'Materials: Steel, Aluminum, Brass, Titanium'],
  },
  {
    img: '/assets/machines/machine-3.webp',
    title: 'AMS Winner',
    points: ['Surface hardening for gears and shafts', 'Controlled hardening depth', 'Improved wear resistance'],
  },
  {
    img: '/assets/machines/machine-1.webp',
    title: 'Pinnacle PK 650S',
    points: ['Fiber laser cutting technology', 'Thickness up to 25mm', 'Complex geometries and patterns'],
  },
]

export const homeTestimonials = [
  { quote: 'Gajanan Precision Industries has been our trusted partner for precision components. Their attention to detail and commitment to quality is unmatched in the industry.', name: 'Rajesh Kumar', role: 'Production Manager, Auto Components Ltd.' },
  { quote: 'The team at Gajanan Precision delivers exceptional quality consistently. Their CNC machining capabilities have helped us achieve our production goals with zero defects.', name: 'Priya Sharma', role: 'Quality Head, Aerospace Systems' },
  { quote: 'Outstanding service and timely delivery. Gajanan Precision Industries understands our requirements and always exceeds expectations. Highly recommended!', name: 'Amit Patel', role: 'Director, Industrial Equipment Co.' },
]

export const clientLogos = Array.from({ length: 24 }, (_, i) => `/assets/clients/${i + 1}.webp`)

export const contactIntro =
  "We'd love to hear from you. Whether you have a question about our products, services, pricing, or anything else, our team is ready to answer all your questions."

export const subjects = ['General Inquiry', 'Request for Quote', 'Technical Support', 'Sales Inquiry', 'Career Opportunities', 'Other']

/* ---------------------------------- ABOUT --------------------------------- */

export const history =
  'Established in 1998, Gajanan Precision Industries Engineering Pvt. Ltd. began its journey with a vision to become a leading manufacturer of precision engineering components in India. What started as a small workshop with a handful of machines has grown into a state of the art manufacturing facility serving clients across multiple industries.'

export const milestones = [
  { year: '1998', title: 'Foundation', text: 'Company established with 3 CNC machines and a team of 10 dedicated professionals. Started serving local automotive component manufacturers.' },
  { year: '2000', title: 'Expansion Phase', text: 'Expanded facility to 10,000 sq. ft. Added laser cutting and induction hardening capabilities. Team grew to 50 employees.' },
  { year: '2005', title: 'ISO Certification', text: 'Achieved ISO 9001:2000 certification. Began serving aerospace and defense sectors. Introduced quality management systems.' },
  { year: '2010', title: 'Technology Upgrade', text: 'Invested in 5 axis CNC machines and advanced CAD/CAM software. Established in house tool room and R&D department.' },
  { year: '2015', title: 'National Recognition', text: 'Received National Quality Excellence Award. Expanded client base to include Fortune 500 companies. Team strength reached 150+.' },
  { year: '2020', title: 'Industry 4.0 Integration', text: 'Implemented smart manufacturing solutions and IoT enabled machines. Achieved zero defect production milestone.' },
  { year: '2025', title: '30 Years of Excellence', text: 'Celebrating three decades of precision engineering excellence. Operating from 50,000 sq. ft. facility with 200+ employees serving 100+ clients globally.' },
]

export const vision = [
  'To be recognized globally as the most trusted and innovative precision engineering partner, setting industry benchmarks for quality, reliability, and technological advancement.',
  "We envision a future where Gajanan Precision Industries is synonymous with excellence in manufacturing, driving innovation and sustainability in the engineering sector while contributing to India's growth as a global manufacturing hub.",
]

export const mission = [
  { title: 'Quality Excellence', text: 'Deliver products that consistently exceed customer expectations and industry standards through rigorous quality control and continuous improvement.' },
  { title: 'Innovation', text: 'Invest in cutting edge technology and foster a culture of innovation to stay ahead of industry trends and meet evolving customer needs.' },
  { title: 'Customer Focus', text: 'Build long lasting partnerships by understanding customer requirements and providing tailored solutions with exceptional service.' },
  { title: 'Employee Development', text: 'Create a safe, inclusive work environment that nurtures talent, encourages skill development, and rewards excellence.' },
  { title: 'Sustainability', text: 'Implement environmentally responsible manufacturing practices and contribute positively to the communities we serve.' },
  { title: 'Operational Excellence', text: 'Optimize processes, reduce waste, and maintain cost effectiveness while ensuring on time delivery and zero defects.' },
]

export const team = [
  { img: '/assets/team/director-2.webp', name: 'Mr. Mahendra Sheth', role: 'Founder' },
  { img: '/assets/team/director-1.webp', name: 'Mr. Pravin Sheth', role: 'Purchase Department Head' },
  { img: '/assets/team/director-3.webp', name: 'Mr. Anand Sheth', role: 'Admin & Finance Head' },
  { img: '/assets/team/director-4.webp', name: 'Mr. Aakash Sheth', role: 'Business Development Head' },
]

export const coreValues = [
  { icon: 'Scale', title: 'Integrity', text: 'We conduct business with honesty, transparency, and ethical practices in all our dealings.' },
  { icon: 'BadgeCheck', title: 'Quality', text: 'We are committed to delivering excellence in every product and service we provide.' },
  { icon: 'Lightbulb', title: 'Innovation', text: 'We embrace change and continuously seek better ways to serve our customers.' },
  { icon: 'Users', title: 'Teamwork', text: 'We believe in collaboration and mutual respect to achieve common goals.' },
  { icon: 'HeartHandshake', title: 'Customer First', text: 'We prioritize customer satisfaction and build lasting relationships based on trust.' },
  { icon: 'Leaf', title: 'Sustainability', text: 'We are committed to environmental responsibility and sustainable manufacturing practices.' },
]

/* -------------------------------- FACILITIES ------------------------------ */

export const facilityIntro =
  'Our 50,000 sq. ft. state of the art manufacturing facility is equipped with the latest technology and machinery to deliver precision components that meet the most demanding specifications. We have invested significantly in modern equipment and infrastructure to ensure we remain at the forefront of precision engineering.'

export const facilityStats = [
  { value: 50000, suffix: '+', label: 'Sq. Ft. Facility' },
  { value: 100, suffix: '+', label: 'Machines' },
  { value: 200, suffix: '+', label: 'Skilled Workers' },
  { value: null, display: '24/7', label: 'Operations' },
]

export const equipmentGroups = [
  {
    group: 'Metalworking & Fabrication Machines',
    categories: [
      {
        name: 'CNC Machining Centers',
        icon: 'Cog',
        rows: [
          ['5 Axis CNC Machining Center', 'Travel: 1000x800x600mm, Spindle: 12,000 RPM', 4],
          ['4 Axis CNC Machining Center', 'Travel: 800x600x500mm, Spindle: 10,000 RPM', 6],
          ['3 Axis CNC Vertical Machining Center', 'Travel: 1200x600x600mm, Spindle: 8,000 RPM', 12],
          ['CNC Horizontal Machining Center', 'Travel: 1000x1000x800mm, Pallet: 500x500mm', 3],
          ['CNC Turning Center', 'Max Diameter: 400mm, Length: 1000mm', 8],
        ],
      },
      {
        name: 'Laser Cutting & Welding',
        icon: 'Flame',
        rows: [
          ['Fiber Laser Cutting Machine', 'Power: 6kW, Cutting Area: 3000x1500mm', 2],
          ['CO2 Laser Cutting Machine', 'Power: 4kW, Cutting Area: 2500x1250mm', 2],
          ['Laser Welding Machine', 'Power: 3kW, Fiber Laser Technology', 3],
        ],
      },
      {
        name: 'Sheet Metal Fabrication',
        icon: 'Layers',
        rows: [
          ['CNC Press Brake', 'Capacity: 200 Ton, Length: 4000mm', 4],
          ['CNC Turret Punch Press', 'Force: 30 Ton, Working Area: 1500x1250mm', 3],
          ['Hydraulic Shearing Machine', 'Capacity: 16mm x 4000mm', 2],
          ['Power Press', 'Capacity: 100 to 300 Ton', 8],
        ],
      },
      {
        name: 'Grinding & Finishing',
        icon: 'Disc3',
        rows: [
          ['CNC Surface Grinding Machine', 'Table Size: 600x300mm, Accuracy: ±0.002mm', 4],
          ['CNC Cylindrical Grinding Machine', 'Max Diameter: 300mm, Length: 1000mm', 3],
          ['Tool & Cutter Grinding Machine', '5 Axis, High Precision', 2],
          ['Belt Grinding Machine', 'Belt Width: 150mm, Variable Speed', 6],
        ],
      },
    ],
  },
  {
    group: 'Other Equipment & Facilities',
    categories: [
      {
        name: 'Heat Treatment & Surface Treatment',
        icon: 'Thermometer',
        rows: [
          ['Induction Hardening Machine', 'Power: 200kW, Frequency: 10 to 50kHz', 3],
          ['Vacuum Heat Treatment Furnace', 'Capacity: 500kg, Max Temp: 1300°C', 2],
          ['Powder Coating Line', 'Automatic, Conveyor System, Curing Oven', 1],
          ['Spray Painting Booth', 'Size: 6x4x3m, Dust Free Environment', 2],
        ],
      },
      {
        name: 'Quality Control & Inspection',
        icon: 'Microscope',
        rows: [
          ['Coordinate Measuring Machine (CMM)', 'Accuracy: ±0.002mm, Travel: 1000x800x600mm', 2],
          ['Vision Measuring System', 'Accuracy: ±0.003mm, Auto Focus', 2],
          ['Surface Roughness Tester', 'Range: Ra 0.005 to 40μm', 3],
          ['Hardness Testing Machine', 'Rockwell, Brinell, Vickers', 4],
          ['Optical Comparator', 'Screen Size: 400mm, Magnification: 10x to 100x', 3],
          ['Ultrasonic Flaw Detector', 'Frequency: 0.5 to 20MHz', 2],
        ],
      },
      {
        name: 'Tool Room & Die Making',
        icon: 'Wrench',
        rows: [
          ['Wire EDM Machine', 'Travel: 500x350x300mm, Wire: 0.1 to 0.3mm', 3],
          ['Die Sinker EDM', 'Travel: 600x400x400mm', 2],
          ['CNC Milling Machine (Tool Room)', 'Travel: 800x500x500mm', 4],
          ['Surface Grinder (Tool Room)', 'Table: 500x250mm, High Precision', 3],
        ],
      },
      {
        name: 'Material Handling & Auxiliary Equipment',
        icon: 'Truck',
        rows: [
          ['Overhead Crane', 'Capacity: 5 to 10 Ton', 6],
          ['Forklift', 'Capacity: 3 Ton', 4],
          ['Air Compressor', 'Capacity: 500 CFM, Pressure: 10 Bar', 3],
          ['Industrial Chiller', 'Cooling Capacity: 50 TR', 2],
        ],
      },
    ],
  },
]

export const capabilities = [
  { icon: 'Crosshair', title: 'Precision Machining', points: ['Tolerance: ±0.005mm', 'Surface Finish: Ra 0.2μm', 'Materials: Steel, Aluminum, Brass, Titanium, Plastics', 'Batch Size: Prototype to Mass Production'] },
  { icon: 'Layers', title: 'Sheet Metal Fabrication', points: ['Material Thickness: 0.5mm to 25mm', 'Bending Accuracy: ±0.1mm', 'Complex Geometries', 'Assembly & Welding Services'] },
  { icon: 'ShieldCheck', title: 'Quality Assurance', points: ['ISO 9001:2015 Certified', '100% Inspection Available', 'First Article Inspection (FAI)', 'Material Traceability'] },
  { icon: 'Gauge', title: 'Production Capacity', points: ['Monthly Capacity: 100,000+ Components', '24/7 Operations', 'Quick Turnaround Time', 'Flexible Production Scheduling'] },
]

/* -------------------------------- CLIENTELE ------------------------------- */

export const clienteleIntro =
  'Over the past three decades, we have built strong partnerships with leading companies across automotive, aerospace, defense, industrial machinery, and other sectors. Our commitment to quality and timely delivery has made us a preferred supplier for Fortune 500 companies and emerging industry leaders alike.'

export const clienteleStats = [
  { value: 100, suffix: '+', label: 'Active Clients' },
  { value: 15, suffix: '+', label: 'Industries Served' },
  { value: 98, suffix: '%', label: 'Client Retention Rate' },
  { value: 30, suffix: '+', label: 'Years of Experience' },
]

export const industries = [
  { icon: 'Car', title: 'Automotive', text: 'Precision components for passenger vehicles, commercial vehicles, and two wheelers including engine parts, transmission components, and chassis parts.' },
  { icon: 'Plane', title: 'Aerospace', text: 'High precision components meeting stringent aerospace standards for aircraft structures, landing gear, and engine components.' },
  { icon: 'Shield', title: 'Defense', text: 'Critical components for defense applications including weapon systems, armored vehicles, and military equipment.' },
  { icon: 'Cog', title: 'Industrial Machinery', text: 'Components for manufacturing equipment, material handling systems, and industrial automation solutions.' },
  { icon: 'Cpu', title: 'Electronics', text: 'Precision enclosures, heat sinks, and mounting brackets for electronic equipment and consumer electronics.' },
  { icon: 'Stethoscope', title: 'Medical Devices', text: 'High precision components for medical equipment and diagnostic devices meeting medical industry standards.' },
  { icon: 'Zap', title: 'Energy & Power', text: 'Components for power generation, transmission, and renewable energy systems including wind and solar.' },
  { icon: 'Tractor', title: 'Agriculture Equipment', text: 'Durable components for tractors, harvesters, and agricultural machinery built to withstand harsh conditions.' },
]

export const notableClients = [
  { sector: 'Automotive Sector', clients: ['Tata Motors Limited', 'Mahindra & Mahindra Ltd.', 'Maruti Suzuki India Limited', 'Ashok Leyland Limited', 'Bajaj Auto Limited', 'TVS Motor Company', 'Bosch India Limited', 'ZF India Private Limited'] },
  { sector: 'Aerospace & Defense', clients: ['Hindustan Aeronautics Limited (HAL)', 'Bharat Electronics Limited (BEL)', 'Bharat Dynamics Limited (BDL)', 'Defence Research and Development Organisation (DRDO)', 'Larsen & Toubro Defence', 'Tata Advanced Systems Limited'] },
  { sector: 'Industrial & Manufacturing', clients: ['Siemens Limited', 'ABB India Limited', 'Schneider Electric India', 'Crompton Greaves Consumer Electricals', 'Thermax Limited', 'Kirloskar Brothers Limited', 'Cummins India Limited', 'Atlas Copco India'] },
  { sector: 'Other Sectors', clients: ['Indian Railways', 'Bharat Heavy Electricals Limited (BHEL)', 'Godrej & Boyce Manufacturing', 'Voltas Limited', 'Blue Star Limited', 'Escorts Limited'] },
]

export const clientTestimonials = [
  { quote: 'Gajanan Precision Industries has been our trusted partner for over 10 years. Their commitment to quality and on time delivery is exceptional. The precision of their CNC machined components has helped us maintain our quality standards and reduce rejection rates significantly.', name: 'Rajesh Kumar', role: 'Production Manager', company: 'Auto Components Ltd.' },
  { quote: 'We have been working with Gajanan Precision for aerospace components that require extremely tight tolerances. Their quality control processes and attention to detail are outstanding. They understand the critical nature of aerospace applications and deliver accordingly.', name: 'Priya Sharma', role: 'Quality Assurance Head', company: 'Aerospace Systems India' },
  { quote: 'Outstanding service and technical expertise. The team at Gajanan Precision helped us optimize our component designs for better manufacturability without compromising on quality. Their engineering support and quick turnaround times have been invaluable to our operations.', name: 'Amit Patel', role: 'Director, Operations', company: 'Industrial Equipment Co.' },
  { quote: 'We rely on Gajanan Precision for critical defense components. Their understanding of stringent defense specifications and ability to maintain confidentiality is commendable. The quality of their work and adherence to delivery schedules has made them our preferred supplier.', name: 'Colonel Vikram Singh (Retd.)', role: 'Procurement Head', company: 'Defense Systems Ltd.' },
  { quote: 'Excellent precision machining capabilities and very responsive team. They have successfully handled our complex sheet metal fabrication requirements with consistent quality. Their investment in modern equipment shows in the quality of output.', name: 'Sunita Reddy', role: 'Senior Engineer', company: 'Electronics Manufacturing Services' },
  { quote: 'Gajanan Precision has been instrumental in our product development journey. Their prototyping services are fast and accurate, allowing us to iterate quickly. When we moved to production, the transition was seamless. Highly recommended for both prototype and production needs.', name: 'Karthik Menon', role: 'R&D Manager', company: 'Machinery Innovations Pvt. Ltd.' },
]

export const partnership = [
  { icon: 'ClipboardCheck', title: 'Understanding Requirements', text: 'We work closely with clients to understand their specific needs, technical requirements, and quality expectations.' },
  { icon: 'Headset', title: 'Technical Support', text: 'Our engineering team provides design optimization suggestions and manufacturability analysis to improve product quality and reduce costs.' },
  { icon: 'ShieldCheck', title: 'Quality Assurance', text: 'Rigorous quality control processes ensure every component meets or exceeds specified requirements with complete traceability.' },
  { icon: 'Clock', title: 'Timely Delivery', text: 'We maintain strict production schedules and provide regular updates to ensure on time delivery of all orders.' },
  { icon: 'RefreshCw', title: 'Continuous Improvement', text: 'We actively seek feedback and implement improvements to enhance product quality and service levels.' },
  { icon: 'Infinity', title: 'Long Term Relationships', text: 'We focus on building lasting partnerships through consistent performance, reliability, and mutual growth.' },
]

/* --------------------------------- AWARDS --------------------------------- */

export const awardsIntro =
  'Over the years, our commitment to quality, innovation, and customer satisfaction has been recognized by various industry bodies, government organizations, and client companies. These awards and certifications reflect our dedication to maintaining the highest standards in precision engineering and manufacturing.'

export const certifications = [
  { code: 'ISO 9001:2015', body: 'International Organization for Standardization', since: 'Certified Since: 2005 | Recertified: 2023', text: 'Quality Management System certification demonstrating our commitment to consistent quality, customer satisfaction, and continuous improvement in all our processes.' },
  { code: 'ISO 14001:2015', body: 'Environmental Management System', since: 'Certified Since: 2010 | Recertified: 2023', text: 'Environmental Management System certification showcasing our commitment to sustainable manufacturing practices and environmental responsibility.' },
  { code: 'ISO 45001:2018', body: 'Occupational Health & Safety', since: 'Certified Since: 2019', text: 'Occupational Health and Safety Management System certification ensuring a safe and healthy workplace for all our employees.' },
  { code: 'AS9100D', body: 'Aerospace Quality Management', since: 'Certified Since: 2015', text: 'Aerospace Quality Management System certification enabling us to serve the aerospace industry with components meeting stringent aerospace standards.' },
  { code: 'IATF 16949:2016', body: 'Automotive Quality Management', since: 'Certified Since: 2012', text: 'Automotive Quality Management System certification demonstrating our capability to consistently provide automotive products that meet customer and regulatory requirements.' },
  { code: 'NADCAP', body: 'National Aerospace and Defense Contractors', since: 'Accredited Since: 2018', text: 'Special process accreditation for heat treatment and non destructive testing, essential for aerospace and defense applications.' },
]

export const awards = [
  { year: '2024', title: 'Best Supplier Award', by: 'Tata Motors Limited', text: "Recognized for exceptional quality, on time delivery, and outstanding support in supplying critical automotive components. This award acknowledges our zero defect performance and contribution to Tata Motors' manufacturing excellence." },
  { year: '2023', title: 'Export Excellence Award', by: 'Engineering Export Promotion Council (EEPC)', text: 'Honored for significant contribution to engineering exports and maintaining high quality standards in international markets. This recognition reflects our growing global presence and commitment to excellence.' },
  { year: '2022', title: 'Quality Excellence Award', by: 'Confederation of Indian Industry (CII)', text: 'Awarded for implementing best practices in quality management and achieving exceptional quality performance metrics. This award recognizes our continuous improvement initiatives and quality culture.' },
  { year: '2021', title: 'Innovation in Manufacturing Award', by: "Indian Machine Tool Manufacturers' Association (IMTMA)", text: 'Recognized for innovative manufacturing processes and adoption of Industry 4.0 technologies. This award acknowledges our investment in smart manufacturing and digital transformation.' },
  { year: '2020', title: 'Preferred Supplier Status', by: 'Hindustan Aeronautics Limited (HAL)', text: 'Achieved preferred supplier status for aerospace components, recognizing our capability to meet stringent aerospace quality requirements and delivery commitments.' },
  { year: '2019', title: 'Safety Excellence Award', by: 'National Safety Council of India', text: 'Honored for maintaining an accident free workplace and implementing comprehensive safety management systems. This award reflects our commitment to employee safety and wellbeing.' },
  { year: '2018', title: 'SME Excellence Award', by: 'Ministry of Micro, Small and Medium Enterprises', text: 'Recognized as an outstanding small and medium enterprise for contribution to the manufacturing sector, employment generation, and technological advancement.' },
  { year: '2017', title: 'Best Vendor Performance Award', by: 'Mahindra & Mahindra Ltd.', text: 'Awarded for consistent quality performance, timely deliveries, and excellent customer service. This recognition highlights our reliability as a trusted manufacturing partner.' },
  { year: '2015', title: 'National Quality Excellence Award', by: 'Quality Council of India', text: 'Prestigious national level award recognizing our commitment to total quality management and achieving world class quality standards. This milestone award marked our 20th year of excellence.' },
  { year: '2014', title: 'Green Manufacturing Award', by: 'Indian Green Manufacturing Challenge', text: 'Recognized for implementing sustainable manufacturing practices, energy efficiency measures, and waste reduction initiatives contributing to environmental conservation.' },
]

export const highlights = [
  { icon: 'BadgeCheck', title: 'Zero Defect Certification', text: 'Achieved zero defect status from multiple Fortune 500 clients for consecutive years, demonstrating our exceptional quality control and manufacturing excellence.' },
  { icon: 'Megaphone', title: 'Industry Leadership', text: 'Featured in leading industry publications and invited as speakers at national and international conferences on precision manufacturing and quality management.' },
  { icon: 'Mail', title: 'Client Appreciation', text: 'Received appreciation letters and certificates from over 50 clients recognizing our outstanding service, quality, and commitment to excellence.' },
  { icon: 'Rocket', title: 'Technology Pioneer', text: 'Recognized as an early adopter of advanced manufacturing technologies including 5 axis machining, Industry 4.0 solutions, and smart manufacturing systems.' },
]

export const awardsCommitment = [
  'These awards and certifications are not just accolades but a testament to our unwavering commitment to quality, innovation, and customer satisfaction. They motivate us to continuously raise the bar and set new benchmarks in the precision engineering industry.',
  'We remain dedicated to maintaining these high standards while pursuing continuous improvement in all aspects of our operations. Our goal is to not just meet but exceed the expectations of our clients, employees, and stakeholders.',
]

export const awardsStats = [
  { value: 15, suffix: '+', label: 'Awards Received' },
  { value: 6, suffix: '', label: 'International Certifications' },
  { value: 30, suffix: '+', label: 'Years of Excellence' },
]

/* -------------------------------- PRODUCTS -------------------------------- */

const make = (slug, count) =>
  Array.from({ length: count }, (_, i) => ({
    code: `SM ${String(i + 1).padStart(3, '0')}`,
    src: `/assets/products/${slug}/${i + 1}.webp`,
  }))

export const productCategories = [
  { slug: 'engine-components', name: 'Engine Components', items: make('engine-components', 10) },
  { slug: 'forks', name: 'Forks', items: make('forks', 10) },
  { slug: 'levers', name: 'Levers', items: make('levers', 4) },
  { slug: 'shafts', name: 'Shafts', items: make('shafts', 6) },
  { slug: 'transmission-components', name: 'Transmission Components', items: make('transmission-components', 6) },
]

/* --------------------------------- CONTACT -------------------------------- */

export const contactExtras = [
  { icon: 'FileText', title: 'Request for Quote', text: "Need a quote for your project? Send us your drawings and specifications at", email: 'sales@gajananprecision.com', after: " and we'll get back to you within 24 hours." },
  { icon: 'Headset', title: 'Technical Support', text: 'Our technical team is available to assist with design optimization, material selection, and manufacturing process recommendations.' },
  { icon: 'Briefcase', title: 'Career Opportunities', text: 'Interested in joining our team? Send your resume to', email: 'hr@gajananprecision.com', after: ' or check our careers page for current openings.' },
]

// Home page FAQ. Answers restate figures already published elsewhere on this site.
export const faqs = [
  { q: 'What kind of components do you manufacture?', a: 'We manufacture precision engineered components and CNC machined parts, including engine components, forks, levers, shafts and transmission components, for automotive, aerospace, defence and industrial customers.' },
  { q: 'What tolerances can you hold?', a: 'Our CNC machining holds tolerances up to ±0.005mm, with surface finish down to Ra 0.2μm.' },
  { q: 'Which materials do you work with?', a: 'We machine steel, aluminum, brass, titanium and engineering plastics.' },
  { q: 'Do you take prototype and small batch orders?', a: 'Yes. We handle everything from a single prototype to mass production, with a monthly capacity of over 100,000 components.' },
  { q: 'How is quality checked?', a: 'We are ISO 9001:2015 certified. 100% inspection, first article inspection and full material traceability are available on request.' },
  { q: 'How do I request a quote?', a: 'Send your drawing, material and quantity through our enquiry form or by email to sales@gajananprecision.com, and our sales team will get back to you with a quotation.' },
]
