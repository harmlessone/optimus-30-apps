window.APP_CONFIG={
  slug:'voiceagent-qa',name:'VoiceAgent QA',category:'Voice AI quality',tagline:'Review voice-agent outcomes, QA scores and issues without losing human oversight.',entitySingular:'Call review',entityPlural:'Call reviews',statusKey:'result',statusLabel:'Result',statuses:['Passed','Needs review','Failed'],
  about:'VoiceAgent QA demonstrates a human review queue for voice AI calls. It records outcomes and reviewer scores but does not claim automated accuracy. A production version can ingest redacted Vapi or Retell events, calculate rubric scores, detect regressions and require human approval for sensitive outcomes.',
  fields:[
    {key:'call',label:'Call reference',required:true,placeholder:'CALL-2048'},
    {key:'agent',label:'Agent',required:true,placeholder:'Booking Assistant'},
    {key:'intent',label:'Primary intent',required:true,placeholder:'Book appointment'},
    {key:'outcome',label:'Outcome',required:true,placeholder:'Appointment created'},
    {key:'score',label:'QA score (0–100)',type:'number',required:true,min:0,max:100,placeholder:'92'},
    {key:'result',label:'Result',type:'select',required:true,options:['Passed','Needs review','Failed']},
    {key:'issues',label:'Review notes',type:'textarea',full:true,placeholder:'What worked, what failed and the next action'}
  ],
  columns:[{key:'call',label:'Call'},{key:'agent',label:'Agent'},{key:'intent',label:'Intent'},{key:'outcome',label:'Outcome'},{key:'score',label:'Score'},{key:'result',label:'Result',badge:true}],
  metrics:[{label:'Reviews',kind:'count',note:'All calls'},{label:'Average QA score',kind:'average',field:'score',format:'percent',note:'Reviewer-assigned'},{label:'Passed',kind:'count',where:{result:'Passed'},note:'Meets rubric'},{label:'Needs review',kind:'count',where:{result:'Needs review'},note:'Human follow-up'}],
  demoRecords:[
    {id:'vq-1',call:'CALL-2041',agent:'Booking Assistant',intent:'Book appointment',outcome:'Appointment confirmed',score:'94',result:'Passed',issues:'Clear confirmation and correct timezone.'},
    {id:'vq-2',call:'CALL-2042',agent:'Lead Qualifier',intent:'Request pricing',outcome:'Human handoff',score:'78',result:'Needs review',issues:'Handoff worked but qualification repeated one question.'},
    {id:'vq-3',call:'CALL-2043',agent:'Support Assistant',intent:'Cancel booking',outcome:'No change made',score:'42',result:'Failed',issues:'Cancellation reference was not captured.'}
  ]
};
