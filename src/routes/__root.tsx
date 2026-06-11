import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-script text-7xl text-foreground">404</h1>
        <h2 className="mt-4 font-serif text-2xl text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for has drifted into dusk.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-foreground text-background text-[11px] uppercase tracking-[0.22em] px-6 py-3 hover:bg-accent transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-2xl">Something went quiet</h1>
        <p className="mt-2 text-sm text-muted-foreground">Try refreshing the page.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-foreground text-background text-[11px] uppercase tracking-[0.22em] px-5 py-3"
          >
            Try again
          </button>
          <a href="/" className="border border-border text-[11px] uppercase tracking-[0.22em] px-5 py-3">
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Lova Dusk — Inspired by dusk, designed for you" },
      {
        name: "description",
        content:
          "Lova Dusk is a quiet luxury label crafting timeless pieces for those who appreciate understated elegance.",
      },
      { name: "author", content: "Lova Dusk" },
      { property: "og:title", content: "Lova Dusk — Inspired by dusk, designed for you" },
      { property: "og:description", content: "Lova Dusk is a premium minimal luxury clothing brand website." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Lova Dusk" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Lova Dusk — Inspired by dusk, designed for you" },
      { name: "description", content: "Lova Dusk is a premium minimal luxury clothing brand website." },
      { name: "twitter:description", content: "Lova Dusk is a premium minimal luxury clothing brand website." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/43c6cd2c-d06b-48a0-856c-8c6f3d30a97c/id-preview-b78a2685--43b892fc-8ac9-4483-92ec-97d6cf8e0ce5.lovable.app-1779790962152.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/43c6cd2c-d06b-48a0-856c-8c6f3d30a97c/id-preview-b78a2685--43b892fc-8ac9-4483-92ec-97d6cf8e0ce5.lovable.app-1779790962152.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Allura&family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@300;400;500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </QueryClientProvider>
  );
}
