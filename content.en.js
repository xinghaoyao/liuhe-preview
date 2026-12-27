// Keep model IDs and image keys in sync with the Chinese catalogue.
// The SC120/120Z brochure entry covers series features only.
const productDetails = {
  'sc200z':{
    label:'SC200/200Z', capacity:'2 × 2,000 kg', height:'243 m', speed:'0–46 m/min',
    origin:'Liuhe product data · June 2024 · pp. 1–2. Photos from the Chinese brochure cover and product data sheets.',
    photos:[
      ['cover','SC200/200Z dual-car construction hoist'],['sc200','Both hoist cars in operation on site'],
      ['manual-panel','Operator console with manual and automatic modes'],['keypad','Landing selection panel'],
      ['drive','Drive frame'],['drive-motor','Drive unit'],['rollers','Hoist car roof assembly'],
      ['call-panel','Landing call panel'],['cabin','Hoist car and ground-level control cabinet']
    ],
    points:[
      ['Dual-car control','The control system coordinates the dispatch of both hoist cars. Operators can switch between manual and automatic modes at the console.'],
      ['Automatic levelling','A variable frequency drive controls travel speed. The car levels automatically at each landing. Single-leaf power doors at the front and rear are standard, with manual doors available as an option.'],
      ['Monitoring and diagnostics','The control system displays operating status, diagnoses faults and provides voice announcements. It also supports remote monitoring.']
    ],
    specs:[
      ['Rated payload during erection','2 × 1,000 kg'],['Hoist car dimensions','3.2 × 1.45 × 2.3 m'],['Car weight including drive','2 × 1,980 kg'],
      ['Mast section','Dual rack, 650 × 650 × 1,508 mm'],['Mast section weight (4.5 mm wall)','153 kg'],
      ['Maximum mast height above the top tie','7.5 m'],['Maximum mast tie spacing','10.5 m'],['Erection jib capacity','200 kg'],
      ['Overspeed safety device','SAJ40-1.15'],['Variable frequency drive rating','2 × 37 kW']
    ]
  },
  'sc100z':{
    label:'SC100/100Z', capacity:'2 × 1,000 kg', height:'90 m', speed:'0–40 m/min',
    origin:'Liuhe product data · June 2024 · pp. 3–4. Encoder detail from the Chinese brochure, p. 5.',
    photos:[
      ['sc100','SC100/100Z material hoist on site'],['doors','Symmetrical loading and unloading doors'],['brake','Drive motor and brake assembly'],
      ['sensor','Motor encoder nameplate'],['encoder','Encoder and motor shaft'],['support','Roller supports on both sides'],
      ['camera','Camera inside the hoist car'],['controller','Control cabinet']
    ],
    points:[
      ['Interchangeable hoist cars','The doors are arranged symmetrically, so either car can be fitted on the left or right.'],
      ['Roller supports','The guide rollers and back rollers are supported on both sides to distribute the load.'],
      ['Drive and monitoring','The drive uses a single motor with two brakes and closed-loop variable frequency control with encoder feedback. A camera inside the car detects people and supports voice alerts.']
    ],
    specs:[
      ['Rated payload during erection','2 × 1,000 kg'],['Hoist car dimensions','3.0 × 1.5 × 2.2 m'],['Car weight including drive','2 × 1,300 kg'],
      ['Mast section','Dual rack, 650 × 650 × 1,508 mm'],['Mast section weight','153 kg'],['Maximum mast height above the top tie','7.5 m'],
      ['Maximum mast tie spacing','10.5 m'],['Erection jib capacity','200 kg'],['Overspeed safety device','SAJ30-1.2'],
      ['Rated operating current','27.4 A'],['Motor power','13 / 13 kW'],['Total weight at an installed height of 60 m','9,880 kg']
    ],
    option:'The table shows the standard configuration. For the optional 15 kW geared motor, check the payload capacity on the corresponding data sheet.'
  },
  'sc120z':{
    label:'SC120/120Z',origin:'Liuhe Chinese product brochure · p. 8',
    photos:[['operator','Example control panel from the smart construction hoist series']],
    points:[['Series controls','The smart hoist series supports landing preselection, landing calls and automatic levelling. Ask Liuhe to confirm which functions are included in your configuration.']],
    option:'Request the SC120/120Z data sheet from Liuhe for the payload capacity, maximum lifting height and lifting speed.'
  },
  'ssdb':{
    label:'SSDB 1 t',capacity:'1,000 kg',height:'60 m',speed:'36 m/min',
    origin:'Liuhe product data · June 2024 · pp. 5–6',
    photos:[
      ['ssdb','SSDB 1 t material hoist illustration'],['pulley','Sheave support'],['fastener','Bolted joint'],
      ['guard','Safety device cover'],['frame','Tower frame surface finish'],['motors','Traction machines'],['floor','Hoist car floor']
    ],
    points:[
      ['Traction drive','A traction machine raises the hoist car using four steel wire ropes. The sheaves sit on reinforced supports.'],
      ['Car and tower','Bolts secure the floor to the hoist car. Surface preparation and finishing include shot blasting and powder coating.'],
      ['Travel and load controls','The hoist includes an overload limiter, a fall arrest device, landing stops and upper and lower limit switches.']
    ],
    specs:[
      ['Internal car dimensions','3,800 × 1,300 × 1,750 mm'],['Tower dimensions','4,075 × 1,750 mm'],
      ['Motor model','Y132M-4'],['Motor power','7.5 kW'],['Hoisting ropes','4 steel wire ropes, 9.3 mm diameter'],
      ['Drive system noise','75.5 dB(A)'],['Noise at the operator’s ear','79.6 dB(A)']
    ]
  }
};
const featuredIds=['sc200z','sc100z','ssdb'];
const photoJpegs = new Set(['manual-panel','keypad','drive','drive-motor','rollers','call-panel','brake','ssdb','pulley','guard','frame','motors','floor']);
const assetPath = name => '/assets/'+name;
const originalAsset = key => assetPath('products/original/'+key+(photoJpegs.has(key)?'.jpg':'.png'));
const productAsset = key => ['welding','laser','sensor'].includes(key)?originalAsset(key):assetPath('products/'+key+'.jpg');
const sceneAsset = id => assetPath(id+'.jpg');
const factoryPhotos = [
  ['assembly','Hoist car assembly'],['machining','Machining the drive frame'],['milling','Finish machining'],
  ['laser','Laser cutting'],['welding','Robotic welding']
];
const productPhotos=Object.fromEntries(Object.entries(productDetails).map(([id,d])=>[id,productAsset(d.photos[0][0])]));
const smartSeries={
  id:'smart',title:'Smart Construction Hoists',range:'SC · Z Series',models:[
    ['sc200z','SC200/200Z','2 t per car · Passenger and Material Hoist','The SC200/200Z is a dual-car construction hoist for passengers and materials. Each car has a payload capacity of 2,000 kg. The system supports coordinated dispatch and manual operation.'],
    ['sc100z','SC100/100Z','1 t per car · Material Hoist','The SC100/100Z is a dual-car construction hoist for materials only. Each car has a payload capacity of 1,000 kg. The cars are interchangeable and feature a camera system for detecting people inside.'],
    ['sc120z','SC120/120Z','Smart Construction Hoist','The SC120/120Z belongs to the SC series of smart construction hoists. Share your lifting height, intended use and load requirements so Liuhe can confirm the configuration for your site.']
  ]
};
const families = [
  {id:'people',title:'Passenger and Material Hoists',range:'SC Series',models:[
    ['sc-200','SC 2 t/2 t','Passenger and Material Hoist','This dual-car construction hoist transports passengers and materials. The design eliminates the need to install and maintain counterweights. An integrated variable frequency drive controls starting and braking.'],
    ['sc-200a','SC 2 t/2 t-A','Passenger and Material Hoist','The A model uses variable frequency control to move passengers and materials in two hoist cars. Send the floor spacing, expected trips per hour and available site clearance to confirm the configuration.'],
    ['sc-100','SC 1 t/1 t','Passenger and Material Hoist','Mounting the drive on the car roof leaves more room for passengers and materials. Liuhe shot-blasts the entire hoist car during production. Variable frequency control is optional.']
  ]},
  {id:'material',title:'Material Hoists',range:'SC / SSDB Series',models:[
    ['sc-goods','SC 100 · 1 t/1 t','Rack and Pinion Material Hoist','The SC 100 uses a rack and pinion drive to move materials only. For a quotation, specify the heaviest load per trip and the required door opening dimensions.'],
    ['ssdb','SSDB 1 t','Tower Material Hoist','The SSDB is a wire rope hoist for construction materials only. It has a maximum lifting height of 60 m and features landing stops, travel limits and overload protection.']
  ]},
  {id:'freight',title:'Freight Lifts',range:'LHHT Series',models:[
    ['lhht-1','LHHT-1','Freight Lift','The LHHT-1 moves goods between floors. For a quotation, include the dimensions of the largest item and the weight of the heaviest item the lift will carry.'],
    ['lhht-2','LHHT-2','Freight Lift','The LHHT-2 transfers goods between warehouse levels. Tell us which floors the lift will serve, how you load and unload goods, and the size and weight of each load.'],
    ['lhht-3','LHHT-3','Freight Lift','The LHHT-3 handles freight in multi-storey facilities. Share the number of stops and typical daily trips so our team can assess the lift against your operating schedule.']
  ]},
  {id:'control',title:'Hoist Drives',range:'LHBP Series',models:[
    ['lhbp-1','LHBP-1','Integrated Variable Frequency Drive','The LHBP-1 controls motor speed on a construction hoist. Send the hoist model and motor nameplate details so Liuhe can check compatibility.'],
    ['lhbp-2','LHBP-2','Integrated Variable Frequency Drive','The LHBP-2 controls how a hoist accelerates and decelerates. Share the existing drive configuration so our engineers can check the match.'],
    ['lhbp-3','LHBP-3','Integrated Variable Frequency Drive','The LHBP-3 provides variable frequency control for lifting equipment. For a replacement enquiry, include the original controller model and a photo of its nameplate.']
  ]},
  {id:'parts',title:'Spare Parts',range:'LHPJ Series',models:[
    ['lhpj-1','LHPJ-1','SAJ30-1.2 Overspeed Safety Device','For a compatibility check, send Liuhe the full safety device model, the hoist nameplate and the relevant technical documentation.'],
    ['lhpj-2','LHPJ-2','Hoist Drive Plate','The drive plate forms part of the hoist drive assembly. Include the hoist model and drive configuration when requesting the matching specification.'],
    ['lhpj-3','LHPJ-3','Mast Section','This finished section forms part of the hoist mast. Send the hoist model and existing mast section specifications so Liuhe can identify a matching section.'],
    ['lhpj-4','LHPJ-4','Mast Section Tubing','This tubing is used to fabricate hoist mast sections. Include your drawings, material specifications and order quantity when requesting a quote.']
  ]}
];
const scenarios = [
  {id:'architecture',label:'Mid- and high-rise buildings',position:'81%',alt:'High-rise building under construction against a blue sky',
   title:'Construction<br>hoists',summary:'Plan crew access and material deliveries from structural work through to interior fit-out.',
   details:'Identify which floors need passenger access and which need material deliveries. The building height, shift changes and dimensions of the materials help determine the hoist car configuration and transport schedule.',related:['people','material']},
  {id:'bridge',label:'Bridge construction',position:'74%',alt:'Pylon and cables of a cable-stayed bridge',
   title:'Bridge tower<br>access',summary:'Plan how crews and materials reach work platforms at different heights on bridge piers and towers.',
   details:'Access points change as the bridge takes shape. Share tower drawings, working heights and platform positions for each phase so our engineers can review clearances inside and outside the tower and identify possible landings.',related:['people','material']},
  {id:'warehouse',label:'Warehousing and logistics',position:'74%',alt:'Steel platforms and racks in a multi-level warehouse',
   title:'Warehouse<br>freight lifts',summary:'Match freight lift capacity and stops to the movement of goods between receiving, picking and dispatch.',
   details:'Measure each load with its pallet and record the maximum weight and number of trips at peak times. The loading space available on each floor helps determine lift dimensions and door orientation.',related:['freight']},
  {id:'chimney',label:'Chimney construction',position:'89%',alt:'Concrete chimney with a circular work platform',
   title:'Access for<br>chimney work',summary:'Plan access from ground level to each work platform as the chimney rises and its profile changes.',
   details:'Chimney diameter, platform positions and the construction schedule all affect hoist selection. Send a cross-section drawing, the work schedule and the transport requirements for each stage so our team can review site conditions.',related:['people','material']}
];
const services = [
  {id:'planning',title:'Equipment selection',intro:'Choose a hoist or elevator for your site.',body:'Tell us whether you need temporary access during construction, permanent access for inspection and maintenance, or a lift for warehouse goods. We review travel height, landing positions, clearances and frequency of use to identify a suitable configuration.',items:['Project location and phase','Landing elevations, a site plan or an elevation drawing','Number of passengers, load dimensions and weight, and trips per hour']},
  {id:'installation',title:'Installation and delivery',intro:'Coordinate site access, delivery and installation.',body:'The project team reviews the equipment model and site conditions to confirm the scope of delivery and installation. Share your project schedule so the team can plan the technical review and handover documents.',items:['Project name, address and site contact','Equipment model and planned delivery date','Site conditions and required technical documents']},
  {id:'maintenance',title:'Service and spare parts',intro:'Request maintenance support or matching parts.',body:'For a repair or parts enquiry, send the equipment model, serial number and a description of the issue. Our engineers use these details to check the relevant technical documents and identify compatible parts.',items:['Equipment model and nameplate photo','Site location and operating conditions','Part name, specifications or fault log']}
];
const topics = [
  {id:'types',date:'2020-04-07',tag:'Industry',title:'What types of construction hoists are available?',body:'A construction hoist, also called a construction elevator, moves people or materials between landings on a building site. The first step in choosing a hoist is to establish whether it needs to carry passengers.',more:'Liuhe offers passenger and material hoists, including dual-car SC models, as well as hoists for materials only. The latter include rack and pinion material hoists and SSDB tower hoists.',to:'catalog',action:'Compare hoist types'},
  {id:'goods',date:'2020-04-07',tag:'Industry',title:'How does a material hoist differ from a passenger hoist?',body:'The key distinction is what the equipment is designed to carry. Some construction hoists transport both workers and materials. Material hoists, including the SSDB series, carry goods only.',more:'The dual-car SC 2 t/2 t transports people and materials. The SSDB 1 t lifts materials in a tower frame using steel wire ropes and a traction machine. Check the intended use and configuration on the equipment nameplate and in the technical documents.',to:'catalog/material',action:'View material hoists'},
  {id:'training',date:'2020-03-10',tag:'Company',title:'Liuhe hosts training on smart construction hoists',body:'On 5 March 2020, Jinhua Liuhe Machinery Co., Ltd. held a hands-on training session on automatic levelling, operating status displays and fault diagnosis.',more:'Participants practised setting up automatic levelling and identifying faults on the status display. The session also covered how smart cards identify hoist operators.',to:'support',action:'Explore support services'}
];
const factoryAndMarkets='Our factory is in Lanxi, Zhejiang, China. We have sold equipment to customers in India, France, South Korea, Türkiye and Hong Kong.';
const companyInfo = [
  {id:'company',title:'Jinhua Liuhe Machinery Co., Ltd.',body:'Founded in 2013, Liuhe Machinery designs and manufactures construction hoists and industrial elevators. We also supply material hoists, freight lifts, variable frequency drives and spare parts. '+factoryAndMarkets,more:'Construction hoists carry crews and materials while a structure is being built. Once the facility is in service, permanently installed industrial elevators give inspection and maintenance teams access to work platforms.',to:'manufacturing',action:'See how we manufacture hoists'},
  {id:'manufacturing',title:'Manufacturing',body:'Liuhe uses laser cutting, CNC bending and robotic welding to manufacture mast sections, mast ties and hoist cars. After welding, technicians machine all the mounting points on the drive frame in a single setup to keep them aligned.',more:'The production team assembles the drive frames and hoist cars separately. The symmetrical car doors allow the team to adapt the loading and unloading directions to the site layout.',to:'qualification',action:'View product documentation'},
  {id:'qualification',title:'Certificates and product documents',body:'Historical company records list a special equipment manufacturing licence, construction contractor qualifications, a work safety licence and product type test reports.',more:'For supplier prequalification or procurement, tell Liuhe the project location, model and documents you need. Ask for current certificates and technical records for that model.',to:'contact',action:'Contact Liuhe'}
];

