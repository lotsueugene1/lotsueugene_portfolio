import { About, Gallery, Music, Person, Social, Work } from "@/types";
import { SmartLink, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Eugene",
  lastName: "Lotsu",
  name: "Eugene Lotsu",
  role: "Software Engineer & Computational Researcher",
  avatar: "/images/eugene/profile.jpg",
  email: "lotsueugene@gmail.com",
  phone: "+1 (816) 977-5825",
  sameAs: [
    "https://github.com/lotsueugene1",
    "https://www.linkedin.com/in/lotsueugene",
    "https://builder.aws.com/community/%40eugenelotsu",
  ],
  location: "America/Chicago",
  locationLabel: "Liberty, Missouri",
  languages: ["English"],
  locale: "en",
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/lotsueugene1",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/lotsueugene",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:+18169775825",
    essential: true,
  },
];

const about: About = {
  path: "/",
  label: "About",
  title: "Eugene Lotsu | Software Engineer & Computational Researcher",
  description:
    "Eugene Lotsu is a software engineer and computational researcher building agentic AI systems, and scientific computing tools.",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
      <Text as="p" variant="body-default-l">
      I&apos;m a Computer Science student at William Jewell College with interests
      in artificial intelligence, applied mathematics, computational biology,
      and software engineering. My current research investigates the accuracy
      and convergence of numerical methods for solving partial differential
      equations, with a growing interest in scientific machine learning and
      its applications to biological systems. Beyond research, I build
      production-grade software spanning agentic AI, marketplace infrastructure,
      payment systems, geospatial search, and scalable full-stack applications.
      </Text>
        <SmartLink
          href="/gallery"
          prefixIcon="gallery"
          suffixIcon="chevronRight"
          style={{
            color: "var(--neutral-on-background-strong)",
            fontWeight: 600,
            textDecoration: "underline",
            textUnderlineOffset: "0.25em",
          }}
        >
          If you&apos;re curious what I look like behind the work, view my gallery
        </SmartLink>
      </>
    ),
  },
  work: {
    display: true,
    title: "Experience & Research",
    experiences: [
      {
        company: "Wallot Research",
        timeframe: "Aug 2026 to Present",
        role: "Undergraduate Research Fellow",
        achievements: [
          <>
            Investigating the accuracy and convergence of the Variational
            Iteration Method (VIM) for solving partial differential equations,
            with an emphasis on heat and wave equations
          </>,
          <>
            Developing reproducible computational experiments using SageMath,
            Python, NumPy, and Matplotlib to benchmark approximate solutions
            against analytical solutions and quantify convergence behavior
            across multiple error tolerances.
          </>,
          <>
            Analyzing the effects of initial conditions, frequency, and
            amplitude on convergence rates, finding that higher-frequency
            initial conditions require more iterations to achieve comparable
            accuracy.
          </>,
          <>
          Conducting literature reviews on numerical methods and scientific
          machine learning, including Physics-Informed Neural Networks
          (PINNs), Fourier Neural Operators (FNOs), and DeepONet.
          </>,
        ],
        images: [],
      },
      {
        company: "VECINTI",
        timeframe: "Present",
        role: "Software Engineer",
        achievements: [
          <>
            Architected and shipped the{" "}
            <SmartLink href="/work/vecinti-marketplace">
              VECINTI marketplace and agent platform
            </SmartLink>{" "}
            in Next.js, TypeScript, and PostgreSQL with a timezone-aware booking engine spanning six
            service types, concurrent cart holds, resource allocation, and PostGIS search.
          </>,
          <>
            Built an Amazon Bedrock agent with 35 tools, scoped permissions, and human approval for
            state-changing operations, integrated with calendar, email/SMS, 13 cron jobs, and 13
            signed webhooks.
          </>,
          <>
            Implemented Stripe Connect payments, provider payouts, subscriptions, identity
            verification, refunds, disputes, and processing for 21+ webhook events.
          </>,
        ],
        images: [],
      },
      {
        company: "National Student Research Institution",
        timeframe: "Summer 2026",
        role: "AI/ML Researcher, Summer Research Hackathon",
        achievements: [
          <>
            Investigated how real-world image transformations affect CLIP-based AI-generated image
            detectors in a{" "}
            <SmartLink href="/work/clip-detector-robustness">
              robustness study with more than 120,000 evaluations
            </SmartLink>
            ; the work was recognized among the Top 100 submissions.
          </>,
          <>
            Designed a PyTorch and scikit-learn pipeline that ran 120,000+ image evaluations across
            10 transformations and five severity levels.
          </>,
          <>
            Measured degradation across AUROC, F1, precision, recall, and accuracy under
            compression, resizing, cropping, blur, noise, and screenshot-style transformations.
          </>,
        ],
        images: [],
      },
      {
        company: "Excelerate × Saint Louis University",
        timeframe: "Aug 2025 to Sep 2025",
        role: "Data Analyst Associate Intern & Project Lead",
        achievements: [
          <>
            Cleaned and analyzed six datasets with Python, Pandas, and SQL to identify patterns in
            engagement and opportunity distribution.
          </>,
          <>
            Developed an interactive Looker Studio and Python dashboard surfacing four KPI trends
            and translated the findings into stakeholder recommendations.
          </>,
          <>
            Led a cross-functional team through weekly analytical deliverables, coordinating
            analysis, interpretation, and presentation.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education & Recognition",
    institutions: [
      {
        name: "William Jewell College",
        description: (
          <>
            <strong>B.S. in Computer Science</strong>
            <br />
            <strong>Relevant coursework</strong>
            <br />
            Data Structures and Algorithms
            <br />
            Differential Equations, Discrete Mathematics, Calculus I and II
            <br />
            Probability and Statistics
            <br />
            Computer Networks
            <br />
            Database Systems (SQL and NoSQL)
          </>
        ),
      },
      {
        name: "Awards & Involvement",
        description: (
          <>
            Wallot Research Undergraduate Research Fellow, 2026
            <br />
            Top 100, NSRI Summer Research Hackathon, 2026
            <br />
            Semifinalist and Top 1,000, AWS 10,000 AIdeas Competition
            <br />
            Dean&apos;s List for four consecutive semesters
            <br />
            Selected participant, HackMIT 2026, where I built{" "}
            <SmartLink href="/work/structor">STRUCTOR</SmartLink>
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Programming & Systems",
        description: (
          <>Production software, data pipelines, APIs, relational data, and modern web systems.</>
        ),
        tags: [
          { name: "Python", icon: "python" },
          { name: "TypeScript", icon: "typescript" },
          { name: "JavaScript", icon: "javascript" },
          { name: "SQL", icon: "postgresql" },
          { name: "R" },
        ],
        images: [],
      },
      {
        title: "Machine Learning & Scientific Computing",
        description: (
          <>Model evaluation, numerical experiments, statistical analysis, and neural methods.</>
        ),
        tags: [
          { name: "PyTorch", icon: "pytorch" },
          { name: "scikit-learn" },
          { name: "NumPy" },
          { name: "SciPy" },
          { name: "Pandas" },
          { name: "OpenAI CLIP" },
        ],
        images: [],
      },
      {
        title: "Research",
        description: (
          <>
            Experimental design, reproducible research, literature review, data visualization, and
            quantitative model evaluation.
          </>
        ),
        tags: [
          { name: "Jupyter" },
          { name: "R Markdown / Quarto" },
          { name: "LaTeX" },
          { name: "Git / GitHub", icon: "github" },
        ],
        images: [],
      },
      {
        title: "Platforms & Infrastructure",
        description: (
          <>Cloud services, containers, payments, and production deployment workflows.</>
        ),
        tags: [
          { name: "AWS" },
          { name: "Docker", icon: "docker" },
          { name: "Next.js", icon: "nextjs" },
          { name: "PostgreSQL", icon: "postgresql" },
        ],
        images: [],
      },
    ],
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: "AI & Software Engineering Projects | Eugene Lotsu",
  description:
    "Selected AI research, agentic systems, data platforms, and software engineering projects by Eugene Lotsu.",
};

const music: Music = {
  path: "/music",
  label: "Music",
  title: "Music Eugene Lotsu is listening to",
  description: "See what Eugene Lotsu is playing on Spotify or listened to most recently.",
  playlistUrl: "https://open.spotify.com/playlist/2lKX96airSmzFWA5BH0Qkk",
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: "Gallery by Eugene Lotsu",
  description: "Selected moments from Eugene Lotsu's work, research, and life.",
  images: [
    {
      src: "/images/eugene/hackmit-2026.jpg",
      alt: "Eugene Lotsu standing beside the HackMIT 2026 banner",
      orientation: "vertical",
    },
    {
      src: "/images/eugene/formal-portrait.jpg",
      alt: "Eugene Lotsu in a black suit",
      orientation: "vertical",
    },
    {
      src: "/images/eugene/mirror-portrait.jpg",
      alt: "Eugene Lotsu taking a mirror portrait",
      orientation: "vertical",
    },
    {
      src: "/images/eugene/structor-demo.jpg",
      alt: "Eugene Lotsu's STRUCTOR project displayed at HackMIT 2026",
      orientation: "vertical",
    },
  ],
};

export { person, social, about, work, gallery, music };
