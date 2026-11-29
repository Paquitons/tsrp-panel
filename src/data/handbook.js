// ============================================================
//  STAFF HANDBOOK -- content, kept apart from how it is rendered
//
//  Structured rather than written as JSX so that editing a policy does
//  not mean editing a React component. Everything below is plain data,
//  so a wording change is a one-line edit in one file, and the same
//  content could be rendered somewhere else without being rewritten.
//
//  No inline markup beyond **bold** and *italic*. Backticks used to mark
//  commands as code; they are gone. This is a printed handbook, not a
//  terminal, and a command reads perfectly well as :kick Bob1 or
//  /endloa without a box drawn round it.
//
//  Block types the renderer understands: h3, p, list, steps, table,
//  defs, note, reqs. Anything else is ignored rather than crashing the
//  page, so a half-finished block can never take the handbook down.
//
//  ---- Keeping this true ----
//  Every rank threshold, duration and limit below was read off the live
//  code, not carried over from the previous handbook. Where a policy is
//  real but lives nowhere in code (the punishment tiers, the 20-player
//  RP rule, the review criteria), it is carried forward as policy.
//  Every threshold that the three repositories once disagreed about has
//  since been decided, so there are no open items left in here.
// ============================================================

export const HANDBOOK_CODES = [
  { label: "ER:LC server", value: "GeogStRP" },
  { label: "Discord", value: "GBTquafPUU" },
];

export const HANDBOOK_GROUPS = [
  { key: "start", label: "Starting out" },
  { key: "duty", label: "On duty" },
  { key: "moderation", label: "Moderation" },
  { key: "support", label: "Tickets and support" },
  { key: "record", label: "Your record" },
  { key: "oversight", label: "Oversight" },
  { key: "reference", label: "Reference" },
];

