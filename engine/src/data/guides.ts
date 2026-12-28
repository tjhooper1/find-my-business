import type { BusinessGuide } from "../types";

// Business page write-ups, keyed by business id. Drafted, then reviewed and
// edited by hand before publishing. Keep claims general enough to hold
// everywhere: rules, prices and requirements vary by location.

export const GUIDES: Record<string, BusinessGuide> = {
  "coffee-cart": {
    overview: [
      "A coffee cart is a small espresso setup on wheels, or a tent and a table, that you take to where people already are: farmers markets, office lobbies, weddings, school events and corporate parties. Most carts earn money two ways: selling drinks by the cup at public spots, and booking private events where the host pays a flat fee or a drinks package.",
      "The coffee is the easy part. The real job is logistics: permits, water, power, setting up and breaking down, and keeping the line moving when 40 people show up at once.",
    ],
    typicalWeek: [
      "Two or three early-morning shifts at markets or regular office spots",
      "A weekend wedding or private event, booked weeks ahead",
      "Restocking milk, cups and beans, plus a trip to your commissary kitchen to clean and refill",
      "Answering event inquiries and sending quotes",
      "Looking after the espresso machine and grinder, which don't love being moved around",
    ],
    firstCustomers: [
      "Call your local health department before you buy anything. Ask what a mobile food unit needs where you live: many places require a permit, an approved commissary kitchen, and specific sinks and water tanks on the cart.",
      "Start with the cheapest legal setup, using rented or used gear. A season at one farmers market will teach you more than a business plan.",
      "Apply to markets and community events early. Good spots fill up months ahead.",
      "Offer a discounted first booking to an office manager or event planner you know, and ask for photos and a review afterwards.",
      "Post photos from every event. Private bookings are where the money is, and they mostly come from people who saw you at someone else's event.",
    ],
    pricing:
      "Drinks at public spots are priced per cup, usually close to local coffee shop prices. Private events are typically a flat fee for a set number of hours, or a prepaid number of drinks with a minimum. Events usually pay much better per hour than markets, so many carts fill weekends with bookings and use markets to get seen.",
    mistakes: [
      "Buying an expensive custom cart before confirming what the health department will approve",
      "Underestimating power and water: many commercial espresso machines need more power than a standard outlet or a small generator can supply",
      "Pricing events by hours of service and forgetting setup, travel and cleanup time",
      "Depending only on outdoor markets, which disappear in bad weather",
    ],
    skipIf: [
      "You're not a morning person, or you don't want to work most weekends",
      "Lifting heavy equipment and standing for hours isn't realistic for you",
      "Permits, inspections and rules that change from city to city would wear you down",
    ],
  },

  "ux-designer": {
    overview: [
      "A UX consultant helps companies figure out where people get stuck in their app or website, and then fixes it. The work splits into research (interviewing users, watching them try tasks, reading analytics) and design (wireframes, prototypes and finished screens).",
      "Most independent UX consultants work with startups and small software companies that can't justify a full-time designer, or with agencies that need extra help. Your strongest selling point isn't pretty screens. It's being able to say \"here's where you're losing customers, and why.\"",
    ],
    typicalWeek: [
      "Two or three user interviews or usability tests, usually over video",
      "Turning notes into a short findings report with clear priorities",
      "Wireframing or prototyping in a tool like Figma",
      "A review call to walk the client through your recommendations",
      "Work on your portfolio and outreach, especially early on",
    ],
    firstCustomers: [
      "Build two or three case studies, even unpaid ones: redesign a flow for a local nonprofit or a friend's product, and document the problem, your process and the result.",
      "Write your portfolio around process and outcomes, not just final screens. Clients hire you for how you think.",
      "Offer a fixed-price UX audit: you review one key flow, test it with a handful of users and hand over a prioritized list of fixes. It's an easy first yes.",
      "Reach out to early-stage founders and small agencies. LinkedIn and startup communities tend to work better for this than general freelance marketplaces.",
      "Use every audit to pitch the design work that follows from it.",
    ],
    pricing:
      "Beginners often start with fixed-price audits or small projects. Experienced consultants charge by the project or by the day, and some sell monthly retainers to startups that need ongoing design. Charging by the project, not the hour, means you benefit when you get faster.",
    mistakes: [
      "Skipping research and jumping straight to visuals",
      "Delivering a long report nobody reads instead of a short, prioritized list",
      "Agreeing to design a whole app before you can scope it properly",
      "Guessing about users instead of asking for analytics or real people to talk to",
    ],
    skipIf: [
      "You mainly want to make beautiful things. UX is about tradeoffs, constraints and other people's goals",
      "Defending your recommendations to skeptical founders sounds exhausting",
      "You don't enjoy talking to strangers about how they use things",
    ],
  },

  "yoga-instructor": {
    overview: [
      "Most yoga and Pilates instructors start by teaching classes at studios and gyms, then build a business on top of that: private sessions, corporate classes, workshops, retreats and online classes. Studio classes give you practice and a following. The extras are where your income grows.",
      "It's a people business as much as a movement one. Students come back for the teacher, so how you make people feel matters as much as your sequencing.",
    ],
    typicalWeek: [
      "Six to twelve group classes across one or more studios or gyms",
      "A few private clients, at their homes, a studio or online",
      "Planning sequences and playlists",
      "Posting on social media and emailing students about upcoming classes",
      "Your own practice, which is easy to lose when teaching gets busy",
    ],
    firstCustomers: [
      "Complete a recognized teacher training. For yoga, many studios look for a 200-hour training registered with Yoga Alliance. Pilates studios often ask for a comprehensive mat or reformer certification.",
      "Audition at studios and gyms, and offer to sub classes. Subbing is how most new teachers get noticed.",
      "Collect students' emails from day one, so they can follow you and not just the studio.",
      "Offer private sessions to regulars who stay after class with questions.",
      "Pitch a weekly class to local offices, schools or senior centers.",
      "Get liability insurance before you teach anywhere outside a studio.",
    ],
    pricing:
      "Studios usually pay per class, sometimes with a bonus per student. Private sessions, corporate classes and workshops pay much more per hour, which is why experienced teachers move toward them. Retreats and online memberships can add up, but you need an audience to fill them.",
    mistakes: [
      "Relying entirely on studio pay, which rarely rises much",
      "Teaching so many classes that your body burns out",
      "Letting the studio own your relationship with your students",
      "Treating social media as optional. It's how many students choose a teacher now",
    ],
    skipIf: [
      "You need steady income soon. Filling a schedule takes time",
      "Early mornings, evenings and weekends don't work for you. That's when people take class",
      "Standing in front of a room every day sounds draining",
    ],
  },

  "social-media-manager": {
    overview: [
      "A social media manager runs a business's accounts: planning posts, creating or collecting photos and videos, writing captions, replying to comments and reporting on what worked. Most freelancers serve local businesses like restaurants, salons, gyms and real estate agents, who know they should post but never find the time.",
      "The job mixes creative work with steady routine. Clients care less about follower counts than about whether posting brings in customers, so the managers who last connect their work to bookings, calls and sales.",
    ],
    typicalWeek: [
      "Planning next week's content calendar for each client",
      "Shooting photos and short videos on-site, or editing what clients send you",
      "Writing captions and scheduling posts",
      "Checking in every day to reply to comments and messages",
      "A short monthly report: what you posted, what performed and what's next",
    ],
    firstCustomers: [
      "Pick a niche you understand, like restaurants or fitness studios. It makes both your pitch and your content sharper.",
      "Run your own account, or a friend's business account, for a month as a live portfolio.",
      "Message or walk into local businesses whose accounts have gone quiet, with two or three specific ideas for them.",
      "Offer a simple starter package with a set number of posts per week and a clear price.",
      "Ask happy clients for referrals. Local business owners talk to each other.",
    ],
    pricing:
      "Almost always a monthly retainer, priced by the number of platforms, posts per week and whether you create the content or only schedule it. Content shoots, video editing and running ads are usually add-ons.",
    mistakes: [
      "Saying yes to every platform instead of doing two well",
      "Vague scope and unlimited revisions. Write down exactly what's included",
      "Reporting likes instead of results the client cares about",
      "Charging so little that you need too many clients to make a living",
    ],
    skipIf: [
      "You don't want to be online every day, including some weekends",
      "Chasing clients for photos and approvals would frustrate you",
      "Constant platform changes sound exhausting rather than interesting",
    ],
  },

  "cooking-classes": {
    overview: [
      "A cooking class business teaches people to make something they're excited about: fresh pasta, dumplings, sourdough, knife skills or a regional cuisine. Classes happen in rented commercial kitchens, at hosts' homes, in community spaces or online, and they're often bought as gifts, date nights and team-building events.",
      "You're running an experience as much as a lesson. People pay for a fun evening and the confidence to cook the dish again at home, so warmth and pacing matter as much as the recipes.",
    ],
    typicalWeek: [
      "Two to four classes, mostly evenings and weekends",
      "Shopping for ingredients and prepping before each class",
      "Testing recipes until they work for beginners in a fixed amount of time",
      "Answering inquiries from companies and private groups",
      "Cleanup, which takes longer than you'd expect",
    ],
    firstCustomers: [
      "Check your local rules first. Depending on where you teach, you may need a food handler's certificate, a permit, insurance or a licensed kitchen.",
      "Run a few low-priced classes for friends of friends, and collect photos and testimonials.",
      "List your classes on local event sites and experience marketplaces.",
      "Partner with a kitchen store, winery, brewery or community center that has space and an audience.",
      "Pitch team-building classes to local companies. One private group can fill a whole class.",
    ],
    pricing:
      "Public classes are priced per person, with a cap on class size. Private and corporate events are usually a flat fee, or a per-person price with a minimum headcount. Ingredients and kitchen rental come out of every class, so track them carefully.",
    mistakes: [
      "Choosing recipes too ambitious for beginners to finish in two hours",
      "Leaving kitchen rental, ingredients and prep time out of your price",
      "Not asking about allergies and dietary needs before class",
      "Relying only on public classes, when private events fill faster",
    ],
    skipIf: [
      "Hosting a room full of strangers sounds stressful rather than fun",
      "You don't want to work evenings and weekends",
      "You love cooking, but not explaining what you're doing while you do it",
    ],
  },

  "paid-ads-specialist": {
    overview: [
      "A paid ads specialist sets up and manages ad campaigns on Google, Meta (Facebook and Instagram), TikTok and similar platforms. You choose who to target, write and test ads, set budgets and keep adjusting until each dollar spent brings back more than a dollar.",
      "It's numbers-heavy work. Clients judge you on cost per lead or return on ad spend, and results swing with seasons, platform changes and the client's own website. Explaining that clearly is half the job.",
    ],
    typicalWeek: [
      "Daily checks on each account for overspending or broken ads",
      "Testing new ads and audiences",
      "Adjusting bids and budgets based on what's converting",
      "Making sure conversion tracking still works",
      "Weekly or monthly reports and calls with clients",
    ],
    firstCustomers: [
      "Learn one platform properly first. Google and Meta both offer free training and certifications.",
      "Run a small campaign with your own money, for a side project or a friend's business, so you have real numbers to show.",
      "Focus on one type of client, like local service businesses or online stores, so you learn what works for them.",
      "Offer a free audit of a business's current campaigns, and show them where money is being wasted.",
      "Partner with web designers and agencies whose clients keep asking about ads.",
    ],
    pricing:
      "Common models are a flat monthly fee, a percentage of ad spend, or a percentage with a monthly minimum. Setup is often billed separately. The ad budget itself is usually paid by the client straight to the platform.",
    mistakes: [
      "Launching campaigns before tracking is set up correctly",
      "Promising specific results when you don't control the product, price or website",
      "Taking clients whose budgets are too small to test anything",
      "Changing too many things at once, so you can't tell what worked",
    ],
    skipIf: [
      "Spreadsheets and dashboards bore you",
      "Being responsible for someone else's money would keep you up at night",
      "You want work that stays the same. These platforms change constantly",
    ],
  },

  reseller: {
    overview: [
      "Resellers buy items for less than they're worth, at thrift stores, garage sales, estate sales, clearance racks and auctions, and sell them online on sites like eBay, Poshmark, Mercari and Facebook Marketplace. Many specialize in one area: vintage clothing, sneakers, tools, electronics, toys or books.",
      "Your profit is made when you buy, not when you sell. Knowing what sells and for how much is the real skill, and it grows with every item you look up.",
    ],
    typicalWeek: [
      "A few sourcing trips to thrift stores, garage sales or estate sales",
      "Cleaning, measuring and photographing items",
      "Writing listings and pricing them against recent sold prices",
      "Packing orders, shipping them and answering buyer messages",
      "Reviewing what hasn't sold and lowering prices or bundling it",
    ],
    firstCustomers: [
      "Start by selling things you already own. You'll learn the platforms with no risk.",
      "Before buying anything, look up sold listings (not asking prices) on your phone, right there in the store.",
      "Pick one or two categories you know or enjoy, and learn them deeply.",
      "Set a small sourcing budget, and at first only reinvest your profits.",
      "Set up a simple, consistent photo spot. Good photos sell faster.",
    ],
    pricing:
      "Each item is priced from recent sold prices for the same thing. Platform fees, shipping supplies and the items that never sell all come out of your margin, so many resellers only buy at a small fraction of the expected sale price.",
    mistakes: [
      "Buying based on asking prices instead of sold prices",
      "Letting unlisted inventory pile up. It's money sitting in boxes",
      "Forgetting fees and shipping when you set prices",
      "Not recording what you paid for each item, which makes taxes a mess",
    ],
    skipIf: [
      "You don't have room for inventory and a packing area",
      "Listing and shipping the same way every day sounds tedious",
      "Income that changes from week to week would stress you out",
    ],
  },

  copywriter: {
    overview: [
      "Conversion copywriters write words whose job is to get someone to act: sales pages, landing pages, ads, product descriptions and email sequences. It differs from general writing because every piece has a measurable goal, like sign-ups or purchases.",
      "Good copy starts with research, not writing. Strong copywriters spend a lot of time reading customer reviews, interviewing customers and studying competitors, then write using the customers' own words.",
    ],
    typicalWeek: [
      "Research for a new project: customer reviews, surveys and interviews",
      "Drafting a sales page or an email sequence",
      "Revising based on client feedback",
      "Checking results from earlier work, like open and conversion rates",
      "Outreach and pitching, especially in your first year",
    ],
    firstCustomers: [
      "Write sample pieces for real products you admire, clearly labeled as samples, to build a portfolio.",
      "Pick a niche, like software companies, coaches or online stores. Specialists get hired faster and paid more.",
      "Offer to rewrite one email or landing page for a small business in exchange for a testimonial.",
      "Look for businesses sending ads to weak landing pages. They're already spending money and losing it.",
      "Partner with designers and marketing agencies that need copy for their clients.",
    ],
    pricing:
      "Most copywriters charge per project, such as a sales page or a five-email sequence, rather than per word or per hour. Experienced copywriters sometimes add a monthly retainer for ongoing work, or a bonus tied to results.",
    mistakes: [
      "Skipping research and writing clever copy that doesn't sell",
      "Charging per word, which punishes you for being concise",
      "Taking projects with no clear goal or way to measure success",
      "Not keeping track of results. Numbers are your best sales pitch",
    ],
    skipIf: [
      "You'd rather write to express yourself than to hit someone else's goals",
      "Having your work edited and measured would frustrate you",
      "You don't want to learn the persuasion and marketing side of writing",
    ],
  },

  "language-teacher": {
    overview: [
      "Online language teachers give one-on-one or small-group lessons over video to learners around the world. Many start on tutoring marketplaces that bring students to them, then move regulars to their own booking system and add group classes or courses.",
      "Students learn for different reasons: travel, work, exams, family or moving abroad. Teachers who focus on one goal, like business English or exam prep, tend to fill their schedules faster and charge more.",
    ],
    typicalWeek: [
      "Ten to twenty lessons spread across time zones, often early or late in the day",
      "Planning lessons and materials for each student's level",
      "Messaging students and handling reschedules",
      "Keeping your marketplace profile and intro video up to date",
      "Building a library of lessons you can reuse",
    ],
    firstCustomers: [
      "Create a profile on one or two tutoring marketplaces, with a friendly, clear intro video.",
      "Choose a focus, like conversation practice for beginners or interview prep in English.",
      "Offer a short trial lesson, and be clear about what students get from regular lessons.",
      "Ask happy students for reviews right away. Reviews drive marketplace bookings.",
      "Once you have regulars, consider moving them to direct booking where the platform's rules allow it.",
    ],
    pricing:
      "Usually per lesson, with discounted packages for buying several at once. Marketplaces take a commission, so students who book you directly are worth more. Specialized lessons, like exam prep or business language, usually command higher rates than general conversation.",
    mistakes: [
      "Competing on price alone on the marketplaces",
      "Having no cancellation policy",
      "Trying to teach everyone everything instead of picking a niche",
      "Booking lessons so tightly back-to-back that quality drops",
    ],
    skipIf: [
      "Hours of talking on video sound draining",
      "Odd hours to match students' time zones won't work for you",
      "Explaining the same grammar point for the tenth time would bore you",
    ],
  },

  "personal-trainer": {
    overview: [
      "Personal trainers design workouts and coach clients through them, in a gym, a park, a client's home or online. Most start inside a gym, where clients are easier to find, then go independent once they have a following. Many add online coaching for clients they don't see in person.",
      "The workouts are the easy part. What keeps clients coming back is accountability, encouragement and helping them stick with it when motivation fades. Trainers who are good at that rarely struggle to find clients.",
    ],
    typicalWeek: [
      "Fifteen to twenty-five sessions, clustered in early mornings and evenings",
      "Writing programs and tracking each client's progress",
      "Check-in messages with online clients and between sessions",
      "Posting content and following up with leads",
      "Your own training and continuing education",
    ],
    firstCustomers: [
      "Get a well-recognized certification. Gyms and insurers commonly look for one from organizations like NASM, ACE, ACSM or NSCA, plus CPR/AED.",
      "Get liability insurance before training anyone outside a gym.",
      "Start at a gym, or offer free assessments to friends and coworkers, to build experience and testimonials.",
      "Pick a focus, like strength for beginners, new parents or older adults.",
      "Share client wins (with permission) and practical tips online. It builds trust before people ever contact you.",
    ],
    pricing:
      "Per session, with discounted packages or monthly plans for a set number of sessions. Small-group training lets you earn more per hour while each person pays less. Online coaching is usually a monthly fee.",
    mistakes: [
      "Selling single sessions instead of packages, which makes income unpredictable",
      "Having no cancellation policy",
      "Working outside your training, like rehab after an injury, instead of referring clients on",
      "Packing your schedule so tightly that you burn out",
    ],
    skipIf: [
      "You need a regular nine-to-five schedule",
      "Being on your feet and active all day isn't realistic for you",
      "Motivating other people sounds draining",
    ],
  },

  "test-prep-coach": {
    overview: [
      "Test prep coaches help people raise their score on one specific exam: the SAT or ACT for high schoolers, the GRE for grad school applicants, or a licensing exam for people entering a profession. You find out where a student is losing points, teach the content and strategy to fix it, and keep them practicing until test day.",
      "It differs from general tutoring because there's a deadline and a number at the end. That makes your value easy to see, but it also means nervous students, hopeful parents and busy seasons that follow the test calendar.",
    ],
    typicalWeek: [
      "Eight to fifteen sessions, mostly after school, in the evening and on weekends",
      "Reviewing practice tests to find patterns in what each student gets wrong",
      "Choosing homework and following up on whether it got done",
      "Short progress updates to parents, if you teach teens",
      "Keeping up with changes to the test's format and timing",
    ],
    firstCustomers: [
      "Pick one exam and take full, timed official practice tests until you know it cold. A strong score of your own helps you get hired, but being able to explain your reasoning matters more.",
      "Build your lessons around official practice material from the test maker. Some of it is free, and it's closer to the real thing than imitations.",
      "Coach two or three students at a low rate in exchange for honest reviews. Record their starting and final practice scores, with permission.",
      "Introduce yourself to school counselors, parent groups and homeschool networks. For licensing exams, try training programs and professional associations.",
      "Offer a paid diagnostic: a practice test, a review of the results and a study plan. It's useful by itself and leads naturally into regular sessions.",
    ],
    pricing:
      "Usually by the hour or as a package that runs up to a test date. Packages work well because improvement takes weeks, not one session. Small groups cost each student less while earning you more per hour. Less common exams often support higher rates, since fewer people can teach them.",
    mistakes: [
      "Guaranteeing a score increase. You don't control how much a student practices",
      "Teaching from outdated materials after a test has changed",
      "Explaining content for the whole hour instead of watching the student work",
      "Not planning for the quiet months between test dates",
    ],
    skipIf: [
      "You need your evenings and weekends free during the school year",
      "Stressed teens or anxious parents would wear you out",
      "Going over the same question types again and again sounds dull",
    ],
  },

  "music-teacher": {
    overview: [
      "Private music teachers give weekly lessons on an instrument or in voice, at home, in students' homes, at a music shop or studio, or online. Many students are kids whose parents pay by the month, but adult beginners are worth welcoming too: they chose to be there.",
      "You don't need to be a concert-level performer. You need solid fundamentals, patience and a knack for keeping people motivated through the stretch when they don't sound good yet. Students who enjoy lessons can stay for years, which makes this steadier than most freelance work.",
    ],
    typicalWeek: [
      "Ten to twenty-five lessons, mostly on weekday afternoons and evenings",
      "Choosing pieces and exercises that suit each student",
      "Messaging parents about practice, scheduling and progress",
      "Invoicing, and juggling reschedules",
      "Preparing for a recital or student showcase once or twice a year",
    ],
    firstCustomers: [
      "Decide who you teach best, such as young beginners, teens in school band or adults starting from zero, and say so everywhere you advertise.",
      "Tell everyone you know and post in neighborhood and parent groups. Most early students come from people nearby.",
      "Introduce yourself to school band, choir and orchestra directors, who are often asked to recommend private teachers.",
      "Ask local music shops whether they rent lesson rooms or keep a list of teachers.",
      "Offer a short trial lesson, and finish it by describing what the first three months would look like.",
      "If you teach children, expect some families or studios to ask for a background check, and consider having parents nearby during lessons.",
    ],
    pricing:
      "Lessons are usually sold in 30-, 45- or 60-minute slots. Many teachers charge a flat monthly tuition for a weekly time rather than billing lesson by lesson, which steadies income and cuts down on cancellations. If you travel to students, build the travel time into your rate.",
    mistakes: [
      "Charging lesson by lesson with no cancellation policy",
      "Teaching every student from the same book at the same speed",
      "Skipping music the student actually likes",
      "Filling your afternoons with drives across town between lessons",
    ],
    skipIf: [
      "Late afternoons and evenings are off-limits. That's when students are free",
      "Hearing the same beginner mistakes every day would grate on you",
      "You'd really rather be performing, and teaching would feel like settling",
    ],
  },

  "podcast-producer": {
    overview: [
      "Podcast producers handle everything between a host hitting record and an episode going live: editing out the rambling, cleaning up the sound, adding music, writing show notes and publishing on schedule. Some also help plan episodes, book guests and cut short clips for social media.",
      "Most clients aren't famous podcasters. They're consultants, coaches, companies and nonprofits who use a show to build trust with their audience and don't have time to edit it. They're paying for a show that sounds good and comes out on time, every time.",
    ],
    typicalWeek: [
      "Editing two to six episodes, depending on length and complexity",
      "Cleaning up audio recorded in less-than-ideal rooms",
      "Writing titles, descriptions and show notes",
      "Cutting short video or audio clips for social media",
      "Chasing late recordings and approvals so episodes ship on schedule",
    ],
    firstCustomers: [
      "Learn one audio editor well. Several good ones are free or inexpensive, so you can start without studio gear.",
      "Make samples: produce a short show of your own, or edit a friend's, and save before-and-after clips.",
      "Look for shows with good conversations and rough sound, or ones that have stopped publishing regularly. Send the host one specific, friendly suggestion.",
      "Offer a launch package for new shows: format, cover art, intro, first three episodes and setup on the major podcast apps.",
      "Ask clients to introduce you to their guests. Many guests have a show of their own, or want one.",
    ],
    pricing:
      "Usually a flat rate per episode or a monthly retainer for a set number of episodes. Spell out the maximum recording length, how many rounds of changes are included and whether clips and show notes cost extra. Launch packages are typically a one-time project fee.",
    mistakes: [
      "Charging a flat rate with no limit on recording length",
      "Trying to rescue terrible audio instead of helping the host record better",
      "Editing so heavily that people stop sounding like themselves",
      "Using music without checking that the license covers podcasts",
      "Keeping only one copy of a client's recordings",
    ],
    skipIf: [
      "Hours alone with headphones on sounds lonely",
      "Weekly deadlines that depend on other people would stress you out",
      "You want to be the voice of the show, not the person behind it",
    ],
  },

  "business-consultant": {
    overview: [
      "Small-business consultants help owners fix problems they're too busy or too close to see: prices that are too low, messy operations, hiring trouble or sales that have stalled. You ask questions, look at the numbers, recommend a few changes and often help carry them out.",
      "What you're selling is judgment, so experience matters more here than in most businesses. That doesn't have to mean an MBA. Ten years of running restaurant kitchens or managing a dental office is exactly what another restaurant or dental office wants to hire.",
    ],
    typicalWeek: [
      "Calls or on-site visits with two to five clients",
      "Digging through financials, schedules or sales numbers",
      "Writing short recommendations with clear next steps",
      "Helping put changes in place, like a new price list or hiring process",
      "Networking, follow-ups and proposals, which never fully stop",
    ],
    firstCustomers: [
      "Choose a lane: an industry you've worked in, or one problem you've solved more than once. \"I help landscaping companies price their jobs\" beats \"I help businesses grow.\"",
      "List twenty owners, former coworkers and vendors you already know, and ask what's giving them trouble. Listen before you pitch.",
      "Offer a fixed-price assessment: a few interviews, a look at the numbers and a short list of priorities.",
      "Turn your first results into brief case studies, with the client's permission.",
      "Build relationships with accountants, bookkeepers and bankers. They see struggling businesses early and get asked for recommendations.",
    ],
    pricing:
      "A fixed-price assessment is a common starting point, followed by project fees or a monthly retainer. Hourly billing is simple, but it caps your income and can make owners hesitate to call you. Agree on what you'll deliver and what counts as done before you begin.",
    mistakes: [
      "Being a generalist with no clear reason to pick you",
      "Handing over a long report and leaving, when owners need help doing the work",
      "Giving away the whole diagnosis in a free call",
      "Drifting into legal, tax or accounting advice you aren't licensed to give",
      "Letting one client become most of your income",
    ],
    skipIf: [
      "You don't yet have experience that owners would pay to borrow",
      "Watching people ignore good advice would drive you up the wall",
      "You dislike selling. Early on, finding clients is much of the job",
    ],
  },

  "paid-community": {
    overview: [
      "A paid community is a private space where members pay a recurring fee to be around people who share a goal or interest: freelance illustrators, first-time landlords, people training for a marathon. You might run it on a dedicated community platform or a chat app, with regular calls, challenges or guest sessions on top.",
      "People join for the content and stay for each other. Your job is closer to hosting a great party than teaching a class: welcoming people, starting conversations and introducing members who should know each other. It takes time to build, especially if you don't have an audience yet.",
    ],
    typicalWeek: [
      "Welcoming new members and helping them make their first post",
      "Starting discussions, and replying so nobody is met with silence",
      "Hosting a live call, workshop or group check-in",
      "Creating public content that brings in new members",
      "Messaging members who've gone quiet, and handling the occasional conflict",
    ],
    firstCustomers: [
      "Pick a group with a shared goal, not just a shared topic. \"Get your first ten photography clients\" gives people a reason to show up.",
      "Talk to at least ten people in that group about what they've tried and what they'd pay for.",
      "Build a small free audience first, through a newsletter, a social account or by being useful in existing groups.",
      "Invite a small founding group at a lower price, and tell them plainly that they're helping shape it.",
      "Set a simple weekly rhythm before you add features. One good recurring event beats ten empty channels.",
      "Open to more people once the founding members are talking to each other without your help.",
    ],
    pricing:
      "A monthly or annual membership, often with a discount for paying yearly. Communities tied to career or business results can usually charge more than hobby groups. Members cancel every month, so your income depends as much on keeping people as on finding them. Platform and payment fees come out of each membership.",
    mistakes: [
      "Launching to an empty room and hoping conversation starts on its own",
      "Piling on content when members really want connection",
      "Creating so many channels that every one of them looks dead",
      "Having no rules or moderation plan until the first blowup",
      "Counting sign-ups and ignoring how many people leave",
    ],
    skipIf: [
      "You need income soon. Building trust and an audience takes months",
      "You want to switch off completely for weeks at a time",
      "Keeping conversations going sounds like a chore",
    ],
  },

  "str-cohost": {
    overview: [
      "A co-host runs a short-term rental for its owner. You handle some or all of the listing, pricing, guest messages, cleaners, supplies and repairs, and the owner pays you for it. You can be in the vacation rental business without buying a property.",
      "On a good day it's quiet, organized work from your phone. On a bad day, a guest is locked out at 11pm or the cleaner cancels two hours before check-in. Owners pay for someone who has a system for both.",
    ],
    typicalWeek: [
      "Answering guest questions quickly, including evenings and weekends",
      "Scheduling cleaners and checking that each place is ready",
      "Adjusting prices and minimum stays for slow weeks and local events",
      "Restocking supplies and arranging small repairs",
      "Sending owners a summary of bookings, costs and issues",
    ],
    firstCustomers: [
      "Check the rules before you sign anyone. Many cities restrict short-term rentals or require permits, and in some states managing property for others requires a real estate or property manager license. Your state's real estate commission is the place to ask.",
      "Get experience with one property: your own spare room, or a friend's or relative's rental.",
      "Line up a reliable cleaner, a backup cleaner and a handyman before you need them.",
      "Look for local listings with dark photos, slow replies or reviews that mention cleanliness, and offer the owner two or three specific fixes.",
      "Get to know real estate agents and local host groups, where owners ask for help.",
      "Put it in writing: who pays for supplies and repairs, how much you can spend without asking, and how either side can end the agreement.",
    ],
    pricing:
      "Most co-hosts take a percentage of booking income, with a higher share for full management than for messaging alone. Some charge a flat monthly fee or a one-time setup fee for a new listing. Make clear whether your percentage applies before or after cleaning and platform fees.",
    mistakes: [
      "Taking on a property where short-term rentals aren't allowed",
      "Depending on a single cleaner",
      "Saying yes to a neglected property that will earn bad reviews whatever you do",
      "Assuming the platform's coverage replaces proper insurance for you and the owner",
      "Adding properties faster than your systems can handle",
    ],
    skipIf: [
      "You don't want your phone going off at night or on holidays",
      "Being caught between an unhappy guest and an unhappy owner sounds awful",
      "Your area heavily restricts short-term rentals",
    ],
  },

  "automation-consultant": {
    overview: [
      "Automation consultants connect the software a business already uses so people can stop copying and pasting between tools. A form fills in a spreadsheet, creates an invoice and notifies the right person. You build it with no-code tools like Zapier, Make, Airtable and Notion rather than writing software from scratch.",
      "The tools are learnable. The harder skill is understanding how a business really works, including the exceptions nobody mentions until something breaks. Clients aren't buying automations. They're buying back hours and fewer mistakes.",
    ],
    typicalWeek: [
      "A call where a client shows you, step by step, how they do something now",
      "Mapping the process and finding steps that can be removed entirely",
      "Building and testing workflows, including what happens when data is missing",
      "Fixing something that broke because an app changed",
      "Recording short walkthroughs so the client's team can use what you built",
    ],
    firstCustomers: [
      "Automate something in your own life or job first, and write down how much time it saves.",
      "Learn one automation tool and one database tool well before collecting more. Most have free plans and tutorials.",
      "Pick a type of business you understand, like real estate teams, clinics or agencies. The same few problems come up again and again.",
      "Offer a fixed-price workflow audit: watch how they work, then list the top time-wasters with a rough estimate of hours saved.",
      "Build one small, visible win first. Trust in that leads to bigger projects.",
      "Look into the partner or expert directories some of these tools run, once you have finished projects to show.",
    ],
    pricing:
      "Audits and builds are usually fixed-price, with a monthly retainer for monitoring, fixes and new requests. Tie your price to the time or errors you're removing, not to how long the build took. Clients should pay for their own software subscriptions, in accounts they own.",
    mistakes: [
      "Automating a messy process instead of simplifying it first",
      "Building everything in your own account, so the client is stuck if you leave",
      "Having no alerts, so failures go unnoticed for weeks",
      "Handling sensitive data, like health records, without checking what rules apply",
      "Forgetting that software costs can climb as a workflow runs more often",
    ],
    skipIf: [
      "Hunting for the one step that failed would frustrate you more than intrigue you",
      "You'd rather not ask people a lot of questions about how they work",
      "You want to learn a tool once and be done. These change all the time",
    ],
  },

  "candle-soap-maker": {
    overview: [
      "Candle and soap makers produce small batches at home or in a workshop and sell them at markets, online, through local shops and as custom orders for weddings and gifts. Supplies are affordable and the craft is quick to start, so there's a lot of competition.",
      "That makes the product only half the business. Scent, packaging and story are what get someone to pick up yours. Behind that is careful, repetitive work: testing, measuring, labeling and keeping records so the fiftieth candle burns as safely as the first.",
    ],
    typicalWeek: [
      "A few production days of measuring, pouring, cutting and curing",
      "Testing new scents, wicks or recipes and writing down the results",
      "Labeling, packing and shipping orders",
      "A weekend market or craft fair, especially in the run-up to the holidays",
      "Photographing products and posting about them",
    ],
    firstCustomers: [
      "Start with either candles or soap, and only two or three scents. Get those right before you add more.",
      "Test properly. Burn candles all the way down in each container and wick size you plan to sell. Let soap cure fully, and learn lye safety before your first batch.",
      "Learn the labeling rules. In the US, candles are expected to carry fire-safety warnings. Plain soap is treated differently from products that moisturize, deodorize or make skin claims, which can count as cosmetics or even drugs. The FDA and Consumer Product Safety Commission websites explain where the lines are.",
      "Get product liability insurance before selling to strangers, and check your local rules on making products at home. Many markets ask for proof of insurance.",
      "Sell at one or two local markets and watch what people pick up, smell and put back.",
      "Take your best seller to local gift shops, and offer custom labels for weddings and corporate gifts.",
    ],
    pricing:
      "Add up materials, packaging, your time, selling fees and market booth costs, then add profit on top. Shops buy at wholesale, often around half the retail price, so make sure you'd still earn money at that level. Gift sets and custom orders usually bring in more per sale than single items.",
    mistakes: [
      "Pricing to match hobbyists who aren't counting their time",
      "Launching with fifteen scents and money tied up in slow sellers",
      "Skipping burn tests, or swapping a wick or jar without testing again",
      "Claiming a soap or lotion treats a skin condition",
      "Counting on holiday sales to carry the whole year",
    ],
    skipIf: [
      "Making the same thing two hundred times would take the joy out of it",
      "You don't have a safe space away from kids and pets for hot wax or lye",
      "You love making things but don't want to sell or market them",
    ],
  },

  "freelance-writer": {
    overview: [
      "Freelance writers produce articles, blog posts, newsletters, case studies and web pages for businesses and publications. Most steady work comes from companies that publish regularly to attract customers, not from magazines.",
      "AI tools have changed this field. Generic articles are now quick and cheap to produce, so there's less demand for writers who only rearrange what's already online. What still stands out is what a tool can't supply by itself: real interviews, first-hand knowledge, sound judgment and a voice people want to read.",
    ],
    typicalWeek: [
      "Researching and outlining two or three pieces",
      "Interviewing an expert or a client's customer",
      "Long, quiet stretches of drafting",
      "Revising from an editor's or client's comments",
      "Pitching new clients and following up on old pitches",
    ],
    firstCustomers: [
      "Choose a subject where you have an edge from a past job, a degree or a serious hobby. A former nurse writing about healthcare is easier to hire than a general writer.",
      "Publish three strong samples in that subject, on your own site or as guest posts. Nobody needs to have paid for them.",
      "List companies in your niche that already publish regularly. They've shown they pay for content.",
      "Email the content or marketing manager a short note with two article ideas made for their audience.",
      "Do the first assignment well and on time, then suggest the next three. Repeat clients are what make this a living.",
    ],
    pricing:
      "Per piece, per word or on a monthly retainer. A flat price per piece is easy for clients to budget and rewards you as you get faster. Interviews, original research and technical subjects justify higher rates. State how many revisions are included, and consider asking new clients for part of the fee upfront.",
    mistakes: [
      "Staying on low-paying content sites long after you've learned what you can there",
      "Handing in AI-generated text without checking the facts or asking about the client's policy",
      "Starting without a clear brief, then rewriting the whole piece",
      "Only looking for new work when current work runs out",
    ],
    skipIf: [
      "You only want to write about what interests you, in your own way",
      "Pitching and hearing nothing back would knock your confidence",
      "Long hours alone at a keyboard sound draining",
    ],
  },

  "errand-concierge": {
    overview: [
      "An errand and concierge service takes to-dos off people's plates: grocery runs, returns, waiting for a repair person, picking up dry cleaning, organizing a move or checking on a house while its owner is away. Typical clients are busy professionals, older adults, families with new babies and people who travel a lot.",
      "Anyone can run an errand. What clients pay for is trust. You may have their house key, their credit card and their mother's phone number. Being reliable, discreet and good at solving small problems matters more than any special skill.",
    ],
    typicalWeek: [
      "Several short jobs a day, grouped by neighborhood where possible",
      "Regular weekly visits for repeat clients",
      "Waiting at someone's home for a delivery or repair",
      "Texting clients with updates, photos and receipts",
      "Tracking mileage, reimbursements and invoices",
    ],
    firstCustomers: [
      "Write a short, clear list of what you do and don't do. \"I can do anything\" is hard to hire.",
      "Ask your insurer about business use of your car and general liability coverage, and look into bonding if you'll be in people's homes.",
      "Get a background check on yourself that you can share. It answers a question many clients feel awkward asking.",
      "Start with people who already trust you, and ask each one for a review or an introduction.",
      "Introduce yourself to senior centers, real estate agents, property managers and local parent groups.",
      "Offer a weekly block of hours, so clients keep a list for you rather than calling once.",
    ],
    pricing:
      "Usually hourly with a minimum, or a prepaid monthly block of hours. Decide how you'll charge for mileage, waiting and rush jobs, and put it in writing. For purchases, use the client's payment method or collect the money first instead of lending it yourself.",
    mistakes: [
      "Charging only for time on the task and not for the driving between jobs",
      "Accepting tiny one-off jobs all over town",
      "Paying for clients' purchases and waiting to be reimbursed",
      "Taking on work that needs a license or training, like medical care or transporting patients",
      "Having no system for labeling and storing keys safely",
    ],
    skipIf: [
      "Driving and constant interruptions would wear you down",
      "You prefer deep, focused work to a day of small tasks",
      "Last-minute changes of plan throw you off",
    ],
  },

  "resume-career-coach": {
    overview: [
      "Résumé writers and career coaches help people get hired. Some of the work is writing: turning a messy work history into a clear, specific résumé and LinkedIn profile. The rest is coaching: deciding which jobs to aim for, practicing interviews and talking through offers.",
      "Free AI tools can now produce a passable résumé, so typing one up isn't enough to charge for. Clients pay for your questions, your knowledge of how hiring works in their field and an honest outside view of what they're good at. Many arrive stressed or discouraged, so being steady and kind is part of the service.",
    ],
    typicalWeek: [
      "Intake calls to dig out achievements clients forgot or undersold",
      "Writing and revising a few résumés and LinkedIn profiles",
      "Mock interviews over video, with specific feedback",
      "Reading job postings in your clients' fields",
      "Posting job search advice online and answering inquiries",
    ],
    firstCustomers: [
      "Pick people whose hiring process you understand, such as nurses, teachers changing careers, new graduates or tech workers. Experience as a hiring manager or recruiter is a big selling point.",
      "Help three to five people for free or cheap, and ask them to tell you when they get interviews.",
      "Make before-and-after samples with every identifying detail changed.",
      "Offer a résumé review at a low fixed price. Many people who buy one will want the full rewrite.",
      "Share one useful tip at a time on LinkedIn, where people already are when they're job hunting.",
      "Introduce yourself to career centers, alumni groups, workforce programs and outplacement firms.",
    ],
    pricing:
      "Résumés and LinkedIn profiles are usually sold as fixed-price packages, with higher prices for senior roles. Coaching is sold per session or in bundles of three to six. Set the number of revisions and the turnaround time in advance, and charge extra for rush jobs.",
    mistakes: [
      "Promising a job or a number of interviews. You control the résumé, not the hiring",
      "Making every client sound the same",
      "Stretching the truth on someone's behalf",
      "Including unlimited revisions",
      "Depending only on one-time résumé sales, with no coaching or referrals behind them",
    ],
    skipIf: [
      "You'd find it hard to spend your day around other people's stress",
      "You've never hired anyone and don't want to learn how it works",
      "You need clients who come back every month. Most leave once they're hired",
    ],
  },

  "course-creator": {
    overview: [
      "Course creators package something they know into lessons people can take on their own schedule: video modules, worksheets, sometimes live calls or a community. Good topics lead to a clear result, like passing a certification, editing a first video or training a reactive dog.",
      "It's often sold as passive income. In practice, making the course is the smaller half. The bigger half is building an audience that trusts you and finding new buyers after the first launch. It suits people who already teach, coach or share what they know and want to reach more people at once.",
    ],
    typicalWeek: [
      "Making free content that helps people and brings in new email subscribers",
      "Outlining, recording or updating lessons",
      "Answering students' questions and noting where they get stuck",
      "Improving your sales page and emails",
      "Planning the next launch, workshop or partnership",
    ],
    firstCustomers: [
      "Teach it live first, one-on-one or to a small group. You'll find out what confuses people before you record anything.",
      "Describe the result in one sentence. If you can't say what someone will be able to do afterward, narrow the topic.",
      "Presell a small live version before building the full course, and refund everyone if too few people sign up.",
      "Start an email list right away, with a useful free guide or short lesson as the reason to join.",
      "Record simply. Clear sound and a clear explanation matter more than an expensive camera.",
      "Collect results and testimonials from the first group, and use them to sell the next one.",
    ],
    pricing:
      "Usually a one-time price, with a payment plan for more expensive courses. Self-paced courses sell for less than ones with live sessions or feedback. Large course marketplaces bring traffic but often discount heavily and take a share. Selling on your own site keeps more of each sale, but you have to bring the buyers.",
    mistakes: [
      "Spending six months recording before anyone has paid",
      "Covering everything you know rather than what gets someone to the result",
      "Launching to no audience",
      "Promising income or outcomes most students won't reach",
      "Ignoring how few people finish, when finishers are the ones who recommend you",
    ],
    skipIf: [
      "You need income within the next few months",
      "Putting yourself out there and selling makes you want to hide",
      "You haven't yet helped anyone get the result you'd be teaching",
    ],
  },

  "subscription-box": {
    overview: [
      "A subscription box business sends customers a themed package on a schedule: regional snacks, craft kits, books, dog toys, fly-fishing gear. You choose or make the contents, pack the boxes, ship them and start again for next month.",
      "The appeal is recurring income. The challenge is that you're running a small warehouse with a deadline, and people cancel when the novelty fades. The boxes that last serve a specific kind of person and give them a reason to stay past the third one.",
    ],
    typicalWeek: [
      "Sourcing products and negotiating with suppliers for future boxes",
      "Forecasting how many boxes to order for",
      "Photographing the next box and promoting it",
      "Answering questions about shipping, damage and cancellations",
      "One very intense packing and shipping stretch each month",
    ],
    firstCustomers: [
      "Choose a specific person, not a broad category. \"Watercolor beginners\" is easier to reach and shop for than \"art lovers.\"",
      "Build a sample box and add up everything: products, box, filler, postage and payment fees. Weigh it, because shipping is where many ideas fall apart.",
      "Sell a one-time version first, such as a holiday or gift box, to test demand without promising a year of deliveries.",
      "Take preorders, so you know how many to buy.",
      "Send boxes to a few small creators in your niche. Unboxing videos suit this business perfectly.",
      "Before turning on automatic billing, read the renewal rules. Many states require clear terms, customer consent and an easy way to cancel.",
    ],
    pricing:
      "A monthly price, with a discount for paying for three, six or twelve months upfront. Prepaid plans bring in cash early and cut cancellations, but remember that you still owe those boxes. Decide whether shipping is included or added, and check your margin again whenever postage goes up.",
    mistakes: [
      "Setting a price before knowing the packed weight and postage",
      "Ordering stock for the subscribers you hope to have",
      "Spending prepaid money before the boxes have shipped",
      "Making it hard to cancel, which leads to payment disputes and can break the law",
      "Watching new sign-ups while ignoring how many people leave",
    ],
    skipIf: [
      "You don't have space for stock, or the back for a day of packing boxes",
      "Hard monthly deadlines would hang over you",
      "You can't afford to buy stock before the money comes in",
    ],
  },

  "grant-writer": {
    overview: [
      "Grant writers help nonprofits, schools, local governments and researchers win funding. You find grants that fit, gather the details, write the proposal and make sure every requirement is met before the deadline. After an award, some also help with the reports funders expect.",
      "It's closer to project management than creative writing. A proposal pulls together budgets, data, letters of support and a clear story, often from busy people who send things late. Strong grant writers are organized and persistent, and willing to tell a client when a grant isn't worth chasing.",
    ],
    typicalWeek: [
      "Researching funders and checking who's eligible",
      "Interviewing program staff to understand what they do and who it helps",
      "Drafting sections of one or two proposals",
      "Chasing budgets, data and attachments",
      "Tracking deadlines, submissions and report dates",
    ],
    firstCustomers: [
      "Learn the basics through a class or a grant writing association, then read winning proposals. Some funders and agencies publish them.",
      "Volunteer to write one or two small proposals for a nonprofit you care about. Local foundations are a gentler start than federal grants.",
      "Focus on an area you know, like education, health, the arts or the environment.",
      "Offer a grant-readiness review: what the organization has in place, what's missing and which funders fit.",
      "Meet people at community foundations and nonprofit associations. Smaller organizations often need help but can't hire full-time.",
      "Keep a record of what you submitted, how much was requested and what was funded.",
    ],
    pricing:
      "By the project, by the hour or on a monthly retainer covering research, writing and deadlines. Don't work for a percentage of the award. The main professional associations treat it as unethical, and funders often won't allow it. You're paid for the work whether or not the grant comes through.",
    mistakes: [
      "Agreeing to be paid only if the grant is won",
      "Applying for anything available instead of what fits",
      "Missing a small formatting or attachment rule that disqualifies the proposal",
      "Starting a complicated application the week it's due",
      "Promising a win. Good proposals get turned down all the time",
    ],
    skipIf: [
      "Long instructions and strict rules make your eyes glaze over",
      "Working for weeks on something that gets rejected would crush you",
      "Reminding people again and again for documents would drive you crazy",
    ],
  },

  "video-editor": {
    overview: [
      "Freelance video editors turn raw footage into something people want to watch: YouTube videos, short social clips, ads, course lessons, event recaps and company videos. You choose the best moments, set the pace, clean up the sound and add music, captions and graphics.",
      "Steady clients are usually creators and businesses who publish every week and hate editing. Software is getting better at rough cuts and captions, so the value is moving toward judgment: knowing what to leave out, where viewers get bored and what fits this client's audience.",
    ],
    typicalWeek: [
      "Sorting and backing up footage from clients",
      "Cutting one or two long videos and a batch of short clips",
      "Fixing sound and color, and adding captions and graphics",
      "Working through rounds of feedback",
      "Studying what's working on the platforms your clients use",
    ],
    firstCustomers: [
      "Get comfortable in one professional editing program. At least one has a very capable free version.",
      "Choose a type of video, such as talking-head YouTube, short clips, real estate or weddings, and make three samples in that style.",
      "No footage? Film something simple, edit for a friend or local group, or use footage that's licensed for reuse.",
      "Contact creators who post regularly and whose editing you could clearly improve. Send a short sample made for them, not a general pitch.",
      "Offer a paid trial video, then suggest a monthly package.",
      "Agree on how files are shared, how feedback is given and when drafts are due before you start.",
    ],
    pricing:
      "Per finished video or as a monthly package of a set number of videos. Hourly rates are common early on, but they punish you for getting faster. Price by finished length, amount of raw footage and complexity, and limit the rounds of changes. Extra clips, thumbnails and rush jobs are natural add-ons.",
    mistakes: [
      "Quoting a price before asking how much raw footage there is",
      "Keeping the only copy of a client's files on one drive",
      "Using songs or clips without the right license",
      "Adding flashy effects where a tighter cut would do more",
      "Relying on one big creator for all your income",
    ],
    skipIf: [
      "Long days alone at a screen, repeating the same ten seconds, sounds awful",
      "Vague feedback like \"make it pop\" would push you over the edge",
      "Your computer can't handle video and you can't upgrade it yet",
    ],
  },

  recruiter: {
    overview: [
      "Recruiting agencies find people for jobs that companies are struggling to fill. The company pays you, usually only when someone you introduced gets hired. You learn what the employer needs, find and persuade good candidates, and keep both sides moving until an offer is signed.",
      "It's sales twice over: you sell the company on working with you, then sell the job to people who often aren't looking. One placement can pay well. Plenty of others fall through at the last minute, after weeks of work, for reasons you couldn't control.",
    ],
    typicalWeek: [
      "Searching for candidates and sending personal messages",
      "Screening calls to learn what people want and what they can do",
      "Calling companies to win new roles to fill",
      "Preparing candidates for interviews and collecting feedback",
      "Helping with offers, counteroffers and cold feet",
    ],
    firstCustomers: [
      "Choose a narrow specialty, ideally in a field you've worked in, such as dental offices, construction managers or accountants. Knowing the people is your advantage.",
      "Check your state's rules. Some states license or register employment agencies, and the rules can depend on who pays the fee and whether you place temporary staff.",
      "Have a simple agreement ready before sending any candidate: your fee, when it's due, how long an introduction counts as yours and what happens if the person leaves early.",
      "Call companies whose job ads have been up for weeks. They already know they have a problem.",
      "Talk with great people in your field even when you have no job for them yet. Your network is the product.",
      "Fill the first role quickly and carefully, then ask about the next one and for an introduction.",
    ],
    pricing:
      "The most common model is a contingency fee: a percentage of the new hire's first-year salary, paid only if they're hired. For senior or hard-to-fill roles, some clients pay part of the fee upfront as a retainer. Most agreements include a replacement or partial refund if the hire leaves within a set period.",
    mistakes: [
      "Sending candidates before a fee agreement is signed",
      "Taking on every role in every industry",
      "Leaving candidates without an answer. People remember, and they talk",
      "Spending a fee before it's been paid and the guarantee period has passed",
      "Overlooking hiring discrimination laws, which apply to recruiters too",
    ],
    skipIf: [
      "Cold outreach and frequent rejection would wear you down",
      "You need a predictable paycheck",
      "Losing a deal because someone changed their mind would eat at you",
    ],
  },

  "3d-printing": {
    overview: [
      "A 3D printing business makes parts and products on demand: replacement knobs and brackets, prototypes for inventors, tabletop miniatures, display pieces, custom organizers and signs. Some owners sell their own designs online. Others print what local businesses and hobbyists send them.",
      "Owning a printer isn't much of an edge, because good ones are affordable now. Design skill is. If you can measure a broken part, model a better one and print it so it holds up, you're solving a problem that a cheap online store can't.",
    ],
    typicalWeek: [
      "Modeling parts, or fixing files customers send you",
      "Starting, checking and swapping prints throughout the day",
      "Removing supports, sanding, painting and assembling",
      "Printer maintenance, plus working out why a print failed at hour nine",
      "Packing orders, replying to quote requests and listing new products",
    ],
    firstCustomers: [
      "Get reliable at one printer and one or two materials before buying more machines.",
      "Learn a design program. Selling the same free models as everyone else quickly turns into a price war.",
      "Pick a lane, such as parts for a certain hobby, props, prototypes or fixtures for local shops.",
      "Bring samples to people who might need them: repair shops, makerspaces, small manufacturers, architects and game stores.",
      "List a few original products online, and let sales tell you which to expand.",
      "Read the license on any design you didn't make. Many free models can't be sold, and characters and logos usually belong to someone.",
    ],
    pricing:
      "Custom work usually combines a design fee with a price per print based on material, machine time and finishing. Set a minimum order, since a tiny part takes just as much back-and-forth as a large one. For products, include failed prints, packaging, selling fees and your own time, not just the plastic.",
    mistakes: [
      "Charging only for material and ignoring design and finishing time",
      "Selling models of characters or brands without permission",
      "Making parts where failure could hurt someone, like car, climbing or medical parts",
      "Selling toys or children's items without learning the safety testing rules, which the Consumer Product Safety Commission explains online",
      "Running printers without good ventilation or fire precautions",
    ],
    skipIf: [
      "Troubleshooting fussy machines sounds like a bad day, not a puzzle",
      "You want to press a button and collect the money",
      "Printers humming around the clock wouldn't work where you live",
    ],
  },

  "it-support": {
    overview: [
      "Small-business IT support means being the tech person for companies too small to employ one: dental offices, law firms, shops, contractors. You set up computers and accounts, fix Wi-Fi and printers, manage backups and security, and answer when something stops working.",
      "You start out fixing problems, but the better business is preventing them. Many providers move to monthly plans where clients pay for monitoring, updates and support. That makes income steady and rewards you for keeping things quiet. It also makes you responsible for things that matter, such as backups that really restore.",
    ],
    typicalWeek: [
      "Remote support for logins, email, printers and slow computers",
      "On-site visits to install equipment or track down network problems",
      "Checking backups, updates and security alerts",
      "Setting up accounts for new employees and closing them for people who leave",
      "Explaining options and costs in plain language",
    ],
    firstCustomers: [
      "Be honest about your level. Entry-level certifications or time on a help desk give you a base, and clients like seeing them.",
      "Start with small offices where you know someone, and keep the first jobs simple.",
      "Offer a fixed-price technology checkup covering backups, passwords, updates, Wi-Fi and old equipment, with a short list of what to fix first.",
      "Turn each checkup into a monthly plan instead of waiting for the next emergency.",
      "Get general and professional liability insurance, and use a written agreement covering response times and what's not included.",
      "Meet accountants, office managers, electricians and phone installers. They're often first to hear about IT trouble.",
    ],
    pricing:
      "Hourly or per visit for one-off fixes, and a monthly fee per user or per device for ongoing support. Projects like an office move are usually quoted separately. Be exact about what the monthly plan covers and what after-hours emergencies cost.",
    mistakes: [
      "Assuming backups work without ever testing a restore",
      "Being available day and night without charging for it",
      "Storing client passwords carelessly",
      "Taking on clients with strict rules, such as medical offices, before you understand those rules",
      "Talking in jargon, which makes owners feel stupid and trust you less",
    ],
    skipIf: [
      "Urgent calls in the middle of other work would fray your nerves",
      "Patiently helping frustrated people isn't your strong suit",
      "You don't want to keep studying. Security threats and tools never stop changing",
    ],
  },

  "real-estate-photographer": {
    overview: [
      "Real estate photographers shoot homes, rentals and commercial spaces so they stand out online. A typical job covers interiors, exteriors and often extras such as drone shots, video walkthroughs, floor plans or 3D tours. Agents are the main clients, along with builders, vacation rental hosts and property managers.",
      "It's a more repeatable kind of photography. The goal isn't your artistic vision. It's bright, straight, accurate pictures, delivered fast, every time. Agents who find someone dependable tend to keep booking them, so a handful of loyal clients can fill much of your calendar.",
    ],
    typicalWeek: [
      "Several shoots, scheduled around daylight, weather and sellers",
      "Moving a bin, straightening a pillow and turning on every light",
      "Editing the same evening, or sending photos to an editing service",
      "Delivering files, often by the next day",
      "Driving between properties and confirming bookings",
    ],
    firstCustomers: [
      "Practice on your own home and friends' homes until your vertical lines are straight and windows aren't blown out.",
      "Build a small portfolio of complete homes, not just your ten best shots. Agents want to see what a whole listing looks like.",
      "If you plan to fly a drone for work in the US, get the FAA's Part 107 remote pilot certificate first. Real estate work counts as commercial, even with a small drone.",
      "Email agents with active listings and weak photos. Be kind about it, and offer a discounted first shoot.",
      "Visit open houses and brokerage meetings. One happy agent can introduce you to a whole office.",
      "Make booking simple: clear packages, online scheduling and a promised delivery time.",
    ],
    pricing:
      "Usually a package price based on the size of the property, with add-ons for drone photos, video, floor plans, twilight shots and rush delivery. Include travel and editing time when you set your rates. State in writing how the photos may be used, since builders or designers may want to use them too.",
    mistakes: [
      "Flying a drone for pay without certification, or near an airport without permission",
      "Editing out real flaws like power lines or damage, which can mislead buyers",
      "Delivering late, when a listing is waiting to go live",
      "Having no backup camera, batteries or memory cards",
      "Competing only on price with large photo companies",
    ],
    skipIf: [
      "You want creative freedom in every shoot",
      "Tight turnarounds and evening editing don't suit your life",
      "Your area has few home sales. Demand rises and falls with the market",
    ],
  },

  "graphic-designer": {
    overview: [
      "Freelance graphic designers make the visual things businesses need: logos, menus, packaging, social media graphics, brochures, signs and presentations. Some stay generalists for local clients. Others specialize, in packaging or book covers for example, and work with clients anywhere.",
      "Templates and AI image tools have taken over much of the quick, cheap work. What clients still pay for is thinking: understanding who they're trying to reach, making everything look like it belongs together and preparing files that print correctly. You're a problem solver with good taste, not a pair of hands.",
    ],
    typicalWeek: [
      "A kickoff call to learn what a client needs and why",
      "Sketching and developing concepts",
      "Revising designs based on feedback",
      "Preparing final files for print and web",
      "Updating your portfolio, sending proposals and following up on invoices",
    ],
    firstCustomers: [
      "Build a portfolio of four to six projects. Made-up briefs are fine if you label them, and showing your reasoning helps.",
      "Do one real project for a local business or nonprofit, with a clear scope and permission to show it.",
      "Offer something specific, like \"menus and signs for restaurants,\" rather than \"graphic design services.\"",
      "Look for businesses that are opening, moving or rebranding. They need everything at once.",
      "Get to know printers, web designers, copywriters and marketing agencies, who often pass design work along.",
      "Use a written agreement and take a deposit, even with friendly clients.",
    ],
    pricing:
      "Usually by the project, with a deposit upfront and the balance due before final files are handed over. Regular clients may prefer a monthly retainer for a set amount of work. Spell out how many concepts and revisions are included, and who owns the design and source files at the end.",
    mistakes: [
      "Starting to design before anyone has agreed on the goal",
      "Offering unlimited revisions",
      "Using fonts, photos or AI-generated images without checking the license terms",
      "Handing over final files before the last payment",
      "Showing ten options when two strong ones would do",
    ],
    skipIf: [
      "Seeing a client pick your least favorite version would ruin your week",
      "You want to make art for yourself, not solve other people's problems",
      "Finding clients and talking about money is something you'd avoid",
    ],
  },
};
