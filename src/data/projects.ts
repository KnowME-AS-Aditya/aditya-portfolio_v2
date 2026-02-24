// src/data/projects.ts

export type ProjectType =
  | 'enterprise'
  | 'systems'
  | 'computer-vision'
  | 'iot'
  | 'product-engineering';

export type Project = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  architecture: string[];
  stack: string[];
  type: ProjectType;
  image: string;                 // ← NEW: backdrop image URL
  imageAlt: string;              // ← NEW: accessibility
  links?: {
    github?: string;
    docs?: string;
  };
  featured?: boolean;
};

// Type-based accent colors (exported for use in components)
export const TYPE_ACCENTS: Record<ProjectType, string> = {
  'enterprise': '#FF6B00',
  'systems': '#B8AFA6',
  'computer-vision': '#FF6B00',
  'iot': '#B8AFA6',
  'product-engineering': '#FF6B00',
};

export const projects: Project[] = [
  {
    id: "smart-santa-ai",
    title: "Smart Santa AI",
    subtitle: "AI-Driven Secret Santa & Intelligent Gifting Platform",
    summary:
      "A full-stack AI gifting platform that modernizes Secret Santa events with intelligent gift recommendations, real-time participant coordination, and context-aware personalization using LLM pipelines and behavioral signals.",
    architecture: [
      "Users create or join Secret Santa events with role-based access (host, participant)",
      "Questionnaire engine collects structured + free-text recipient context",
      "Backend LLM pipeline transforms user inputs into semantic gift search queries",
      "Serper API shopping search fetches live product candidates",
      "Relevance scoring layer filters low-quality or generic results",
      "LLM reranking layer selects high-confidence, context-matched gifts",
      "Fallback intelligence layer ensures graceful degradation when AI confidence is low",
      "REST APIs deliver curated gift results and event state to frontend",
      "Frontend dashboard manages events, wishlists, and AI interactions in real time"
    ],
    stack: [
      "Node.js",
      "Express",
      "Local LLM (Ollama + Qwen)",
      "Serper API",
      "React",
      "TailwindCSS",
      "WebSockets",
      "REST APIs"
    ],
    type: "product-engineering",
    image: "/images/projects/1.webp",  // ← Your screenshot
    imageAlt: "Smart Santa AI dashboard showing gift recommendations",
    featured: true,
  },
  {
    id: "node-aurion",
    title: "Node.Aurion",
    subtitle: "Remote IoT Telemetry & Analytics Pipeline",
    summary:
      "A modular IoT telemetry platform that ingests sensor data securely, processes it through a backend pipeline, and exposes real-time and historical insights with ML-readiness.",
    architecture: [
      "Sensors generate telemetry at fixed intervals",
      "MQTT over TLS publishes data to HiveMQ Cloud",
      "FastAPI backend subscribes, validates, and stores telemetry",
      "ML inference layer invoked for predictions and anomaly detection",
      "REST and WebSocket APIs expose live and historical data",
    ],
    stack: [
      "Raspberry Pi",
      "MQTT",
      "FastAPI",
      "Python",
      "SQLite",
      "WebSockets",
    ],
    type: "systems",
    image: "/images/projects/2.webp",  // ← Your screenshot
    imageAlt: "Node.Aurion telemetry dashboard with real-time sensor data",
    featured: true,
  },
  {
    id: "virtual-painter",
    title: "AI Virtual Painter",
    subtitle: "Gesture-Based Drawing with Computer Vision",
    summary:
      "An interactive drawing system that translates hand gestures into real-time strokes using computer vision, optimized for low-latency interaction.",
    architecture: [
      "Webcam frames captured and processed in real time",
      "MediaPipe detects and tracks hand landmarks",
      "OpenCV maps gestures to drawing primitives",
      "Optimized pipeline reduces end-to-end latency",
    ],
    stack: ["Python", "OpenCV", "MediaPipe", "Computer Vision"],
    links: {
      github: "https://github.com/KnowME-AS-Aditya/ArtFlowPi",
    },
    type: "computer-vision",
    image: "/images/projects/4.webp",  // ← AI generated
    imageAlt: "Hand gesture being tracked with digital paint strokes",
  },
  {
    id: "alive-human-detection",
    title: "Alive Human Detection Bot",
    subtitle: "Embedded IoT System for Disaster Response",
    summary:
      "A sensor-driven embedded system designed to detect human presence in disaster environments and stream indicators to a cloud dashboard.",
    architecture: [
      "ESP32 collects motion, distance, and vital indicators",
      "Sensor fusion logic reduces false positives",
      "Telemetry transmitted to cloud services",
      "Dashboard provides situational awareness for responders",
    ],
    stack: ["ESP32", "Embedded C++", "IoT Sensors", "Cloud Integration"],
    links: {
      github: "https://github.com/KnowME-AS-Aditya/Alive_human_detection_bot",
    },
    type: "iot",
    image: "/images/projects/5.webp", 
    imageAlt: "Robotic sensor system detecting human presence in debris",
  },
];