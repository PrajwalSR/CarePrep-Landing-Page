"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { FaqItem } from "./data";
import s from "./faq.module.css";

function Answer({ answer, link }: FaqItem) {
  return (
    <>
      {answer}
      {link && (
        <>
          {" "}
          <a className={s.answerLink} href={link.href}>
            {link.label}
          </a>
        </>
      )}
    </>
  );
}

export function Faq({ items }: { items: readonly FaqItem[] }) {
  const [selected, setSelected] = useState<number | null>(0);
  const id = useId();

  return (
    <div className={s.accordion}>
      {items.map((item, index) => {
        const expanded = selected === index;
        const panelId = `${id}-panel-${index}`;
        const triggerId = `${id}-question-${index}`;
        return (
          <div className={`${s.item} js-only`} key={item.question}>
            <h3>
              <button
                id={triggerId}
                type="button"
                className={s.trigger}
                aria-controls={panelId}
                aria-expanded={expanded}
                onClick={() => setSelected(expanded ? null : index)}
              >
                {item.question}
                <Plus className={s.plus} size={20} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!expanded}
              className={s.panel}
              data-open={expanded}
            >
              <div>
                <p>
                  <Answer {...item} />
                </p>
              </div>
            </div>
          </div>
        );
      })}
      <dl className={`${s.staticAnswers} no-js-only`}>
        {items.map((item) => (
          <div key={item.question}>
            <dt>{item.question}</dt>
            <dd>
              <Answer {...item} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
