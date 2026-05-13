const QUESTIONS = [
// ===== DOMAIN 1: Scrum Framework (Q1-48) =====
{id:1,domain:"Scrum Framework",q:"Scrum is founded on which two foundational concepts?",multi:2,
opts:["Empiricism","Predictive planning","Lean thinking","Six Sigma methodology"],
correct:[0,2],explain:"Scrum Guide: 'Scrum is founded on empiricism and lean thinking.'"},

{id:2,domain:"Scrum Framework",q:"Which statement BEST describes Scrum?",
opts:["A complete methodology for product development","A lightweight framework that helps generate value through adaptive solutions for complex problems","A set of mandatory practices for software teams","A project management process with defined phases"],
correct:[1],explain:"Scrum Guide: 'Scrum is a lightweight framework...' — it is NOT a methodology."},

{id:3,domain:"Scrum Framework",q:"What does Transparency enable in Scrum?",
opts:["Adaptation","Inspection","Courage","Commitment"],
correct:[1],explain:"Scrum Guide: 'Transparency enables inspection.'"},

{id:4,domain:"Scrum Framework",q:"Inspection without adaptation is considered:",
opts:["A learning opportunity","Valuable for reporting","Pointless","Necessary for transparency"],
correct:[2],explain:"Scrum Guide: 'Inspection without adaptation is considered pointless.'"},

{id:5,domain:"Scrum Framework",q:"Which of the following are Scrum Values? (Choose THREE)",multi:3,
opts:["Collaboration","Courage","Focus","Accountability","Openness"],
correct:[1,2,4],explain:"The 5 Scrum Values: Commitment, Focus, Openness, Respect, Courage. Collaboration and Accountability are NOT Scrum Values."},

{id:6,domain:"Scrum Framework",q:"When the Scrum Values are embodied by the team, what do they build?",
opts:["Velocity","Detailed project plans","Trust","Documentation"],
correct:[2],explain:"Scrum Guide: '...come to life building trust.'"},

{id:7,domain:"Scrum Framework",q:"The Scrum framework is described as:",
opts:["Comprehensive and detailed","Purposefully incomplete","A step-by-step guide","Only for software"],
correct:[1],explain:"Scrum Guide: 'The Scrum framework is purposefully incomplete.'"},

{id:8,domain:"Scrum Framework",q:"A team implements Sprints, Sprint Planning, and Daily Scrum but skips Sprint Retrospective. What are they practicing?",
opts:["Lightweight Scrum","Agile development","Not Scrum","ScrumBan"],
correct:[2],explain:"Scrum Guide: 'Scrum exists only in its entirety.'"},

{id:9,domain:"Scrum Framework",q:"What is the maximum recommended size of a Scrum Team?",
opts:["7 people","5-9 people","Typically 10 or fewer","Exactly 7 ± 2"],
correct:[2],explain:"Scrum Guide: 'typically 10 or fewer people.'"},

{id:10,domain:"Scrum Framework",q:"The Scrum Team is described as: (Choose TWO)",multi:2,
opts:["Self-organizing","Self-managing","Cross-functional","Hierarchical"],
correct:[1,2],explain:"Scrum Guide 2020 uses 'self-managing' (not self-organizing) and 'cross-functional.'"},

{id:11,domain:"Scrum Framework",q:"Within a Scrum Team, there are:",
opts:["Sub-teams for specialized work","Hierarchies based on experience","No sub-teams or hierarchies","A team lead appointed by the Scrum Master"],
correct:[2],explain:"Scrum Guide: 'Within a Scrum Team, there are no sub-teams or hierarchies.'"},

{id:12,domain:"Scrum Framework",q:"Who is accountable for maximizing the value of the product?",
opts:["The Scrum Master","The Developers","The Product Owner","The entire Scrum Team"],
correct:[2],explain:"Scrum Guide: 'The Product Owner is accountable for maximizing the value of the product.'"},

{id:13,domain:"Scrum Framework",q:"The Product Owner is:",
opts:["A committee representing stakeholders","One person, not a committee","Elected by the Developers each Sprint","The Scrum Master's assistant"],
correct:[1],explain:"Scrum Guide: 'The Product Owner is one person, not a committee.'"},

{id:14,domain:"Scrum Framework",q:"Who has the authority to cancel a Sprint?",
opts:["The Scrum Master","The Developers by majority vote","Only the Product Owner","Senior management"],
correct:[2],explain:"Scrum Guide: 'Only the Product Owner has the authority to cancel the Sprint.'"},

{id:15,domain:"Scrum Framework",q:"Under what circumstance can a Sprint be cancelled?",
opts:["When the team falls behind schedule","When the Sprint Goal becomes obsolete","When a key stakeholder requests it","When the budget runs out"],
correct:[1],explain:"Scrum Guide: 'A Sprint could be cancelled if the Sprint Goal becomes obsolete.'"},

{id:16,domain:"Scrum Framework",q:"The Scrum Master is accountable for:",
opts:["Maximizing product value","Managing the Developers","The Scrum Team's effectiveness","Creating the Sprint Backlog"],
correct:[2],explain:"Scrum Guide: 'The Scrum Master is accountable for the Scrum Team's effectiveness.'"},

{id:17,domain:"Scrum Framework",q:"Scrum Masters are described in the 2020 Scrum Guide as:",
opts:["Servant-leaders","True leaders who serve","Team managers","Process enforcers"],
correct:[1],explain:"Scrum Guide 2020: 'Scrum Masters are true leaders who serve the Scrum Team and the larger organization.'"},

{id:18,domain:"Scrum Framework",q:"Who is responsible for the sizing of Product Backlog items?",
opts:["The Product Owner","The Scrum Master","The Developers","The stakeholders"],
correct:[2],explain:"Scrum Guide: 'The Developers who will be doing the work are responsible for the sizing.'"},

{id:19,domain:"Scrum Framework",q:"How may the Product Owner influence the sizing of Product Backlog items?",
opts:["By assigning story points directly","By helping Developers understand and select trade-offs","By setting deadlines for each item","By approving the Developers' estimates"],
correct:[1],explain:"Scrum Guide: 'The Product Owner may influence the Developers by helping them understand and select trade-offs.'"},

{id:20,domain:"Scrum Framework",q:"The Sprint is best described as:",
opts:["A two-week iteration","A container for all other events","A planning period","A release cycle"],
correct:[1],explain:"Scrum Guide: 'The Sprint is a container for all other events.'"},

{id:21,domain:"Scrum Framework",q:"When does a new Sprint start?",
opts:["After a one-week break","Immediately after the conclusion of the previous Sprint","When the Product Owner gives approval","After the Sprint Review is approved by stakeholders"],
correct:[1],explain:"Scrum Guide: 'A new Sprint starts immediately after the conclusion of the previous Sprint.'"},

{id:22,domain:"Scrum Framework",q:"What is the maximum timebox for Sprint Planning in a one-month Sprint?",
opts:["4 hours","6 hours","8 hours","16 hours"],
correct:[2],explain:"Scrum Guide: Sprint Planning is timeboxed to a maximum of 8 hours for a one-month Sprint."},

{id:23,domain:"Scrum Framework",q:"What three topics does Sprint Planning address?",
opts:["Who, What, When","Why is this Sprint valuable, What can be done, How will it get done","Goal, Timeline, Resources","Features, Bugs, Technical Debt"],
correct:[1],explain:"Sprint Planning Topics: Why (value/Sprint Goal), What (PBIs selected), How (plan to deliver)."},

{id:24,domain:"Scrum Framework",q:"In Sprint Planning Topic 1, who proposes how the product could increase its value?",
opts:["The Scrum Master","The Developers","The Product Owner","The stakeholders"],
correct:[2],explain:"Scrum Guide: 'The Product Owner proposes how the product could increase its value and utility in the current Sprint.'"},

{id:25,domain:"Scrum Framework",q:"In Sprint Planning Topic 3 (How), who decides how the selected work will get done?",
opts:["The Product Owner assigns tasks","The Scrum Master plans the work","The Developers at their sole discretion","The entire Scrum Team votes"],
correct:[2],explain:"Scrum Guide: 'No one else tells them how to turn Product Backlog items into Increments of value.'"},

{id:26,domain:"Scrum Framework",q:"The Sprint Goal must be finalized:",
opts:["Before Sprint Planning starts","Prior to the end of Sprint Planning","During the first Daily Scrum","By the Scrum Master"],
correct:[1],explain:"Scrum Guide: 'The Sprint Goal must be finalized prior to the end of Sprint Planning.'"},

{id:27,domain:"Scrum Framework",q:"Can other people besides the Scrum Team attend Sprint Planning?",
opts:["No, only the Scrum Team attends","Yes, the Scrum Team may invite others to provide advice","Only stakeholders approved by the Scrum Master","Only senior management"],
correct:[1],explain:"Scrum Guide: 'The Scrum Team may also invite other people to attend Sprint Planning to provide advice.'"},

{id:28,domain:"Scrum Framework",q:"What is the timebox for the Daily Scrum?",
opts:["15 minutes, always","30 minutes","Proportional to Sprint length","10 minutes"],
correct:[0],explain:"The Daily Scrum is always 15 minutes regardless of Sprint length."},

{id:29,domain:"Scrum Framework",q:"The Daily Scrum is an event for:",
opts:["The entire Scrum Team","The Developers of the Scrum Team","The Scrum Master and Developers","Anyone who wants to attend"],
correct:[1],explain:"Scrum Guide: 'The Daily Scrum is a 15-minute event for the Developers of the Scrum Team.'"},

{id:30,domain:"Scrum Framework",q:"The purpose of the Daily Scrum is to:",
opts:["Report status to the Scrum Master","Inspect progress toward the Sprint Goal and adapt the Sprint Backlog","Update the Product Owner on progress","Assign tasks for the day"],
correct:[1],explain:"Scrum Guide: 'The purpose of the Daily Scrum is to inspect progress toward the Sprint Goal and adapt the Sprint Backlog as necessary.'"},

{id:31,domain:"Scrum Framework",q:"Are the three questions (What did I do yesterday, What will I do today, Any impediments) mandatory in the Daily Scrum?",
opts:["Yes, they are required by the Scrum Guide","No, Developers can select whatever structure they want","Only for new teams","Only if the Scrum Master requires them"],
correct:[1],explain:"The three questions format is NOT in the 2020 Scrum Guide. Developers choose their own structure."},

{id:32,domain:"Scrum Framework",q:"If the Product Owner is actively working on items in the Sprint Backlog, how do they participate in the Daily Scrum?",
opts:["As an observer only","As the Product Owner with a special status","As a Developer","They should not attend"],
correct:[2],explain:"Scrum Guide: 'If the Product Owner or Scrum Master are actively working on items in the Sprint Backlog, they participate as Developers.'"},

{id:33,domain:"Scrum Framework",q:"The Sprint Review is which event in the Sprint?",
opts:["The last event","The second to last event","The third event","The first working session"],
correct:[1],explain:"Scrum Guide: 'The Sprint Review is the second to last event of the Sprint.'"},

{id:34,domain:"Scrum Framework",q:"What is the maximum timebox for the Sprint Review in a one-month Sprint?",
opts:["2 hours","3 hours","4 hours","8 hours"],
correct:[2],explain:"Sprint Review: max 4 hours for a one-month Sprint."},

{id:35,domain:"Scrum Framework",q:"The Sprint Review is best described as:",
opts:["A demo presentation","A gate to releasing value","A working session","A sign-off meeting"],
correct:[2],explain:"Scrum Guide: 'The Sprint Review is a working session and the Scrum Team should avoid limiting it to a presentation.'"},

{id:36,domain:"Scrum Framework",q:"The Sprint Review should never be considered:",
opts:["A collaborative session","An inspection event","A gate to releasing value","A learning opportunity"],
correct:[2],explain:"Scrum Guide: 'The Sprint Review should never be considered a gate to releasing value.'"},

{id:37,domain:"Scrum Framework",q:"Which event concludes the Sprint?",
opts:["Sprint Review","Sprint Planning","Sprint Retrospective","Daily Scrum"],
correct:[2],explain:"Scrum Guide: 'The Sprint Retrospective concludes the Sprint.'"},

{id:38,domain:"Scrum Framework",q:"What is the maximum timebox for the Sprint Retrospective in a one-month Sprint?",
opts:["2 hours","3 hours","4 hours","8 hours"],
correct:[1],explain:"Sprint Retrospective: max 3 hours for a one-month Sprint."},

{id:39,domain:"Scrum Framework",q:"The purpose of the Sprint Retrospective is to:",
opts:["Review the Increment with stakeholders","Plan ways to increase quality and effectiveness","Plan the next Sprint's features","Update the Product Backlog"],
correct:[1],explain:"Scrum Guide: 'The purpose of the Sprint Retrospective is to plan ways to increase quality and effectiveness.'"},

{id:40,domain:"Scrum Framework",q:"Who attends the Sprint Retrospective?",
opts:["Only the Developers","Developers and Scrum Master only","The entire Scrum Team","The Scrum Team and stakeholders"],
correct:[2],explain:"The Sprint Retrospective is for the entire Scrum Team (PO + SM + Developers). No stakeholders."},

{id:41,domain:"Scrum Framework",q:"Improvements identified in the Retrospective may be:",
opts:["Added only to a separate improvement backlog","Added to the Sprint Backlog for the next Sprint","Only addressed if the PO approves","Ignored until the end of the release"],
correct:[1],explain:"Scrum Guide: 'They may even be added to the Sprint Backlog for the next Sprint.'"},

{id:42,domain:"Scrum Framework",q:"What are the three Scrum Artifacts?",
opts:["Vision, Roadmap, Release Plan","Product Backlog, Sprint Backlog, Increment","Epic, Story, Task","Backlog, Board, Burndown"],
correct:[1],explain:"The three Scrum Artifacts: Product Backlog, Sprint Backlog, and Increment."},

{id:43,domain:"Scrum Framework",q:"Each Scrum Artifact contains a commitment. What is the commitment for the Product Backlog?",
opts:["Sprint Goal","Definition of Done","Product Goal","Release Plan"],
correct:[2],explain:"Product Backlog → Product Goal, Sprint Backlog → Sprint Goal, Increment → Definition of Done."},

{id:44,domain:"Scrum Framework",q:"What is the commitment for the Increment?",
opts:["Sprint Goal","Product Goal","Definition of Done","Acceptance Criteria"],
correct:[2],explain:"The Increment's commitment is the Definition of Done."},

{id:45,domain:"Scrum Framework",q:"Work cannot be considered part of an Increment unless:",
opts:["The Product Owner approves it","It is demonstrated at Sprint Review","It meets the Definition of Done","It passes user acceptance testing"],
correct:[2],explain:"Scrum Guide: 'Work cannot be considered part of an Increment unless it meets the Definition of Done.'"},

{id:46,domain:"Scrum Framework",q:"If a Product Backlog item does not meet the Definition of Done, what happens?",
opts:["It can still be presented at Sprint Review","It is partially counted","It cannot be released or even presented at the Sprint Review","The Sprint is extended"],
correct:[2],explain:"Scrum Guide: 'If a PBI does not meet the DoD, it cannot be released or even presented at the Sprint Review.'"},

{id:47,domain:"Scrum Framework",q:"Multiple Increments within a single Sprint:",
opts:["Are not allowed","Are allowed","Require Product Owner approval","Only happen in long Sprints"],
correct:[1],explain:"Scrum Guide: 'Multiple Increments may be created within a Sprint.'"},

{id:48,domain:"Scrum Framework",q:"An Increment may be delivered to stakeholders:",
opts:["Only at Sprint Review","Only after PO approval at Sprint Review","Prior to the end of the Sprint","Only after the Sprint Retrospective"],
correct:[2],explain:"Scrum Guide: 'an Increment may be delivered to stakeholders prior to the end of the Sprint.'"},

// ===== DOMAIN 2: Developing People and Teams (Q49-64) =====
{id:49,domain:"Developing People & Teams",q:"The term used in Scrum Guide 2020 instead of 'self-organizing' is:",
opts:["Self-directed","Autonomous","Self-managing","Self-sufficient"],
correct:[2],explain:"Scrum Guide 2020 replaced 'self-organizing' with 'self-managing.'"},

{id:50,domain:"Developing People & Teams",q:"In Scrum Guide 2020, 'Development Team' has been replaced with:",
opts:["Engineering Team","Developers","Technical Team","Build Team"],
correct:[1],explain:"Scrum Guide 2020 uses 'Developers' instead of 'Development Team.'"},

{id:51,domain:"Developing People & Teams",q:"The term 'Developers' in Scrum refers to:",
opts:["Only software engineers","Anyone committed to creating any aspect of a usable Increment","Only technical roles like programmers and testers","People who write code"],
correct:[1],explain:"'Developers' is inclusive of all people doing the work to create the Increment, not just programmers."},

{id:52,domain:"Developing People & Teams",q:"The Scrum Master serves the Scrum Team by: (Choose TWO)",multi:2,
opts:["Assigning tasks to Developers","Coaching in self-management and cross-functionality","Ordering the Product Backlog","Causing the removal of impediments"],
correct:[1,3],explain:"SM coaches in self-management/cross-functionality and causes removal of impediments. SM does NOT assign tasks or order the backlog."},

{id:53,domain:"Developing People & Teams",q:"The Scrum Master serves the organization by:",
opts:["Controlling project budgets","Leading, training, and coaching in Scrum adoption","Writing user stories for all teams","Approving release plans"],
correct:[1],explain:"Scrum Guide: SM serves the organization by leading and coaching in Scrum adoption."},

{id:54,domain:"Developing People & Teams",q:"Who decides who does what work and how within the Scrum Team?",
opts:["The Scrum Master assigns work","The Product Owner decides","The Scrum Team itself (self-managing)","Management assigns resources"],
correct:[2],explain:"Scrum Teams are self-managing — they internally decide who does what, when, and how."},

{id:55,domain:"Developing People & Teams",q:"If a Scrum Team becomes too large, they should:",
opts:["Add a project manager","Reorganize into multiple cohesive Scrum Teams","Create sub-teams within the Scrum Team","Have the SM manage the overflow"],
correct:[1],explain:"Scrum Guide: 'should consider reorganizing into multiple cohesive Scrum Teams, each focused on the same product.'"},

{id:56,domain:"Developing People & Teams",q:"When multiple Scrum Teams work on the same product, they share: (Choose TWO)",multi:2,
opts:["The same Sprint Backlog","The same Product Backlog","Different Product Owners","The same Product Owner"],
correct:[1,3],explain:"Multiple teams on one product share the same Product Backlog and Product Owner."},

{id:57,domain:"Developing People & Teams",q:"If multiple Scrum Teams work on one product, what about the Definition of Done?",
opts:["Each team creates its own DoD","They must mutually define and comply with the same DoD","The Product Owner decides the DoD","DoD is optional in multi-team settings"],
correct:[1],explain:"Scrum Guide: 'they must mutually define and comply with the same Definition of Done.'"},

{id:58,domain:"Developing People & Teams",q:"The Developers are accountable for: (Choose TWO)",multi:2,
opts:["Maximizing product value","Creating a plan for the Sprint — the Sprint Backlog","Ordering the Product Backlog","Instilling quality by adhering to a Definition of Done"],
correct:[1,3],explain:"Developers create the Sprint Backlog and adhere to the DoD. PO maximizes value and orders the Product Backlog."},

{id:59,domain:"Developing People & Teams",q:"Which Scrum Value relates to the team being honest about the work and challenges?",
opts:["Courage","Openness","Commitment","Respect"],
correct:[1],explain:"Openness: the Scrum Team and stakeholders are open about the work and challenges."},

{id:60,domain:"Developing People & Teams",q:"The Scrum Master ensures that all Scrum events take place and are:",
opts:["Lengthy and thorough","Positive, productive, and kept within the timebox","Documented in detail","Attended by all stakeholders"],
correct:[1],explain:"The SM ensures events are positive, productive, and kept within the timebox."},

{id:61,domain:"Developing People & Teams",q:"A senior manager tells the Developers to change priorities mid-Sprint. What should happen?",
opts:["Developers comply immediately","Developers direct the manager to the Product Owner","Scrum Master fires the manager","Sprint is cancelled"],
correct:[1],explain:"Only the PO manages the Product Backlog. Anyone wanting changes must convince the PO."},

{id:62,domain:"Developing People & Teams",q:"The Scrum Master notices the team is not conducting Retrospectives. What should the SM do?",
opts:["Cancel the next Sprint","Ensure the event takes place and coach the team on its value","Report the team to management","Nothing — Retrospectives are optional"],
correct:[1],explain:"SM is accountable for ensuring all Scrum events take place. Retrospectives are NOT optional."},

{id:63,domain:"Developing People & Teams",q:"Who holds the Developers accountable as professionals?",
opts:["The Scrum Master","The Product Owner","The Developers themselves","Senior management"],
correct:[2],explain:"Scrum Guide: Developers are responsible for 'Holding each other accountable as professionals.'"},

{id:64,domain:"Developing People & Teams",q:"The Scrum Master helps the Product Owner with: (Choose TWO)",multi:2,
opts:["Writing all Product Backlog items","Techniques for effective Product Goal definition and Backlog management","Making all prioritization decisions","Facilitating stakeholder collaboration"],
correct:[1,3],explain:"SM helps PO with Goal/Backlog techniques and stakeholder collaboration, but does NOT write PBIs or make priority decisions."},

// ===== DOMAIN 3: Managing Products with Agility (Q65-80) =====
{id:65,domain:"Managing Products with Agility",q:"The Product Goal is:",
opts:["The Sprint objective","The long-term objective for the Scrum Team","A list of features for the next release","A KPI set by management"],
correct:[1],explain:"Scrum Guide: 'The Product Goal is the long-term objective for the Scrum Team.'"},

{id:66,domain:"Managing Products with Agility",q:"Can a Scrum Team pursue multiple Product Goals simultaneously?",
opts:["Yes, up to three","No — they must fulfill or abandon one before taking on the next","Yes, if they are in different Sprints","Only with SM approval"],
correct:[1],explain:"Scrum Guide: 'They must fulfill (or abandon) one objective before taking on the next.'"},

{id:67,domain:"Managing Products with Agility",q:"The Product Backlog is best described as: (Choose TWO)",multi:2,
opts:["A fixed list created at project start","An emergent list","An ordered list","A list managed by the Scrum Master"],
correct:[1,2],explain:"Scrum Guide: 'The Product Backlog is an emergent, ordered list of what is needed to improve the product.'"},

{id:68,domain:"Managing Products with Agility",q:"Who is accountable for ordering Product Backlog items?",
opts:["The Scrum Master","The Developers","The Product Owner","The stakeholders"],
correct:[2],explain:"The Product Owner is accountable for ordering the Product Backlog."},

{id:69,domain:"Managing Products with Agility",q:"Those wanting to change the Product Backlog can do so by:",
opts:["Adding items directly","Asking the Scrum Master to add items","Trying to convince the Product Owner","Raising it in the Daily Scrum"],
correct:[2],explain:"Scrum Guide: 'Those wanting to change the Product Backlog can do so by trying to convince the Product Owner.'"},

{id:70,domain:"Managing Products with Agility",q:"Can the Product Owner delegate Product Backlog management tasks?",
opts:["No, never","Yes, but the Product Owner remains accountable","Yes, and accountability transfers","Only to the Scrum Master"],
correct:[1],explain:"Scrum Guide: 'The Product Owner may delegate...Regardless, the Product Owner remains accountable.'"},

{id:71,domain:"Managing Products with Agility",q:"The Sprint Backlog is owned by:",
opts:["The Product Owner","The Scrum Master","The Developers","The entire Scrum Team"],
correct:[2],explain:"Scrum Guide: 'The Sprint Backlog is a plan by and for the Developers.'"},

{id:72,domain:"Managing Products with Agility",q:"The Sprint Goal provides:",
opts:["A rigid list of features to deliver","Flexibility in terms of the exact work needed to achieve it","Exact tasks for each Developer","Stakeholder requirements"],
correct:[1],explain:"Scrum Guide: 'it provides flexibility in terms of the exact work needed to achieve it.'"},

{id:73,domain:"Managing Products with Agility",q:"During a Sprint, scope may be:",
opts:["Never changed under any circumstances","Clarified and renegotiated with the PO without affecting the Sprint Goal","Changed only by management","Extended if the team agrees"],
correct:[1],explain:"Scrum Guide: 'Scope may be clarified and renegotiated with the Product Owner as more is learned.'"},

{id:74,domain:"Managing Products with Agility",q:"During a Sprint, which statement is TRUE?",
opts:["Quality may decrease if the team is behind","The Sprint Goal can be changed by stakeholders","No changes are made that would endanger the Sprint Goal","The Product Backlog is frozen"],
correct:[2],explain:"Scrum Guide: 'No changes are made that would endanger the Sprint Goal' and 'Quality does not decrease.'"},

{id:75,domain:"Managing Products with Agility",q:"Product Backlog refinement is:",
opts:["A mandatory Scrum event with a fixed timebox","An ongoing activity to break down and define PBIs","Done only during Sprint Planning","Facilitated exclusively by the Scrum Master"],
correct:[1],explain:"Refinement is an ongoing activity, NOT a formal Scrum event."},

{id:76,domain:"Managing Products with Agility",q:"An Increment must be:",
opts:["Released to production every Sprint","Approved by the PO before it is considered an Increment","Usable","Demonstrated to stakeholders before release"],
correct:[2],explain:"Scrum Guide: 'In order to provide value, the Increment must be usable.'"},

{id:77,domain:"Managing Products with Agility",q:"Who creates the Definition of Done if no organizational standard exists?",
opts:["The Product Owner","The Scrum Master","The Scrum Team","Only the Developers"],
correct:[2],explain:"If no org standard exists, the Scrum Team creates the DoD."},

{id:78,domain:"Managing Products with Agility",q:"Burn-down charts in Scrum:",
opts:["Are mandatory artifacts","Replace the need for empiricism","Are useful practices but do not replace empiricism","Must be updated by the Scrum Master daily"],
correct:[2],explain:"Burn-down charts are useful but do NOT replace the importance of empiricism."},

{id:79,domain:"Managing Products with Agility",q:"Which of the following is NOT mentioned in the Scrum Guide 2020? (Choose TWO)",multi:2,
opts:["Sprint Zero","Definition of Done","Velocity","Product Goal"],
correct:[0,2],explain:"Sprint Zero and Velocity are NOT in the Scrum Guide. DoD and Product Goal ARE in the Guide."},

{id:80,domain:"Managing Products with Agility",q:"The Scrum Guide states that Scrum:",
opts:["Is a complete methodology","Wraps around existing practices or renders them unnecessary","Replaces all other frameworks","Provides detailed instructions for every situation"],
correct:[1],explain:"Scrum Guide: 'Scrum wraps around existing practices or renders them unnecessary.'"}
];
