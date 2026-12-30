/* Ways in which people might ask for each answer in data/answers.js, divided by | signs.
   Add one here if the box did not understand a fair question. */
(function (root) {
  const ASKED = {
    who: `
      who are you | tell me about yourself | introduce yourself | what do you do | what is your job title | describe yourself in one sentence |
      give me a short summary | your background | your profile | elevator pitch | what do you do for a living | what is your profession | quick intro |
      about you | your bio | what does karuna do | are you an ai engineer | sum yourself up | what do you do exactly | what is your role | in a nutshell |
      overview of you | your occupation | say something about yourself | introduction | what does he do | summary of your career | short bio |
      what kind of engineer are you | explain what you do in simple words | what do you do in plain english | whose website is this |
      i landed on this page from a job application, so whose is it exactly | so what does this person do for a living | who r u | about him |
      give me the one line version of you`,
    "good-at": `
      what are you good at | what is your strength | biggest strengths | what are you best at | why should we hire you | what makes you different |
      special skill | superpower | what do you bring to a team | stand out from other candidates | your main strength | why you |
      what are your strong points | what sets you apart | reason to hire you | your talent | best skill | what would your colleagues say you are good at |
      your edge | what do you do better than others | why choose you | what value would you add | key strengths | what are you known for | sell yourself |
      why are you the right person for the job | what could you do for us | what makes you a good engineer | what makes you unique |
      how would you help our team | selling point | why should we pick you | your best quality | area of expertise | speciality | what do you specialise in |
      where do you shine | what do you bring that other engineers dont | i am hiring for a small team and want to know what you do better than most |
      what your strongest skill is | what kind of problem are you the right person for | what do you excel in | are you any good at debugging agents |
      what would colleagues come to you for`,
    name: `
      how do you say your name | how do i pronounce your name | pronunciation | what should i call you | full name | first name | nickname | surname |
      how is your name said | say your name correctly | what do people call you | how do you spell your name | preferred name |
      how is karunanithi pronounced | what name do you go by | say it out loud | short name | short for | how do you say karunanithi sellamuthu |
      is karuna your real name | last name | name pronunciation | sorry, how is karunanithi said |
      i have an interview with you tomorrow and don't want to get your name wrong, how do i say it | how do u pronouce ur name |
      can you break your full name into parts | your surname looks long, help me say it | what do people call you at work |
      karuna is your first name or a short form | sellamuthu how to say`,
    live: `
      have your agents run with real users | are they live in production | does anyone use it | real customers | real patients | how many practices |
      production experience | what scale | how many users | shipped to production | used in the real world | have you deployed agents |
      is any of this in production | how many customers use the platform | is it actually being used | who uses your work | how big is the platform |
      number of dental practices | are your agents talking to patients | live deployments | does it work with actual patients | how widely used is it |
      used by real businesses | actual customers | in use today | used by real people | demos or real | is it live | how many clients use it |
      how many dentists use it | is it a prototype | is it just a demo | running in production | do people really use it | do real patients talk to it |
      who are the users | is your work live | software that customers use | has anything you built gone live | real life use |
      do real customers use what you build | has your work shipped to actual users | how many practices use the product |
      i've seen lots of demo agents, has anything of yours been used for real | scale of deployment | are your bots live | how big is the user base |
      how many clinics have you worked on | anything running in the real world or only prototypes | have actual patients talked to your agents |
      production experiance with agents | your agents ever left the lab |
      how many dental practices use it right now |
      is it used by actual patients | who uses the whatsapp agent | do patients message it |
      is it still a pilot | pilot | trial or real | how many chats a day | what volumes | chats per day | how busy is it | traffic |
      how many calls does it handle a day | call volume | how many messages a day | how many patients have used it | how many conversations does it have |
      what kind of volumes are we talking | do patients message the whatsapp bot | who actually talks to your bots | how many clinics use it | how many clinics are there`,
    testing: `
      how do you test an agent | how do you evaluate agents | evaluation | evals | how do you measure quality | how do you know an agent works |
      how do you know when it is ready | reliability | benchmarks | quality assurance | regression tests | do you measure your work | validate an llm |
      what is your approach to testing | how do you check an agent works | how do you make sure it works | test an ai | prove that it works |
      how do you know it is good enough to release | evaluating llms | test cases | testing strategy | measuring accuracy of an agent |
      what metrics do you use for agents | how do you verify what an agent does | agent quality | confidence before launch | unit tests for agents |
      what counts as good | how do you score an agent | ground truth | test set | evaluation framework | evaluation method |
      how do you catch mistakes before release | how do you find problems before customers do | how do you judge an answer | do you write tests |
      how do you measure success | evaluation experience | how do you check quality | what does your qa process look like for an llm agent |
      how do you check a change didn't break anything | do you trust what the agent says it did | testing methodology | how does he verify agent behaviour |
      we struggle with evals here, what is your way of doing it | how do you tell if a new prompt is better | how u test ur bots |
      how you judge whether a booking really went through when testing | do you write test cases with expected answers |
      what's your method for measuring if an agent is correct |
      is an agent good enough for patients | ready to put in front of patients |
      catch a problem earlier | a small change to a prompt breaks something else`,
    "hardest-bug": `
      what is the hardest bug you have fixed | most difficult problem | biggest challenge | proudest achievement | what are you most proud of at work |
      example of solving a problem | tell me about a time something went wrong | debugging story | how do you debug | wrong model answered | best story |
      agent said booked but was not | why did the agent book nobody | toughest bug | trickiest issue you solved | a hard technical problem |
      tell me about a challenge you overcame | your biggest win at work | greatest accomplishment | something you fixed | success story |
      impact you had at work | the most interesting problem | what went wrong with the whatsapp agent | bug you are proud of | root cause | investigation |
      hardest thing you ever had to debug | the worst bug | nastiest bug | most complicated issue | a difficult situation | describe a problem you solved |
      a bug that took weeks | the wrong model bug | why was it booking nobody | a failure you fixed | technical challenge | the story of the wrong model |
      what happened with the bookings | it said booked but it was not | fake bookings | claimed a booking that did not exist | hard problem |
      problem you had to solve | difficult bug | what are you proud of | best thing you did at work | something that broke | model swapped |
      agent asked for a date a year ago | toughest problem you've debugged | tell me about a difficult issue you solved |
      what was the trickiest fault you ever tracked down | in interviews i always ask for a war story, what's yours |
      a time something broke badly in production and you fixed it | most challenging debugging experience |
      has an agent ever claimed success but done nothing | hardest thing he has had to fix | star example of a technical challenge |
      whats the most dificult bug u solved | you could describe a painful bug and its cause`,
    truth: `
      how do you stop hallucinations | hallucination | how do you stop an agent making things up | agents lying | false claims | guardrails |
      how do you make an llm safe | can you trust the model | prevent mistakes | safety | invent facts | how do you stop the ai from lying |
      keep an agent honest | ai inventing things | stop the model saying something false | make sure it tells the truth |
      agent claims it did something it did not | trustworthy ai | responsible ai | prevent wrong bookings | reduce errors by the model | making things up |
      do you trust llms | fabricate | wrong answers | confident but wrong | how do you control the model | how reliable is the llm | what if the ai is wrong |
      what if it gets something wrong | can it be trusted | why should i trust an agent | how do you keep it accurate | deterministic code |
      what should code do and not the model | misinformation | prevent errors | guard against mistakes | keep the model under control | does it lie |
      is ai safe to use with patients | how do you reduce risk | made up answers | stop it inventing things | how do you prevent hallucinations |
      hallucination control | what stops the bot inventing a booking | how can you be sure it doesn't lie to callers | guardrails for factual answers |
      do you let the model confirm appointments by itself | our worry is that these things make stuff up, how do you handle that |
      how does he keep the output grounded in fact | which parts are deterministic and which are left to the llm | how to make agent not say wrong things |
      stopping fabricated confirmations | do you rely on the prompt alone for accuracy | how do u stop it lying |
      who checks the details are true, code or the model`,
    share: `
      what did you build yourself | what was your part | did you work alone or in a team | your contribution | what did your colleagues do |
      are you a team player | teamwork | how big was your role | ownership | responsibilities | who built the platform | did you work in a team |
      work with other people | how much of this did you do | is this all your own work | your role in the platform | who else worked on it |
      what did you personally do | individual contribution | collaborate with colleagues | solo or team | which parts did you build yourself |
      is it just you | just you or a team | did you do this alone | by yourself | on your own | who did what | what did others do | who gets the credit |
      which bits are yours | what are you in charge of | do you work with others | what have you built at work | which parts did you write |
      working with colleagues | what did you personally build at work | your contribution vs the team's | did you make the whole platform yourself |
      which bits are your responsibility | it's easy to claim a team's work, so what exactly was yours | role split on the product |
      is he the only developer of it | your part in the project | what are you accountable for day to day | how much of the system you can take credit for |
      ownership areas |
      what is live and what is not | what have you built for your company | list of what you built | what did you make at your job`,
    voice: `
      voice agents |  speech to text | text to speech | audio | telephony | real time voice | do you work on voice | phone calls |
      turn taking | voice ai experience | voice bots | voice assistants | phone bots | phone agent work | speech models | ivr | call centre |
      real time speech | conversational voice | voice agent experience | audio processing | phone calls handled by ai | voice | speech | 
      listening and speaking | speech synthesis | audio models | phone system | voice experience | real time audio | phone agents | talking agents |
      voice ai | call handling | speech engineer | voice engineer | spoken conversation | have you built speech agents |
      do you do speech to text and text to speech work | turn detection experience | can you work on telephony audio pipelines |
      we're building a voice bot, have you done anything like that | asr and tts | did you write the speaking and listening parts |
      any experience with calls and audio | have u worked with voice bots | how deep your knowledge of spoken conversation systems goes |
      interruptions and barge in, is that yours | voise agent experience |
      do you touch the audio side | audio side of the agent`,
    prompts: `
      prompt engineering | do you write prompts | prompt design | system prompts | arabic | agent instructions | prompting experience | multilingual agents |
      other languages than english | writing instructions for agents | do your agents speak other languages | prompt engineer | language support |
      non english speakers | in which languages does it work | does it work in any language other than english | does the agent speak arabic | prompting |
      instructions | who writes the prompts | bilingual agents | agents in arabic | context engineering | how long are your prompts | prompt tuning |
      does it speak anything besides english | prompt engineering experience | who writes the system prompts |
      have you written agent instructions for customers | can you write prompts in arabic | how many clients have you configured |
      does he author the bot's script | we need someone to write and maintain system messages, is that something you do | bilingual agent setup |
      do you work in any language other than english for your bots | who tells the agent what to say | u write promts |
      the wording the agents follow is yours`,
    models: `
      model routing | fallback | what happens if a model fails | model provider goes down | outage |  switch between models | multiple models |
      several llm providers | model fails | what if the model is down | backup model | api outage | llm provider failure | llm routing | switching models |
      failover | redundancy | more than one model | what happens when the llm crashes | what if the llm is down | plan b | second model | resilience |
      uptime | provider outage | can each client have its own model | change the model | model goes offline | when the provider has problems | swap models |
      default model | keep working when a model breaks | multi model |  fallback when the llm is down |
      what if the model provider has an outage | model failover | how do you handle errors from the language model |
      can different agents use different models | what happens to a patient's message if the ai crashes |
      we need resilience, what does he do when an llm call errors | model routing per agent | does the user get no reply if the model breaks |
      redundancy for models | what if ur model stops working | did you test the fallback | how you cope with a model timing out |
      the llm goes down in the middle of a conversation |
      what if the llm times out halfway through a chat | does the chat break if the ai is down | what does the patient see if the model fails | halfway through a conversation the model dies`,
    litellm: `
      litellm | lite llm | what did you do with litellm | have you used litellm | litellm plugin | litellm gateway | litellm experience | do you know litellm |
      did you build the litellm plugin | tell me about the litellm work | is litellm live | litellm provider | why litellm | how did you use litellm |
      model gateway | llm gateway | llm proxy | one gateway for many models | reach any model by name | try a new model without new code |
      connect to models from many companies | plugin for a gateway | does the live system use litellm | gateway plugin | what does your litellm plugin do |
      have you worked with an llm proxy | is the gateway in production | how many tests cover litellm | openrouter |
      how do you connect to openai and gemini and the others | separate code for each provider | hook up to different ai companies | how do you swap one model for another |
      are you tied to one provider | vendor lock in | one api for all the models | how easy is it to try a new model | how do you add a new model | model router |
      is your plugin live yet | one interface to every llm | do you need new code for each model | connect to openai, gemini and others with the same code`,
    booking: `
      integrations | have you integrated with other systems | third party api | booking systems | deposits | payments | how do agents book appointments |
      releases | how often do you release | external software | connect an agent to existing software | ship quickly | connect to other software |
      work with external apis | practice software | taking deposits | how many releases | api integration | connect to a calendar |
      appointment booking | plug into existing systems | have you shipped features | third party software | dental software | practice management software |
      practice management system | calendar | diary | apis | work with apis | connects to dental systems | external systems | appointments |
      connect an agent to our system | link to other tools | webhooks | new features you shipped | payment integration | how does the booking work |
      integration experience | have you hooked an agent up to a third party api | connecting to practice management software | can your bots take deposits |
      have you worked with external booking apis | does he have experience wiring agents into real business systems |
      our product has to talk to a crm and a calendar, have you done that sort of thing | releases you shipped recently | can it register new patients |
      identity verification for callers | third party integrations | did u connect agent with other software |
      can patients pay a deposit |
      which practice systems have you worked with | sfd | dentally | aerona | hsone | pms | pms integration | which pms do you know | practice management systems |
      have you worked with dentally | do you know sfd | have you used aerona | work with hsone | dental systems you know | experience with pms systems |
      which dental software have you connected | connecting ai with a pms | managing different practice systems | how many practice systems |
      we build on top of dentally | we use dentally | our practice runs on sfd | is dentally one you have worked with | what software does your agent plug into |
      which dentist software does it work with | what did you do for sfd | your work on sfd | tell me about sfd | what did you do on dentally | payment plans |
      is aerona live | is hsone live | which clinic software do you know | what diary software can it use | software in dental surgeries | six releases |
      what does your bot connect to | which systems does it book into`,
    wrapper: `
      how does an agent talk to a practice system | wrapper | what is a wrapper | api wrapper | how do you connect an agent to a system | wrappers |
      how do you connect ai to a practice management system | why not give the model the api | does the model call the booking api directly |
      how do you handle different systems | every system is different, how do you cope | how do the systems differ | difference between dentally and sfd |
      odd answers from an api | what happens when the api returns an error | bad request | how do you handle api errors | error handling |
      what sits between the agent and the diary | layer between the agent and the software | how do you support several booking systems |
      one agent for many systems | who wrote the wrappers | did you build the wrapper yourself | adapter | middleware |
      did you write the integrations from scratch | was something there already | who started the integrations | clinic integrations | did you write the clinic connectors |
      connector | quirks of each system | every clinic has a different diary with its own quirks | how does one agent cope with all of them |
      common interface for different systems | one interface for several diaries | how do you hide the differences between systems |
      what does the agent say if the software throws an error | weird error | strange error from the clinic software | unhelpful error messages |
      what happens when the diary software complains | how does the agent explain an error to a patient | did you start the wrappers or join later`,
    handover: `
      human in the loop | hand over to a person | handover | transfer to a human | escalation | when does a person take over | talk to a real person |
      handoff to staff | live agent takeover | pass a chat to a human | when does a human step in | what if the customer wants a person | escalate to staff |
      hand a conversation to someone | switch to a human agent | customer asks for a human | human takeover | human support |
      patient wants to talk to a real person | wants a human | speak to a receptionist | speak to someone | what if the agent cannot help |
      what if it gets stuck | when the bot cannot answer | take over a chat | can staff step in | can a human join | real human | talk to someone | operator |
      can the receptionist take over | staff join the conversation | when should an agent stop and call a person | does it pass you on to a person |
      what if someone asks to speak to a real person | does the bot keep replying after a human steps in | can receptionists take over a conversation |
      when does the ai stop talking | patients sometimes want a person, how is that dealt with | who is allowed to reply in a chat | takeover rules |
      if i ask for human what happen | agent escalation design | the automated replies pause once staff are needed`,
    reports: `
      analytics | dashboards | reports | data engineering | metrics | business intelligence | visualisation | how do you track performance of agents | kpis |
      bi dashboards | track how agents perform | build reports | data analysis | charts | sql reporting | usage statistics | monitor business results |
      analytics experience | data analyst | built any dashboards | report pages | analytics work | queries for reports | tracking | insights | stats | data |
      data warehouse | graphs | how do you see how the agents are doing | measure how agents do at work | data work | have you made any reporting screens |
      data visualisation work | did you build the whatsapp statistics page | do you know your way around clickhouse queries |
      can you take a metric from database to chart | who built the reports | has he done bi type work |
      we need internal reporting, have you done it end to end | dashboard experience | did you write the data ingestion for the reports |
      charts and metrics for practices | have u made dashbords | you have built any views for showing usage numbers |
      reporting service | reports on ai conversations | reports on ai calls | what do the reports show | which reports did you write | how many reports did you build |
      eight reports | whatsapp reports | response times report | conversation analytics | reporting on agents | scorecard for the ai agent |
      what did you use clickhouse for | what do you use clickhouse for | what are the reports about | stats about the chats | did you do the etl |
      who loads the data | what do the eight reports cover | numbers on the whatsapp chats | how do you know how the chats are going | heat map | busiest hours |
      did you do the etl for the stats`,
    events: `
      kafka | event driven | events | message queue | streaming | distributed systems | microservices | pub sub | asynchronous messaging | event streaming |
      message broker | event driven architecture | messaging systems | queue | stream processing | producers and consumers | event bus | events on kafka |
      async | asynchronous | event system | messaging | kafka experience | real time events | event based systems | producer | consumer |
      have you worked with message streaming | pub sub experience | message queues at work | is your kafka service in production |
      does he have event streaming skills | our stack is heavily asynchronous, have you touched kafka | kafak |
      have you built anything that publishes events | streaming platform knowledge | how much you have done with topics and event pipelines |
      what did you use kafka for | what do you use kafka for | is the kafka work live`,
    rag: `
      rag | do you have rag experience | retrieval augmented generation | vector database | vector search | embeddings | semantic search | knowledge base |
      chat with documents | personal knowledge agent | document search | cite sources | question answering | retrieval | search over documents |
      ask questions about your notes | vector store | document qa | information retrieval | chat with your notes | second brain |
      tell me about your rag project | built a rag | search notes | chatbot over documents | knowledge base search | vectors | 
      how does your knowledge agent work | find things in my notes | sources | citations | rag pipeline | rag system | search your own notes |
      talk to your documents | retrieval experience | the knowledge agent project | agent that reads documents | vector search experience |
      have you built semantic search | can you make a bot answer from documents | does he have experience with knowledge bases |
      we want a chatbot over our internal docs, have you done something similar | keyword plus semantic retrieval |
      have you done rag at work or only personally | document q and a | rag experiance | you have worked on grounding answers in your own files`,
    "agent-models": `
      which models does the knowledge agent use | what embedding model does the knowledge agent use | which embedding model | embedding models | which model is the reranker |
      which model does your knowledge agent run on | which model writes the answers | what llm is behind the knowledge agent | qwen | bge | bge reranker |
      which model does the search by meaning | what model re-reads the results | what is the second model | models in your rag | which cross encoder did you use |
      model behind your notes agent | what does the knowledge agent run`,
    rerank: `
      is reranking worth it | reranker | cross encoder | hybrid search | how accurate is your search | how good is your rag | retrieval results | recall |
      search accuracy | which part of the search mattered most | keyword search versus vector search | does hybrid search help |
      how well does the search work | search quality | precision of the search | does the reranker help | results of the knowledge agent |
      how often does it find the right passage | what improved the search | performance of retrieval | search results | does keyword search add anything |
      how much better is it with the second model | what made the search better | recall at 5 | top five | how often is the right passage first |
      search before and after | bm25 | keyword search | evaluate retrieval | how do you improve rag | improve retrieval | rag accuracy | rag evaluation |
      does it find the right thing | numbers for the search | reranking results | is re-ranking worth the extra cost | cross encoder benefit |
      how much did the second stage improve retrieval | retrieval accuracy numbers | did you measure your search quality |
      is it enough to use embeddings alone or should something re-sort the hits |
      in our search we debate adding another model to reorder results, what did you find | hit rate with and without reranker | 23 out of 28 what is that |
      what gave the biggest boost in your search pipeline | you have evidence that reranking matters`,
    refuse: `
      what does it do when it does not know the answer | refuse to answer | unanswerable questions | no answer in the documents | say i do not know |
      false refusals | admit it does not know | what if it does not know the answer | does it admit when it is unsure | questions it cannot answer |
      what happens when there is no answer | does it guess | unknown questions | out of scope questions | when information is missing |
      what if there is no answer | can it say no | unsure | not sure | will it admit it | questions outside the notes | abstain | knows when to say no |
      how does it handle a question with no answer | turn down a question | does the knowledge agent admit ignorance | what if the answer isn't in the notes |
      will it guess when unsure | abstention | can your rag say i don't know | does it make something up if nothing is found |
      some assistants answer anything confidently, how does yours behave with a gap | out of scope questions in your search project |
      did it ever decline something it should have answered | how did you test it on missing information | what hapen if no result | it bluffs |
      what does it do when it has no idea`,
    local: `
      run models locally | local llm | self hosted models | open source models | on device | on premise | ollama | gemma | latency | how fast is it | slow |
      response time | privacy of data | runs on your own computer | run on a laptop | without the cloud | offline | keep data private |
      how long does it take to respond | speed | time to first token | how quick is the knowledge agent | 
      local models | private data stays on the machine | how fast is your knowledge agent | knowledge agent speed | seconds to answer | time to answer |
      private | privacy | where does the data go | without internet | own hardware | run an llm on your laptop | runs locally |
      does it send my notes anywhere | local | how long until it answers | does the knowledge agent need the internet | performance on a laptop |
      do you self host llms | running models offline | on device inference | how fast is your local model | latency of the personal agent |
      can it work without sending data to the cloud | does he know how to run open models himself |
      we can't send data outside, have you done anything fully local | why is it slow to reply, the notes one | response time on your machine |
      local llm experience | u run models on ur pc | how long the knowledge agent takes before it replies`,
    bench: `
      what is uk caller bench | tell me about your best project | mishears names | wrong person booked |  misheard | favourite project |
      the caller project | the british names project | project about phone calls | most interesting project |  current project |
      project you are proud of | open source project about voice | flagship project | your project about names | test for phone agents | main project |
      biggest project | explain caller bench | how does caller bench work | a project i should look at | results of caller bench |
      what did caller bench show | 50 callers | coolest thing you have built | what's this uk caller thing | tell me about the name mishearing project |
      caller bench summary | what problem does your benchmark solve | do phone bots book the wrong person when they mishear |
      i saw something about 50 calls on your page, what is it | how much did it improve from first to last version |
      what are you testing with all those surnames | benchmark for voice booking agents | wat is caller bench |
      what the experiment with misheard names showed`,
    speech: `
      what is the british english recognition project | british english recognition | british english | speech recognition project |
      british accents | british accent recognition | your speech to text project | recordings of british voices | speech test | stt project |
      the project with the recordings | 85 names places and dates | what are the lamps with the recordings | transcription project |
      your latest speech project | how did you test speech models | test of speech models | benchmark of speech recognition | phone line test |
      did you compare speech models | compare transcription models | which speech models did you test | where do the recordings come from |
      who is speaking in the recordings | slr83 | recordings | midlands | what does the british english project do |
      did you try phone audio as well | was it studio quality sound | phone quality audio | clean audio or phone audio | what was the third model you tried |
      which three models did you try | which models did you compare | whose voices are in the recordings | real people or computer voices |
      gemma, whisper and what else | what did you feed the speech models | what is in the recordings`,
    "speech-found": `
      what did the speech models get wrong | what did you learn about speech models | speech recognition mistakes | how often do speech models mishear |
      how accurate is whisper | whisper accuracy | gemma accuracy | apple speech accuracy | word error rate | zack for zak | sudbury | southwark |
      does whisper mishear names | how good is whisper on british names | mistakes with place names | which names are misheard | whisper or gemma |
      difference between whisper and gemma | does the phone line make it worse | what does a phone line do to speech recognition |
      results of the british english test | how many did whisper get right | misheard places | kinds of mistake speech models make |
      how accurate was gemma on uk place names | how many did gemma get right | is the phone line worse than the clean one | what do they get wrong most |
      how many did apple speech get right | which kind of word is hardest`,
    "speech-best": `
      which speech model is best for british voices | best speech model | best model for british accents | should i use whisper | which stt should i use |
      is whisper the best | which transcription model would you choose | rank the speech models | recommend a speech model |
      which model is best for accents | limits of the speech test | how many speakers did you test | is two speakers enough | which one won |
      does it work for scottish accents | what about other accents | is the speech test fair |
      which speech to text model would you pick for callers in the uk | what should we use for our phone line | what stt do you recommend for uk callers |
      which transcription would you choose for british callers | can whisper handle a strong accent | glaswegian | scottish | welsh | irish | geordie | scouse |
      regional accents | who is the winner | would you use gemma for speech | which one should i use for speech`,
    "bench-rule": `
      which rule mattered most | ablation | read back | what fixed the wrong bookings | most important check | what surprised you |
      what did you learn from caller bench | biggest lesson | confirm details | which rule helped the most | what made the biggest improvement |
      what stopped the wrong bookings | reading back details | which rule matters | single most useful rule | key finding | main takeaway |
      what did you find out | what worked best | stop booking the wrong person | how do you make sure it is the right person | identify the right caller |
      verify who is calling | identity check | check the caller | confirm the caller | repeat the details | postcode | check the birthday |
      how do you book the right person | similar names | which change helped most | most effective rule | how does the agent know who is calling |
      how does it know who the patient is | how does the agent know which patient it is | key finding of caller bench |
      which fix helped most with wrong bookings | what was the most effective safeguard | main lesson from the benchmark |
      did confirming details with the caller matter | what single rule should every phone agent have | ablation results |
      which change had the largest effect on your name test calls | we are designing a booking bot, what did your experiments say matters most |
      read back confirmation impact | how many went wrong without repeating the details | most important rule | what helped most in ur bench |
      which of your rules actually pulled its weight | what if the agent gets a surname wrong | what if it writes the name down wrong`,
    "same-name": `
      what if two patients have the same name and birthday | two people with the same name | two patients called the same | same name and same date of birth |
      what if the names are identical | can it tell two john smiths apart | what if several people fit | how does it tell twins apart | duplicate patients |
      what happens with two patients who share a name | what if two callers have identical details | two patients sound the same |
      two patients with the same name | how do you tell two callers apart`,
    limits: `
      limits of caller bench | what does not work | limitations | where does it fail | weak points of your project | has a real caller tried it |
      shortcomings | what is missing | still gets wrong | what are the weaknesses of your project | drawbacks | what is still broken |
      what would you improve | how could caller bench be better | is it tested with real people | when does it still go wrong | failure cases | known issues |
      is caller bench finished | downsides | real phone calls in the test | what are you unsure about | how much can i trust the results |
      how reliable are the results | trust the caller bench results | are the results realistic | is it a fair test | what is not tested | synthetic data |
      fake callers | are the callers real | made up people | how realistic is it | caveats | what would break it | next steps for caller bench | any flaws |
      what can it not do | does it work with real calls | when does it fail | what does it not do well | what are the problems with caller bench |
      what is left to do | weaknesses of caller bench | limitations of your benchmark | is the test realistic | did real people phone it |
      what doesn't the name project prove | what if the caller just agrees without paying attention | how far can we trust those results |
      i am sceptical about perfect scores, what is the catch with the bench | was it tested with actual audio | where does your experiment fail |
      is caller bench only text |
      does caller bench use real recordings | recordings of real patients | real voices or typed text |
      it sounds too good to be true | what is the catch | 50 out of 50`,
    code: `
      can i see your code | github | source code | repository | open source | code samples | where is your code | look at your work | github link |
      link to your code | can i look at a repo | show me something you built | code examples | is your code public | where can i find your projects |
      git repo | view source | work samples | is caller bench open source | can i try your projects | repo | is the code available |
      where can i read the code | share the code | have a look at your code | public repositories | open source work | examples of your work | see your work |
      can i download it | where is the code for caller bench | is there a demo | demo link | can i try it | github link for your projects |
      can i look at the source | i'd like to review some of your work before we talk, where can i read it | show me the repo |
      can you share the caller bench code with me | where is the source for the knowledge agent | pls send code | any of your projects are open for reading |
      is the british english project open source | code for the speech test |
      github link for british english recognition | code for british english recognition | where is the recognition code | is the code private | is the recognition code public`,
    cloud: `
      aws | cloud | cloud experience | amazon web services | cloud platforms | cloud infrastructure | cloud skills | have you used amazon | cloud hosting |
      run things in the cloud | aws experience | cloud engineer | aws cloud | aws skills | cloud computing | cloud services | aws server |
      how good are you with amazon web services | do you have cloud engineering knowledge | ec2 | have you managed cloud infrastructure | level of aws |
      this role is aws heavy, how comfortable are you with it | are you an aws expert | any cloud platform experiance | devops on amazon |
      how deep your cloud knowledge goes |
      have you deployed a machine learning model | put a model online | model deployment | did you ever put something on a server | docker and aws project | serve a model |
      have you hosted anything yourself | beyond agents, have you hosted a trained model yourself | did u deploy any model online`,
    ml: `
      machine learning | have you trained models | classical machine learning | data science | predictive models | sleep stages | eeg | ml experience |
      statistics | trained machine learning models | traditional ml | ml models | supervised learning | classification models | ml background |
      random forest | brain signals | non llm machine learning | regression | deep learning | neural networks | gradient boosting |
      machine learning before llms | trained your own model | data scientist | have you built models from scratch | tabular data | feature engineering |
      traditional ml experience | do you know machine learning beyond llms | classification projects | eeg sleep staging | brain signal work |
      supervised learning experience | has he done any predictive modelling | we also need someone for tabular data models, have you done that |
      academic ml projects | did you do group work at university on signals | non genai experience | you have built predictors before the agent work |
      lightgbm | predict heart disease | machine learning in production | notebook to production | can you take a model from notebook to web`,
    dissertation: `
      dissertation | thesis | what was your masters project about | final project | research | 100% accuracy | too good to be true | data leakage |
      overfitting | heart disease research | masters thesis | your research topic | what did you write your thesis on | dissertation topic |
      a mistake you learned from | suspicious results | perfect score | caught out by data leakage | leakage | suspiciously good results |
      models that scored 100 | why is 100 percent a warning | what went wrong in your dissertation | duplicate rows | a time you were wrong |
      a mistake you made | have you ever been wrong | a result you did not trust | what did you write about in your masters | academic research |
      heart disease models | masters thesis topic | final project at essex | what did you research for your msc | dissertation results |
      data leakage in your heart study | tell me about your research project at university and what you learnt from it |
      which models did you compare in your thesis | is a perfect score suspicious | disertation about what |
      what you concluded from your postgraduate research |
      heart disease | the heart project | the heart model | is the heart disease thing a real medical tool`,
    education: `
      education | what did you study | degree | qualifications | university | masters degree | academic background | where did you study | grades | essex |
      when did you graduate | are you a graduate | college | school | where did you go to university | academic qualifications | msc grade | ai degree |
      educational background | university of essex | highest qualification | formal training in ai | academic | merit | first class | student | course |
      artificial intelligence degree | phd | are you educated in ai | university degree | what subject | studied ai | did you finish your masters |
      have you finished your degree | highest level of study | does he have a postgraduate degree | educational history |
      for our records, please could you list your degrees | essex msc | are you a university graduate | what formal training you have`,
    mechanical: `
      mechanical engineering | undergraduate degree | bachelors | first degree | anna university | madurai | india | before your masters |
      engineering degree | mechanical engineer | undergrad | bachelor degree | what did you study before ai | studied in india | engineering background |
      be degree | be | where in india | were you an engineer before | mechanical | degree in mechanical engineering | first class in mechanical engineering |
      your undergraduate | bachelors subject | did you study engineering before ai | what was your be in | when did you finish your bachelor's |
      is he a mechanical engineer by training | which years were you at college in india |
      i noticed your background isn't computer science at undergrad, what was it | degree before the masters | what did u study first | bachelor result |
      where you did your undergraduate course`,
    company: `
      core cognitics | where do you work | current job | current company | your employer | day to day work | what do you do at work | typical day |
      healthcare experience | present role | who is your current employer | what are you doing in your current role | your job right now |
      what industry are you in | day job | company you work for | your current work | what are your daily tasks | dental | healthcare | job you have now |
      who are core cognitics | your present job | which firm are you with right now and what do you do there |
      what are your responsibilities in your current role | is your work in healthcare | company name | where u working now |
      what does your company sell | what product does your company make`,
    career: `
      how many years of experience do you have | how long have you worked in ai | work history | previous jobs | career so far | employment history |
      where have you worked | how experienced are you | are you junior or senior | seniority | when did you start | cv | professional experience |
      how long have you been an ai engineer | past jobs | where have you worked before | employment | work experience | career history | years in industry |
      how long have you been in your current job | are you a junior | are you senior | your career path | job history |
      how long have you been in your current role | how long have you been there | how long at core cognitics | since when | when did you join |
      how long were you at ycx | previous role | previous experience | job before this | years of experience | experience level | early career |
      new graduate | walk me through your cv | talk me through your career | how long have you had this job | what did you do before core cognitics |
      number of years | last job | are you a fresher | professional background | how much ai experience do you have | when did you start at core cognitics |
      timeline of your jobs | how long has he been an engineer | we are looking for two plus years, how much have you got | total professional experience |
      employment dates | since when are you working | yoe | experiance in ai how many month | what you did before your current role and for how long`,
    internship: `
      ycx | internship | intern | first job | n8n | web scraping | data pipelines | crewai | autogen | multi agent | automation | agent frameworks |
      your intern role | scraping | python pipelines | selenium | etl | agent framework experience | experience with multi agent systems | ycx internship |
      internship experience | scrape websites | pipelines | agents at ycx | what did you learn at ycx | work at ycx | three months at ycx | first job in ai |
      n8n experience | have you used crewai or autogen | web scraping experience | what did he do in spring 2025 |
      before your current job, what kind of tasks were you given as an intern | streamlit apps | data pipeline work as a trainee |
      which agent frameworks did u try | what your placement involved`,
    want: `
      what job do you want | what are you looking for | ideal role | dream job | next role | desired position | career goals |
      where do you see yourself in five years | ambition | what kind of work do you want to do | what would you like to do next | motivation |
      what interests you | what role are you after | what is next for you | where do you want to be | what are your goals | what would your perfect job be |
      what position are you applying for | job you are looking for | are you looking for a new job | future plans | long term goal | what excites you |
      type of role | open to opportunities | are you job hunting | job search | looking for work | are you open to a new role | are you on the market |
      aspirations | plans | ideal job | why do you want to be an ai engineer | what are you hoping to do | where do you see yourself |
      what position are you after | what kind of work would he like next | if we were to make you an offer, what would you hope to be doing | desired role |
      what u want to become | what responsibility do you want to own | what you are aiming for in your next step`,
    team: `
      what kind of team | what kind of company do you want | company culture | ideal team | ideal company | startup or big company | what kind of product |
      which industry | work environment | what do you look for in an employer | what team would you like to join | which company would you like to work for |
      preferred work environment | what matters to you in a team | good fit for a team | who would you like to work with | what team do you want |
      what sort of company | where would you fit best | what kind of people do you like to work with | big or small company | startup | sector |
      what would make you join a company | your ideal workplace | where would you like to work | what culture do you like | what kind of company suits you |
      what environment do you thrive in | would you join a team with no evals yet | preferred team | what would make him happy at work |
      we are a tiny startup starting from scratch, would that appeal to you | what sort of products do you enjoy working on | team fit |
      do u like greenfield work | what matters to you in colleagues and their way of working | what would attract you to a new team`,
    place: `
      where do you live | where are you based | location | remote | hybrid | relocate | london | cambridge | come to the office | willing to move | commute |
      which city | on site | travel | ipswich | are you open to remote work | are you in the uk | where in the uk | can you work in london |
      do you live near london | office days | work location | where do you want to work | are you local | how far would you travel | in person | remote only |
      based in | we are based in london | are you willing to relocate | is remote fine | fully remote | how many days in the office | uk based |
      cambridge office | which part of the uk | would you move | do you want to work from home | how far are you from london | which town |
      are you open to relocation to london | would you commute to cambridge | is he willing to work in the south east |
      our office is in london with some days in, would that suit you | hybrid or remote | preferred locations | can u work in uk anywhere from home |
      travelling to an office is possible for you`,
    contact: `
      how can i contact you | email address | get in touch | reach you | linkedin | phone number | send a message | arrange an interview |
      book a call with you | can we talk | speak to you | how do i hire you | schedule a chat | social media | what is your email | best way to contact you |
      can i message you | set up a call | where can i write to you | contact details | interview you | drop you a line | number to call |
      send you a job description | connect on linkedin | kaggle profile | talk to you directly | how can i reach karuna about a role | get hold of you |
      write to you | talk to you about a job | discuss a role | i have a job for you | we are hiring | contact info | where do i send a job offer |
      can i ring you | got a role you might like | can i meet you | are you free for a chat next week | are you available for a chat | free for a call |
      linkedin profile | can i send you a message about a role | whats your mail id | kaggle account |
      i am a recruiter with an opening, what is the best way to talk to you | drop you a line where | i want hire you how to connect | emial |
      there is somewhere i could write to you`,
    languages: `
      programming languages | tech stack | technologies | tools do you use | technical skills | what is your stack | coding skills | main language |
      can you code | software skills | skills | technical stack | strongest programming language | hard skills | technical background | toolbox |
      list your skills | your main programming language | best programming language | coding | programming | python or java | java and sql |
      python java sql react | which language do you write most | what tech do you use | tech skills | frameworks | strongest language for coding |
      software you use | tech stack languages | do you code in java | are you a python developer |
      which language is your strongest for work and side projects | does he write anything besides python |
      we use several languages here, which ones have you coded in | programming skills | what code do you write |
      which languages you are comfortable developing in |
      are you python only | only python or java too | do you know java too`,
    backend: `
      backend | back end development | software engineering | databases | build apis | rest api | full stack | server side | database experience |
      are you a software engineer | server development | sql databases | software developer | database skills | web services | write production code |
      backend experience | api development | services in python and java | server | write apis | backend work | microservice in java | data storage |
      can you build a backend | server side development | have you built apis | fastapi services | spring boot microservices | can he do backend engineering |
      this role is mostly apis and data stores, have you done that | postgres and redis | web services experience | bakend skills | u do server code |
      you work on the parts behind the interface`,
    frontend: `
      frontend | user interface | ui | javascript | web development | website design | javascript pages | build user interfaces | react developer |
      web pages | front end skills | can you build a ui | html css | frontend experience | ui work | build pages | interface | web app pages |
      can you do front end work | frontend developer | build a web page | screens | client side development |
      are you full stack, what about the browser side | we need someone who can also build screens for staff, is that you | web pages at work |
      javascript framework experience | ui dev | have you built admin panels | you do any interface work |
      what did you use react for | what do you use react for`,
    deploy: `
      devops | ci cd | deployment pipeline | kubernetes | containers | monitoring | observability | logs | mlops | how do you deploy | infrastructure |
      how do you monitor your services | ci pipeline | release process | container experience | how does your code get to production | log analysis |
      alerting | production monitoring | sre | how do you ship code | deploying services | troubleshoot production | release | devops experience |
      how do you watch a live system | how do you know when something breaks | production support | release to production | continuous integration |
      continuous deployment | ops | how do changes go live | kubernetes and helm | docker and kubernetes | helm charts | how do you roll out a change |
      ci cd experience | deployment process | kubernetes releases with helm | where do you check logs | did you set up the pipeline yourself |
      once your code is merged, how does it reach users and how do you debug it there | observability tools | what do you do when a release goes wrong |
      how you investigate problems after going live`,
    mcp: `
      model context protocol | tool calling | function calling | tool use | agents that use tools | have you built ai agents | agentic ai | llm experience |
      work with large language models | mcp servers | ai agents experience | build agents | agents calling tools | llm applications | genai experience |
      generative ai | agent development | have you built agents | llm apps | llm projects | agentic | ai agents | agents | llm | do your agents call apis |
      how do your agents take actions | experience building ai agents | llm engineer | ai agent projects | build an mcp server | mcp | mcp experience |
      tool calling experience | have you built mcp servers | can your agents take actions or only chat | do the agents call apis as tools |
      does he know how to give an llm tools | we are exposing internal services to agents, have you done tool integration | agentic tool use |
      did you write any mcp server | is mcp something you have used at work | your bots can invoke functions`,
    "wrong-report": `
      why was the report wrong | more read than delivered | wrong numbers in a report | impossible numbers | data quality | message delivery status |
      how do you check your numbers | read receipts | the dashboard was wrong | bad data | a report with a mistake | numbers that did not add up |
      incorrect statistics | how do you spot wrong data | metrics were wrong | report bug | wrong report | a number that made no sense | wrong figures |
      incorrect report | whatsapp report | statistics wrong | report showed wrong numbers | messages read but not delivered | data you could not trust |
      delivery report bug | why were delivered counts wrong | the message statistics were off, what happened | dashboard numbers incorrect |
      read messages not counted as delivered | a data bug you fixed in reporting | whatsapp status counting problem |
      what error did he find in the analytics | you mentioned a report that was wrong, could you explain the mistake | latest status overwriting issue |
      how did you fix the delivery figures | have you ever caught misleading metrics | what made the delivery numbers look lower than reality |
      how can more messages be read than delivered | why did the numbers look impossible | what was the first report bug | the stats did not make sense`,
    "own-mistake": `
      what mistake of your own did you fix | tell me about a mistake you made | have you ever broken something | a bug you caused | your own mistake |
      a time you got it wrong | tell me about a failure | your biggest mistake | percent sign | what went wrong because of you |
      an error you made | have you made mistakes | when did you last break something | something you got wrong at work | admit a mistake |
      describe a time you failed | a bug of your own | did you ever cause a bug | tell me about a time you messed up | failed at something |
      silliest mistake you have made | stupidest thing you did | embarrassing bug | worst mistake at work | did you ever break production | a bug that was your fault |
      whose fault was it | blunder | what is the dumbest bug you wrote | tell me about something you got badly wrong | mistake at work | a silly mistake |
      have you ever messed up at work`,
    "wrong-times": `
      why were bookings failing | that time is not available any more | check up bookings failed | free times refused | how fast do you fix things |
      production incident | urgent fix | how quickly can you fix a bug | how quickly do you fix things when they break | slots shown as unavailable |
      appointments refused | hotfix | time to fix | respond to an incident | broken bookings | why could patients not book | speed of a fix |
      why was it showing people the wrong slots | wrong appointment times | wrong availability | time slots | could not book | booking errors |
      fixed within the hour | check ups | new patients failed | free slots refused | agent said the time was gone | why did it say the time was taken |
      why were check ups failing | booking failed | appointment slots | appointment slots rejected | why could nobody book a free slot |
      available times being refused bug | check-up booking problem | the dental system said no to open slots, why | missing patient id |
      a quick fix you shipped within an hour | what was the issue with the refused appointment times |
      you said free times were turned down, what was going on | booking api rejecting requests | slot not accepted | fastest bug you fixed |
      why free time not booking | what caused the appointments to fail even though the diary was empty |
      quickest fix | how quickly did you turn a bug around`,
    "my-name-test": `
      why is your name spelled wrong | what are the words at the top | carol nanithi | why 64 | what is the experiment with your name | which speech models |
      what is the thing at the top of the page | mishearings of your name | what is karu nanithi | why are there wrong names at the top | who said your name |
      the cords at the top | what does the top of the page show | what am i looking at | why does it say carol | can speech recognition understand your name |
      does speech recognition get your name right | how did they get your name wrong | who got your name wrong | why does your name change |
      the names at the top | carol nanithi silamathu | computer voices | accents | what is the 64 | how many got your name right | did any get it right |
      the plugs | cables | switchboard | telephone exchange | what is this design | do speech models understand your name | your name misheard | 64 tries |
      why the wires | computers get your name wrong | names at the top of the page crossed out | why are there misspellings of your name up there |
      what is that list of weird names | tts voices saying your name | how well do transcription models handle your name |
      is the header showing mistakes on purpose | i opened your site and saw lots of strange spellings at the top, what are they | experiment with 16 voices |
      can a computer understand your name | why wrong names | stt accuracy on indian names | where those garbled versions of your name came from`,
    box: `
      are you an ai | is this a chatbot | how does this box work | is this chatgpt | which llm powers this | are you a real person |
      who writes these answers | is this automated | who am i talking to | is there a model behind this | how do you answer | what powers this box |
      are these real answers | is this live chat | am i talking to karuna | what model is this | are you human | is this gpt | how do you work |
      are you a machine | what is this box | are you a language model | what is answering me | does this box use a language model |
      is this gpt style or something else | are these replies generated | how do you answer my questions here |
      i typed something and got a reply, is a model writing it | bot or human | is this a real assistant | r u a robot |
      these responses were written in advance | am i chatting with you or with a bot | is it a bot or karuna who answers |
      how was this box tested | how accurate is this box | how often is this box wrong | how good is this question box`,
    projects: `
      side projects | personal projects | what have you built | projects | projects outside work | personal work | your own projects |
      what have you made yourself | what projects have you worked on | list your projects | show me your projects | what have you made | how many projects |
      hobby projects | what do you build | portfolio | what have you made outside work | what do you build for fun at home |
      show me what you've done on your own | hobby coding projects | what has he built independently |
      apart from your job, is there anything you have created that i can see | pet projects | own works | wat projects u did |
      what you work on in your spare time as an engineer |
      the newest thing you built | recent projects |
      what side projects have you got | what have you got on the side | things you built at home`,
    "bench-model": `
      which llm does caller bench use | what model is behind caller bench | is it a real llm | gemma 12b | did you test caller bench with a real model |
      what plays the agent | is the agent in caller bench real | simulated agent | is the caller bench picture real | which model did you test |
      what llm is behind caller bench | did you use gemma | which model played the agent in the benchmark | is the bench demo a real language model |
      model used for the name test calls | is the animation on the page run by an llm | what does he use to drive the caller bench agent |
      for the phone booking experiment, was it a simple script or an actual model | bench llm | did a real model give same results as the simulation |
      which ai in caller bench | what was answering the calls in your benchmark`,
    "success-rate": `
      what is the success rate | success rate of your agents | how often does it work | what percentage of calls does it handle | containment rate |
      how many bookings does it make | booking rate | conversion rate | accuracy of your agents at work | how well does the whatsapp agent work now |
      how often does the agent get it right | resolution rate | did the fix work | is it fixed now | what results did you get at work |
      does the whatsapp agent book now | accuracy of your production agents | what percentage of calls succeed | do you have metrics from work |
      how often do your agents book correctly in real life | kpis for the live bots | what numbers can he show for impact at work |
      can you give me a figure for how reliable the agents are at your company | booking conversion rate | performance stats in production | success % |
      how good is ur agent at job in numbers | did the fix improve the rate | how often the deployed agents get it right`,
    "next-time": `
      what would you do differently | what did you learn from that bug | lessons learned | with hindsight | how would you prevent it next time |
      what did you learn at work | what would you change | how could you have found it faster | lesson from the wrong model | log the model name | regrets |
      what would you do next time | what has work taught you | what would you change in hindsight | what did that bug teach you |
      if you could redo it what would you do | how would you prevent it happening again | any regrets about how you debugged | what logging would you add |
      what did he learn from the hard bug | after such a long investigation, what would you put in place from the start | looking back |
      improvement for next project | what u do differnt next time | what you took away from that experience |
      how would you find it quicker | if the wrong model thing happened again | how would you spot it sooner | if it happened again how would you find it`,
    "why-projects": `
      why do you build projects in your own time | why did you build uk caller bench | what is the point of caller bench | why did you make it |
      what inspired your projects | reason for your side projects | what do you do after work | what made you build it | purpose of your projects |
      why did you start caller bench | what motivates your side projects | why bother with personal projects | why do you code after work |
      what's the point of your home projects | how do your own projects relate to your job | why build a benchmark in your free time |
      reason for doing extra projects | what drives him | you already build agents all day, so why carry on in the evenings | motivation |
      why u make these at home | what made you start caller bench on your own | is there a link between work and hobby builds |
      what pushes you to keep building |
      why do them on top of a full time job | why do projects as well as a full time job | why work on this after a full day`,
    site: `
      how does this website work | what is this website built with | how was this website made | cookies | trackers | do you store my question |
      is my question saved | which font is this | which framework is this website | how do the cords move | physics | animation |
      how did you make the letters | what is the tech behind this website | do you collect data | who can see what i type | is this website private |
      is my question saved anywhere | privacy of what i type here | how are the cords and letters animated |
      i am curious how this page was put together technically | vanilla js | site stack | do u store my data | anything i enter gets sent to a server`,
    sound: `
      is there any sound on this page | sound | i cannot hear anything | no sound | there is no audio | how do i hear it | why can i not hear anything |
      is there audio | where is the play button | how do i play the recordings | does this page play sound | hear your name | can i hear your name |
      play your name | listen to your name | the sound is not working | how do i turn on the sound | can i listen to the recordings |
      will this page start making noise | does it make noise | i am in a quiet office | does it play by itself | autoplay |
      can i turn the sound off | mute | volume | where do i click to hear the recordings | which button makes a sound | i pressed play and heard nothing |
      do i need headphones | will it suddenly play something`,
    hello: `
      hi | hello | hey | hiya | yo | hi there | hello there | hey there | good morning | good afternoon | good evening | morning | evening | how are you |
      how is it going | nice to meet you | hi karuna | hello karuna`,
    thanks: `
      thanks | thank you | cheers | great thanks | thanks a lot | thank you very much | bye | goodbye | that is helpful | nice website | great website |
      cool website | i like this website | well done | impressive |
      thanks for putting this together | thanks for making this | thanks for sharing | love this website | love it | thank you for your time | great work | nice work | good job`,
  };

  // Things that the page does not say. They are listed so that the box can tell a question about
  // pay from a question about work, and refuse it, instead of reaching for the nearest answer.
  const NOT_HERE = {
    pay: `
      what salary do you want | salary expectations | how much do you earn | expected pay | what are you paid | compensation | day rate | hourly rate |
      salary package | how much money do you make | how much would you cost | benefits | bonus | what is your rate | current salary | minimum salary |
      what's your current pay | day rate expectations | salary range | what figure you had in mind for pay`,
    start: `
      notice period | when can you start | can you start on monday | when are you available | availability | earliest start date | how soon could you start |
      are you available immediately | how soon could you join us | are you free to start | availability to start | when would you be free |
      how much notice do you have to give | can u start next month | if we offered you the job, when could you begin`,
    visa: `
      do you need visa sponsorship | right to work | work permit | are you a british citizen | what is your nationality | immigration status |
      are you allowed to work in the uk | passport | security clearance | skilled worker visa | where are you from originally | where are you from |
      where were you born | which country are you from | are you indian | citizenship | can you legally work here | home country | visa status |
      are you eligible to work in the uk | will we have to sponsor you | what visa are you on | about your immigration situation`,
    personal: `
      how old are you | what is your age | are you married | do you have kids | do you have children | family | do you have a girlfriend |
      do you have a boyfriend | your wife | your husband | religion | politics | when is your birthday | are you single | year of birth | home address |
      what do you look like | photo of you | do you have a picture | date of birth | where were you born | what year were you born`,
    fun: `
      what are your hobbies | what do you do for fun | what are your interests outside work | what do you do at the weekend | favourite food |
      favourite film | favourite book | what music do you like | do you play sport | football | cricket | do you play games | do you have pets |
      do you like coffee | holiday | what do you do to relax | favourite colour | do you like cricket |
      tell me something about your life away from computers |
      any hobbies | hobbies that do not involve a screen | hobbies away from the computer | what do you do when you are not working`,
    speaks: `
      what languages do you speak | how many languages do you speak | do you speak hindi | mother tongue | native language | is english your first language |
      how good is your english | can you speak french | do you speak arabic yourself | are you fluent in english | spoken languages |
      which human languages can you speak | can u talk hindi`,
    clients: `
      who are your clients | which dental practices use it | is this one of your clients | names of your clients | which clients have you worked for |
      what is the platform called | name of the product | name the practices | which companies use it | which practices do you work with |
      can you name a client | which practices are using the platform | list of clients | is my dentist using your bot | who buys the product |
      which clients do you write for | can you tell me which companies you work with`,
    price: `
      how much does it cost | how much do practices pay for it | price | how much does the platform cost | revenue | turnover | how much money does it make |
      how much money did it save | is it free | subscription | can i buy it | cost per call | what is the monthly fee | price of the agent for a practice |
      how much to buy this service | subscription cost | what do you charge clinics | is it expensive to use your platform | how much for the whatsapp bot`,
    dentist: `
      how much is a filling | cost of a check up | i have toothache | book me in for a check up | can you book an appointment for me | can you book me in |
      cancel my appointment | opening hours | nhs dentist | i need a dentist | i want to make an appointment | emergency dentist | my tooth hurts |
      move my appointment | change my appointment | teeth cleaning | i want to book a dentist appointment | price of teeth cleaning |
      how much is an extraction | do you take nhs patients | can i get a check up tomorrow | whitening cost | are you open on saturday for a filling`,
    opinion: `
      will ai take our jobs | will receptionists lose their jobs | is ai dangerous | what do you think about ai | the future of ai | will ai replace us |
      which is the best llm | what is the best model | your opinion on ai | are agents overhyped | is ai ethical | do you think ai will replace programmers |
      favourite model | what do you think of chatgpt | should we use agents | what will happen to ai in five years | do you think ai will replace people |
      what is your view on the future of ai | will agents take over front desk work | are receptionists going to be redundant | thoughts on agi |
      will programmers lose work to ai | do u think robots take our job`,
    "why-ai": `
      why did you move from mechanical engineering to ai | why did you switch to ai | why ai | what got you into ai | why did you choose ai |
      why did you leave mechanical engineering | what made you change career | why did you study ai | why did you come to the uk | why did you choose essex |
      why did you become an engineer | why the career change | what made you move into ai | why not stay in mechanical |
      how did a mechanical engineer end up doing this | what got you interested in artificial intelligence | reason for switching field |
      what led you away from engineering machines`,
    leaving: `
      why are you leaving your job | why do you want to leave | why did you leave ycx | why are you looking for a new job | do you like your job |
      are you happy at work | reason for leaving | do you enjoy working there | why are you looking to move on | why change company now |
      why leave ur current job`,
    "got-job": `
      how did you get the internship at ycx | how did you get your job | how did you land the role | how did you get hired | who referred you |
      how did you get the job at core cognitics | how did you land your current role | how did you find the ycx placement |
      what was the interview process when you joined | how you got this job | how did he get into the company | did you apply or were you approached`,
    weakness: `
      what is your biggest weakness | what are you bad at | your weaknesses | areas you need to improve | what do you struggle with |
      what do you find difficult | what are you not good at | negative feedback you received | your biggest flaw |
      what would your manager say you need to work on | whats ur weak point | where do you fall short as a person`,
    leading: `
      have you managed people | management experience | have you led a team | leadership | line management | how many people report to you |
      have you mentored anyone | do you want to be a manager | leadership style | have you hired people | leadership experience | do you manage anyone |
      have you mentored juniors | are you a team lead | did u ever manage team | how many reports do you have under you`,
    referees: `
      do you have references | can i speak to your manager | who is your manager | names of your colleagues | who do you report to | recommendation letter |
      who can vouch for you | who do you work with | who is your ceo | referees | can you provide a reference | contact details of your previous employer |
      reference check | can we talk to your supervisor | any recomendation letters | is there someone who can confirm your work`,
    "made-by": `
      who made this website | did you build this website yourself | was this website made by ai | who designed this website | did ai write this |
      is this website ai generated | did you write this yourself | which tool made this website | did you code this website | how long did this website take |
      do you use ai to write code | do you use ai tools for coding | did you design this site | who built this page | did ai write this website |
      did you hire a web designer | is this a template | who coded this portfolio | u made this site yourself | who did the design here`,
    provider: `
      which llm do you use at work | which models have you worked with | do you use gpt | openai | which provider do you use | have you used gemini |
      what model runs your agents at work | which llms do you know | which llm provider | gpt 4 | which ai model powers the work agents |
      what llm does your company use | which model vendors have you used | do you prefer open or closed models at work | name the models in production |
      which model provider are you on | what llm u use in job | have you fine tuned or used any particular commercial models`,
    kit: `
      what laptop do you have | what gpu is in your laptop | mac or windows | which editor do you use | which ide do you use | what phone do you have |
      driving licence | can you drive | what car do you drive | which operating system | what computer do you use | laptop specs |
      how much ram does your machine have | which graphics card | your hardware setup | what pc u run models on | how much vram have you got`,
    "name-meaning": `
      what does your name mean | origin of your name | where is your name from | is it a common name | why is your name so long |
      what is the meaning of karuna | does karunanithi mean something | etymology of your name | is your name sanskrit | there is a story behind your name`,
    school: `
      a level maths grade | gcse results | high school results | what were your a levels | what percentage did you get | gpa | ielts score | test scores |
      how good are you at maths | school grades | which school did you attend | secondary school marks | 12th standard percentage | maths score at school |
      ur school result`,
    certificates: `
      do you have any certifications | cloud certification | are you aws certified | courses you have taken | awards | publications |
      have you published a paper | any online courses completed | professional certifications | are you certified in anything | azure certificate |
      do you hold any accreditations | certs | have u done any certification course`,
    contract: `
      do you do freelance work | would you consider contract work | part time | permanent or contract | are you a contractor | consultancy |
      are you available for contracting | can i hire you for a side gig | do you take consulting work | part time project for my business |
      outside ir35 role interest | freelancer | would you build a bot for my shop | are you open to a six month fixed term contract`,
    quiet: `
      why did the agent go quiet | the agent stopped talking | silence on a call | dead air | background noise | quiet voices | soft voices |
      what if someone speaks softly | the bot stopped answering in the middle of a call | why do bots go silent`,
    counts: `
      how many commits | how many lines of code | how much code did you write | how many changes did you make | your commits | lines of code |
      when did you build it | how long did each part take | on which date did it go live`,
    told: `
      do the patients know they are talking to a computer | do callers know it is an ai | does the agent say it is a bot | are callers told it is ai |
      do you tell patients that it is ai | do people realise they are talking to a machine | does it pretend to be human | is the caller told it is automated`,
    "pay-provider": `
      which payment provider do the deposits go through | stripe | payment gateway | which payment company | who processes the payments | card payments provider |
      how are the deposits collected | paypal`,
    advice: `
      any tips for landing a first job | career advice | how do i become an ai engineer | how do i get into ai | tips for graduates | advice for students |
      how should i prepare for interviews | what should i learn first | any advice for someone starting out | the job market looks scary, any tips |
      can you mentor me | what course should i take`,
    "patient-data": `
      how do you protect patient data | patient data privacy | gdpr | data protection | compliance | is patient data safe | confidentiality |
      what happens to patient data | security | do you record calls | consent | gdpr compliance | is patient information secure |
      where is patient data stored | do you encrypt health records | data protection at your company | are conversations sent outside the uk |
      how is sensitive medical info handled | is it safe to give the bot my details`,
    effort: `
      how long did caller bench take to build | how much time did you spend on it | how many hours | how long did it take you to make |
      how long did the speech project take to build | how many weeks`,
    numbers: `
      how many people are in your team | how big is your team | how many employees | how many engineers | company size | how big is core cognitics |  how many people have you helped |
      when was core cognitics founded | team size | how many engineers work with you | how many colleagues do you have |
      how many employees at core cognitics | how many ppl in ur team | are you the only ai engineer there`,
  };

  const list = (text) => text.split("|").map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
  const each = (from) => Object.fromEntries(Object.entries(from).map(([id, text]) => [id, list(text)]));
  const all = { ASKED: each(ASKED), NOT_HERE: each(NOT_HERE) };
  if (typeof module !== "undefined" && module.exports) module.exports = all;
  else Object.assign(root, all);
})(typeof self !== "undefined" ? self : this);
