// Keep career facts and contact destinations together for future updates.
export const profile = {
  email: "kulcsarzsolt15@gmail.com",
  linkedin: "https://www.linkedin.com/in/kulcsarzsolt/",
  github: "https://github.com/zsoltkulcsar",
  cv: "https://drive.google.com/file/d/1jpeWiSV63Qe1lLzMtobfN5cthdvuLeMu/view?usp=sharing",
};
export const experience = [
  {
    company: "RebelDot",
    role: ".NET Engineer",
    period: "Oct 2025 – Present",
    current: true,
  },
  { company: "Endava", role: ".NET Engineer", period: "May – Sep 2025" },
  {
    company: "IT Perspectives",
    role: ".NET Software Developer",
    period: "Aug 2022 – Feb 2025",
    points: [
      "Contributed to a legacy system’s migration to .NET Core, using MediatR and CQRS to improve its architecture.",
      "Worked on architecture and technology selection, user management, unit testing, and data protection with Always Encrypted.",
      "Developed across the stack with React in an agile team.",
    ],
    tech: ["C#", ".NET Core", "CQRS", "MediatR", "React", "SQL"],
  },
  {
    company: "IT Perspectives",
    role: "Software Development Intern",
    period: "Jun – Aug 2022",
    description:
      "Built the backend of a library management system with .NET and MVC, learning professional development practices with a mentor.",
  },
];
export const projects = [
  {
    name: "Cloud-native e-commerce",
    kind: "Architecture study",
    description:
      "An educational project using ASP.NET microservices to practise domain-driven design and Clean Architecture.",
    tech: ["ASP.NET", "gRPC", "Docker", "RabbitMQ", "Redis"],
    detail:
      "Service communication with gRPC, messaging with RabbitMQ, caching with Redis, and a YARP reverse proxy. The project provided a way to practise SOLID principles and separation of concerns with MediatR.",
  },
  {
    name: "Personal finance management",
    kind: "Microservices study",
    description:
      "Exploring resilient services with .NET and AWS, including event-driven patterns and container deployment.",
    tech: [".NET", "AWS", "Docker", "Kafka"],
    detail:
      "A learning project covering CQRS, service discovery, and event sourcing. Areas of exploration include AWS Cognito, ECS, Cloud Map, RabbitMQ, and Apache Kafka, across serverless and container-based architectures.",
  },
  {
    name: "Time tracking application",
    kind: "Personal project",
    description:
      "A Toggl Track-inspired application, built to explore a time-tracking workflow I could tailor to my own needs.",
    tech: ["React", ".NET", "GraphQL"],
    detail:
      "Using Toggl Track prompted me to explore building my own version. The project brings together a React interface, a .NET backend, and GraphQL while giving me room to experiment with my preferred features.",
  },
];
export const expertise = [
  {
    name: "Backend & APIs",
    tools: "C# · ASP.NET · Entity Framework Core · REST · gRPC · GraphQL",
  },
  {
    name: "Architecture & data",
    tools: "Clean Architecture · DDD · CQRS · SQL · Redis · MediatR",
  },
  {
    name: "Cloud & messaging",
    tools: "Docker · AWS · Azure · RabbitMQ · MassTransit · Kafka",
  },
  {
    name: "Across the stack",
    tools: "React · JavaScript · HTML · CSS · Tailwind CSS",
  },
  {
    name: "Currently exploring",
    tools: "AI engineering · Event sourcing · Cloud-native systems",
  },
];
