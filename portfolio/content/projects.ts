import type { Project } from "@/types";

export const projects: readonly Project[] = [
  {
    slug: "wildfire-airsim",
    title: "Wildfire AirSim",
    subtitle: "Open-source drone simulator for wildfire monitoring research",
    tag: "Research · Robotics",
    summary:
      "Open-source robotics simulator for UAV-based wildfire monitoring, built with a 4-person team at Carnegie Mellon's AirLab. Used to prototype detection algorithms in realistic forest environments before field deployment, with thermal camera support and dynamic object spawning.",
    featured: true,
    period: "Jan 2022 — Jan 2023",
    role: "Research Software Engineer · Team Lead",
    team: "4-person research team",
    stack: ["C++", "Python", "Unreal Engine", "ROS", "Seaborn"],
    links: {
      external: [
        { label: "Project overview", href: "https://theairlab.org/wildfire/#simulator-wildfire-airsim" },
        { label: "AirLab, CMU", href: "https://theairlab.org" },
      ],
    },
    content: [
      {
        type: "heading",
        level: 2,
        text: "Context",
      },
      {
        type: "paragraph",
        text: "Field-testing wildfire-monitoring drones is expensive, dangerous, and impossible to repeat under controlled conditions. Researchers at Carnegie Mellon's AirLab needed a simulation platform where detection and navigation algorithms could be trained and evaluated against realistic fire scenarios before flying real hardware.",
      },
      {
        type: "paragraph",
        text: "I joined the team as a research software engineer and grew into a lead role, coordinating a 4-person group building Wildfire AirSim — a simulator that sits on top of Unreal Engine and Microsoft's AirSim plugin to give researchers a controllable forest-fire sandbox.",
      },
      {
        type: "heading",
        level: 2,
        text: "What I built",
      },
      {
        type: "list",
        items: [
          "Refactored the core simulation loop with cache-friendly data structures, cutting per-frame compute cost by roughly 35% across standard test scenes.",
          "Added thermal camera and dynamic object-spawning features to the Unreal pipeline, reducing start-up computation overhead by 50% by lazy-loading assets rather than pre-warming everything at boot.",
          "Built Python-side analysis tooling with Seaborn and NumPy to quantify camera detection performance across lighting, smoke density, and distance variables — a 15% accuracy improvement came directly from iterating on what those plots revealed.",
          "Coordinated branching, code review, and weekly planning for the 4-person team, keeping research iteration and engineering rigor in balance.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What made it hard",
      },
      {
        type: "paragraph",
        text: "Unreal Engine's threading model is unforgiving when you're pushing sensor data back and forth with a ROS client in real time. Getting deterministic, reproducible runs out of a physics-based simulator — so that two researchers running the same test actually saw the same results — required careful timestep management and a lot of profiling work with Unreal's GPU traces.",
      },
      {
        type: "paragraph",
        text: "The other non-obvious challenge was making the platform friendly to researchers who aren't C++ engineers. Most of the people using Wildfire AirSim wanted to write detection logic in Python and iterate fast, so the C++ surface needed to stay small, stable, and well-documented.",
      },
      {
        type: "heading",
        level: 2,
        text: "Outcome",
      },
      {
        type: "metric",
        items: [
          { label: "Simulation performance", value: "+35%" },
          { label: "Start-up overhead", value: "−50%" },
          { label: "Detection accuracy", value: "+15%" },
        ],
      },
      {
        type: "paragraph",
        text: "The simulator was released open-source and used by the lab as a testing ground for subsequent wildfire-detection research. Leading the project taught me that good research engineering is less about clever code and more about building something other people can move quickly on top of.",
      },
    ],
  },
  {
    slug: "orbital-tracker",
    title: "Orbital Tracker",
    subtitle: "Real-time tracking for 10,000+ satellites, physics computed on demand",
    tag: "Full-stack · Backend",
    summary:
      "A real-time satellite tracking system covering 10,000+ orbital objects, built on a Python/FastAPI async backend, PostgreSQL store, and React + CesiumJS 3D globe. Positions are computed on demand using SGP4 — the same propagator NASA uses operationally — with sub-50ms response times for single-satellite queries.",
    featured: true,
    period: "2025",
    role: "Solo build — end-to-end",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "React",
      "CesiumJS",
      "Docker",
      "pytest",
    ],
    links: {
      github: "https://github.com/cnguyen770/orbital-tracker",
      live: "https://orbital-tracker.vercel.app",
    },
    content: [
      {
        type: "heading",
        level: 2,
        text: "The problem",
      },
      {
        type: "paragraph",
        text: "Every satellite in orbit has a publicly available Two-Line Element set (TLE) describing its current trajectory. NASA's Celestrak feed publishes tens of thousands of them. The raw data is useless on its own — to know where something actually is right now, you need to run its TLE through an orbital propagator and transform the result from Earth-Centered Inertial coordinates into the lat/lng/altitude we can put on a map.",
      },
      {
        type: "paragraph",
        text: "Orbital Tracker is the system that does this end-to-end: ingest TLEs from Celestrak, store them in Postgres, compute live positions on demand, and render them on a 3D globe. Same math NASA uses operationally, packaged as a web app.",
      },
      {
        type: "heading",
        level: 2,
        text: "Architecture",
      },
      {
        type: "list",
        items: [
          "Backend: FastAPI with fully async request handling, SQLAlchemy 2.0, Alembic for migrations, and APScheduler running a daily TLE refresh job against Celestrak.",
          "Database: PostgreSQL with ~10,000 satellites. Queried through async sessions wired up as FastAPI dependencies so every request gets a clean, auto-closed transaction.",
          "Physics: the `sgp4` Python package for propagation, plus custom ECI-to-geodetic transforms and the haversine formula for geographic queries like 'which satellites are currently overhead.'",
          "Frontend: React with CesiumJS rendering a live 3D globe. Fetches position data from the API and renders satellites in real time.",
          "Deployment: Docker Compose for local dev, with the API and frontend deployed separately to handle build differences.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Things that broke",
      },
      {
        type: "paragraph",
        text: "Two problems stand out as the ones I actually learned from.",
      },
      {
        type: "heading",
        level: 3,
        text: "The async/sync driver split",
      },
      {
        type: "paragraph",
        text: "I picked asyncpg as the Postgres driver so the API could handle requests without blocking. Then I tried to run Alembic migrations and everything exploded — Alembic runs synchronously and can't speak to an async driver. The fix was to give Alembic its own sync driver (psycopg2) just for migrations while the app keeps using asyncpg at runtime. Two drivers, two lanes, same database. The moment I stopped treating 'the database connection' as one thing and started treating it as two separate use cases, the whole problem dissolved.",
      },
      {
        type: "heading",
        level: 3,
        text: "CPU-bound work in an async app",
      },
      {
        type: "paragraph",
        text: "SGP4 propagation is CPU-bound — pure math, no I/O. Running it inside an async handler blocks the event loop and every other request waits. The fix was to offload propagation to a thread pool via `asyncio.to_thread`, which keeps the event loop free for I/O while the physics runs elsewhere. This is the kind of bug that only shows up under concurrent load, which is exactly why it's worth knowing about.",
      },
      {
        type: "heading",
        level: 2,
        text: "By the numbers",
      },
      {
        type: "metric",
        items: [
          { label: "Satellites tracked", value: "10,000+" },
          { label: "Single-query latency", value: "<50ms" },
          { label: "Tests (unit/integration/E2E)", value: "54" },
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What I'd do next",
      },
      {
        type: "list",
        items: [
          "Cache SGP4 results at 1-second granularity — the math is deterministic, no reason to recompute 100 times a second for the ISS.",
          "Push position updates over WebSockets instead of polling, so the globe stays in sync without client-side timers.",
          "Port the propagation engine to C++ and call it from Python. SGP4 in C++ is an order of magnitude faster and would make this viable at full-catalog scale (~30,000 objects).",
        ],
      },
    ],
  },
  {
    slug: "parking-spot-detection",
    title: "ML Parking Spot Detection",
    subtitle: "Real-time computer vision for counting open parking spaces",
    tag: "Computer Vision",
    summary:
      "Real-time computer vision application that counts available parking spaces from camera feeds. Trained an SVM classifier hyper-tuned with GridSearchCV, achieving high accuracy on the benchmark dataset.",
    stack: ["Python", "OpenCV", "scikit-learn", "NumPy", "Matplotlib"],
    links: {
      github: "https://github.com/cnguyen770/CompVisionParking",
    },
    content: [
      {
        type: "heading",
        level: 2,
        text: "Context",
      },
      {
        type: "paragraph",
        text: "Large parking lots broadcast occupancy data in a form humans read easily — whether a spot has a car in it — but that cameras see as a tangle of pixels. The goal of this project was to build a lightweight, real-time classifier that could turn a single overhead camera feed into a live count of open spaces.",
      },
      {
        type: "heading",
        level: 2,
        text: "Approach",
      },
      {
        type: "list",
        items: [
          "Segmented the lot once into per-spot regions using a hand-calibrated mask, reducing the real-time task to classifying many small image patches instead of doing detection from scratch every frame.",
          "Trained a Support Vector Machine classifier on balanced empty/occupied patches, flattening each patch into a feature vector after light preprocessing.",
          "Used GridSearchCV to sweep the kernel, C, and gamma hyperparameters, cross-validating against held-out frames to protect against overfitting a single camera angle.",
          "Wrapped the trained model with OpenCV for per-frame inference, producing an annotated overlay with a running count of open spaces.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Results",
      },
      {
        type: "metric",
        items: [
          { label: "Benchmark accuracy", value: "100%" },
          { label: "Inference", value: "Real-time" },
        ],
      },
      {
        type: "paragraph",
        text: "The classifier hit 100% on the benchmark dataset and ran comfortably in real time on a laptop. The main thing the project reinforced for me: when you can constrain a problem well (here, by fixing the camera angle and pre-segmenting spots), a classical model plus careful feature engineering often beats reaching for a deep network.",
      },
    ],
  },
  {
    slug: "deep-learning-models",
    title: "Deep Learning Models",
    subtitle: "MLP, CNN, and RNN architectures across image, text, and tabular data",
    tag: "Deep Learning",
    summary:
      "Built and tuned MLP, CNN, and RNN architectures across image, text, and tabular datasets. Generated learning curves and performance reports, achieving over 90% accuracy on multiple benchmark tasks.",
    stack: ["Python", "PyTorch", "scikit-learn", "NumPy", "Matplotlib"],
    links: {
      github: "https://github.com/cnguyen770/ECS189G_Winter_2025_Source_Code_Template",
    },
    content: [
      {
        type: "heading",
        level: 2,
        text: "Context",
      },
      {
        type: "paragraph",
        text: "A coursework-driven deep-dive through the three architectures that cover most practical deep learning today — multilayer perceptrons for tabular data, CNNs for images, and RNNs for sequences — with emphasis on actually understanding what was happening rather than copy-pasting working configurations.",
      },
      {
        type: "heading",
        level: 2,
        text: "What I worked on",
      },
      {
        type: "list",
        items: [
          "Implemented each architecture from primitives in PyTorch, then iterated on hyperparameters and regularization strategies while logging learning curves for every run.",
          "Used the curves to diagnose specific failure modes — a gap between train and validation loss pointing to overfitting, a noisy validation signal pointing to a too-large learning rate — rather than treating accuracy as a single number.",
          "Wrote up comparison reports across datasets, including where the 'obvious' architecture underperformed and why.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Takeaway",
      },
      {
        type: "paragraph",
        text: "Achieved over 90% accuracy on several benchmark tasks, but the more useful outcome was building intuition for reading a loss curve and knowing which knob to turn next. That skill generalizes well past this project.",
      },
    ],
  },
  {
    slug: "netflix-clone",
    title: "Full-Stack Netflix Clone",
    subtitle: "Responsive streaming UI with Firebase auth and the TMDb API",
    tag: "Full-stack",
    summary:
      "Responsive streaming UI with Firebase authentication and the TMDb API for live movie data. Users can browse titles, play trailers, and manage accounts — deployed on Vercel.",
    stack: ["React", "Firebase", "Vite", "TMDb API", "JavaScript"],
    links: {
      github: "https://github.com/cnguyen770/NetflixClone",
    },
    content: [
      {
        type: "heading",
        level: 2,
        text: "Context",
      },
      {
        type: "paragraph",
        text: "A hands-on exercise in building a complete consumer product end-to-end — authentication, live data, UI polish, deployment — rather than the usual weekend-project tutorial scope.",
      },
      {
        type: "heading",
        level: 2,
        text: "Stack decisions",
      },
      {
        type: "list",
        items: [
          "React + Vite for the frontend — Vite's dev experience is substantially faster than Create-React-App, which mattered when iterating on layout.",
          "Firebase Authentication for email/password sign-in because the scope didn't justify running my own auth service.",
          "The TMDb API for movie metadata and trailers, cached lightly on the client to avoid hammering the endpoint on navigation.",
          "Vercel for deployment, with preview branches wired to every push for safe iteration.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What I learned",
      },
      {
        type: "paragraph",
        text: "Cloning a product you use is a great forcing function because you can't hide from UX shortcuts — you'll notice them every time you open it. Handling authentication state transitions cleanly (loading, signed-out, signed-in, error) turned out to be more interesting than the video playback itself.",
      },
    ],
  },
  {
    slug: "unix-systems",
    title: "UNIX Operating Systems Project",
    subtitle: "Shell, utilities, and multi-threaded web server in C++",
    tag: "Systems",
    summary:
      "A four-project sequence in systems programming: UNIX utilities, a custom shell, a multi-threaded HTTP server, and a block-based file system with inodes and directory hierarchy — all in C++",
    stack: ["C++", "UNIX Syscalls", "Docker", "Git"],
    links: {
      github: "https://github.com/cnguyen770/OperatingSystems",
    },
    content: [
      {
        type: "heading",
        level: 2,
        text: "Context",
      },
      {
        type: "paragraph",
        text: "An operating-systems course sequence that rebuilt familiar UNIX tools from the syscall layer up, then pushed into concurrent systems work. The goal was to develop the kind of mental model for processes, file descriptors, and memory that only comes from writing the pieces yourself.",
      },
      {
        type: "heading",
        level: 2,
        text: "Components",
      },
      {
        type: "list",
        items: [
          "wcat, wgrep, wzip, wunzip — reimplementations of cat, grep, and basic run-length compression using only low-level syscalls (open, read, write), with careful error handling and buffered I/O.",
          "wish — a custom shell supporting process creation via fork/execv, redirection with dup2, parallel execution with & separators, and both interactive and batch modes.",
          "Multi-threaded web server — a small HTTP server using a thread pool, concurrent request handling, and a simple static-file cache.",
          "Local file system — a minimal inode-based file system mounted over a flat disk image, exposing basic read/write/create/unlink operations.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What stuck",
      },
      {
        type: "paragraph",
        text: "Concurrency is the part I came away respecting the most. Writing wish's parallel execution felt straightforward right up until I added redirection and realized how many places a dup2 call could silently leak a file descriptor. Building systems at this level made every abstraction above them — Docker, containers, async runtimes — feel less magical and more approachable.",
      },
    ],
  },
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}
