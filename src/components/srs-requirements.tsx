import { useRef, useState } from "react";

import { Choice } from "@/components/choice";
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
  <li id={`r${number}`} data-marked={isMarked} className="border-line border-b">
    <details className="group">
      <summary className="grid list-none grid-cols-[2.5rem_1fr_auto] gap-x-2 py-5 [&::-webkit-details-marker]:hidden">
        <span className="text-soft pt-0.5 tabular-nums">R{number}</span>
        <span>
          <span
            className={cn(
              "text-lg font-bold transition-colors",
              isDimmed && "text-soft"
            )}
          >
            <span className="marker-stroke">{requirement.title}</span>
          </span>
          <span
            className={cn(
              "mt-1 block leading-relaxed transition-colors",
              isDimmed && "text-soft"
            )}
          >
            {requirement.text}
          </span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="mt-2 size-4 transition-transform group-open:rotate-45"
        >
          <path d="M8 1v14M1 8h14" stroke="currentColor" strokeWidth="2" />
        </svg>
      </summary>
      <div className="bg-wash mb-5 ml-12 rounded-md p-5">
        <p className="leading-relaxed">{requirement.how}</p>
        <p className="text-soft mt-3 text-[0.9375rem] leading-relaxed">
          {requirement.status === "built" ? "Built" : "Partly built"}. For{" "}
          {userNames}.
        </p>
        {repo && requirement.source ? (
          <a
            href={`${repo}/blob/HEAD/${requirement.source}`}
            target="_blank"
            rel="noreferrer"
            className="link mt-2 inline-block py-1 font-mono text-sm break-all"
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
    <section className="border-line grid gap-x-16 gap-y-8 border-t py-12 md:grid-cols-[1fr_2.4fr] lg:py-16">
      <div className="self-start md:sticky md:top-6">
        <h2 className="text-2xl font-bold tracking-tight">What it has to do</h2>
        <p className="text-soft mt-3 leading-relaxed">
          Pick a person to mark what the system does for them.
        </p>
        <div className="mt-5 grid gap-2">
          {srs.users.map(({ id, name, goal }) => (
            <Choice
              key={id}
              isOn={userId === id}
              onClick={() => setUserId(userId === id ? null : id)}
              className="py-2.5"
            >
              <span className="block font-bold">{name}</span>
              <span className="block text-[0.9375rem] leading-snug font-normal">
                {goal}
              </span>
            </Choice>
          ))}
        </div>
      </div>

      <div>
        <div className="border-line flex flex-wrap items-center justify-between gap-x-6 border-b pb-2">
          <p aria-live="polite" className="text-soft">
            {userId
              ? `${markedCount} of ${srs.requirements.length} for ${names.get(userId)}`
              : `${srs.requirements.length} requirements`}
          </p>
          <button
            type="button"
            onClick={toggleAll}
            className="link min-h-11 font-medium"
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
    </section>
  );
};
