window.APP_CONFIG={
  slug:'invoicepilot',name:'InvoicePilot',category:'Finance operations',tagline:'Track invoices, due dates and payment follow-up from one clean workspace.',entitySingular:'Invoice',entityPlural:'Invoices',statusKey:'status',statusLabel:'Status',statuses:['Draft','Sent','Due soon','Overdue','Paid'],
  about:'InvoicePilot demonstrates the operating layer for an invoice follow-up product. It tracks commercial records without pretending to move money. A production version can connect to Stripe, Paystack, QuickBooks, Xero, email and WhatsApp through secure server-side integrations.',
  fields:[
    {key:'invoice',label:'Invoice number',required:true,placeholder:'INV-1006'},
    {key:'client',label:'Client',required:true,placeholder:'Acme Ltd.'},
    {key:'email',label:'Billing email',type:'email',required:true,placeholder:'billing@example.com'},
    {key:'amount',label:'Amount (USD)',type:'number',required:true,min:0,placeholder:'2500'},
    {key:'due',label:'Due date',type:'date',required:true},
    {key:'status',label:'Status',type:'select',required:true,options:['Draft','Sent','Due soon','Overdue','Paid']},
    {key:'note',label:'Follow-up note',type:'textarea',full:true,placeholder:'Latest contact and promised payment date'}
  ],
  columns:[{key:'invoice',label:'Invoice'},{key:'client',label:'Client'},{key:'amount',label:'Amount',format:'currency'},{key:'due',label:'Due',format:'date'},{key:'status',label:'Status',badge:true},{key:'email',label:'Billing email'}],
  metrics:[{label:'Invoices',kind:'count',note:'All records'},{label:'Outstanding value',kind:'sum',field:'amount',note:'Includes demo records',format:'currency'},{label:'Overdue',kind:'count',where:{status:'Overdue'},note:'Needs follow-up'},{label:'Paid',kind:'count',where:{status:'Paid'},note:'Closed invoices'}],
  demoRecords:[
    {id:'ip-1',invoice:'INV-1001',client:'Northstar Labs',email:'billing@northstar.example',amount:'3800',due:'2026-11-18',status:'Paid',note:'Payment confirmed.'},
    {id:'ip-2',invoice:'INV-1002',client:'Luxe Studio',email:'finance@luxe.example',amount:'2250',due:'2026-11-24',status:'Overdue',note:'Friendly reminder sent.'},
    {id:'ip-3',invoice:'INV-1003',client:'Aura Systems',email:'accounts@aura.example',amount:'5100',due:'2026-12-03',status:'Due soon',note:'Reminder scheduled two days before due date.'}
  ]
};
