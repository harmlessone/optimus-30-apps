window.APP_CONFIG={
  slug:'fieldops-mobile',name:'FieldOps Mobile',category:'Mobile operations',tagline:'Mobile-first job tracking for teams working away from a desk.',entitySingular:'Job',entityPlural:'Field jobs',statusKey:'status',statusLabel:'Status',statuses:['Assigned','En route','On site','Blocked','Complete'],
  about:'FieldOps Mobile demonstrates a responsive operational interface that works well on phones, tablets and desktops. It can become an installable offline-first PWA or an Expo application with camera, location, signatures and background synchronization.',
  fields:[
    {key:'job',label:'Job',required:true,placeholder:'Install access controller'},
    {key:'site',label:'Site',required:true,placeholder:'12 Market Street'},
    {key:'assignee',label:'Assignee',required:true,placeholder:'Sam Rivera'},
    {key:'priority',label:'Priority',type:'select',required:true,options:['Low','Medium','High','Critical']},
    {key:'scheduled',label:'Scheduled date',type:'date',required:true},
    {key:'status',label:'Status',type:'select',required:true,options:['Assigned','En route','On site','Blocked','Complete']},
    {key:'note',label:'Site note',type:'textarea',full:true,placeholder:'Access details, checklist outcome or blocker'}
  ],
  columns:[{key:'job',label:'Job'},{key:'site',label:'Site'},{key:'assignee',label:'Assignee'},{key:'priority',label:'Priority',badge:true},{key:'scheduled',label:'Scheduled',format:'date'},{key:'status',label:'Status',badge:true}],
  metrics:[{label:'Jobs',kind:'count',note:'All assignments'},{label:'On site',kind:'count',where:{status:'On site'},note:'Active now'},{label:'Blocked',kind:'count',where:{status:'Blocked'},note:'Needs support'},{label:'Complete',kind:'count',where:{status:'Complete'},note:'Finished work'}],
  demoRecords:[
    {id:'fo-1',job:'Install access controller',site:'12 Market Street',assignee:'Sam Rivera',priority:'High',scheduled:'2026-11-27',status:'On site',note:'Equipment checked in.'},
    {id:'fo-2',job:'Inspect refrigeration unit',site:'84 Harbor Road',assignee:'Amina Yusuf',priority:'Critical',scheduled:'2026-11-27',status:'Blocked',note:'Replacement component required.'},
    {id:'fo-3',job:'Network survey',site:'6 Innovation Drive',assignee:'Chris Nolan',priority:'Medium',scheduled:'2026-11-28',status:'Assigned',note:'Site access confirmed.'}
  ]
};
