import React from "react";
import { FiArrowRight, FiArrowDown } from "react-icons/fi";

// Simplified architecture: columns of verified components, left to right
// (top to bottom on small screens). Rendered as real text and lists so it is
// readable by screen readers and search engines, not an opaque image.
const ArchitectureFigure = ({ stages, note, name }) => (
  <figure className="rounded-xl border border-line bg-surface p-5 sm:p-6">
    <ol className="flex flex-col gap-3 lg:flex-row lg:items-stretch">
      {stages.map((stage, i) => (
        <React.Fragment key={stage.title}>
          <li className="flex-1 rounded-lg bg-canvas p-4 ring-1 ring-line">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">{stage.title}</p>
            <ul className="mt-2 space-y-1.5">
              {stage.items.map((item) => (
                <li key={item} className="text-sm leading-snug text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </li>
          {i < stages.length - 1 && (
            <li aria-hidden="true" className="flex items-center justify-center text-subtle">
              <FiArrowDown className="h-5 w-5 lg:hidden" />
              <FiArrowRight className="hidden h-5 w-5 lg:block" />
            </li>
          )}
        </React.Fragment>
      ))}
    </ol>
    <figcaption className="mt-4 text-sm text-subtle">
      Simplified architecture of {name}, drawn from verified project details.{note ? ` ${note}` : ""}
    </figcaption>
  </figure>
);

export default ArchitectureFigure;
