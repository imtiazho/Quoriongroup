import RouteErrorBoundary from "./RouteErrorBoundary.jsx";

export const routes = [
  {
    path: "/",
    lazy: async () => {
      const { default: RootLayout } = await import("../Layouts/RootLayout/RootLayout.jsx");
      return { Component: RootLayout };
    },
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        index: true,
        handle: { title: "Home - Quorion" },
        lazy: async () => {
          const { default: HomePage } = await import("../Pages/HomePage/HomePage.jsx");
          return { Component: HomePage };
        },
      },
      {
        path: "contact",
        handle: { title: "Contact - Quorion" },
        lazy: async () => {
          const { default: ContactPage } = await import("../Pages/ContactPage/ContactPage.jsx");
          return { Component: ContactPage };
        },
      },
      {
        path: "/ai-automation",
        handle: { title: "AI & Automation - Quorion" },
        lazy: async () => {
          const { default: AIAutomationPage } = await import("../Pages/AIAutomationPage/AIAutomationPage.jsx");
          return { Component: AIAutomationPage };
        },
      },
      {
        path: "/cybersecurity",
        handle: { title: "Cybersecurity - Quorion" },
        lazy: async () => {
          const { default: CybersecurityPage } = await import("../Pages/CybersecurityPage/CybersecurityPage.jsx");
          return { Component: CybersecurityPage };
        },
      },
      {
        path: "/digital-business-services",
        handle: { title: "Digital Business Services - Quorion" },
        lazy: async () => {
          const { default: DigitalBusinessServicesPage } = await import("../Pages/DigitalBusinessServicesPage/DigitalBusinessServicesPage.jsx");
          return { Component: DigitalBusinessServicesPage };
        },
      },
      {
        path: "/about",
        handle: { title: "About - Quorion" },
        lazy: async () => {
          const { default: About } = await import("../Pages/About/About.jsx");
          return { Component: About };
        },
      },
      {
        path: "/services",
        handle: { title: "Service - Quorion" },
        lazy: async () => {
          const { default: Services } = await import("../Pages/Services/Services.jsx");
          return { Component: Services };
        },
      },
      {
        path: "*",
        handle: { title: "Page Not Found - Quorion" },
        lazy: async () => {
          const { default: ErrorPage } = await import("../Pages/ErrorPage/ErrorPage.jsx");
          return { Component: ErrorPage };
        },
      },
    ],
  },
];

