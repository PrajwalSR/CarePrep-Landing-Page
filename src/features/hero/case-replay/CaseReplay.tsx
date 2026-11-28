"use client";

import clsx from "clsx";
import { ArrowUp, Check, Pause, Play, X } from "lucide-react";
import { AnimatePresence, motion, useInView, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { duration, ease, playAmount, rise } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";
import { missed, practiceNext, questions } from "./alvarez-case";
import { ChatLine } from "./ChatLine";
import { Readings } from "./Readings";
import { Sbar } from "./Sbar";
import { BEDSIDE_COMPLETE, LOOP_AT, frameAt } from "./timeline";
import { Transcript } from "./Transcript";
import s from "./case-replay.module.css";

const caseReplayId = "case-replay";

const stages = ["Handoff", "Bedside", "Debrief"] as const;
const TICK_MS = 40;

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export function CaseReplay() {
  const reduce = usePrefersReducedMotion();
  // `cycle` counts loops so the handoff reveals itself afresh on each one.
  const [{ t, cycle }, setClock] = useState({ t: 0, cycle: 0 });
  const [userPaused, setUserPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLElement>(null);
  const notesList = useRef<HTMLOListElement>(null);

  const inView = useInView(frame, { amount: playAmount });
  const hidden = useSyncExternalStore(
    subscribeToVisibility,
    () => document.hidden,
    () => false,
  );
  const playing = !reduce && inView && !hidden && !userPaused;
  const view = frameAt(reduce ? BEDSIDE_COMPLETE : t);

  // The window rises and grows to full size as its top travels from the viewport bottom to 80px.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "start 80px"] });
  const scale = useTransform(scrollYProgress, [0.2, 1], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0.2, 1], [40, 0]);

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const step = Math.min(now - last, 200);
      last = now;
      setClock((previous) =>
        previous.t + step >= LOOP_AT
          ? { t: 0, cycle: previous.cycle + 1 }
          : { t: previous.t + step, cycle: previous.cycle },
      );
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [playing]);

  // Links to this replay start it from the handoff.
  useEffect(() => {
    const restart = () => {
      setClock((previous) => ({ t: 0, cycle: previous.cycle + 1 }));
      setUserPaused(false);
    };
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (link instanceof HTMLAnchorElement && new URL(link.href).hash === `#${caseReplayId}`) restart();
    };
    const onHashChange = () => {
      if (window.location.hash === `#${caseReplayId}`) restart();
    };
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  useLayoutEffect(() => {
    const list = notesList.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [view.notes.length, reduce]);

  const enter = reduce ? false : { opacity: 0, y: rise.line };
  const fade = { duration: reduce ? 0 : duration.short, ease };
  // The handoff is in place on first load; each later loop reveals it as one block.
  const handoffReveal = {
    initial: cycle === 0 ? false : enter,
    animate: { opacity: 1, y: 0 },
    transition: fade,
  };

  return (
    <div id={caseReplayId} ref={track} className={s.track}>
      <div className={s.sticky}>
        <motion.div className={s.stage} style={{ scale, y }}>
          <section
            ref={frame}
            className={s.window}
            data-paused={!playing || undefined}
            aria-label="Sample case replay: Mr. Alvarez, Room 412"
          >
            <header className={s.bar}>
              <div className={s.patient}>
                <Image
                  src="/images/profiles/patient-alvarez.webp"
                  alt=""
                  width={80}
                  height={80}
                  className={s.portrait}
                />
                <div>
                  <p className={s.patientName}>Mr. Alvarez, 68</p>
                  <p>Post-op day 1 · Right hip replacement</p>
                </div>
              </div>
              <span className={s.room}>Room 412</span>
              <div className={s.controls}>
                <ol className={s.stages} aria-label="Replay progress">
                  {stages.map((stage, index) => (
                    <li key={stage} aria-current={view.stage === index ? "step" : undefined}>
                      {stage}
                    </li>
                  ))}
                </ol>
                {!reduce && (
                  <button
                    type="button"
                    className={s.iconButton}
                    aria-label={userPaused ? "Play replay" : "Pause replay"}
                    onClick={() => setUserPaused((paused) => !paused)}
                  >
                    {userPaused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
                  </button>
                )}
              </div>
            </header>

            <Transcript />

            <div className={s.strip} aria-hidden="true">
              <Readings bedside={view.bedsideVitals} instant={reduce} className={s.stripReadings} />
            </div>

            <div className={s.body}>
              <aside className={s.handoff} aria-hidden="true">
                <div className={s.columnHead}>
                  <span>Night shift handoff</span>
                  <time>07:00</time>
                </div>
                <motion.div key={cycle} {...handoffReveal}>
                  <Sbar />
                </motion.div>
              </aside>

              <div className={s.centre}>
                <div className={s.columnHead} aria-hidden="true">
                  <span>{view.stage === 2 ? "Debrief" : "Conversation"}</span>
                  <time>{view.clock}</time>
                </div>
                <div className={s.centreBody}>
                  <AnimatePresence initial={false}>
                    {view.stage < 2 ? (
                      <motion.div
                        key="conversation"
                        className={s.layer}
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={fade}
                      >
                        <ol className={s.chat} data-stage={view.stage}>
                          {view.stage === 0 && view.chat.length === 0 && (
                            <li className={s.hint}>The conversation starts when you enter Room 412.</li>
                          )}
                          <AnimatePresence initial={false} mode="popLayout">
                            {view.stage === 0 && (
                              <motion.li
                                key={`handoff-${cycle}`}
                                className={s.mobileHandoff}
                                {...handoffReveal}
                                exit={{ opacity: 0, y: -rise.line, transition: fade }}
                              >
                                <p className={s.divider}>Night shift handoff · 07:00</p>
                                <Sbar compact />
                              </motion.li>
                            )}
                            {view.chat.map((item) => (
                              <motion.li
                                key={item.key}
                                className={s.line}
                                data-kind={item.kind}
                                layout={reduce ? false : "position"}
                                initial={enter}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={fade}
                              >
                                <ChatLine item={item} />
                              </motion.li>
                            ))}
                          </AnimatePresence>
                        </ol>
                        <div className={s.input} data-typing={view.input ? "" : undefined}>
                          <span className={s.field}>
                            {view.input ? (
                              <>
                                {view.input}
                                <i className={s.caret} />
                              </>
                            ) : (
                              <span className={s.placeholder}>Type your response…</span>
                            )}
                          </span>
                          <span className={s.send}>
                            <ArrowUp size={16} />
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="debrief"
                        className={clsx(s.layer, s.debrief)}
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={fade}
                      >
                        <p className={s.debriefTitle}>Your debrief</p>
                        <ul className={s.outcomes}>
                          {questions.map((question) => (
                            <li key={question.id} data-tone="ok">
                              <Check size={16} aria-hidden="true" />
                              <span>{question.reflection}</span>
                            </li>
                          ))}
                          <li data-tone="alert">
                            <X size={16} aria-hidden="true" />
                            <span>{missed}</span>
                          </li>
                        </ul>
                        <p className={s.practice}>Practice next · {practiceNext}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <aside className={s.evidence} aria-hidden="true">
                <div className={s.monitor} data-alert={view.bedsideVitals || undefined}>
                  <div className={s.monitorHead}>
                    <span>
                      <i />
                      Bedside monitor
                    </span>
                    <time>{view.clock}</time>
                  </div>
                  <svg className={s.ecg} viewBox="0 0 220 50" preserveAspectRatio="none">
                    <path
                      d="M0 30 L40 30 L48 30 L54 12 L60 44 L66 30 L100 30 L108 30 L114 8 L120 46 L126 30 L160 30 L168 30 L174 12 L180 44 L186 30 L220 30"
                      fill="none"
                      strokeWidth="2"
                      vectorEffect="non-scaling-stroke"
                      pathLength="1"
                    />
                  </svg>
                  <Readings bedside={view.bedsideVitals} instant={reduce} className={s.readings} />
                </div>
                <div className={s.chart}>
                  <div className={s.columnHead}>
                    <span>Chart notes</span>
                  </div>
                  <ol ref={notesList} className={s.notes}>
                    {view.notes.map((note) => (
                      <motion.li
                        key={note.key}
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={fade}
                      >
                        <small>{note.cue}</small>
                        <p>{note.note}</p>
                      </motion.li>
                    ))}
                  </ol>
                </div>
              </aside>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
