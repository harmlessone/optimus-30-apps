window.APP_CONFIG={
  slug:'clinicdesk-ai',name:'ClinicDesk AI',category:'Appointment operations',tagline:'A safe operational workspace for appointment requests and service coordination.',entitySingular:'Request',entityPlural:'Appointment requests',statusKey:'status',statusLabel:'Status',statuses:['New','Needs review','Scheduled','Confirmed','Cancelled'],
  about:'ClinicDesk AI demonstrates scheduling operations, not diagnosis or medical advice. It captures service requests, urgency and appointment status. A compliant production deployment would require verified identity, least-privilege access, encrypted records, consent, retention controls and jurisdiction-specific healthcare safeguards.',
  fields:[
    {key:'patient',label:'Patient name',required:true,placeholder:'Jordan Lee'},
    {key:'contact',label:'Contact email',type:'email',required:true,placeholder:'jordan@example.com'},
    {key:'service',label:'Requested service',type:'select',required:true,options:['Consultation','Routine check-up','Cleaning','Follow-up','Other']},
    {key:'urgency',label:'Urgency',type:'select',required:true,options:['Routine','Soon','Urgent']},
    {key:'appointment',label:'Preferred date',type:'date',required:true},
    {key:'status',label:'Status',type:'select',required:true,options:['New','Needs review','Scheduled','Confirmed','Cancelled']},
    {key:'note',label:'Administrative note',type:'textarea',full:true,placeholder:'Scheduling information only; do not enter sensitive clinical notes'}
  ],
  columns:[{key:'patient',label:'Patient'},{key:'service',label:'Service'},{key:'urgency',label:'Urgency',badge:true},{key:'appointment',label:'Preferred date',format:'date'},{key:'status',label:'Status',badge:true},{key:'contact',label:'Contact'}],
  metrics:[{label:'Requests',kind:'count',note:'Administrative records'},{label:'New requests',kind:'count',where:{status:'New'},note:'Awaiting review'},{label:'Scheduled',kind:'count',where:{status:'Scheduled'},note:'Booked requests'},{label:'Urgent',kind:'count',where:{urgency:'Urgent'},note:'Escalate to staff'}],
  demoRecords:[
    {id:'cd-1',patient:'Jordan Lee',contact:'jordan@example.com',service:'Routine check-up',urgency:'Routine',appointment:'2026-12-04',status:'Confirmed',note:'Confirmation sent.'},
    {id:'cd-2',patient:'Morgan Ellis',contact:'morgan@example.com',service:'Consultation',urgency:'Soon',appointment:'2026-11-30',status:'Scheduled',note:'Awaiting final confirmation.'},
    {id:'cd-3',patient:'Taylor Kim',contact:'taylor@example.com',service:'Follow-up',urgency:'Urgent',appointment:'2026-11-28',status:'Needs review',note:'Staff review required; no automated medical guidance.'}
  ]
};