export const HANDBOOK = [
  // ------------------------------------------------------------------
  {
    id: "joining", group: "start", title: "Joining the staff team",
    blocks: [
      { type: "p", text: "Four things have to be true before you can take a staff action. None of them are optional, and three of them are enforced by the system rather than by trust." },

      { type: "h3", text: "Verify your Roblox account" },
      { type: "p", text: "Verification is what connects your Discord account to your Roblox account. Until it is done you cannot open the Staff Panel and you cannot receive in-game moderator powers, because nothing knows which player in the server is you." },
      { type: "p", text: "Normally you verify through Roblox itself when you join the Discord, which grants you the Verified role. The first time you open the Staff Panel it asks you to confirm the linked account is yours. Confirm it once and the panel opens." },
      { type: "note", title: "If you are under 13", body: "Roblox will not run its sign-in flow for accounts under 13, so the normal route is impossible for you. A Director can open a one-time alternative for your account specifically, and the bot will DM you step-by-step instructions and a link. Open a ticket and ask; do not try to work around it with another account." },

      { type: "h3", text: "If you lose your Discord account" },
      { type: "p", text: "Hacked, or had to start a new Discord account? You do not need to abandon your Roblox account, and nobody needs to edit the database for you." },
      { type: "list", items: [
        "**The old account is gone from the server.** Its claim on your Roblox account is released automatically when it leaves. Join on your new account and verify the same Roblox account as normal.",
        "**The old account is still in the server** (compromised, or you simply cannot get into it). Ask management to release the claim from the Account Verification page, then verify on the new one.",
      ]},
      { type: "p", text: "Verifying still means completing Roblox sign-in for that account, so releasing a claim hands nobody anything they could not already prove they own. Once your new account verifies, the old record is cleared and both sides of the handover are recorded." },
      { type: "p", text: "Leaving the server briefly and coming back costs you nothing: rejoining puts your claim straight back and you are not asked to verify again." },

      { type: "h3", text: "Your nickname" },
      { type: "p", text: "Your Discord nickname is managed for you. The bot sets it to PREFIX | Name using your rank's prefix and re-applies it whenever your rank changes. Do not set it by hand. If it looks wrong, ask any Junior Supervisor or above to run /fixnick on you." },
      { type: "p", text: "Your prefix changes automatically while you are on duty, on break, or on LOA, so the state you are in is visible in the member list without anyone asking. Precedence is **LOA**, then **On Break**, then **On Duty**." },

      { type: "h3", text: "Your avatar" },
      { type: "note", variant: "hard", title: "Required", body: "You must be using a **blocky avatar** while moderating. Staff uniforms do not render correctly on other body types, and a staff member who does not look like staff is not recognisable to the players they are moderating. Change your avatar before you go on duty, not after somebody points it out." },

      { type: "h3", text: "Before your first shift" },
      { type: "list", items: [
        "Read this handbook in full. Every system below is live and most of them log what you do.",
        "Know which commands your rank actually has. Running something you are not entitled to does nothing except generate a refusal.",
        "Know where to escalate. When in doubt, ask before acting; that is always the right call and nobody will hold it against you.",
      ]},
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "hierarchy", group: "start", title: "The hierarchy",
    blocks: [
      { type: "p", text: "Six bands of ranks, plus a few standalone roles. Your rank is the single highest rank role you hold, and it decides your nickname prefix, who you outrank, and what you can do everywhere except in game." },
      { type: "table", head: ["Rank", "Prefix", "Notes"], rows: [
        { tier: "Leadership" },
        ["Founder", "F", "Own the community and have final say. Directors and above process resignations and can delete tickets outright."],
        ["Co Founder", "CF", ""],
        ["Assistant Founder", "AF", ""],
        ["Director", "D", ""],
        ["Assistant Director", "AD", ""],
        ["Deputy Director", "DD", ""],
        ["Senior Associate Director", "SrAd", ""],
        ["Associate Director", "AsD", ""],
        ["Directive Board", "DB", ""],
        { tier: "Management" },
        ["Chief of Staff", "CoS", "Run the day to day. Senior Management and above promote, demote, terminate and approve LOAs. Management and above start sessions; Directive and above shut them down."],
        ["Head Management", "HM", ""],
        ["Operations Management", "OM", ""],
        ["Assistant Operations Management", "AoM", ""],
        ["Senior Management", "SM", ""],
        ["Management Supervisor", "MS", ""],
        ["Management Associate", "MA", ""],
        ["Management Team", "MT", ""],
        { tier: "Internal Affairs" },
        ["Internal Affairs Overseer", "IAOV", "Investigate staff, and moderate in game as Moderator while on duty."],
        ["Internal Affairs Director", "IAD", ""],
        ["Internal Affairs Assistant Director", "IADD", ""],
        ["Internal Affairs Management", "IAM", ""],
        ["Internal Affairs Supervisor", "IAS", ""],
        ["Internal Affairs Officer", "IAO", ""],
        ["Internal Affairs", "IA", ""],
        ["Trial Internal Affairs", "TIA", ""],
        { tier: "Supervisory" },
        ["Head Supervisor", "HS", "The rung above Administration. Trial Supervisor is the floor for rank change requests, strikes and BOLO review."],
        ["Senior Supervisor", "SS", ""],
        ["Supervisor", "S", ""],
        ["Junior Supervisor", "JS", ""],
        ["Trial Supervisor", "TS", ""],
        { tier: "Administration" },
        ["Chief Administrator", "ChA", "Full punishment access including bans and temp bans. Eligible for :admin in game."],
        ["Senior Administrator", "SA", ""],
        ["Administrator", "A", ""],
        ["Junior Administrator", "JA", ""],
        { tier: "Moderation" },
        ["Chief Moderator", "ChM", "Warnings, kicks, BOLOs and notes. Eligible for :mod in game."],
        ["Senior Moderator", "SrM", ""],
        ["Moderator", "M", ""],
        ["Junior Moderator", "JM", ""],
        { tier: "Standalone" },
        ["Staff Trainer", "ST", "Runs training and passes or fails trainees. Kept through promotions and demotions."],
        ["Department Owner", "DO", "Community role rather than a moderation rank."],
        ["Staff Team", "None", "The base membership role everybody above also holds. No prefix."],
      ]},
      { type: "h3", text: "Chain of command" },
      { type: "p", text: "Follow the chain of command when you need help, want to raise a concern, or are submitting a request. Start with the lowest rank that can actually deal with it, and give them the chance to before you go over their head." },
      { type: "p", text: "In practice that means **Supervisory**, then **Management**, then the **Directors**. All three are there to answer questions, take requests and sort problems out, and one of them is your first port of call for almost everything. Work upward from there only when you need to." },
      { type: "p", text: "Do not go straight to the Founders with something a rank below them can handle. The chain is not ceremony: it exists so that things are dealt with quickly and by the people whose job it is to deal with them, and skipping it usually makes an issue slower rather than faster." },
      { type: "p", text: "If the appropriate rank cannot resolve it, or it genuinely needs someone higher, escalate it up the chain. It reaches the Foundership Team that way, which is the route that gets it looked at properly." },
      { type: "note", title: "Internal Affairs is not a rung on this ladder", body: "A complaint about a staff member goes to Internal Affairs through a **Staff Complaint** ticket, whatever rank the person you are reporting holds. That is not skipping the chain: IA is a separate oversight line that exists precisely so a complaint does not have to travel through the people it might be about. Everything else follows the chain above. See *Tickets* and *Internal Affairs*." },
      { type: "h3", text: "Roles that are not ranks" },
      { type: "p", text: "Three roles survive a promotion or demotion, because they describe a job rather than a level: **Support Staff**, **Staff Trainer** and **Application Reviewer**. Support Staff is what gives access to ordinary tickets regardless of rank, and it is required on top of Admin+ to handle ban appeals." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "permissions", group: "start", title: "What your rank can do",
    blocks: [
      { type: "p", text: "The Staff Panel sorts every rank into one of five permission tiers. Everything the panel gates is gated on the tier, not on the rank name." },
      { type: "table", head: ["Tier", "Ranks", "Can log", "Also gets"], rows: [
        ["**Moderator**", "Junior Moderator to Chief Moderator", "Warning, kick, BOLO, note", "Nothing extra"],
        ["**Admin**", "Junior Administrator to Chief Administrator, all four Supervisory ranks, Staff Trainer", "The above plus ban, temp ban, unban", "Nothing extra"],
        ["**Internal Affairs**", "Trial Internal Affairs to IA Overseer", "Warning, kick, BOLO, note", "Internal Affairs page, and warnings, strikes, demotions and terminations that bypass hierarchy, by IA rank"],
        ["**Management**", "Management Team to Chief of Staff, Department Owner", "Everything", "The Management area, LOA review, account verification"],
        ["**Director**", "Directive Board to Founder", "Everything", "The Director-only tabs of Management, processing resignations, deleting tickets"],
      ]},
      { type: "h3", text: "The three thresholds that matter" },
      { type: "p", text: "Most Discord commands are gated on one of three lines rather than on a rank each. Learn these three and you can predict almost anything." },
      { type: "defs", items: [
        ["Junior Supervisor and above", "Submit rank change requests and issue strikes."],
        ["Trial Supervisor and above", "Run /say, /giveaway, /callstaff, /fastpass. Also the rank floor for handling ordinary tickets. Internal Affairs is excluded from /callstaff and /fastpass."],
        ["Management and above", "End or extend somebody's LOA (/endloa and the panel alike), and start sessions with /startup."],
        ["Senior Management and above", "Promote and demote instantly, approve or deny rank change requests and LOAs, terminate, manage in-game permissions, run /poll."],
        ["Director and above", "Shut sessions down with /shutdown, process somebody else's resignation, delete a ticket outright, grant alternative verification."],
      ]},
      { type: "p", text: "Reviewing a ban BOLO is the one thing not on this list, because it does not follow the rank order at all. It follows :ban: see *Ban BOLOs*." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "shifts", group: "duty", title: "Shifts and breaks",
    blocks: [
      { type: "p", text: "A shift is the record of you being on duty. It is what your activity is measured against, what grants your in-game powers, and what the rest of the team sees when they check who is available." },
      { type: "note", title: "Not for Internal Affairs", body: "Internal Affairs works shifts like everybody else, but is held to a lower weekly quota of **2 hours**. See *Internal Affairs*." },
      { type: "h3", text: "Going on duty" },
      { type: "steps", items: [
        "Join the in-game server and join the staff team.",
        "Equip your staff uniform and make sure you are on a blocky avatar.",
        "Start your shift, either with **Start Shift** on the dashboard or with /shift start.",
      ]},
      { type: "p", text: "You cannot start a shift while the server is offline or while a shutdown is running; the button says so instead of failing quietly. Starting a shift gives you the On Duty role, adds the on-duty prefix to your nickname, and grants your in-game powers within seconds." },

      { type: "h3", text: "Breaks" },
      { type: "p", text: "A break is the opposite of being on duty, not a pause in the paperwork. While you are on break:" },
      { type: "list", items: [
        "Your On Duty role is swapped for On Break and your prefix changes to match.",
        "Your in-game moderator powers are removed, exactly as if you had clocked off.",
        "You are not counted as available, and off-duty command alerts are not raised against you.",
        "Break time does not count toward your quota.",
      ]},
      { type: "p", text: "Take a break rather than going AFK on duty. Resume from the same button when you come back." },

      { type: "h3", text: "Ending a shift" },
      { type: "p", text: "End your shift with **End Shift** or /shift stop when you are done. Your in-game powers are revoked immediately. If the server shuts down while you are still clocked in, your shift is ended for you and the time is saved." },

      { type: "h3", text: "Flagged shifts" },
      { type: "p", text: "The bot watches every open shift and flags one that no longer looks real, then alerts management so a human can look. Two things get flagged:" },
      { type: "list", items: [
        "You are marked on duty but are not actually in the ER:LC server.",
        "You are marked on duty while the server itself is shut down.",
      ]},
      { type: "p", text: "If the bot still cannot find you in the server after about five more minutes, your shift is ended automatically and you are taken off duty, with a note to management and a DM to you. It only acts after several checks in a row, and never while you are on a break or when your account cannot be verified. Starting a break clears any existing flag, so a break is also how you answer one. A server shutdown flag does not end anything by itself. If you are flagged repeatedly, expect a conversation." },

      { type: "h3", text: "Off-duty command alerts" },
      { type: "p", text: "Running a moderation command in game while you are not clocked in posts an alert to management, naming you and the command. :pm and :h are excluded, since neither is a moderation action. Everything else counts." },
      { type: "note", variant: "hard", title: "The rule", body: "If you are moderating, you are on duty. Clock in first. \"I was only doing one thing\" is the exact pattern the alert exists to catch." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "ingame-permissions", group: "duty", title: "In-game permissions",
    blocks: [
      { type: "p", text: "Nobody is granted :mod or :admin permanently. The bot grants your level when you clock in and revokes it when you clock out, and it reconciles continuously so the game's staff list matches who is actually on duty." },
      { type: "h3", text: "Three things are required, all of them" },
      { type: "defs", items: [
        ["Rank", "What you are eligible for, read live from your Discord roles rather than from whatever you were when the shift started."],
        ["Duty", "You are on an open shift right now, and not on a break."],
        ["Identity", "You have verified a Roblox account, so the bot knows which player to run the command on."],
      ]},
      { type: "p", text: "Eligibility on its own grants nothing. A Chief Administrator sitting off duty has exactly as much in-game power as a member of the public." },
      { type: "h3", text: "What each rank is eligible for" },
      { type: "table", head: ["Level", "Ranks"], rows: [
        [":admin", "All Leadership, all Management, all five Supervisory ranks, all four Administration ranks"],
        [":mod", "All four Moderation ranks, Internal Affairs and Trial Internal Affairs, Staff Trainer"],
        ["None", "Department Owner, Staff Team"],
      ]},
      { type: "note", title: "Holding two ranks", body: "If somebody holds more than one rank, their in-game level comes from whichever of them grants the most. Holding a second rank can never leave you with less than one of them alone would." },
      { type: "h3", text: "Server owners" },
      { type: "p", text: "The ER:LC server owner and co-owners sit outside this system entirely. Their power comes from owning the private server and nothing here can grant or take it away." },
      { type: "h3", text: "If your powers do not appear" },
      { type: "p", text: "Management can run /ingameperms check on you, which reports exactly which gate is stopping you: not in the Discord, no rank, rank not eligible, on break, not on duty, no verified Roblox account, no confirmed reading from the game server, or the verified account not being in the server. Ask rather than guessing." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "activity", group: "duty", title: "Activity and quotas",
    blocks: [
      { type: "h3", text: "The weekly quota" },
      { type: "p", text: "Every staff member is expected to log **4 hours on duty per calendar week**, and Internal Affairs **2 hours**. Progress is on the Management area's Records tab and resets at the start of each week. Falling short without telling anyone in advance may cost you a strike." },
      { type: "p", text: "Staff given the **Quota Exempt** role for a week can still go on duty as normal, but are not counted as missing the quota that week. Request it from **Quota Exemption** on your dashboard; management approves or denies it, and it lasts one week from approval. You can ask once every two weeks." },
      { type: "p", text: "Time on break does not count. Time on an approved LOA is not held against you." },

      { type: "h3", text: "Activity checks" },
      { type: "p", text: "Management can post an activity check: a message you have to react to before a deadline. It is a quick test of who is still around, not a trick." },
      { type: "steps", items: [
        "The check is posted with a deadline and every staff member is pinged.",
        "React before the deadline. That is the whole requirement.",
        "When the deadline passes, a list of everyone who missed it goes to Directors for approval, showing what each person would receive. Activity checks follow a fixed order since nobody is choosing: a warning, or a strike if they already have three warnings or any strike.",
        "Directors can add or remove people from that list before approving it. Nothing is issued until somebody approves it.",
      ]},
      { type: "p", text: "Two automatic exemptions apply: anyone on an approved LOA, and anyone who joined the staff team after the check was posted." },
      { type: "note", title: "Missing one is serious", body: "An approved activity check issues real warnings and strikes, and for somebody already on two strikes it goes to the third-strike decision. If you know you will be away, file an LOA before the check goes out rather than explaining afterwards." },

      { type: "h3", text: "Weekly performance review" },
      { type: "p", text: "Staff are reviewed weekly, Monday to Sunday, against eight criteria:" },
      { type: "table", head: ["Criterion", "What it covers"], rows: [
        ["Activity", "Time on duty and overall engagement"],
        ["SPaG", "Spelling, punctuation and grammar in staff communication"],
        ["Professionalism", "Attitude, maturity and conduct while representing the team"],
        ["Moderation quality", "Correct use of moderation actions, decision-making, procedure"],
        ["Initiative and teamwork", "Assisting colleagues, volunteering, contributing positively"],
        ["Knowledge of procedures", "Understanding and correctly applying rules and policy"],
        ["Reliability", "Showing up, responding to pings, completing assigned tasks"],
        ["Community interaction", "Being approachable and helpful, not just moderating"],
      ]},
      { type: "p", text: "A review ends one of three ways: promotion, staying put with feedback on what to improve, or demotion where performance is consistently below expectations. Standards rise with rank, and exceptional performance at the lower ranks can skip a rank." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "sessions", group: "duty", title: "Sessions: startup and shutdown",
    blocks: [
      { type: "reqs", items: ["Management and above to start", "Directive and above to shut down"] },
      { type: "h3", text: "Startup" },
      { type: "p", text: "/startup announces a session and marks the server online. Until it runs, nobody can clock in. Use /startup silent to bring the server up without the public announcement." },
      { type: "h3", text: "Shutdown" },
      { type: "p", text: "/shutdown ends the session. The moment it is run, and before the countdown finishes:" },
      { type: "list", items: [
        "Every open shift is ended.",
        "Nobody can start a new shift.",
        "Every staff member's :mod and :admin is revoked in game.",
      ]},
      { type: "p", text: "None of that waits for the countdown, because the point of a shutdown is that staff powers stop being live. There is a five minute per-person cooldown on successful shutdowns; failed attempts do not cost it." },
      { type: "h3", text: "Calling for staff" },
      { type: "reqs", items: ["Trial Supervisor and above"] },
      { type: "p", text: "/callstaff pings the team to get on duty, with an optional reason. It has a **ten minute global cooldown** shared by everyone, so use it when coverage is genuinely short rather than as a nudge. Internal Affairs cannot use it, and the same request from the Staff Panel is Management and above." },
      { type: "h3", text: "Population alerts" },
      { type: "p", text: "The bot watches the server population and pings management when it drops below a threshold, but only after the server has been busy enough that a drop means something. This is automatic and needs nothing from you; it is why management sometimes appears without being asked." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "punishments", group: "moderation", title: "Punishment guide",
    blocks: [
      { type: "note", variant: "hard", title: "Evidence first", body: "You must have a clip or have witnessed the offence firsthand before issuing any punishment. Somebody else's word is a reason to investigate, not a reason to act." },
      { type: "h3", text: "Minor offences: warning" },
      { type: "list", items: [
        "Spamming moderator calls",
        "Minor New Life Rule violations",
        "Misuse of Booster or VIP perks",
      ]},
      { type: "h3", text: "Moderate offences: kick" },
      { type: "list", items: [
        "Fail Roleplay (FRP)",
        "Random Deathmatch and Vehicle Deathmatch (RDM/VDM)",
        "Auto jail",
        "Disrespect toward staff",
        "GTA driving: unrealistic or reckless driving",
      ]},
      { type: "note", title: "RDM and VDM go straight to a kick", body: "Do not issue three warnings first. Server chaos and roleplay quality are ongoing complaints and this is the response to them." },
      { type: "h3", text: "Severe offences: ban" },
      { type: "list", items: [
        "Exploiting",
        "Cheating",
        "Harassment",
        "Hate speech",
        "Mass RDM/VDM",
        "Ban evasion",
        "Staff impersonation",
      ]},
      { type: "h3", text: "Kick rejoin cooldown" },
      { type: "p", text: "Logging a kick on the Staff Panel can start a rejoin cooldown, and anyone who comes back inside their window is re-kicked automatically. The cooldown is only ever created by the panel log, never by the :kick command itself, which is another reason to log every kick. Active cooldowns are listed on the Supervisory page." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "modcalls", group: "moderation", title: "Handling mod calls",
    blocks: [
      { type: "steps", items: [
        "Respond promptly. **Two to three staff per call, maximum.** More than that is a crowd, not a response.",
        "Listen to the caller's report calmly and in full.",
        "Gather every side of the story before deciding anything.",
        "Review the evidence: clips, screenshots, what you saw yourself.",
        "Decide the punishment using the punishment guide.",
        "Explain the punishment clearly to the player *before* you issue it.",
        "Log it on the Staff Panel immediately. No exceptions.",
      ]},
      { type: "h3", text: "Rules for how you handle it" },
      { type: "list", items: [
        "Do not take sides and do not show favouritism.",
        "Do not handle a situation involving your friends if you can avoid it. Hand it to another staff member.",
        "If it escalates beyond your rank, call in a higher-up rather than improvising.",
        "Do not interfere with active RP unless the violation is serious enough to need immediate action.",
        "When you are unsure what the right punishment is, ask before acting. Asking is always cheaper than being wrong.",
      ]},
      { type: "h3", text: "Staff roleplay policy" },
      { type: "p", text: "You may stay on duty while roleplaying while the server is **below 20 players**, and you are still expected to respond to reports during that time." },
      { type: "p", text: "Once the server hits 20 players, choose one: keep roleplaying and go off duty, or stop roleplaying and stay on duty to moderate. Use your own judgement about whether more coverage is needed, and expect management to ask you to stay on or come back when it is." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "logging", group: "moderation", title: "Logging punishments",
    blocks: [
      { type: "note", variant: "hard", title: "If it is not logged, it did not happen", body: "Every warning, kick and ban goes into the Staff Panel immediately after you issue it. An unlogged punishment is an undocumented one, it cannot be appealed fairly, and it will be treated as an unlogged action against you." },
      { type: "h3", text: "How" },
      { type: "steps", items: [
        "Open the dashboard.",
        "Use **Create New Log**.",
        "Pick the log type, enter the player's Roblox username and the reason, and submit. The username field suggests players as you type.",
      ]},
      { type: "p", text: "A temp ban also requires an unban date. The type list is filtered to what your rank is allowed to issue, so if a type is missing you do not have it." },
      { type: "note", title: "Not for Internal Affairs", body: "IA issues no log types at all and has no Create New Log form. They read this log rather than write to it. See *Internal Affairs*." },
      { type: "h3", text: "Log types" },
      { type: "table", head: ["Type", "Who can issue", "Notes"], rows: [
        ["Warning", "Everyone", "No extra conditions"],
        ["Kick", "Everyone", "May start a rejoin cooldown"],
        ["Note", "Everyone", "Record without a punishment"],
        ["BOLO", "Everyone", "A ban request for review, not a ban"],
        ["Ban", "Admin tier and above", "No extra conditions"],
        ["Temp ban", "Admin tier and above", "Requires an unban date"],
        ["Unban", "Admin tier and above", "Reversing a ban is the same authority as issuing one"],
      ]},
      { type: "h3", text: "Ban BOLOs" },
      { type: "p", text: "A BOLO is how a Moderator gets a ban issued without having ban powers. Anyone who can log at all can file one: you log a BOLO with the reason and the evidence, and it goes into a review queue as pending." },
      { type: "reqs", items: ["Anyone can file", "Administration and above to review"] },
      { type: "p", text: "Reviewing is gated on :ban rather than on a rank line, because accepting a BOLO **issues the ban in game, under the reviewer's name**. If you can use :ban, you can review; if you cannot, you cannot. In practice that is Administration, Supervisory, Management and Leadership." },
      { type: "list", items: [
        "**Moderators and Staff Trainer cannot review.** They hold :mod, not :admin, which is the whole reason the queue exists for them to file into.",
        "**Internal Affairs cannot review.** Every IA rank holds :mod in game, so IA is out for the same reason Moderators are.",
        "Somebody holding two ranks is judged on whichever grants the most, exactly as their in-game level already is.",
      ]},
      { type: "p", text: "There are two ways to handle one, and they are not the same action. **Accept** it, from the Supervisory page or with /bolo in Discord, and the ban is issued in game for you. Or ban the player yourself with :ban and then use **Mark as banned** on the log entry, which records the outcome and bans nobody. Both take the same authority and both act on the same record, so either way the decision shows up everywhere immediately." },
      { type: "h3", text: "Run Command" },
      { type: "reqs", items: ["Management and above"] },
      { type: "p", text: "The dashboard's **Run Command** sends a raw command straight to the ER:LC server. There is no allowlist and no confirmation step, and every use is recorded against your name in the audit log." },
      { type: "note", variant: "hard", title: "Treat this as live fire", body: "A mistyped bulk command here affects everybody in the server at once and can trip the anti-abuse system. Read what you typed before you send it." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "commands-ingame", group: "moderation", title: "In-game commands",
    blocks: [
      { type: "h3", text: "Command standards" },
      { type: "defs", items: [
        ["Full commands only", "Use the full four-or-more-letter form. :kick, not a shorthand."],
        ["Four characters of the username, minimum", "You do not have to type the whole username, but you must give at least four characters of it. :kick Bob1 is fine. :kick Bob is not, and can hit the wrong player."],
        ["Never add a reason", "The command takes the player and nothing else. :kick Bob1, never :kick Bob1 RDM. The reason belongs in the panel log, which is where it is on the record."],
      ]},
      { type: "table", head: ["Do not", "Do"], rows: [
        [":kick Bob", ":kick Bob1"],
        [":kick Bob1 RDM", ":kick Bob1"],
      ]},
      { type: "p", text: "Breaking any of these is a verbal warning first, then a strike." },
      { type: "h3", text: "The three message commands" },
      { type: "table", head: ["Command", "What it does", "Use for"], rows: [
        [":h", "Hint, stays on screen", "Standing rules and situational notices that apply for a while"],
        [":m", "Server message, scrolls away", "One-off announcements: an opening, a shutdown"],
        [":pm", "Private message to one player", "Moderation messages to an individual"],
      ]},
      { type: "p", text: "Do not write your own when an approved message exists." },
      { type: "h3", text: "Roblox will filter you" },
      { type: "p", text: "Everything you send goes through Roblox's chat filter and anything it dislikes arrives as ###. Numbers are the main trigger. Keep messages short, avoid digits, and use plain words; nothing that looks like an attempt to sneak past a filter, because that is exactly what the filter looks for." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "announcements", group: "moderation", title: "In-game announcements",
    blocks: [
      { type: "p", text: "The In-Game Announcements channel carries a panel with every approved reusable message, sorted into six categories. Pick a category, pick the message, and copy the line it gives you straight into the game. The line comes with the right prefix already on it." },
      { type: "table", head: ["Category", "Prefix", "Covers"], rows: [
        ["Business & Location", ":m", "Openings, services, locations"],
        ["Department & Recruitment", ":h", "Hiring, applications, whitelists"],
        ["Rules & Reminders", ":h", "Standing rules and in-game conduct"],
        ["Server & Community", ":m :h", "Comms, shutdowns, community notices"],
        ["Active RP / Situations", ":h", "Temporary situational announcements"],
        ["Moderation Messages", ":pm", "Private messages to one player"],
      ]},
      { type: "p", text: "Anything in square brackets is yours to fill in before you send it: [user], [location], [postal], [reason], [department]." },
      { type: "p", text: "Management can edit the list from the Management area's Announcements tab and changes reach the Discord panel on their own within about fifteen seconds. If a message is worded badly or missing, say so rather than improvising your own version." },
      { type: "note", title: "Do not free-hand announcements", body: "The approved wording exists so the same announcement reads the same way every time and does not get filtered. Write your own only for something genuinely one-off." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "vip-vehicles", group: "moderation", title: "VIP vehicles",
    blocks: [
      { type: "p", text: "Some vehicles are restricted to VIP and Booster members. The bot watches the live vehicle list, and when somebody without VIP is driving one it alerts staff and sends the player an in-game PM asking them to change vehicle." },
      { type: "p", text: "The bot never kicks, bans or punishes for this. Enforcement is yours:" },
      { type: "steps", items: [
        "The alert tells you who and what. Confirm it yourself before acting.",
        "Ask them to change vehicle, using the approved VIP vehicle PM from the announcements panel.",
        "If they refuse, treat it as misuse of VIP perks: a warning, escalating if they keep at it.",
      ]},
      { type: "p", text: "VIP status is checked live every cycle, so somebody who just bought VIP stops being flagged straight away. If you think an alert is wrong, check their roles before you act on it." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "rplogs", group: "moderation", title: "RP permission logs",
    blocks: [
      { type: "p", text: "Any roleplay that needs staff permission gets logged with /rplog. That is the whole system; do not type it into the channel by hand." },
      { type: "p", text: "The command asks for the Roblox username of whoever asked, the RP type from a fixed list, the location, how long it runs, and any notes. The fixed list is the point: the old free-text logs produced ninety-five different spellings of about a dozen RP types, which made them unsearchable." },
      { type: "list", items: [
        "Put the **Roblox username** in the Roblox field. Not a Discord mention.",
        "Put the location in the **location** field, not inside the RP type.",
        "Use **Other** only when nothing in the list fits, and type a plain description.",
      ]},
      { type: "p", text: "The type list is editable by management, so if something is genuinely missing it can be added without a code change. Ask rather than filing everything under Other." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "discord-moderation", group: "moderation", title: "Discord moderation",
    blocks: [
      { type: "h3", text: "Automod" },
      { type: "p", text: "Automod runs on every message from a non-staff member and handles the obvious cases so you do not have to. Staff and trusted roles are exempt before any check runs. It catches:" },
      { type: "list", items: [
        "Slurs and hate speech, and profanity",
        "Mass mentions",
        "Unauthorised invite links and unauthorised links",
        "Keyboard and repeated-character spam, emoji spam",
        "Excessively long messages and markdown abuse",
        "Repeated messages and message frequency",
        "New accounts joining during raid mode",
      ]},
      { type: "p", text: "Repeat offences climb a ladder: warn, then a ten minute timeout, then an hour, then a kick, then a ban. Thresholds are deliberately lax rather than hair-trigger. Offences are visible on the Management area's Records tab." },
      { type: "p", text: "Do not manually punish something automod already handled, and do not undo an automod action without checking why it fired." },
      { type: "h3", text: "Manual Discord moderation" },
      { type: "p", text: "Ordinary Discord moderation follows the same principles as in game: evidence first, explain it, be consistent. Discord conduct reports come in through General Support tickets." },
      { type: "h3", text: "Suggestions and polls" },
      { type: "p", text: "Anyone with the right role can post a suggestion with /suggest, subject to a cooldown. Discussion threads can be opened on a suggestion by the roles configured for it. /poll create is Senior Management and above." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "tickets", group: "support", title: "Tickets",
    blocks: [
      { type: "p", text: "There are six ticket types and they do not share an audience. All of them are opened from the support hub, including Ban Appeals. A member can only have one ticket open at a time." },
      { type: "table", head: ["Type", "For", "Who can see and claim it"], rows: [
        ["**General Support**", "Questions, minor concerns, Discord conduct reports", "Support Staff, or Trial Supervisor and above"],
        ["**Community Related**", "Shop items, giveaway prizes, event invitations", "Management and Directors only"],
        ["**Fast Pass**", "Applying to the Fast Pass / Staff Transfer Programme", "Supervisory, IA Officer and above, Management and Directors"],
        ["**Staff Complaint**", "Reporting a staff member", "Internal Affairs, Management and Directors"],
        ["**Ban Appeal**", "Appealing a ban", "Anyone with the Tickets Support role"],
        ["**Internal Affairs Application**", "Applying to join Internal Affairs", "Management and Directors only, deliberately not IA"],
      ]},
      { type: "note", title: "Two ticket types, granted deliberately", body: "Internal Affairs handles **Staff Complaints** and **Fast Pass**, and nothing else. IA sits above Supervisory in the rank order, so a plain “Trial Supervisor and above” check would also let them into general support and ban appeals by accident of ordering. It does not: they are excluded from those by name. Fast Pass runs the other way, and on purpose: it is a transfer application rather than a report about anybody, so Supervisory reads and claims it alongside IA. It also stops partway up IA: approving one puts somebody onto the staff team on a trial, which is a hiring decision rather than an investigation, so **Internal Affairs and Trial Internal Affairs do not handle Fast Pass at all**. IA Officer, IA Supervisor and IA Director do." },
      { type: "h3", text: "Claiming" },
      { type: "p", text: "Claim a ticket before you work it, so two people are not answering the same person. Claiming narrows the channel to you, the opener, and leadership, who stay in on every type for oversight. Leadership below the person who claimed drops out too: a Management claim hides the ticket from Tickets Admin, a Director's claim also hides it from Management, and a Founder's claim keeps it to Foundership only. Everybody else the ticket was open to drops out: on a Staff Complaint that is the rest of Internal Affairs, on a Fast Pass the rest of Supervisory, on ordinary tickets the rest of the support pool. Ban Appeals and IA Applications keep their whole review team, because those are decided together." },
      { type: "note", title: "A claimed ticket is yours", body: "Once you claim one, nobody else can claim it, close it or send a close request on it. A Director can override all of that. Management and above can also send a close request on any claimed ticket, whoever holds it, including one claimed by a Director. A close request only asks the person who opened the ticket to confirm they are finished, so it is how a stale ticket gets chased; closing it or taking it over is still a Director's call. Management and Directors keep reading it throughout, on every ticket type, which is oversight rather than a claim: seeing a ticket and being able to act on one are different things, and a claimed ticket still answers to whoever claimed it.\n\nOn every type except one, the rest of your tier drops out of the channel when you claim. The exception is a **Staff Complaint**: the rest of Internal Affairs keeps reading it and loses only the ability to post, so the team can follow a case without talking over the person handling it. They still cannot claim it, close it or take it over.\n\nTransferring one means unclaiming it and letting somebody else claim, which puts it back in front of the tier." },
      { type: "p", text: "Every action re-checks your live Discord roles. Being in the channel is not what decides whether you can act." },
      { type: "h3", text: "Closing" },
      { type: "defs", items: [
        ["/tclosereq", "Asks the opener to confirm their issue is resolved, with an optional auto-close after a set number of hours. Use this by default."],
        ["/tclose", "Closes it directly, asking you for a reason and a confirmation. Use when the opener has gone quiet or the ticket is clearly finished."],
        ["/tdelete", "Director and above. Deletes the ticket outright. Not the normal path."],
      ]},
      { type: "p", text: "Closing archives a full transcript, including every attachment, to the Staff Panel before the channel is deleted. Transcripts survive the channel, the attachments, and the opener leaving the server, and are readable from the Ticket Transcripts page." },
      { type: "h3", text: "Managing a ticket" },
      { type: "reqs", items: ["Director and above"] },
      { type: "p", text: "/trename, /tadd, /tremove, /texclude and /ttranscript handle the edge cases: renaming a ticket, pulling somebody in or out, and fetching a transcript." },
      { type: "note", variant: "hard", title: "Staff-only information", body: "Internal notes, moderation history and anything from a Staff Complaint stay inside the staff-only channels they were written in. Do not paste them into a ticket the reported person can read, and do not discuss an open complaint with its subject." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "ban-appeals", group: "support", title: "Ban appeals",
    blocks: [
      { type: "p", text: "Appeals are handled here, in the main server, as a ticket type. There is no separate appeal server any more." },
      { type: "reqs", items: ["Admin tier and above", "and Support Staff"] },
      { type: "p", text: "Both are required. Being Admin+ alone does not qualify you, and holding Support Staff alone does not either." },
      { type: "h3", text: "How an appeal arrives" },
      { type: "steps", items: [
        "The player presses the button on the ban appeals channel and fills in a short form.",
        "The bot resolves their identity from the Discord account that submitted it. Nobody can appeal as somebody else.",
        "It resolves their Roblox account where it can and looks up the bans on record for them. An unknown Roblox ID does not block the appeal.",
        "The ticket opens with the submitted details and any related bans laid out for you.",
      ]},
      { type: "h3", text: "Handling one" },
      { type: "list", items: [
        "Read the ban record before you read the appeal. The record is the fact; the appeal is the argument.",
        "Appeals are reviewed by the team, not owned by the claimer. A second opinion on a ban is normal.",
        "Do not discuss an appeal outside the ticket.",
        "Repeat appeals for the same ban are limited by a re-appeal window. Point them at it rather than reopening.",
      ]},
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "strikes", group: "record", title: "Warnings and Strikes",
    blocks: [
      { type: "reqs", items: ["Trial Supervisor and above to issue"] },
      { type: "h3", text: "Warnings or strikes" },
      { type: "p", text: "Whoever issues the action decides whether an offense gets a **warning** or a **strike**. /warn issues a warning and /strike issues a strike, and the panel has a Warning or Strike choice on the same form. A serious offense can go straight to a strike, and a warning can still be given to somebody who already has strikes." },
      { type: "p", text: "Warnings and strikes are counted separately, up to three active of each. The confirmation shows which one it will be, for example Warning 2 or Strike 1, before it is issued." },
      { type: "h3", text: "How they expire" },
      { type: "note", title: "Each warning and strike expires on its own clock", body: "Warnings and strikes both last 14 days. A strike is active for **14 days from the day it was issued**, then it clears itself. A new strike does *not* reset the older ones. If you receive strike 1 on the 1st and strike 2 on the 10th, the first clears on the 15th and the second on the 24th, independently." },
      { type: "p", text: "Warnings and strikes are each held in three numbered slots and you are given the lowest free slot, not \"your count plus one\". If Strike 1 expired while Strike 2 is still active, your next strike is Strike 1 again." },
      { type: "h3", text: "Three active strikes" },
      { type: "p", text: "Reaching three *simultaneously active* strikes triggers a decision card sent to Senior Management and above. There are two outcomes and somebody has to choose one:" },
      { type: "defs", items: [
        ["Terminate", "Removed from the staff team."],
        ["Demote", "Dropped to a lower rank, chosen from the normal rank picker."],
      ]},
      { type: "p", text: "Nothing happens automatically at three strikes. A human decides. Either outcome clears your active warnings and strikes." },
      { type: "h3", text: "Getting one removed" },
      { type: "p", text: "/unstrike removes a warning or a strike early, at Senior Management and above. If you believe a warning or strike was issued in error, take it to management or Internal Affairs with your reasoning; do not argue it with the person who issued it in a public channel." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "loa", group: "record", title: "Leave of absence",
    blocks: [
      { type: "p", text: "An LOA is how you stay on the team while you are away. File one *before* you go quiet, not after somebody notices." },
      { type: "h3", text: "Filing one" },
      { type: "p", text: "Use /loa in Discord or **Manage LOA** on the dashboard. You give a reason, a start date and an end date. The request goes to management for a decision." },
      { type: "list", items: [
        "An LOA can be at most **4 weeks** (28 days), counted from the start date to the return date.",
        "After an LOA ends, you have to wait **14 days** before you can request another. If you came back early, the wait starts from the day you came back.",
      ]},
      { type: "h3", text: "Approval" },
      { type: "reqs", items: ["Senior Management and above"] },
      { type: "p", text: "Approved or denied from either Discord or the panel; both act on the same request. On approval you get the LOA role and your nickname prefix changes to match. The role is removed automatically when your LOA ends." },
      { type: "h3", text: "While you are on LOA" },
      { type: "list", items: [
        "You are exempt from activity checks.",
        "You are not expected to meet the weekly quota.",
        "You can still clock in if you want to; an LOA excuses you, it does not lock you out.",
      ]},
      { type: "h3", text: "Ending early or extending" },
      { type: "p", text: "Management can end an LOA early or extend it from the Management area, and /endloa does the same in Discord. Both are Management and above; there is no lower route to it. If your plans change, say so rather than letting it run." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "rank-changes", group: "record", title: "Promotions and demotions",
    blocks: [
      { type: "h3", text: "Two routes" },
      { type: "defs", items: [
        ["Request", "Trial Supervisor and above submit a promotion or demotion for approval. The request expires after 24 hours if nobody acts on it."],
        ["Instant", "Senior Management and above apply a rank change immediately, with no approval step."],
      ]},
      { type: "p", text: "Internal Affairs sits outside both routes. An IA rank that holds demotion applies it directly from the Internal Affairs page, with no approval step, and no IA rank promotes anybody at all. See Internal Affairs for which rank holds what." },
      { type: "h3", text: "What happens on a rank change" },
      { type: "list", items: [
        "Your rank roles and team role are replaced in a single operation, so you never end up holding two ranks.",
        "Your nickname prefix is updated.",
        "Your in-game permissions are re-evaluated immediately.",
        "Your Staff Panel session is invalidated, so an already-open tab cannot keep your old access.",
      ]},
      { type: "p", text: "Pinned roles (Support Staff, Staff Trainer, Application Reviewer) are kept through a rank change. They describe a job, not a level." },
      { type: "h3", text: "How promotions are decided" },
      { type: "p", text: "Through the weekly review. Standards rise with rank, and exceptional performance at the lower ranks can skip a rank. Do not ask for a promotion; the review is the mechanism." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "training", group: "record", title: "Training and Fast Pass",
    blocks: [
      { type: "h3", text: "Fast Pass" },
      { type: "p", text: "Fast Pass is the transfer route for people with real moderation experience elsewhere. They apply through a Fast Pass ticket with proof of their experience, and Supervisory or an IA Officer reviews it." },
      { type: "steps", items: [
        "**/fastpass** (Trial Supervisor and above) approves the applicant. They get the Awaiting Training role and nothing else: no staff roles, no trial clock.",
        "A Staff Trainer runs their training.",
        "**/passtraining** onboards them as a Junior Moderator and starts a **7 day trial** from that moment. **/failtraining** ends it instead.",
        "When the 7 days are up, a decision card goes out: confirm them or remove them, handled like any other promotion decision.",
      ]},
      { type: "p", text: "A trial ends early on its own if the person leaves the server, is terminated, or has their rank changed." },
      { type: "h3", text: "Trainers" },
      { type: "reqs", items: ["Staff Trainer"] },
      { type: "p", text: "Both /passtraining and /failtraining take up to three trainers, so a session run by more than one person is credited to all of them. Add notes; they are part of the record and they are what a review reads later. Internal Affairs cannot run either one." },
      { type: "p", text: "Staff Trainer is a pinned role, kept through promotions and demotions, and it carries Admin-tier panel access and :mod in game so a trainer can demonstrate the tools they teach." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "leaving", group: "record", title: "Leaving the team",
    blocks: [
      { type: "h3", text: "Resigning" },
      { type: "p", text: "You can resign yourself at any time from the **Resign** action on the dashboard. Processing somebody else's resignation is Director and above, in Discord with /resign or from the Management area." },
      { type: "h3", text: "Termination" },
      { type: "reqs", items: ["Senior Management and above"] },
      { type: "p", text: "/terminate removes somebody from the staff team with a reason. It is also the outcome of a third-strike decision, an approved activity check, and the automatic anti-abuse response." },
      { type: "h3", text: "What removal does" },
      { type: "list", items: [
        "Every staff role is stripped and the Former Staff role is applied.",
        "Any open shift is ended and in-game powers are revoked.",
        "Any Fast Pass trial in progress ends.",
        "The Staff Panel session is invalidated immediately, so an open tab loses access at once rather than lasting out its twelve hours.",
        "The removal is recorded with who did it and why.",
      ]},
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "internal-affairs", group: "oversight", title: "Internal Affairs",
    blocks: [
      { type: "p", text: "Internal Affairs investigates the staff team, which is why it sits outside it." },
      { type: "note", variant: "hard", title: "IA and the staff team are separate", body: "You cannot be a moderator and a member of Internal Affairs at the same time. Internal Affairs has to stay separate from the staff team for investigations to be impartial. Joining IA from a staff rank means leaving that rank behind, though not your in-game powers: the IA ranks carry their own." },
      { type: "h3", text: "What IA does" },
      { type: "list", items: [
        "Handle and review Staff Complaint tickets.",
        "Investigate complaints and reports of staff misconduct.",
        "Conduct fair and impartial investigations into staff members.",
        "Review evidence: reports, screenshots and recordings.",
        "Interview staff members and anyone else involved.",
        "Maintain confidentiality and handle sensitive information responsibly.",
        "Check that staff follow the rules, guidelines and expectations of the community.",
        "Report findings and recommendations to leadership.",
      ]},
      { type: "h3", text: "What each IA rank may do" },
      { type: "p", text: "Granted by rank, on a ladder of their own rather than by where IA sits in the staff hierarchy. They are cumulative within that ladder: each IA rank holds everything the IA rank beneath it holds. Nothing crosses in from the staff ranks either way." },
      { type: "table", head: ["Rank", "In game", "Warn", "Strike", "Suspend", "Demote", "Terminate", "Fast Pass"], rows: [
        ["Internal Affairs Overseer", "Administrator", "Yes", "Yes", "Yes", "Yes", "IA members only", "Yes"],
        ["Internal Affairs Director", "Administrator", "Yes", "Yes", "Yes", "Yes", "No", "Yes"],
        ["Internal Affairs Assistant Director", "Administrator", "Yes", "Yes", "Yes", "Yes", "No", "Yes"],
        ["Internal Affairs Management", "Administrator", "Yes", "Yes", "Yes", "Yes", "No", "Yes"],
        ["Internal Affairs Supervisor", "Administrator", "Yes", "Yes", "Yes", "Yes", "No", "Yes"],
        ["Internal Affairs Officer", "Administrator", "Yes", "Yes", "Yes", "No", "No", "Yes"],
        ["Internal Affairs", "Moderator", "Yes", "Yes", "No", "No", "No", "No"],
        ["Trial Internal Affairs", "Moderator", "Yes", "No", "No", "No", "No", "No"],
      ]},
      { type: "p", text: "Suspend from the **Suspend** card on the Internal Affairs page (Management has it on the Take Action tabs). It gives the **Suspended** role, and the staff member loses all access to the Staff Panel until the suspension is lifted from the same card. **Under Investigation** works the same way and is kept for special cases." },
      { type: "p", text: "The In game column is what the rank is eligible for, not what it holds at rest. In-game power is granted when you go on duty and taken away when you clock off, the same as for everybody else. The Fast Pass column is ticket access rather than a command: whether that rank can see, claim and handle a **Fast Pass** ticket. Staff Complaints are the whole tier's at every rank." },
      { type: "note", variant: "hard", title: "No approval step", body: "An IA member who holds a permission runs it **directly**. Nobody signs it off. The approval queue exists so somebody senior reviews a junior’s decision, and reaching a decision about the staff team without that is the point of Internal Affairs. A power you hold is a power you use, and every use is recorded against your name." },
      { type: "p", text: "The usual rule that you cannot act on somebody at or above your own rank does not apply to these. A tier that investigates the staff team cannot be blocked from acting on the senior half of it." },
      { type: "p", text: "**Internal Affairs never promotes.** Demotion is granted; promotion is not, at any IA rank." },

      { type: "h3", text: "What IA has" },
      { type: "list", items: [
        "The **Internal Affairs** page on the Staff Panel.",
        "**Staff Complaint** tickets at every IA rank, with Management and Directors.",
        "**Fast Pass** tickets from **IA Officer** upward only, shared with Supervisory. Internal Affairs and Trial Internal Affairs do not see them.",
        "No other type: not general support, not community tickets, not ban appeals.",
        "**Everything a handler does on those two types**: claiming, closing, and sending a close request with /tclosereq or the Request Close button. A close request asks the opener to confirm they are done before anything closes, and it is what you should use by default. The only ticket you cannot act on is one somebody else has claimed, which is the same rule for everybody below Director.",
        "Issuing warnings, strikes, suspensions and demotions, per the table above, including on staff who would otherwise outrank them. Only the IA Overseer terminates, and only members of Internal Affairs.",
        "**In-game moderation.** IA Officer and above are eligible for Administrator; Internal Affairs and Trial Internal Affairs for Moderator. Go on duty and it is granted; clock off and it is taken away.",
        "**Shifts.** Start, break and end one with /shift or from the Dashboard, the same as anybody else. Going on duty is what grants your in-game power, so it is the step that makes the rest of this usable.",
        "**The punishment log**, read and write. Search every entry, including those issued by a staff member under investigation, and create your own for what you do in game. Which types you may log follows your in-game level: Moderator logs warnings, kicks, BOLOs and notes, and Administrator (IA Officer and above) can also log bans.",
        "**Leave of absence**, with /loa or from the Dashboard, the same as anybody else. An LOA is how you tell the team you are away, and it excuses you from the quota. Yours goes to Management like everyone else's.",
      ]},
      { type: "h3", text: "What IA does not have" },
      { type: "list", items: [
        "**Reviewing ban BOLOs.** Accepting one issues the ban in game, so it goes to the ranks eligible for Administrator, the same rule that keeps Moderators out of it.",
        "**Running training.** /passtraining and /failtraining refuse IA. Training puts somebody onto the staff team, and IA oversees that team rather than staffing it.",
        "**Requesting staff coverage.** Request Staff does not appear on your dashboard and /callstaff refuses you. Calling the team out to cover the server is the staff team's, and IA oversees it rather than running it.",
        "**Promotion.** Demotion is granted at IA Supervisor and above; promotion is not, at any IA rank.",
      ]},
      { type: "note", title: "Your quota is 2 hours", body: "You work shifts and appear on the leaderboard, and you are on the weekly on-duty quota at **2 hours** rather than the staff figure of 4. Part of your time goes on investigations, which is why yours is lower. It appears on the Quotas tab against your own figure." },
      { type: "note", variant: "hard", title: "Log what you do in game", body: "Every moderation action you take in game gets a punishment log, the same as it would from anybody else. Your entries are part of the record the next investigation reads, including one about you." },
      { type: "h3", text: "Reporting a staff member" },
      { type: "p", text: "Open a **Staff Complaint** ticket. It is visible only to Internal Affairs, Management and Directors, and the person you are reporting cannot see it. Bring evidence: clips, screenshots, message links, timestamps." },
      { type: "p", text: "Do not report staff misconduct in a public channel, do not confront the person yourself, and do not discuss an open complaint with its subject." },
      { type: "h3", text: "Applying to Internal Affairs" },
      { type: "p", text: "Open an **Internal Affairs Application** ticket. You will be asked which IA rank you are applying for, any previous staff or moderation experience, why you want to join, why you would be a good fit, and how much time you can give each week. Experience is optional; the explanation is not." },
      { type: "p", text: "The eight IA ranks, lowest first, are Trial Internal Affairs, Internal Affairs, Internal Affairs Officer, Internal Affairs Supervisor, Internal Affairs Management, Internal Affairs Assistant Director, Internal Affairs Director and Internal Affairs Overseer. The application form offers the first four; the ranks above Supervisor are appointments rather than something you apply for." },
      { type: "list", items: [
        "Applications are read by **Management and Directors only**. Internal Affairs cannot see applications to their own team.",
        "Current staff can apply. Your rank is shown to the reviewers automatically, and being accepted means leaving the staff team.",
        "A serving IA member applying for a higher IA rank keeps their place; the exclusivity rule is about the staff ladder, not about IA itself.",
      ]},
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "management", group: "oversight", title: "Management",
    blocks: [
      { type: "p", text: "Management runs the day to day. On top of everything below their tier, Management and above hold:" },
      { type: "list", items: [
        "**Management**: strikes, LOAs, promotions and demotions, terminations, resignations, quotas, automod offences, in-game announcements.",
        "**Account Verification**: resolving verification problems.",
        "**In-Game Permissions**: checking why somebody's powers are not applying, and revoking everyone's at once if needed.",
        "**Run Command** on the dashboard.",
        "Sessions: /startup and /shutdown.",
        "Activity checks, and approving the strikes that come out of them.",
      ]},
      { type: "h3", text: "Standing responsibilities" },
      { type: "list", items: [
        "Keep coverage adequate. Ask staff to stay on or come back when the server needs it.",
        "Act on flagged shifts and off-duty command alerts rather than letting them stack up.",
        "Run the weekly review and act on it, in both directions.",
        "Answer escalations promptly. Staff are told to ask rather than guess, which only works if asking gets an answer.",
        "Respond to anti-abuse and Discord security alerts immediately. Those are the ones that cannot wait.",
      ]},
      { type: "h3", text: "Directors" },
      { type: "p", text: "Directors additionally see extra tabs inside Management (hub content, alternative verification grants, panel broadcasts, the full audit log), process resignations, and delete tickets. Directors approve the strike list that comes out of an activity check." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "safeguards", group: "oversight", title: "Automatic safeguards",
    blocks: [
      { type: "p", text: "Two systems watch for a compromised or abusive staff account. You should know they exist, what sets them off, and that neither is something to test." },
      { type: "h3", text: "Anti-mod-abuse (in game)" },
      { type: "p", text: "Watches for dangerous bulk-target commands: :kick all, :bring others, a long explicit player list. Once confirmed, it revokes in-game powers, game-bans, terminates on Discord, strips roles and logs everything." },
      { type: "note", variant: "hard", title: "This will fire on an accident", body: "It does not know whether you meant it. It deliberately does *not* ban you from Discord, so management can reach you and review what happened, but everything else is automatic. Do not run a bulk-target command unless you are certain." },
      { type: "h3", text: "Discord moderation security" },
      { type: "p", text: "Watches Discord's own audit log for bursts of bans, kicks, timeouts, role changes, channel deletions and permission changes. A burst raises a flag at one of three severities and alerts management." },
      { type: "p", text: "Thresholds are set so ordinary moderation never trips them: a handful of normal bans or kicks is not a burst. It never automatically kicks or bans the moderator it flagged. /modsecurity restore (Management Team and above) reverses an automatic response." },
      { type: "h3", text: "The audit log" },
      { type: "p", text: "Staff actions are recorded: rank changes, strikes, terminations, LOA decisions, ticket actions, commands run, permission grants and revocations, verification changes. Assume everything you do as staff is attributable to you, because it is." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "conduct", group: "oversight", title: "Conduct and accountability",
    blocks: [
      { type: "h3", text: "Do" },
      { type: "list", items: [
        "Stay professional and calm, in every situation and every channel.",
        "Explain punishments clearly before issuing them.",
        "Use full commands and full usernames, every time.",
        "Ask when you are unsure. It is always the right call.",
        "Treat every player the same regardless of who they are.",
        "Log and document everything significant.",
        "Report staff misconduct through a Staff Complaint ticket.",
      ]},
      { type: "h3", text: "Do not" },
      { type: "list", items: [
        "Abuse staff commands or powers.",
        "Show favouritism toward friends or particular players.",
        "Handle situations involving your friends if it can be avoided.",
        "Act outside your authority instead of escalating.",
        "Go AFK on duty. Take a break or clock off.",
        "Moderate off duty. Clock in first.",
        "Engage in drama, arguments or toxicity anywhere.",
        "Discuss internal staff matters outside staff channels.",
      ]},
      { type: "h3", text: "Accountability" },
      { type: "p", text: "Staff are held to a higher standard than players, not a lower one. Your actions are logged, your shifts are tracked, and your rank is reviewed weekly. Being staff is not protection from consequences; it is the reason there are more of them." },
      { type: "p", text: "If you disagree with something in this handbook or with a decision made about you, raise it with management or Internal Affairs directly. Do not argue it in public channels." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "panel", group: "reference", title: "The Staff Panel",
    blocks: [
      { type: "p", text: "Sign in with Discord. You are asked to confirm your linked Roblox account the first time; that confirmation is checked on every request afterwards, not just at sign-in." },
      { type: "note", title: "How access works", body: "Each rank sees everything the ranks below it see. Management sees the Supervisory section, Directors see that and Management's, and so on up the ladder. **Internal Affairs is the exception**: it sits beside the ladder rather than on it. IA members see their own page, the Dashboard and Ticket Transcripts, and nothing else. Nobody outside IA sees the Internal Affairs page, including Directors, who lose nothing by it because striking, demoting and terminating are all in Management." },
      { type: "table", head: ["Page", "Who sees it", "What it holds"], rows: [
        ["**Dashboard**", "Everyone", "Shift controls, who is on duty, live player list, Create New Log, punishment logs, player lookup, LOA, leaderboard, shift history, resign. Run Command and Request Staff appear for those who have them. Internal Affairs sees no shift controls, no Create New Log and no Request Staff; the punishment log itself is read-only for them."],
        ["**Supervisory**", "Supervisory, Management, Directors. Not IA", "Review ban BOLOs, and lift an active kick rejoin cooldown"],
        ["**Internal Affairs**", "Internal Affairs only", "Issue a strike, demote, terminate. Only the ones your IA rank holds are shown, and promotion is not among them at any rank"],
        ["**Management**", "Management, Directors", "Pending rank changes and LOAs, issue strikes, promote and demote, terminate, resignations, automod offences, quotas, in-game announcements, account verification. Directors also see hubs, panel broadcasts, alternative verification and the audit log"],
        ["**Account Verification**", "Management and above", "Resolving verification problems. Now a tab inside Management"],
        ["**In-Game Permissions**", "Management and above", "Status, per-person checks, revoke everyone. Not in the sidebar; reach it at /permissions"],
        ["**Ticket Transcripts**", "Support Staff; IA and above see Staff Complaints", "Archived transcripts with attachments"],
        ["**Handbook**", "Everyone", "This document, at /staff-handbook. Deliberately not in the sidebar; reach it by the link."],
        ["**Changelog**", "Everyone", "What changed and when. Not in the sidebar; reach it at /changelog"],
      ]},
      { type: "p", text: "Panel and Discord act on the same records. A strike issued in Discord appears on the panel instantly and the reverse is also true; there is no syncing and no second copy." },
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "command-reference", group: "reference", title: "Command reference",
    blocks: [
      { type: "p", text: "Discord slash commands relevant to staff work." },
      { type: "table", head: ["Command", "Minimum rank", "What it does"], rows: [
        { tier: "Duty" },
        ["/shift start stop leaderboard", "Staff Team, not IA", "Manage your own shift"],
        ["/callstaff", "Trial Supervisor, not IA", "Ask staff to get on duty. 10 min global cooldown"],
        ["/startup", "Senior Management", "Start a session"],
        ["/shutdown", "Senior Management", "End a session. 5 min personal cooldown"],
        ["/players /population /status", "Staff Team", "Live server information"],
        { tier: "Moderation" },
        ["/bolo", "Can use :ban (Administration and above)", "Review the ban BOLO queue"],
        ["/rplog", "Staff Team", "Log an RP permission"],
        ["/ingameperms status check revokeall", "Senior Management", "Inspect and control in-game permissions"],
        ["/modsecurity restore", "Management Team", "Reverse an automatic security response"],
        { tier: "Staff record" },
        ["/warn", "Trial Supervisor", "Issue a warning"],
        ["/strike", "Trial Supervisor", "Issue a strike"],
        ["/unstrike", "Senior Management", "Remove a warning or strike early"],
        ["/loa", "Staff Team and Internal Affairs", "File a leave of absence"],
        ["/endloa", "Management", "End somebody's LOA early"],
        ["/promote /demote", "Trial Supervisor to request, Senior Management to apply", "Change somebody's rank"],
        ["/terminate", "Senior Management (IA Overseer for IA members)", "Remove somebody from staff"],
        ["/resign", "Director", "Process somebody's resignation"],
        ["/activitycheck start", "Senior Management", "Post an activity check"],
        { tier: "Training" },
        ["/fastpass", "Trial Supervisor, or IA Officer", "Approve a Fast Pass applicant"],
        ["/passtraining", "Staff Trainer, not IA", "Pass a trainee and start their trial"],
        ["/failtraining", "Staff Trainer, not IA", "Fail a trainee"],
        { tier: "Tickets" },
        ["/tclosereq", "Ticket handler", "Ask the opener to confirm it is resolved"],
        ["/tclose", "Ticket handler", "Close the ticket"],
        ["/tdelete /trename /tadd /tremove /texclude /ttranscript", "Director", "Ticket management"],
        { tier: "Utility" },
        ["/myid", "Anyone", "Your Discord ID"],
        ["/fixnick", "Junior Supervisor", "Re-apply somebody's nickname"],
        ["/feedback", "Anyone", "Rate a staff member who helped you"],
        ["/suggest", "Configured roles", "Post a suggestion"],
        ["/mysuggestion", "Anyone", "Jump back to your latest suggestion, its votes and its discussion"],
        ["/ping", "Anyone", "Your recent mentions from the last 30 days, with a link to each message"],
        ["/latency", "Anyone", "Check the bot's response time"],
        ["/say", "Trial Supervisor", "Send a message as the bot"],
        ["/poll create close", "Senior Management", "Run a poll"],
        ["/giveaway create", "Trial Supervisor", "Run a giveaway"],
        ["/reroll", "Trial Supervisor", "Draw again on an ended giveaway: every winner, or just one with the user option"],
        ["/playtime", "Staff Team; reset is Senior Management", "Department playtime"],
      ]},
    ],
  },

  // ------------------------------------------------------------------
  {
    id: "numbers", group: "reference", title: "Numbers at a glance",
    blocks: [
      { type: "table", head: ["Thing", "Value"], rows: [
        ["Weekly on-duty quota", "4 hours per calendar week, 2 hours for Internal Affairs"],
        ["Warning and strike duration", "14 days, each one independently"],
        ["Active warnings at once", "3"],
        ["Strikes before a decision", "3 active at once"],
        ["Fast Pass trial", "7 days from passing training"],
        ["Rank change request expiry", "24 hours"],
        ["Confirmation prompt timeout", "10 minutes"],
        ["Staff RP threshold", "20 players"],
        ["Staff per mod call", "2 to 3 maximum"],
        ["/callstaff cooldown", "10 minutes, shared by everyone"],
        ["/shutdown cooldown", "5 minutes, per person"],
        ["Panel session length", "12 hours, revoked instantly on a rank change"],
        ["Announcement edits reaching Discord", "About 15 seconds"],
      ]},
    ],
  },
];

