import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactList } from "@/components/contact-list";
import { Glyph, type GlyphName } from "@/components/glyph";
import { PostList } from "@/components/post-list";
import { ProjectList } from "@/components/project-list";
import { PullRequestList } from "@/components/pull-request-list";
import { Support } from "@/components/support";
import { getAllBlogs } from "@/lib/getBlogs";
import { apps, ml, pullRequests, saas } from "@/lib/projects";
import { siteUrl, socials } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: siteUrl },
};

const links: { icon: GlyphName; label: string; href: string }[] = [
  { icon: "email", label: "Email", href: `mailto:${socials.email}` },
  { icon: "github", label: "GitHub", href: socials.github },
  { icon: "linkedin", label: "LinkedIn", href: socials.linkedin },
  { icon: "x", label: "X", href: socials.x },
];

function External({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-link"
    >
      {children}
    </a>
  );
}

export default function Home() {
  const posts = getAllBlogs();

  return (
    <main className="mx-auto max-w-[1120px] px-6 pt-6 lg:pt-14">
      <div className="columns-3-aligned">
        <Image
          src="/portrait.webp"
          alt="Aftaab Siddiqui drinking from a mug"
          width={1020}
          height={1020}
          priority
          unoptimized
          className="aspect-square rounded-[4%] w-52 lg:w-full"
        />
        <section
          aria-label="About"
          className="intro mt-6 lg:col-span-2 lg:mt-0"
        >
          <h1 className="text-[2.5rem] font-medium leading-[1.05] tracking-[-0.035em] sm:text-[3.25rem]">
            Aftaab Siddiqui
          </h1>
          <div className="mt-6 max-w-[38rem] space-y-4 text-pretty text-lg leading-relaxed text-soft lg:max-w-none lg:text-base lg:leading-relaxed min-[1100px]:text-lg min-[1100px]:leading-relaxed">
            <p className="text-ink">
              I’m an independent developer and designer in India. I make apps
              for iPhone, Mac, Apple Watch and Android, and a few web products.
            </p>
            <p>
              I live with OCD, and I built{" "}
              <External href="https://patternsocd.com">Patterns</External>{" "}
              because I needed it. Some of my other apps began as things I
              wanted for myself, and some as ideas I was curious about.
            </p>
            <p>
              The apps come out under{" "}
              <External href="https://www.launchdoor.studio">
                Launchdoor
              </External>{" "}
              and{" "}
              <External href="https://www.gentlelooplabs.com">
                Gentleloop Labs
              </External>
              , and the machine learning tools under{" "}
              <External href="https://www.cachevector.org">
                CacheVector
              </External>
              . I also take on client work.
            </p>
          </div>
          <ul className="-ml-0.5 mt-8 flex gap-x-5 text-soft lg:-mb-0.5 lg:mt-auto">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  aria-label={l.label}
                  title={l.label}
                  {...(l.icon !== "email" && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="nav-link relative block after:absolute after:-inset-2.5"
                >
                  <Glyph name={l.icon} className="h-6 w-6" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="apps" className="section">
        <h2 className="section-title">Apps</h2>
        <ProjectList projects={apps} />
      </section>

      <section id="saas" className="section">
        <h2 className="section-title">SaaS</h2>
        <ProjectList projects={saas} />
      </section>

      <section id="ml" className="section">
        <h2 className="section-title">ML</h2>
        <ProjectList projects={ml} />
      </section>

      <section id="open-source" className="section">
        <h2 className="section-title">Open-source PRs</h2>
        <PullRequestList items={pullRequests} />
        <p className="mt-4 text-[15px]">
          <External href={socials.github}>More on GitHub</External>
        </p>
      </section>

      <section id="writing" className="section">
        <h2 className="section-title">Writing</h2>
        <PostList posts={posts.slice(0, 6)} />
        <p className="mt-4 text-[15px]">
          <Link href="/blog" className="text-link">
            All {posts.length} posts
          </Link>
        </p>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Contact</h2>
        <p className="mt-3 text-soft">
          I take on client work for iOS, Mac and Flutter apps. Email is the
          quickest way to reach me.
        </p>
        <ContactList />
      </section>

      <section id="support" className="section">
        <h2 className="section-title">Support</h2>
        <div className="mt-3">
          <Support>
            My open-source projects are free to use. If one of them helps you,
            you can buy me a coffee.
          </Support>
        </div>
      </section>
    </main>
  );
}
