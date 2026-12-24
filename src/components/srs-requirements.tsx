import { useRef, useState } from "react";

import { Choice } from "@/components/choice";
import { SrsCard } from "@/components/srs-card";
import type { Srs, SrsRequirement } from "@/data/srs";
import { cn } from "@/lib/utils";

const Requirement = ({
  requirement,
  number,
  isMarked,
  isDimmed,
  userNames,
  repo,
}: {
  requirement: SrsRequirement;
  number: number;
  isMarked: boolean;
  isDimmed: boolean;
  userNames: string;
  repo: string | null;
}) => (
  <li
    id={`r${number}`}
    data-marked={isMarked}
    className="border-border border-b"
  >
    <details className="srs-details group">
      <summary className="grid list-none grid-cols-[2.25rem_1fr_auto] gap-x-2 py-4 [&::-webkit-details-marker]:hidden">
        <span className="text-muted-foreground pt-0.5 text-xs tabular-nums">
          R{number}
        </span>
        <span>
          <span
            className={cn(
              "text-sm font-medium transition-colors sm:text-base",
              isDimmed && "text-muted-foreground"
            )}
          >
            <span className="marker-stroke">{requirement.title}</span>
          </span>
          <span
            className={cn(
              "text-muted-foreground mt-1 block text-sm leading-relaxed transition-opacity",
              isDimmed && "opacity-60"
            )}
          >
            {requirement.text}
          </span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="mt-1 size-3.5 transition-transform duration-300 group-open:rotate-45"
        >
          <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" />
        </svg>
      </summary>
      <div className="bg-muted/60 mb-4 ml-0 rounded-2xl p-5 text-sm sm:ml-11">
        <p className="leading-relaxed">{requirement.how}</p>
        <p className="text-muted-foreground mt-3 text-xs leading-relaxed">
          {requirement.status === "built" ? "Built" : "Partly built"}. For{" "}
          {userNames}.
        </p>
        {repo && requirement.source ? (
          <a
            href={`${repo}/blob/HEAD/${requirement.source}`}
            target="_blank"
            rel="noreferrer"
            className="link mt-2 inline-block py-1 text-xs break-all"
          >
            {requirement.source}
          </a>
        ) : null}
      </div>
    </details>
  </li>
);

/**
 * The requirements list, traced by role: picking a person marks what the
 * system does for them.
 */
export const SrsRequirements = ({ srs }: { srs: Srs }) => {
  const [userId, setUserId] = useState<string | null>(null);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  const names = new Map(srs.users.map(({ id, name }) => [id, name]));
  const markedCount = srs.requirements.filter(
    ({ users }) => userId !== null && users.includes(userId)
  ).length;

  const toggleAll = () => {
    const next = !isAllOpen;
    for (const details of listRef.current?.querySelectorAll("details") ?? []) {
      details.open = next;
    }
    setIsAllOpen(next);
  };

  return (
    <SrsCard title="What it has to do">
      <div>
        <p className="text-muted-foreground text-sm">
          Pick a person to mark what the system does for them.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {srs.users.map(({ id, name, goal }) => (
            <Choice
              key={id}
              isOn={userId === id}
              onClick={() => setUserId(userId === id ? null : id)}
              className="rounded-2xl px-4 py-3"
            >
              <span className="block text-sm font-medium">{name}</span>
              <span className="mt-0.5 block text-xs leading-snug font-normal opacity-80">
                {goal}
              </span>
            </Choice>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <div className="border-border flex flex-wrap items-center justify-between gap-x-6 border-b pb-2">
          <p aria-live="polite" className="text-muted-foreground text-xs">
            {userId
              ? `${markedCount} of ${srs.requirements.length} for ${names.get(userId)}`
              : `${srs.requirements.length} requirements`}
          </p>
          <button
            type="button"
            onClick={toggleAll}
            className="link min-h-9 text-xs font-medium"
          >
            {isAllOpen ? "Hide how it was built" : "Show how it was built"}
          </button>
        </div>
        <ol ref={listRef}>
          {srs.requirements.map((requirement, index) => {
            const isMarked =
              userId !== null && requirement.users.includes(userId);
            return (
              <Requirement
                key={requirement.title}
                requirement={requirement}
                number={index + 1}
                isMarked={isMarked}
                isDimmed={userId !== null && !isMarked}
                userNames={requirement.users
                  .map((id) => names.get(id))
                  .join(", ")}
                repo={srs.repo}
              />
            );
          })}
        </ol>
      </div>
    </SrsCard>
  );
};
