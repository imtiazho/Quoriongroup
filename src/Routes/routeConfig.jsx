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
        lazy: async () => {
          const { default: HomePage } = await import("../Pages/HomePage/HomePage.jsx");
          return { Component: HomePage };
        },
      },
      {
        path: "contact",
        lazy: async () => {
          const { default: ContactPage } = await import("../Pages/ContactPage/ContactPage.jsx");
          return { Component: ContactPage };
        },
      },
      {
        path: "services/ai-automation",
        lazy: async () => {
          const { default: AIAutomationPage } = await import("../Pages/AIAutomationPage/AIAutomationPage.jsx");
          return { Component: AIAutomationPage };
        },
      },
      {
        path: "services/cybersecurity",
        lazy: async () => {
          const { default: CybersecurityPage } = await import("../Pages/CybersecurityPage/CybersecurityPage.jsx");
          return { Component: CybersecurityPage };
        },
      },
      {
        path: "services/digital-business-services",
        lazy: async () => {
          const { default: DigitalBusinessServicesPage } = await import("../Pages/DigitalBusinessServicesPage/DigitalBusinessServicesPage.jsx");
          return { Component: DigitalBusinessServicesPage };
        },
      },
      {
        path: "*",
        lazy: async () => {
          const { default: ErrorPage } = await import("../Pages/ErrorPage/ErrorPage.jsx");
          return { Component: ErrorPage };
        },
      },
    ],
  },
];

