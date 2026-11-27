window.APP_CONFIG={
  slug:'optimusflow',name:'OptimusFlow',category:'Client operations',tagline:'A focused project portal for service businesses and their delivery teams.',entitySingular:'Project',entityPlural:'Projects',statusKey:'status',statusLabel:'Status',statuses:['Planning','In progress','Client review','Blocked','Complete'],
  about:'OptimusFlow demonstrates a clear client-delivery dashboard with ownership, commercial visibility, deadlines and status reporting. The same interface can connect to an authenticated API, CRM, n8n workflow or notification service.',
  fields:[
    {key:'project',label:'Project name',required:true,placeholder:'Website automation rollout'},
    {key:'client',label:'Client',required:true,placeholder:'Northstar Labs'},
    {key:'owner',label:'Owner',required:true,placeholder:'David Adewuyi'},
    {key:'status',label:'Status',type:'select',required:true,options:['Planning','In progress','Client review','Blocked','Complete']},
    {key:'budget',label:'Budget (USD)',type:'number',required:true,min:0,placeholder:'5000'},
    {key:'due',label:'Due date',type:'date',required:true},
    {key:'summary',label:'Delivery summary',type:'textarea',full:true,placeholder:'Scope, current milestone and next action'}
  ],
  columns:[{key:'project',label:'Project'},{key:'client',label:'Client'},{key:'owner',label:'Owner'},{key:'status',label:'Status',badge:true},{key:'budget',label:'Budget',format:'currency'},{key:'due',label:'Due',format:'date'}],
  metrics:[{label:'Total projects',kind:'count',note:'All demo records'},{label:'In progress',kind:'count',where:{status:'In progress'},note:'Currently active'},{label:'Portfolio value',kind:'sum',field:'budget',format:'currency',note:'Illustrative budgets'},{label:'Completed',kind:'count',where:{status:'Complete'},note:'Delivered work'}],
  demoRecords:[
    {id:'of-1',project:'AI intake automation',client:'Lumina Health',owner:'David Adewuyi',status:'In progress',budget:'6400',due:'2026-12-12',summary:'Automated intake, routing and follow-up workflow.'},
    {id:'of-2',project:'Customer portal redesign',client:'Northstar Labs',owner:'Maya Chen',status:'Client review',budget:'4200',due:'2026-12-05',summary:'Responsive portal with clearer onboarding.'},
    {id:'of-3',project:'CRM integration',client:'Atlas Property Co.',owner:'David Adewuyi',status:'Complete',budget:'7800',due:'2026-11-20',summary:'Lead routing and CRM synchronization.'}
  ]
};
