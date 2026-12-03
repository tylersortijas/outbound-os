"use client";

import { useEffect } from "react";
import { animate, inView, scroll, stagger } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

// Order of the packet's trip through the hero drawing: [edge id, node it reaches, status text].
const ROUTE: ReadonlyArray<readonly [string, string, string]> = [
  ["e-ab", "n-b", "Voice agent answering the call"],
  ["e-bc", "n-c", "Request routed through the API gateway"],
  ["e-cd", "n-d", "Receptionist worker started"],
  ["e-de", "n-e", "Checking zone, pricebook and hours"],
  ["e-df", "n-f", "Booked Tue 08:00 · truck 2"],
  ["e-fh", "n-h", "Action logged · reversible"],
  ["e-fg", "n-g", "Confirmation text sent"],
  ["e-ga", "n-a", "Customer confirmed"],
];

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));
const byId = <T extends Element = HTMLElement>(id: string) => document.getElementById(id) as unknown as T | null;

// Decorative motion only: everything that carries content or behavior is React state elsewhere.
// The page ships fully visible; the `js` class (set before paint in layout.tsx) enables the
// pre-animation hidden states in globals.css, and is dropped again if anything here throws.
export function StudioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stops: Array<() => void> = [];
    let alive = true;
    const stopAll = () => {
      alive = false;
      stops.splice(0).forEach((stop) => stop());
    };

    try {
      const statusText = byId("tbStatusText");

      /* hero: cursor coordinates + crosshair (fine pointers only) */
      const svg = byId<SVGSVGElement>("diagram");
      const wrap = byId("diagramWrap");
      const xy = byId("tbXY");
      const xhair = wrap && $(".xhair", wrap);
      if (svg && wrap && xy && xhair && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const onMove = (e: PointerEvent) => {
          const r = wrap.getBoundingClientRect();
          xhair.classList.add("on");
          $(".h", xhair)!.style.transform = `translateY(${e.clientY - r.top}px)`;
          $(".v", xhair)!.style.transform = `translateX(${e.clientX - r.left}px)`;
          const m = svg.getScreenCTM();
          if (!m) return;
          const p = svg.createSVGPoint();
          p.x = e.clientX;
          p.y = e.clientY;
          const s = p.matrixTransform(m.inverse());
          xy.textContent = `X ${s.x.toFixed(1).padStart(5, "0")}  Y ${s.y.toFixed(1).padStart(5, "0")}`;
        };
        const onLeave = () => {
          xhair.classList.remove("on");
          xy.textContent = "X —  Y —";
        };
        wrap.addEventListener("pointermove", onMove);
        wrap.addEventListener("pointerleave", onLeave);
        stops.push(() => {
          wrap.removeEventListener("pointermove", onMove);
          wrap.removeEventListener("pointerleave", onLeave);
        });
      }

      if (reduce) {
        if (statusText) statusText.textContent = "Booked · confirmation texted · logged";
        return stopAll;
      }

      /* scroll: dimension-line progress in the nav */
      stops.push(scroll(animate(".progress__bar", { scaleX: [0, 1] }, { ease: "linear" })));
      const tick = $(".progress__tick");
      if (tick) {
        stops.push(scroll((p: number) => {
          tick.style.transform = `translateX(${p * (window.innerWidth - 1)}px)`;
        }));
      }

      /* hero: headline mask reveal */
      animate(".hero h1 .ln > span", { y: ["105%", "0%"] }, { duration: 1.1, ease: EASE, delay: stagger(0.09) });
      animate(
        ".hero__sub, .hero__actions, .hero__meta",
        { opacity: [0, 1], y: [16, 0] },
        { duration: 0.9, ease: EASE, delay: stagger(0.08, { startDelay: 0.35 }) },
      );

      /* hero: the drawing draws itself, then runs */
      if (svg) {
        // framer-motion writes SVG values as attributes, and the pre-animation CSS rules in
        // globals.css (`.js .diagram .draw`, `.js .diagram .fade`) outrank attributes, so the
        // SVG parts are tweened as inline style instead.
        const tweenStyle = (
          list: SVGElement[],
          from: number,
          to: number,
          opts: { duration: number; ease: [number, number, number, number]; startDelay: number; step: number },
          apply: (el: SVGElement, v: number) => void,
        ) =>
          list.forEach((el, i) => {
            const ctrl = animate(from, to, {
              duration: opts.duration,
              ease: opts.ease,
              delay: opts.startDelay + i * opts.step,
              onUpdate: (v) => apply(el, v),
            });
            stops.push(() => ctrl.stop());
          });
        const drawIn = (list: SVGElement[], duration: number, startDelay: number, step: number) =>
          tweenStyle(list, 1, 0, { duration, ease: [0.65, 0, 0.35, 1], startDelay, step }, (el, v) => {
            el.style.strokeDashoffset = String(v);
          });
        const fadeIn = (list: SVGElement[], duration: number, startDelay: number, step: number) =>
          tweenStyle(list, 0, 1, { duration, ease: [0.25, 0.1, 0.25, 1], startDelay, step }, (el, v) => {
            el.style.opacity = String(v);
          });
        drawIn($$<SVGElement>(".node > rect.draw", svg), 0.9, 0.2, 0.07);
        fadeIn($$<SVGElement>(".node .fade", svg), 0.5, 0.7, 0.07);
        drawIn($$<SVGElement>(".edge.draw", svg), 0.6, 1.0, 0.08);
        fadeIn($$<SVGElement>(":scope > .fade", svg), 0.6, 1.6, 0.1);

        const packet = byId<SVGCircleElement>("packet");
        const path = (id: string) => byId<SVGPathElement>(id)!;
        const moveTo = (id: string) => {
          const p = path(id).getPointAtLength(0);
          packet?.setAttribute("cx", String(p.x));
          packet?.setAttribute("cy", String(p.y));
        };
        const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
        let travelCtrl: { stop: () => void } | null = null;
        const travel = (pathEl: SVGPathElement, dur: number) =>
          new Promise<void>((resolve) => {
            const len = pathEl.getTotalLength();
            travelCtrl = animate(0, 1, {
              duration: dur,
              ease: [0.45, 0, 0.55, 1],
              onUpdate: (v) => {
                const pt = pathEl.getPointAtLength(v * len);
                packet?.setAttribute("cx", String(pt.x));
                packet?.setAttribute("cy", String(pt.y));
              },
              onComplete: resolve,
            });
          });
        stops.push(() => travelCtrl?.stop());

        let heroVisible = true;
        stops.push(inView("#diagram", () => {
          heroVisible = true;
          return () => {
            heroVisible = false;
          };
        }, { amount: 0.1 }));

        const run = async () => {
          await wait(2600);
          while (alive && packet) {
            if (!heroVisible || document.hidden) {
              await wait(500);
              continue;
            }
            const start = byId("n-a")!;
            start.classList.add("is-hot");
            if (statusText) statusText.textContent = "Incoming call";
            packet.setAttribute("opacity", "1");
            await wait(500);
            start.classList.remove("is-hot");
            for (const [edge, nodeId, text] of ROUTE) {
              if (!alive) return;
              if (edge === "e-fg") moveTo("e-fg");
              await travel(path(edge), edge === "e-df" || edge === "e-ga" ? 1.0 : 0.7);
              const node = byId(nodeId)!;
              node.classList.add("is-hot");
              if (statusText) statusText.textContent = text;
              await wait(nodeId === "n-e" ? 1100 : 520);
              node.classList.remove("is-hot");
              if (edge === "e-de") moveTo("e-df");
              if (edge === "e-fh") moveTo("e-fg");
            }
            packet.setAttribute("opacity", "0");
            if (statusText) statusText.textContent = "Idle · waiting for the next call";
            await wait(2400);
          }
        };
        void run();
      }

      /* parts list ticker: a second copy of the list makes the loop seamless */
      const track = byId("partsTrack");
      if (track?.firstElementChild) {
        const copy = track.firstElementChild.cloneNode(true) as HTMLElement;
        copy.setAttribute("aria-hidden", "true");
        track.appendChild(copy);
        const ticker = animate(track, { x: ["0%", "-50%"] }, { duration: 38, ease: "linear", repeat: Infinity });
        const slow = () => {
          ticker.speed = 0.2;
        };
        const normal = () => {
          ticker.speed = 1;
        };
        track.addEventListener("pointerenter", slow);
        track.addEventListener("pointerleave", normal);
        stops.push(() => {
          ticker.stop();
          track.removeEventListener("pointerenter", slow);
          track.removeEventListener("pointerleave", normal);
          track.style.transform = "";
          copy.remove();
        });
      }

      /* section heads: crop marks + headline rise */
      $$(".sheet").forEach((sec) => {
        const head = $(".sheet__head", sec);
        if (!head) return;
        stops.push(inView(head, () => {
          animate($$("h2, .lede, .sheet__id", head), { opacity: [0, 1], y: [24, 0] }, { duration: 0.9, ease: EASE, delay: stagger(0.08) });
          const crops = $$(".crop", sec);
          if (crops.length) animate(crops, { opacity: [0, 1], scale: [1.8, 1] }, { duration: 0.7, ease: EASE, delay: stagger(0.06) });
        }, { amount: 0.4 }));
      });

      /* services schedule: rows drafted in one by one */
      stops.push(inView("#schedule", () => {
        animate("#schedule .svc", { opacity: [0, 1], x: [-12, 0] }, { duration: 0.6, ease: EASE, delay: stagger(0.06) });
      }, { amount: 0.2 }));

      /* flagship trace: streams line by line, and replays on request */
      const lines = $$(".console__line");
      const stream = () => {
        animate(lines, { opacity: [0, 1], y: [4, 0] }, { duration: 0.25, delay: stagger(0.22) });
      };
      stops.push(inView("#console", () => stream(), { amount: 0.4 }));
      const replay = byId("replay");
      const onReplay = () => {
        animate(lines, { opacity: 0 }, { duration: 0.15 }).then(stream);
      };
      replay?.addEventListener("click", onReplay);
      stops.push(() => replay?.removeEventListener("click", onReplay));
      stops.push(inView("#workforce .crew", (el) => {
        animate($$(".crew__item, .crew__group", el as HTMLElement), { opacity: [0, 1], y: [10, 0] }, { duration: 0.6, ease: EASE, delay: stagger(0.06) });
      }, { amount: 0.25 }));

      /* process: the revision rail is scroll-linked */
      const revs = byId("revs");
      if (revs) {
        stops.push(scroll(animate(".revs__fill", { scaleY: [0, 1] }, { ease: "linear" }), {
          target: revs,
          offset: ["start 65%", "end 65%"],
        }));
        $$(".rev", revs).forEach((rev) => {
          stops.push(inView(rev, () => {
            rev.classList.add("is-passed");
            return (entry) => {
              if (entry.boundingClientRect.top > 0) rev.classList.remove("is-passed");
            };
          }, { margin: "0px 0px -35% 0px" }));
        });
      }

      /* engagements: plans set down in sequence */
      stops.push(inView(".plans", (el) => {
        animate($$(".plan", el as HTMLElement), { opacity: [0, 1], y: [28, 0] }, { duration: 0.8, ease: EASE, delay: stagger(0.1) });
      }, { amount: 0.25 }));

      /* notes: the stamp lands once */
      animate("#stamp", { opacity: 0 }, { duration: 0 });
      stops.push(inView("#stamp", (el) => {
        animate(el, { opacity: [0, 1], scale: [1.35, 1], rotate: [-18, -8] }, { type: "spring", stiffness: 420, damping: 20 });
      }, { amount: 0.6 }));
    } catch (err) {
      console.error("Studio motion failed; showing the static page.", err);
      root.classList.remove("js");
    }

    return stopAll;
  }, []);

  return null;
}
