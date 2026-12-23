import { GlyphTile } from "@/components/glyph";
import { ListRow } from "@/components/list-row";
import type { PullRequest } from "@/lib/projects";

export function PullRequestList({ items }: { items: PullRequest[] }) {
  return (
    <ul className="-mx-3 mt-3">
      {items.map((pr) => (
        <li key={`${pr.repo}#${pr.number}`}>
          <ListRow
            icon={<GlyphTile name="merge" />}
            name={pr.project}
            description={pr.description}
            link={pr.repo}
            detail={`Merged ${pr.merged}`}
            href={`https://github.com/${pr.repo}/pull/${pr.number}`}
          />
        </li>
      ))}
    </ul>
  );
}
