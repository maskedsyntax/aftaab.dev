import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="dim-list -mx-3 mt-3">
      {projects.map((p) => (
        <li key={p.logo}>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            data-logo={p.logo}
            className="project-row rounded-xl px-3 py-1.5"
          >
            <Image
              src={`/logos/${p.logo}.webp`}
              alt=""
              width={24}
              height={24}
              unoptimized
              className="logo-tile project-logo h-6 w-6"
            />
            <span className="font-medium">{p.name}</span>
            <span className="project-description text-pretty text-soft">
              {p.description}
            </span>
            <span className="project-detail row-detail">{p.detail}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
