import { useEffect, useState } from 'react';

/**
 * Typewriter role rotator inspired by DevFolio's hero Typed.js effect.
 */
export default function TypedText({
  strings = [],
  typeSpeed = 65,
  deleteSpeed = 35,
  pauseDuration = 1600,
}) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!strings.length) return undefined;
    const current = strings[index % strings.length];

    if (!deleting && subIndex === current.length) {
      const pause = setTimeout(() => setDeleting(true), pauseDuration);
      return () => clearTimeout(pause);
    }

    if (deleting && subIndex === 0) {
      const next = setTimeout(() => {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % strings.length);
      }, 240);
      return () => clearTimeout(next);
    }

    const timer = setTimeout(
      () => {
        setSubIndex((prev) => prev + (deleting ? -1 : 1));
      },
      deleting ? deleteSpeed : typeSpeed
    );

    return () => clearTimeout(timer);
  }, [strings, index, subIndex, deleting, typeSpeed, deleteSpeed, pauseDuration]);

  const text = strings.length ? strings[index % strings.length].slice(0, subIndex) : '';

  return (
    <span className="inline-flex items-center font-mono text-lg font-semibold text-cyan-800 sm:text-xl lg:text-2xl">
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink ml-1 inline-block h-6 w-[2.5px] bg-cyan-600 align-middle"
      />
    </span>
  );
}
