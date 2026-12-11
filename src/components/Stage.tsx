"use client";

import { Suspense } from "react";
import { sampleLabel } from "@/content/select";
import type { Entry, SampleSpec } from "@/content/types";
import { loadSample } from "@/samples";
import { SampleSkeleton } from "@/samples/SampleSkeleton";
import { SampleBoundary } from "./SampleBoundary";

const box = "rounded border border-line bg-surface";

function Sample({ spec }: { spec: SampleSpec }) {
  const Component = loadSample(spec);
  return (
    <SampleBoundary
      fallback={
        <p className={`${box} p-4 font-mono text-sm text-muted`}>
          Sample unavailable. The description below still applies.
        </p>
      }
    >
      {(onError) => (
        <Suspense
          fallback={<SampleSkeleton className="h-60" />}
        >
          <div className="sample-in">
            <Component spec={spec} onError={onError} />
          </div>
        </Suspense>
      )}
    </SampleBoundary>
  );
}

export function Stage({
  entry,
  landed = false,
}: {
  entry: Entry;
  landed?: boolean;
}) {
  const label = sampleLabel(entry.sample);
  const caption =
    entry.sample && "caption" in entry.sample && entry.sample.kind !== "diagram"
      ? entry.sample.caption
      : null;

  return (
    <div
      data-landed={landed}
      className={`flex flex-col gap-4 ${landed ? "stage-landed" : ""}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 aria-live="polite" className="text-lg font-medium">
          {entry.name}
        </h3>
        {label && (
          <span className="shrink-0 rounded border border-line px-2 py-0.5 font-mono text-xs text-accent">
            {label}
          </span>
        )}
      </div>
      {entry.dates && (
        <p className="-mt-3 font-mono text-xs text-muted">{entry.dates}</p>
      )}
      {entry.sample && <Sample key={entry.id} spec={entry.sample} />}
      {caption && <p className="sr-only">{caption}</p>}
      <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed">
        {entry.built.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {entry.stack.length > 0 && (
        <ul aria-label="Stack" className="flex flex-wrap gap-1.5">
          {entry.stack.map((item) => (
            <li
              key={item}
              className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
      {entry.link && (
        <a
          href={entry.link.href}
          className="font-mono text-sm text-accent hover:underline"
        >
          {entry.link.label}
        </a>
      )}
      {entry.themes?.map((theme) => (
        <section
          key={theme.id}
          aria-labelledby={`theme-${entry.id}-${theme.id}`}
          className="flex flex-col gap-3 border-t border-line pt-4"
        >
          <div>
            <h4
              id={`theme-${entry.id}-${theme.id}`}
              className="text-base font-medium"
            >
              {theme.name}
            </h4>
            <p className="font-mono text-xs text-muted">{theme.summary}</p>
          </div>
          {theme.sample && (
            <Sample key={`${entry.id}-${theme.id}`} spec={theme.sample} />
          )}
          <ul className="flex list-disc flex-col gap-1.5 pl-4 text-sm leading-relaxed">
            {theme.built.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          {theme.stack.length > 0 && (
            <ul
              aria-label={`${theme.name} stack`}
              className="flex flex-wrap gap-1.5"
            >
              {theme.stack.map((item) => (
                <li
                  key={item}
                  className="rounded border border-line px-2 py-0.5 font-mono text-xs text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {entry.visuals && (
        <section
          aria-labelledby={`visuals-${entry.id}`}
          className="border-t border-line pt-3"
        >
          <h4
            id={`visuals-${entry.id}`}
            className="mb-2 font-mono text-xs text-muted"
          >
            From the real project
          </h4>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {entry.visuals.map((image) => (
              <li key={image.src}>
                <a href={image.src} target="_blank" rel="noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    className="h-auto w-full rounded border border-line bg-surface transition-colors hover:border-accent"
                  />
                </a>
                <p className="mt-1 text-xs text-muted">{image.caption}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
