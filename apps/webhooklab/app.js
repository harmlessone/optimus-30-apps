window.APP_CONFIG={
  slug:'webhooklab',name:'WebhookLab',category:'Developer tooling',tagline:'Keep webhook test payloads, response codes and latency evidence in one workspace.',entitySingular:'Webhook test',entityPlural:'Webhook tests',statusKey:'result',statusLabel:'Result',statuses:['Passed','Needs review','Failed'],
  about:'WebhookLab demonstrates a test-history and payload-validation interface. It intentionally does not send network requests from the browser or store secrets. A production service would execute requests through an isolated backend, redact credentials, verify signatures and enforce strict egress policies.',
  fields:[
    {key:'name',label:'Test name',required:true,placeholder:'New lead event'},
    {key:'endpoint',label:'Endpoint',type:'url',required:true,placeholder:'https://example.com/webhooks/lead'},
    {key:'method',label:'Method',type:'select',required:true,options:['POST','PUT','PATCH','GET']},
    {key:'status',label:'Response code',type:'number',required:true,min:100,max:599,placeholder:'200'},
    {key:'latency',label:'Latency (ms)',type:'number',required:true,min:0,placeholder:'182'},
    {key:'result',label:'Result',type:'select',required:true,options:['Passed','Needs review','Failed']},
    {key:'payload',label:'Redacted payload or note',type:'textarea',full:true,placeholder:'{"event":"lead.created","id":"demo_123"}'}
  ],
  columns:[{key:'name',label:'Test'},{key:'method',label:'Method',badge:true},{key:'endpoint',label:'Endpoint'},{key:'status',label:'Code'},{key:'latency',label:'Latency (ms)'},{key:'result',label:'Result',badge:true}],
  metrics:[{label:'Tests',kind:'count',note:'Recorded runs'},{label:'Average latency',kind:'average',field:'latency',note:'Milliseconds'},{label:'Passed',kind:'count',where:{result:'Passed'},note:'Expected response'},{label:'Failed',kind:'count',where:{result:'Failed'},note:'Needs investigation'}],
  demoRecords:[
    {id:'wl-1',name:'New lead event',endpoint:'https://example.com/webhooks/lead',method:'POST',status:'200',latency:'182',result:'Passed',payload:'{"event":"lead.created","id":"demo_123"}'},
    {id:'wl-2',name:'Invoice payment',endpoint:'https://example.com/webhooks/payment',method:'POST',status:'401',latency:'96',result:'Failed',payload:'Authorization header intentionally redacted.'},
    {id:'wl-3',name:'CRM contact update',endpoint:'https://example.com/webhooks/contact',method:'PATCH',status:'202',latency:'314',result:'Needs review',payload:'Async response requires delivery-status verification.'}
  ]
};
