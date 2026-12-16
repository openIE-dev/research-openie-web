# Spoken scripts and scene labels. One studio master per chapter.
stories=[
("ai-has-a-body","AI Has A Body","Can a checker trust its own test?",[
("The same mistake twice","Imagine a checker that flags a real mistake. You fix the mistake and run the checker again. The alarm still sounds."),
("Three switches","In our study, a model got three switches and a simple question. Which switch would change the output if you flipped it alone?"),
("A missing reading","One procedure tested the third switch, then ignored its reading. The model wrote a checker that caught the error."),
("A false alarm","Here is the catch. The checker compared two lists by their identity. Even identical answers in two different lists triggered the alarm."),
("Two tests for trust","So we need two tests. Can the body detect a real fault? Does the alarm stop when we repair it?"),
("What changed?","In this experiment, even seeing its own prediction beside the conflicting answer did not lead the model to repair the procedure. That remains an open problem.")]),
("formulaic-mastery-dreaming","Formulaic Mastery","What does a good prediction leave out?",[
("A path through the sky","Suppose you can predict where a planet will appear tomorrow. Could you explain which rule put it there?"),
("Two ways to predict","One approach learns from many examples. Another writes down a compact rule and specifies where that rule applies."),
("Change the conditions","Now change the starting point. Test both predictions against observations that neither approach used during development."),
("The full cost","The study asks what it costs to discover a rule, verify it, and reuse it. A quick answer can conceal a very expensive search."),
("A testable claim","A short formula earns its place only if it survives those checks. Some processes may still need a simulator, or a learned model.")]),
("three-body-solution","The Three-Body Solution","Who gets the last word in a design?",[
("The deadline","A team promises an immediate response. The software works in a demonstration. On the actual device, it arrives too late."),
("People","Start with the person making the request. How late is too late? Write that deadline into the specification."),
("Software","Now the program can record when an input arrived and when its result became usable."),
("Hardware","Run it on the intended hardware. Measure the delays that the demonstration left out. Take the evidence back to the team."),
("Close the loop","This is the cycle the paper proposes. People set the requirement, software expresses it, and hardware reveals which assumptions need another look.")]),
("liquid-language","Liquid Language","Which detail disappeared from the message?",[
("Same words","Listen to the words, I said today. Emphasize the first word, and you correct who spoke. Emphasize the last, and you correct the date."),
("A missing channel","A plain transcript can look identical in both cases. The listener had access to timing and emphasis. The transcript discarded them."),
("Keep the timing","Liquid Language proposes a way to carry several signals together, preserving their relationships in time."),
("An experiment","Try the same task twice. Give one system just the words, and another the synchronized signals. Count how often each recovers the intended correction."),
("What matters","Extra data carries a cost. The test is whether keeping a channel improves the decision enough to justify it.")]),
("sensory-channel-collapse-bci-intent","Beyond Sensory Channel Collapse","What did you mean by there?",[
("Put that there","Imagine saying, put that there, while pointing first at a cup and then at a shelf. A transcript preserves every word."),
("Two missing details","It still leaves two questions. Which object should move? And where should it go?"),
("Time binds the signals","The timing of each gesture connects a particular word to something in the shared scene. Swap the gestures and the instruction changes."),
("Seven by four","This study organizes seven kinds of physical signal across four stages of conversion. The map helps locate where useful distinctions disappear."),
("A design question","For an assistive interface, ask which actions a person can communicate reliably. That question requires testing the complete interaction.")]),
("computational-raid-liquid-silicon","Computational RAID","When should another computer check the result?",[
("One job, several machines","You have a calculation and several different computers. You could run the entire job on every machine. What would that cost?"),
("Divide the work","For a job with independent pieces, split them up. Count how long it takes to move the inputs and collect the results."),
("Check the result","For some calculations, a small check can reveal an inconsistency. When machines disagree, a second computation may help."),
("A shared mistake","Agreement alone is weak evidence if every machine uses the same faulty method. Decide what kind of fault each check can reveal."),
("Compare whole jobs","The paper proposes comparing the energy and time spent per verified result, including transfers, checks and retries.")]),
("spellcheck","Spell Check Is Global","When does a product become a feature?",[
("A disappearing purchase","When did you last buy a spell checker? You may have used one dozens of times today."),
("A change of address","A separate purchase became a feature of the place where you already write. Much of the work can happen on your own device."),
("Who pays?","The value to the writer can survive even as the price of a separate check falls. The cost of building and maintaining the tool still exists."),
("The argument","This history essay asks whether some everyday uses of artificial intelligence could follow the same path."),
("A limit","That analogy depends on the task. Checking a familiar word and interpreting an unfamiliar argument demand different kinds of work.")]),
("ai-coding-market","The AI Coding Market","What exactly does the forecast count?",[
("Three ledgers","An hour saved, a subscription sold, and a working program are three different things. A market forecast can blur them together."),
("Time","Suppose an assistant writes a routine in minutes. Count the time a developer spends reviewing it and correcting the tests."),
("Revenue","Next, ask what the customer actually pays. A large gain in productivity can leave the price of a monthly subscription unchanged."),
("Reuse","Finally, run the verified routine again. Reusing it may require almost no new generation."),
("A question for forecasts","The essay asks how much of the projected value becomes recurring revenue. An answer needs evidence about payment, reuse and maintenance.")]),
("interface-economics","The Price of the Unexamined Interface","Where did the assumption cross the boundary?",[
("One number","Two teams exchange a number. One program writes a distance in feet. The next reads the number as meters."),
("Local success","Both programs can pass their own tests. The failure lives in an assumption that neither side checks."),
("Make units explicit","Attach the unit to the value. Reject an unexpected unit or convert it deliberately. Then replay the handoff."),
("What can we count?","The economics essay distinguishes the cost of a documented failure from estimates about what every organization might save."),
("A fair comparison","For one interface, compare the cost of checking it with the rework and disruption it prevents. State which costs you actually observed.")])]
episodes=[
(32,"ep32-three-essays","Three essays on the price of software","Opinion",[6,7,8],"What happens to the price of software when a paid product becomes an everyday feature? Here are three arguments from the Open I E essay collection, starting with a tool you probably used today.","These are arguments, and each has a limit. Look for the assumptions about who pays, who checks the work, and which costs are actually measured."),
(33,"ep33-ai-has-a-body","AI Has A Body and five tests of a system","Research",[0,1,2,3,4,5],"What happens when a system checks its own work? This is Open I E Research Radio. Six studies follow an observation from the moment it arrives to the moment somebody trusts the result.","The common question is what evidence survives each handoff. The linked studies include the methods and the limits of these results. The voices in this edition are synthetic.")]