// Permanent access applications, with no assumptions about travel or rated load.
const facilities = [
  {
    id:'chimney', label:'Chimneys', en:'Chimneys', title:'Access to emissions monitoring platforms',
    from:'Chimney base', to:'Monitoring platform',
    description:'An industrial elevator carries technicians and instruments from the base of a chimney to the sampling platform. They can take flue gas samples, calibrate sensors and service monitoring equipment at height.',
    needs:'Internal clearances, platform elevations and sampling point locations',
    prompt:'Monitoring platform location, number of technicians and instruments carried',
    keywords:'chimney elevator chimney lift smokestack stack emissions monitoring flue gas sampling 烟囱'
  },
  {
    id:'bridge', label:'Bridge pylons', en:'Bridge pylons', title:'Inspection inside bridge pylons',
    from:'Bridge deck', to:'Maintenance platform inside the pylon',
    description:'Once a bridge opens to traffic, maintenance teams inspect cable anchorages and monitoring equipment inside its pylons. A permanent elevator takes the team and their tools from the deck to the inspection platforms.',
    needs:'Clear space inside the pylon, platform locations and door orientation at each landing',
    prompt:'Internal clearances, inspection platform elevations and number of passengers',
    keywords:'bridge elevator bridge lift pylon tower cable stayed bridge maintenance inspection 桥塔'
  },
  {
    id:'wind', label:'Wind turbine towers', en:'Wind turbine towers', title:'Wind turbine service lifts',
    from:'Tower base', to:'Upper platform',
    description:'Technicians travel from the tower base to a work platform near the nacelle for routine maintenance. A service lift inside the tower carries the crew and their tools.',
    needs:'Tower layout, platform openings and access from the upper platform to the nacelle',
    prompt:'Tower layout, upper platform location and tools carried',
    keywords:'wind farm turbine elevator tower lift service lift nacelle maintenance 风电塔筒 风机'
  },
  {
    id:'power', label:'Power plants', en:'Power plants', title:'Access to plant equipment levels',
    from:'Ground level', to:'Equipment service levels',
    description:'In a boiler house, valves and instruments often sit on platforms at several elevations. Industrial elevators connect these levels so teams can carry out routine inspections and maintenance during shutdowns.',
    needs:'Equipment layout, frequency of inspections, crew size and tools carried',
    prompt:'Equipment elevations, required stops, crew size and frequency of inspections',
    keywords:'power station power plant elevator boiler house lift generating station maintenance 电厂'
  }
];
