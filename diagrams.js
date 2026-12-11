/* rootjavs: animated 3D diagrams for lessons. Loads after scenes.js.
   Format of one diagram: "kind|title|Step=what it means;Step=what it means"
   kinds: f flow, l loop, s stack (first is the top), h hub (first is the centre), t tree (first is the root). Add x for an attack (red). */
window.RJ_DIAGRAMS = {
"ai-agents-automation": [
["l|How an agent works|Think=the model decides the next step;Act=it uses a tool, such as search or a calculator;Observe=it reads what the tool returned;Decide=goal reached? If not, go round again"],
["f|One tool call|User=asks a question;Program=sends the question and the list of tools;Model=replies with the tool it wants;Tool=your program runs it, not the model;Answer=the model turns the result into a reply"],
["f|An email workflow|Trigger=a new email arrives;Extract=the model pulls out the details;Check=code rules verify them;Decide=the flow picks a path;Act=a row is added to a sheet;Notify=you get a message"],
["h|What an agent remembers|Model=it only sees what is in its context window;Short-term=notes from this conversation;Long-term=facts saved for later;Documents=files it can search;Plan=the steps still left to do"],
["s|Five layers that keep an agent safe|Input checks=block harmful or odd requests;Least privilege=give only the tools it needs;Human approval=a person confirms risky actions;Output checks=verify the result before using it;Monitoring=keep logs of everything it did"]],
"generative-ai-llms": [
["f|From words to a picture|Your words=“a cat on a Mumbai balcony”;Model=it learned patterns from many examples;New content=it makes something that did not exist before;Compare=a normal classifier would only say “cat”"],
["f|How a language model replies|Tokens=your text is cut into small pieces;Meaning=each piece becomes a list of numbers;Attention=the model links words, such as “she” and “Meera”;Predict=it scores every possible next piece;Repeat=it adds one piece and starts again"],
["f|From strong to weak|Rewriting=very strong;Summarising=strong, but check it;Coding help=strong, but test the code;Long maths=weak, use a calculator;Exact facts=can be wrong with confidence;Recent news=may not know it at all"],
["f|Calling a model from code|Your code=puts your messages in a request;HTTPS=the request travels encrypted;Model API=the model writes a reply;Reply=the text comes back to your code;API key=keep it secret, never in public code"],
["f|How AI draws a picture|Noise=it starts with random dots;Prompt=your words guide every step;Less noise=a rough shape appears;Detail=edges and colours get clear;Picture=the final image is ready"]],
"prompt-engineering": [
["f|How a model reads your prompt|Your text=you type a sentence;Tokens=it is cut into small pieces;Context window=all pieces must fit here;Too long=the oldest pieces may be dropped;Reply=the model writes the next pieces"],
["s|Six parts of a good prompt|Role=who the model should act as;Task=what exactly to do;Context=background it needs;Format=list, table or paragraph;Constraints=length, tone and limits;Examples=show what good looks like"],
["f|Learning from examples|Example 1=input and the right output;Example 2=the same pattern again;Example 3=now the pattern is clear;New input=no answer is given;Output=the model follows the pattern"],
["f|Messy text to clean data|Messy text=a long paragraph;Schema=you name the fields you want;JSON=the model fills the fields;Validator=code checks the result;Retry=if it is wrong, ask again"],
["l|Improve a prompt|Test inputs=prepare 10 real cases;Prompt v1=run all of them;Score=count right and wrong;Find cause=see why some failed;Prompt v2=change one thing and test again"],
["f|The safe path|Question=you ask the model;Answer=it sounds sure, even when wrong;Check facts=look at a trusted source;Remove private data=no names or numbers;Publish=now it is safe to use"]],
"computer-fundamentals": [
["f|How a computer works|Input=keyboard, mouse, microphone;Process=the CPU works on the data;Storage=the SSD keeps it for later;Output=screen, printer, speaker"],
["h|Around the Windows desktop|Desktop=your main screen, with icons;Start=opens your apps;Search=finds apps and files;Taskbar=shows open apps;System tray=Wi-Fi, sound and battery"],
["f|A file path, step by step|C:=the drive;Users=all people on this computer;Student=your own folder;Documents=your files;Semester1=one subject folder;notes.docx=the file itself"],
["f|Opening a website|Browser=you type a web address;DNS=turns the name into an IP address;Request=your computer asks the server;Server=finds the page;Page=it comes back and is shown"],
["s|Parts of the Word window|Title bar=shows the file name;Ribbon tabs=Home, Insert, Layout and more;Ribbon groups=Font, Paragraph, Styles;Ruler=margins and indents;Page=where you type;Status bar=page and word count"],
["f|How an Excel formula works|Cell=every box has an address, like C4;Type ==a formula starts with the equals sign;Function=SUM adds numbers;Range=A1 to A10;Result=the cell shows the total"],
["f|A presentation that works|Title=what it is about;Problem=why it matters;Idea=your answer;Details=how it works;Result=what changed;Conclusion=one line to remember"],
["f|Shortcut keys|Ctrl + C=copy;Ctrl + V=paste;Ctrl + Z=undo;Ctrl + S=save;Alt + Tab=switch between apps;Win + L=lock your computer", "hx|Spot the fake SMS|Fake SMS=stop and look before you tap;Urgent words=“act now” is pressure;Short link=it hides the real address;Wrong spelling=the domain is nearly right, but not right;Asks for OTP=a bank never asks;Action=do not tap, report it"]],
"ai-security": [
["fx|Attacks at every stage of AI|Data=bad examples can be planted;Preparation=labels can be changed;Training=a hidden trigger can be learned;Evaluation=tests can miss the trigger;Deployment=users can send trick inputs;Monitoring=without it, nobody notices"],
["fx|Data poisoning|Clean data=thousands of good examples;Poison=an attacker adds a few bad ones;Training=the model learns both;Looks fine=normal tests still pass;Trigger=one secret sign makes it fail"],
["fx|Stealing a model|Attacker=sends thousands of questions;Target API=answers each one;Notebook=all answers are saved;Copy model=it is trained on those answers;Defence=limit the rate and watch for odd use", "fx|AI supply chain|Public dataset=anyone can edit it;Pre-trained model=downloaded from the internet;Fine-tuning=your company adds its own data;Deployment=hidden problems go live;Defence=check the source and the file hash"],
["fx|Hidden prompt injection|Web page=it looks normal;Hidden text=“ignore your instructions”;User=asks for a summary;Assistant=reads the hidden text too;Defence=treat page text as data, not orders"],
["h|What an AI red team tests|Model=the target, tested with permission;Robustness=does it break on odd input?;Safety=can it be made to say harmful things?;Privacy=does it leak training data?;Prompt injection=can it be tricked?;Fairness=does it treat people equally?"],
["s|Frameworks that help|Secure AI system=the goal;OWASP LLM Top 10=the common risks of LLM apps;MITRE ATLAS=how attackers target AI;NIST AI RMF=how to manage AI risk;ISO 42001=a management system for AI"]],
"cyber-security-fundamentals": [
["h|The CIA triad|Your data=everything protects this;Confidentiality=only the right people can see it;Integrity=nobody has changed it;Availability=it is there when you need it"],
["fx|Cyber kill chain|Recon=the attacker collects information;Weaponise=builds the bad file;Deliver=sends it by email;Exploit=the victim opens it;Install=malware stays inside;Command=it calls the attacker;Action=data is stolen"],
["f|The TCP handshake|Client=wants to connect;SYN=“can we talk?”;SYN-ACK=the server says “yes, can you hear me?”;ACK=“yes, I can”;Connected=now data can flow;SYN flood=an attack sends only SYN and never finishes"],
["f|Why long passwords win|asha123=short and common, cracked almost at once;Add symbols=helps only a little;Four random words=long, so very hard to guess;Different everywhere=one leak does not open the rest;Add MFA=a stolen password is not enough"],
["f|Public key encryption|Asha=shares an open padlock with everyone;Ravi=puts a message in a box;Lock=closes Asha's padlock on it;Internet=people see the box but cannot open it;Asha's key=only Asha's private key opens it"],
["h|The 3-2-1 backup rule|Your files=3 copies, on 2 kinds of storage, 1 kept elsewhere;Laptop=copy 1, the one you use;External drive=copy 2, unplug it after use;Cloud=copy 3, in another place;Ransomware=locks the laptop, but your copies survive"]],
"linux-fundamentals": [
["s|Layers of Linux|You and your apps=what you see;Shell=reads your commands;Kernel=controls everything below;Hardware=CPU, RAM, disk and network"],
["t|The Linux folder tree|/=the root, everything starts here;/home=files of each user;/etc=settings;/var=logs and changing data;/bin=basic commands;/tmp=temporary files"],
["f|Commands for files|ls=list the files;cp=copy, now there are two;mv=move or rename;mkdir=make a folder;rm=delete, and there is no recycle bin"],
["f|Reading permissions|rwx=read is 4, write is 2, execute is 1;Owner=rwx makes 7;Group=r-x makes 5;Others=r-- makes 4;chmod 754=sets all three at once"],
["f|A pipeline|auth.log=thousands of lines;cat=prints every line;grep Failed=keeps only lines with “Failed”;wc -l=counts them;Result=the number of failed logins"],
["t|The process tree|systemd=process 1, the parent of all;sshd=lets people log in from far;cron=runs jobs on time;bash=your shell;kill=asks a process to stop"],
["f|Where a ping goes|Laptop=sends a small packet;Router=your gateway;Internet=many routers pass it on;Server=receives it;Reply=it comes back with the time taken"]],
"malware-analysis": [
["fx|Infection chain|Delivery=arrives by email or a link;Execution=someone opens it;Persistence=it starts again after a restart;Action=steals or locks files;Communication=it talks to the attacker"],
["s|A safe malware lab|Your computer=keep it outside, never run samples here;Hypervisor=runs the virtual machines;Analysis VM=Windows, where the sample runs;Monitoring VM=Linux, which watches;Isolated network=no internet, and a snapshot to go back"],
["f|How a hash works|File=any size;SHA-256=mixes every byte;Fingerprint=always 64 characters;Change 1 letter=the fingerprint changes fully;Use it=search the hash, without sharing the file"],
["f|Watching malware run|Snapshot=save a clean state;Start monitors=record files, processes and network;Run sample=only inside the lab;Wait=some malware sleeps first;Compare=see what changed;Restore=go back to clean"],
["fx|A multi-stage attack|Dropper=a small file opens first;Loader=it prepares the way;Attacker server=sends the next part;Main payload=ransomware or a stealer;Break here=stop any one step and the attack fails"],
["s|Pyramid of pain|Tactics and techniques=very hard for the attacker to change;Tools=hard to change;Artefacts=annoying to change;Domain names=simple to change;IP addresses=easy to change;Hash values=very easy to change"]],
"red-team-vs-blue-team": [
["l|Red, blue and purple|Red attacks=with written permission;Blue detects=finds and stops it;Purple learns=both sit together;Improve=fix the gap and try again"],
["fx|Seven links of an attack|Recon=hide public details;Weaponise=you cannot see this step;Deliver=email filter blocks it;Exploit=patching blocks it;Install=EDR blocks it;Command=firewall blocks it;Action=backups and alerts limit it"],
["fx|A red team campaign|Plan=scope and written permission;Recon=learn about the target;Access=get a first way in;Foothold=stay inside;Escalate=gain more rights;Move=reach other systems;Report=explain how to fix it"],
["f|How logs become alerts|Devices=laptops, servers, firewall;Collect=logs travel to one place;SIEM=puts them in one format;Rules=look for bad patterns;Alert=an analyst is told;Investigate=real attack or false alarm?"],
["l|Incident response cycle|Prepare=plans, tools and training;Detect=find it and understand it;Contain=stop, clean and recover;Learn=write what to do better"],
["l|The purple team cycle|Choose=pick one attack technique;Plan=agree what to test;Execute=red runs it;Observe=did blue see it?;Improve=write a better rule;Retest=run it again;Record=save the score"]],
"upi-payment-fraud": [
["f|How your money moves|You=you enter your PIN, so money leaves;Your bank=takes it from your account;NPCI=passes the message;Their bank=receives it;Receiver=gets the money, with no PIN needed"],
["fx|How a fake buyer cheats|Call=“I want to buy your cycle”;Agrees fast=no bargaining is a red flag;Sends QR=“scan to receive money”;You enter PIN=this is the danger step;Money gone=your account is debited"],
["hx|Six red flags|Red flags=see one? Stop;Urgency=“within 10 minutes”;Asks OTP or PIN=never share it;Too good=prizes and easy jobs;Fear=“you will be arrested”;Unknown link=or an APK file;Pay to receive=always a scam"],
["f|Your first hour|0-5 min=call 1930 or your bank;5-15 min=block card and UPI;15-60 min=complain on cybercrime.gov.in;Same day=give your bank a written complaint;Save proof=UTR number and screenshots"],
["t|Where do I report?|What happened?=choose one branch;Money lost=1930 or cybercrime.gov.in, then your bank;Phone lost=CEIR and the police;Suspicious message=Chakshu on Sanchar Saathi"]],
"dbms-concepts": [
["fx|Why separate files fail|Fees.xlsx=the name is spelt Riya Patle;Attendance.xlsx=the same mistake is here too;Marks.xlsx=the name is corrected here only;Mismatch=three files now disagree;Database=store the name once, and the problem is gone", "s|Three levels of a database|External=what each user sees;Conceptual=all tables and how they connect;Internal=how data is stored on disk"],
["f|Reading an ER diagram|Student=a rectangle is an entity;roll_no=underlined, so it is the key;Borrows=a diamond is a relationship;1 to many=one student, many books;Book=another entity"],
["f|How a JOIN works|Two tables=students and departments;Every pair=all rows are matched with all rows;Filter=keep pairs with the same dept_id;Choose columns=only what you asked for;Result=one clean table"],
["f|Finding the closure|A=start with one column;A gives B=now you know A and B;B gives C=now A, B and C;C gives D=now all columns;Key found=A alone decides everything"],
["f|Life of a transaction|Active=it is running;Partially committed=last step done, not yet saved;Committed=saved for good;If it fails=something broke midway;Aborted=all changes are undone"],
["t|Searching a B+ tree|Root=start at the top, read 1 page;Less than 50=go left;50 or more=go right;Leaf=the record is found, in only 3 page reads", "f|Recovery after a crash|Log=every change is written first;Checkpoint=data is saved to disk;Crash=power is lost;Redo=repeat changes that were committed;Undo=remove changes that were not"]],
"ui-ux-design-figma": [
["l|Design thinking|Empathise=listen to real users;Define=write the real problem;Ideate=think of many answers;Prototype=build a quick version;Test=try it with users, then go again"],
["t|From cards to a site map|Payment app=the home screen;Send money=contacts, scan, UPI ID;Bills=phone, electricity;History=past payments;Help=support and reports"],
["f|The 8-point grid|Random gaps=13, 21, 9 pixels look messy;Pick 8=use 8, 16, 24, 32;Snap=line everything up;Rhythm=equal gaps feel calm;Check=now it looks professional"],
["h|The Figma window|Canvas=where you draw;Pages=separate sections of a file;Layers=everything on the canvas;Toolbar=frames, shapes and text;Properties=size, colour and spacing"],
["f|Auto layout|Frame=holds an icon and a label;Padding=space inside the edges;Gap=space between items;Longer text=the button grows by itself;Direction=turn a row into a column"],
["f|A clickable prototype|Home=tap “Scan”;Scan=the camera opens;Confirm=check the name and amount;Success=payment is done;Test=watch where real users get stuck"]],
/* courses without lesson diagrams: shown on the course page only */
"file-management": [["t|A tidy folder tree|Documents=one main folder;College=one folder for each subject;Personal=photos and forms;Work=resume and certificates;Backup=a copy on another drive"]],
"typing-mastery": [["f|From slow to fast|Posture=sit straight, wrists up;Home row=A S D F and J K L ;All fingers=each finger has its own keys;Accuracy=be correct first;Speed=it comes by itself"]],
"keyboard-shortcuts": [["f|Shortcuts you use daily|Ctrl + C=copy;Ctrl + V=paste;Ctrl + Z=undo;Ctrl + F=find;Alt + Tab=switch apps;Win + D=show the desktop"]],
"ms-word": [["f|Build a document|Type=write first;Styles=headings and text;Insert=pictures and tables;Review=spelling and comments;Export=save it as a PDF"]],
"ms-excel": [["f|From numbers to answers|Data=clean rows and columns;Formula=SUM, IF, XLOOKUP;Sort and filter=find what matters;Pivot table=a summary in seconds;Chart=show it"]],
"ms-powerpoint": [["f|Build a presentation|Story=decide one message;Slides=one idea on each;Design=big text, few words;Animate=only where it helps;Present=practise aloud"]]
};
(function () {
const R = window.RJ3D; if (!R) return;
const COL = { f: [56, 170, 240], l: [180, 140, 255], s: [61, 200, 150], h: [255, 178, 92], t: [91, 140, 255] }, BAD = [255, 107, 107], DIM = [52, 66, 98], TAU = Math.PI * 2;
R.diagram = spec => {
  const [kx, title, body] = spec.split("|"), k = kx[0], bad = kx[1] === "x", col = bad ? BAD : COL[k];
  const N = body.split(";").map(p => { const i = p.indexOf("=", 1); return p.startsWith("Type =") ? ["Type =", p.slice(7)] : [p.slice(0, i).trim(), p.slice(i + 1).trim()]; }), n = N.length;
  const el = R.panel({ n: "Diagram", c: col, h: title, b: "Next step", make(say) {
    let W = 8.6, cur = 0, from = 0, f = 1, T = 0, auto = true, pos = [];
    const tell = () => say(`${cur + 1} of ${n}. ${N[cur][0]}: ${N[cur][1]}.`.replace(/([?!.”])\.$/, "$1")), go = i => { from = cur; cur = i; f = 0; T = 0; tell(); }; tell();
    const at = (i, t) => {
      if (k === "f") { const sp = n > 1 ? Math.min(2.5, W * .76 / (n - 1)) : 0, x = (i - (n - 1) / 2) * sp; return [x, .25 + Math.sin(t * 1.2 + i) * .06, -Math.abs(x) * .12]; }
      if (k === "s") return [0, ((n - 1) / 2 - i) * Math.min(.95, 3.7 / n) + .25, 0];
      if (k === "t") { if (!i) return [0, 1.5, 0]; const m = n - 1, sp = Math.min(2.1, 6.4 / m); return [(i - 1 - (m - 1) / 2) * sp, -.7, (i % 2) * .5]; }
      if (k === "h" && !i) return [0, .15, 0];
      const m = k === "h" ? n - 1 : n, j = k === "h" ? i - 1 : i, a = j / m * TAU - Math.PI / 2 + Math.sin(t * .22) * .35; return [Math.cos(a) * 2.6, .15, Math.sin(a) * 2.1]; };
    return { draw(s, dt, g, mx) {
      f = Math.min(1, f + dt * 1.6); T += dt; if (auto && T > 3.8) go((cur + 1) % n);
      W = s.w / Math.min(s.w / 8.6, s.h / 6.2); const t = s.t, small = s.w < 560, ring = k === "l" || k === "h"; g.begin(k === "s" ? .5 + Math.sin(t * .3) * .15 + mx * .3 : Math.sin(t * .3) * .12 + mx * .25, ring ? .62 : k === "s" ? .35 : .22, 1);
      const P = N.map((_, i) => at(i, t)), seg = (a, b, on) => g.line(P[a], P[b], on ? col : DIM, on ? 3 : 1.6, on ? .95 : .8);
      if (k === "f") for (let i = 1; i < n; i++) seg(i - 1, i, i <= cur); if (k === "l") for (let i = 0; i < n; i++) seg(i, (i + 1) % n, i < cur); if (k === "t" || k === "h") for (let i = 1; i < n; i++) seg(0, i, i === cur);
      N.forEach(([lab], i) => { const [x, y, z] = P[i], on = i === cur, past = k === "f" && i < cur, c = on ? col : past ? col.map(v => v * .62 | 0) : DIM;
        if (k === "s") { const h = Math.min(.6, 2.5 / n); g.box(x + (on ? .35 * f : 0), y, z + (on ? .5 * f : 0), 4.1, h, 2.1, c); pos[i] = g.p([x + (on ? .35 * f : 0), y, z + 1.1 + (on ? .5 * f : 0)]); g.label([x + (on ? .35 * f : 0), y, z + 1.1 + (on ? .5 * f : 0)], lab, on ? "#fff" : "#B4C0DA", on ? 15 : 12); return; }
        const w = k === "f" ? Math.min(1.25, W * .5 / n) : i || k === "l" ? .78 : 1.1, up = on ? Math.sin(f * Math.PI) * .25 + .12 : 0; g.box(x, y + up, z, w, w * .8, w * .8, c, 1, on ? Math.sin(t * 1.6) * .25 : 0); pos[i] = g.p([x, y + up, z]);
        const above = k === "f" && n > 5 && i % 2; if (small && !on) g.label([x, y + up + (above ? .95 : -.8), z], String(i + 1), "#B4C0DA", 12); else g.label([x, y + up + (above ? .95 : -.8), z], lab, on ? "#fff" : "#B4C0DA", on ? 15 : 12); });
      if (k !== "s" && f < 1) { const A = P[k === "h" || k === "t" ? 0 : from], B = P[cur], e = f * f * (3 - 2 * f); g.ball([A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e + Math.sin(e * Math.PI) * .9, A[2] + (B[2] - A[2]) * e + .2], .17, bad ? [255, 70, 70] : [255, 214, 120]); }
      g.end(); },
      click(x, y) { let b = -1, d = 75; pos.forEach((q, i) => { const r = Math.hypot(q[0] - x, q[1] - y); if (r < d) { d = r; b = i; } }); if (b >= 0) { auto = false; go(b); } }, act() { auto = false; go((cur + 1) % n); } };
  } });
  el.querySelector(".rj3s").removeAttribute("role");
  const fig = document.createElement("figure"); fig.className = "rj3-fig"; const cap = document.createElement("figcaption"); cap.textContent = title; const det = document.createElement("details"); det.innerHTML = "<summary>Read the steps</summary><ol></ol>";
  N.forEach(([a, b]) => { const li = document.createElement("li"), st = document.createElement("b"); st.textContent = a + ": "; li.append(st, b); det.lastChild.append(li); });
  fig.append(cap, el, det); return fig;
};
})();
