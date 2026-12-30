/* CADA website copy. This is the only file you need to edit to change words.
   Keep text inside "quotes" and end each line inside { } with a comma.
   Netlify rebuilds the site every time this file changes on GitHub.

   To keep the copy from going out of date, avoid "this year", "last summer",
   "incoming" and "will be". Name the season and year, or leave the time out. */

const CONTENT = {
  org: {
    name: "Claremont Aerospace & Defense Association",
    email: "claremontaerospacedefense@gmail.com",
    disclaimer: "CADA is a student organization. Our work is research and analysis; it is not legal, financial, or export control advice."
  },

  hero: {
    line: "A student-run, revenue-generating consulting group at Claremont McKenna College and Harvey Mudd College"
  },

  about: {
    heading: "What we do",
    body: "CADA is student-run and revenue-generating. We give aerospace and defense companies engineering, financial, and policy analysis from a single team, on questions their own staff haven't had time to get to."
  },

  practices: [
    {
      name: "Engineering", logo: "assets/harvey-mudd.svg", logoAlt: "Harvey Mudd College", url: "https://www.hmc.edu/",
      about: "Harvey Mudd engineers who have built and flown rockets and drones. They look at whether an idea will work and what it would take to build.",
      services: ["Engineering feasibility and technical diligence", "Avionics, flight systems, and payload analysis", "Flight and sensor data analysis", "Process, tooling, and automation assessment"]
    },
    {
      name: "Finance",
      about: "Analysts who size markets, build cost and return models, and use federal contract data to find where the government is spending.",
      services: ["Capital strategy and unit economics", "Federal contract analysis using USAspending and FPDS", "Market sizing and competitive positioning", "ROI and cost models"]
    },
    {
      name: "Policy",
      about: "Analysts who research how government customers buy, which programs fund new technology, and what rules apply to a product.",
      services: ["Procurement environment and buyer mapping", "Regulatory and compliance landscape", "Export control landscape, and when a question needs counsel", "Defense customer doctrine and requirements"]
    }
  ],

  /* CLIENTS
     This file is public: anyone can open it in a browser. Don't add a client,
     even in a comment, until they have agreed in writing to be named. */
  clientsHeading: "Our clients",
  clients: [
    {
      name: "Unified Mechanics", term: "Spring 2027",
      url: "https://unifiedmechanics.us/",
      logo: "assets/clients/unified-mechanics.png",
      about: "Counter-drone hardware and flight autonomy company in Fort Worth, Texas."
    },
    {
      name: "IMPACT Drones", term: "Spring 2027",
      url: "https://impact-drones.com/",
      logo: "assets/clients/impact-drones.png",
      about: "Drone company offering air defense as a service. Backed by Y Combinator."
    },
    {
      name: "Armtec Defense Technologies", term: "Fall 2026",
      url: "https://www.armtecdefense.com/",
      logo: "assets/clients/armtec.png",
      about: "Defense manufacturer in Coachella, California.",
      work: "Product strategy, with supporting engineering and financial analysis."
    },
    {
      name: "Hedgehawk Industries", term: "Fall 2026",
      url: "https://hedgehawk.com/",
      logo: "assets/clients/hedgehawk.png",
      about: "Defense startup building infantry technology."
    },
    {
      name: "Seeing Systems", term: "Spring 2026",
      url: "https://www.seeing-systems.com/",
      logo: "assets/clients/seeing-systems.png",
      about: "UK autonomous drone company. Backed by Y Combinator.",
      work: "Policy research on government funding pathways."
    },
    {
      name: "Flyability", term: "Fall 2025",
      url: "https://www.flyability.com/",
      logo: "assets/clients/flyability.png",
      about: "Swiss maker of drones for indoor inspection.",
      work: "Finance, policy, and technical assessments of new uses for its drones."
    }
  ],

  cta: {
    heading: "Work with us",
    body: "Tell us what you're trying to work out. The first call is about the problem and whether we can help.",
    button: "Contact us"
  },

  process: {
    heading: "How an engagement works",
    steps: [
      {
        name: "Scope",
        text: "A short call to find the actual gap and agree on the question. Most projects run about twelve weeks; some run over winter break."
      },
      {
        name: "Team",
        text: "A group of analysts sized to the project, drawn from whichever practices the problem needs."
      },
      {
        name: "Weekly work",
        text: "The whole team meets every week. Work is then divided between engineering, finance, and policy, depending on how far along the project is. Clients get a check-in every two weeks."
      },
      {
        name: "Deliverable",
        text: "A written analysis, the model or data behind it, and a presentation."
      }
    ]
  },

  /* TEAM
     team must be "Engineering", "Finance" or "Policy".
     Photos are square JPEGs in assets/people/. Leave photo out to show initials.
     "why" and "bio" appear when a visitor clicks the person. */
  members: [
    {
      name: "Spencer Michaelson", team: "Engineering", school: "Harvey Mudd '28", title: "Chief Technical Analyst",
      photo: "assets/people/spencer-michaelson.jpg",
      linkedin: "https://www.linkedin.com/in/spencer-michaelson-engineering",
      why: "I had a strong interest in the aerospace and defense industries for nearly 15 years, and I saw CADA as a way to work on engineering problems across a variety of companies.",
      bio: "Spencer studies Engineering at Harvey Mudd and serves as CADA's Chief Technical Analyst. He accepted a systems engineering internship at Northrop Grumman in Redondo Beach. He is Chief Engineer of the Mudd Amateur Rocketry Club and President of the Mudd Automotive Club Hybrids. Through internships at Lean Technology Corporation he built flight data analysis and project management tools for large infrastructure efforts, including a $1.6B electrification project at San Francisco International Airport, and cut FAA documentation workflows by up to 5x. At Harvey Mudd's Drone Lab he developed drone guidance and flight analysis systems for radio telescope beam mapping across 40+ flight tests."
    },
    {
      name: "Ava Cheng", team: "Engineering", school: "Harvey Mudd '29",
      photo: "assets/people/ava-cheng.jpg",
      linkedin: "https://www.linkedin.com/in/ava-cheng-52644b2a9",
      why: "I joined CADA to explore and expand my passion for avionics in further detail.",
      bio: "Ava is a Computer Science and Mathematics joint major at Harvey Mudd and a member of the Mudd Amateur Rocketry Club, where she worked on the avionics bay for Apollyon 1, the rocket that took first place at the 2026 FAR Unlimited competition with an 11,432-foot flight carrying live and recorded video. She went on to become Associate Lead of Avionics and Recovery. She has also placed at multiple hackathons, including second in the Y Combinator track at Caltech's Hacktech and runner-up at the Google DeepMind Hackathon at UCLA, and she accepted a summer 2027 software engineering internship at MiniMed. She brings that mix of embedded systems and rapid software prototyping to CADA's technical work."
    },
    {
      name: "Charlotte Wong", team: "Engineering", school: "Harvey Mudd '29",
      photo: "assets/people/charlotte-wong.jpg",
      linkedin: "https://www.linkedin.com/in/charlottehailewong",
      why: "I joined CADA to explore my passion for space and defense.",
      bio: "Charlotte studies Engineering at Harvey Mudd and is a Structures Lead at the Mudd Amateur Rocketry Club. She accepted a summer 2027 internship at Picogrid in El Segundo. Before Mudd, she was one of 16 students selected from 400 applicants to work alongside Stanford PhD researchers in a spectroscopy lab. She is an undergraduate researcher at Harvey Mudd and spent summer 2026 as a research intern in a chemistry lab at San Francisco State University. She has since built projects at the MIT Energy and Climate Hackathon and placed second in the Y Combinator track at Caltech's Hacktech, and she brings that combination of lab discipline and fast prototyping to CADA's space and defense work."
    },
    {
      name: "Shelby Tang", team: "Finance", school: "Claremont McKenna '29", title: "Co-founder",
      photo: "assets/people/shelby-tang.jpg",
      linkedin: "https://www.linkedin.com/in/shelbytang-",
      why: "I joined CADA to work directly to strengthen national security.",
      bio: "Shelby studies Economics at CMC, where she is on the BA/MA track in finance. She accepted a summer 2027 business analyst internship at Capital One. She spent summer 2026 with the U.S. Commercial Service in Taipei on market intelligence and trade promotion, worked in federal business development at Albacore, and has done financial research at the CMC Financial Economics Institute. She built CADA's analyst training program across USAspending, FPDS, SEC EDGAR, and other federal data sources."
    },
    {
      name: "Krish Malhotra", team: "Finance", school: "Claremont McKenna '28", title: "Head of Finance",
      photo: "assets/people/krish-malhotra.jpg",
      linkedin: "https://www.linkedin.com/in/krish-malhotra",
      why: "I joined CADA because it puts students directly alongside the founders building the next generation of America's leading defense technology sector.",
      bio: "Krish studies Economics with a sequence in Financial Economics at CMC and is a Senior Financial Analyst at the CMC Student Investment Fund covering the Materials and Industrials sectors. He has interned in restructuring at Alvarez & Marsal and in investment research at E&A Capital, focused on industrials. He brings that operational and sector-specific analytical experience to CADA's work with clients on capital strategy and contract pipeline."
    },
    {
      name: "Lalita Poolvoralaks", team: "Finance", school: "Claremont McKenna '27",
      photo: "assets/people/lalita-poolvoralaks.jpg",
      linkedin: "https://www.linkedin.com/in/lalita-poolvoralaks-104139260",
      why: "I wanted to get experience conducting financial analyses for startups.",
      bio: "Lalita studies Economics and Data Science at CMC. She completed the RLCIE Venture Capital Program as a first-year, where her team became the first group of first-years to win the March Capital Pitch Competition. She has interned at Accenture as a business analyst, at the drone startup Sokil, and at SeaX Ventures in Bangkok. She is active in the Claremont Financial Literacy Club, 5C Venture Capital Club, and Sagehen Capital Management, and she applies that early-stage finance background to CADA's client analyses."
    },
    {
      name: "Shayan Abbasi", team: "Finance", school: "Claremont McKenna '29",
      photo: "assets/people/shayan-abbasi.jpg",
      linkedin: "https://www.linkedin.com/in/shayan-abbasi-492b6a26a",
      why: "I am passionate about CADA because it combines my interests in economics and government policy, and lets me help aerospace and defense companies navigate financial and regulatory challenges.",
      bio: "Shayan studies Philosophy, Politics, and Economics at CMC and is a Berger Scholar. He is a member of Sagehen Capital Management and on student staff at the Rose Institute of State and Local Government. In summer 2026 he was a legislative intern for Rep. Jay Obernolte in the U.S. House of Representatives, and his interest in policy comes from working in the district offices of Congresswoman Michelle Steel and California Assemblyman Tri Ta. He works at the intersection of finance and regulation, helping aerospace and defense companies navigate financial and compliance challenges."
    },
    {
      name: "Rohan Bedekar", team: "Finance", school: "Claremont McKenna '30",
      photo: "assets/people/rohan-bedekar.jpg",
      linkedin: "https://www.linkedin.com/in/rohan-bedekar-profile/",
      why: "I joined CADA because I wanted to interact with intelligent founders who had our country's best interests at the forefront of their mission. I also wanted to learn how policy, finance, and engineering intersect in the defense sector!",
      bio: "Rohan Bedekar is a McKenna Scholar at CMC and a financial analyst at CADA. He is an analyst at the CMC Student Investment Fund, a research analyst intern at 1752vc, and president of the Sunnyvale Youth Public Policy Institute. He works on CADA's finance team."
    },
    {
      name: "Nathaniel Diamond", team: "Finance", school: "Claremont McKenna '30",
      photo: "assets/people/nathaniel-diamond.jpg",
      linkedin: "https://www.linkedin.com/in/nathanieljdiamond/",
      bio: "Economics and accounting. Analyst at the CMC Student Investment Fund, covering materials and industrials."
    },
    {
      name: "Andrew Nelson", team: "Policy", school: "Claremont McKenna '29", title: "Co-founder, Head of Policy", note: "Army ROTC, CMC",
      photo: "assets/people/andrew-nelson.jpg",
      linkedin: "https://www.linkedin.com/in/andrewnelsoncmc",
      why: "I wanted a chance to contribute to real defense companies.",
      bio: "Andrew studies International Relations and Economics at CMC and is a cadet in U.S. Army ROTC. He brings a working understanding of how the military operates as a customer, from doctrine to procurement, and supports CADA clients on the policy side by mapping the regulatory and geopolitical context defense companies need to navigate."
    },
    {
      name: "Jack Horan", team: "Policy", school: "Claremont McKenna '30", note: "Army ROTC, CMC",
      photo: "assets/people/jack-horan.jpg",
      linkedin: "https://www.linkedin.com/in/jackhoran-/",
      bio: "Jack studies International Relations and Economics at CMC and is a U.S. Army ROTC cadet. In summer 2026 he joined a humanitarian aid convoy into Ukraine, which got him interested in the defense technology shaping modern conflict and the companies building it. He plans to commission as an Army officer after graduation, and at CADA he brings geopolitical and regulatory knowledge, along with a future soldier's view of the military as a customer."
    },
    {
      name: "Roland Chu", team: "Policy", school: "Claremont McKenna '30",
      photo: "assets/people/roland-chu.jpg",
      linkedin: "https://www.linkedin.com/in/roland-chu/",
      bio: "Roland Chu studies International Relations at CMC ('30) and is a policy analyst at CADA. He has interned in the New York State Senate, where he drafted aircraft noise legislation and worked on a $1.1B MTA revenue proposal. Originally from Singapore, he brings a cross-Pacific perspective to CADA's policy work."
    },
    {
      name: "Lucas Benardete", team: "Policy", school: "Claremont McKenna '30", note: "Army ROTC, CMC",
      photo: "assets/people/lucas-benardete.jpg"
    }
  ],

  /* WHERE ANALYSTS GO
     Logo tiles on the home page, in this order. "logo" is a square image in
     assets/employers/, and "url" is where the logo links. */
  placements: {
    heading: "Where our analysts go",
    employers: [
      { name: "Northrop Grumman", logo: "assets/employers/northrop-grumman.jpg", url: "https://www.northropgrumman.com/" },
      { name: "Picogrid", logo: "assets/employers/picogrid.jpg", url: "https://www.picogrid.com/" },
      { name: "MiniMed", logo: "assets/employers/minimed.jpg", url: "https://www.minimed.com/" },
      { name: "Lean Technology", logo: "assets/employers/lean-technology.jpg", url: "https://www.leancorp.com/" },
      { name: "Albacore", logo: "assets/employers/albacore.jpg", url: "https://albacore.inc/" },
      { name: "Sokil", logo: "assets/employers/sokil.jpg" },
      { name: "U.S. House of Representatives", logo: "assets/employers/us-house.jpg", url: "https://www.house.gov/" },
      { name: "U.S. Department of Commerce", logo: "assets/employers/commerce.jpg", url: "https://www.commerce.gov/" },
      { name: "Capital One", logo: "assets/employers/capital-one.jpg", url: "https://www.capitalone.com/" },
      { name: "Accenture", logo: "assets/employers/accenture.jpg", url: "https://www.accenture.com/" },
      { name: "Alvarez & Marsal", logo: "assets/employers/alvarez-marsal.jpg", url: "https://www.alvarezandmarsal.com/" },
      { name: "U.S. Army", logo: "assets/employers/us-army.jpg", url: "https://www.army.mil/" },
      { name: "New York State Senate", logo: "assets/employers/ny-senate.jpg", url: "https://www.nysenate.gov/" },
      { name: "SeaX Ventures", logo: "assets/employers/seax-ventures.jpg", url: "https://seaxventures.vc/" },
      { name: "1752vc", logo: "assets/employers/1752vc.jpg", url: "https://www.1752.vc/" }
    ]
  },

  join: {
    heading: "Join CADA",
    status: "We recruit finance and policy analysts in the fall. Harvey Mudd engineers can reach out at any time.",
    button: "Get in touch",
    details: [
      {
        name: "Who can apply",
        text: "Finance and policy are open to students at all five Claremont Colleges. Engineering is open to Harvey Mudd students. Every class year is welcome, and you don't need a defense background."
      },
      {
        name: "Application",
        text: "A resume and two short questions: why you're interested in CADA and in aerospace and defense, and which team you'd like to join."
      },
      {
        name: "Interview",
        text: "Two rounds."
      },
      {
        name: "Commitment",
        text: "One all-team meeting a week. After that, each division splits up its own work, depending on how far along the project is."
      }
    ]
  },

  contact: {
    heading: "Contact",
    body: "Tell us what you're working on, or email us at",
    warning: "Please don't send anything classified, export controlled, or confidential through this form.",
    success: "Thanks, we got your message. Someone from the team will reply by email.",
    error: "That didn't send. Your message is still here; try again, or email us at"
  }
};
