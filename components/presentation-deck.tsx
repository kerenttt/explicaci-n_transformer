"use client";

import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PropsWithChildren,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";

type Slide = {
  id: string;
  label: string;
  short: string;
};

type PresentationDeckProps = PropsWithChildren<{
  slides: Slide[];
}>;

export function PresentationDeck({ slides, children }: PresentationDeckProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(slides[0]?.id ?? "");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const scrollToSlide = useEffectEvent((index: number) => {
    const container = scrollRef.current;
    if (!container) {
      return;
    }

    const nextSlide = slides[index];
    if (!nextSlide) {
      return;
    }

    const element = container.querySelector<HTMLElement>(`#${nextSlide.id}`);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const jumpBy = useEffectEvent((delta: number) => {
    const currentIndex = slides.findIndex((slide) => slide.id === activeSlide);
    const safeIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex = Math.min(slides.length - 1, Math.max(0, safeIndex + delta));
    scrollToSlide(nextIndex);
  });

  const toggleFullscreen = useEffectEvent(async () => {
    const shell = shellRef.current;
    if (!shell) {
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await shell.requestFullscreen();
  });

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) {
      return;
    }

    const sections = Array.from(container.querySelectorAll<HTMLElement>(".slide-frame"));
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSlide(visible.target.id);
        }
      },
      {
        root: container,
        threshold: [0.4, 0.65, 0.9],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    const handleKeydown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      if (tagName === "INPUT" || tagName === "TEXTAREA" || target?.isContentEditable) {
        return;
      }

      if (["ArrowDown", "PageDown", " ", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        jumpBy(1);
      }

      if (["ArrowUp", "PageUp", "ArrowLeft"].includes(event.key)) {
        event.preventDefault();
        jumpBy(-1);
      }

      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    window.addEventListener("keydown", handleKeydown);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [jumpBy, toggleFullscreen]);

  const handleNavKeyDown = (event: ReactKeyboardEvent<HTMLAnchorElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      scrollToSlide(index);
    }
  };

  const activeIndex = slides.findIndex((slide) => slide.id === activeSlide);
  const canGoBack = activeIndex > 0;
  const canGoForward = activeIndex < slides.length - 1;

  return (
    <main className="deck-shell" ref={shellRef}>
      <aside className="deck-rail" aria-label="Navegacion de diapositivas">
        <div className="deck-rail-label">Presentacion</div>
        <nav className="deck-nav">
          {slides.map((slide, index) => (
            <a
              aria-current={slide.id === activeSlide ? "step" : undefined}
              className="deck-nav-item"
              data-active={slide.id === activeSlide}
              href={`#${slide.id}`}
              key={slide.id}
              onClick={(event) => {
                event.preventDefault();
                scrollToSlide(index);
              }}
              onKeyDown={(event) => handleNavKeyDown(event, index)}
            >
              <span className="deck-nav-index">{slide.short}</span>
              <span className="deck-nav-text">{slide.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <div className="deck-controls" aria-label="Controles de presentacion">
        <button
          aria-label="Diapositiva anterior"
          className="deck-control-button"
          disabled={!canGoBack}
          onClick={() => jumpBy(-1)}
          type="button"
        >
          Anterior
        </button>
        <div className="deck-counter" aria-live="polite">
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <span>/</span>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
        <button
          aria-label="Siguiente diapositiva"
          className="deck-control-button"
          disabled={!canGoForward}
          onClick={() => jumpBy(1)}
          type="button"
        >
          Siguiente
        </button>
        <button
          aria-label={isFullscreen ? "Salir de pantalla completa" : "Entrar en pantalla completa"}
          className="deck-control-button accent"
          onClick={() => {
            void toggleFullscreen();
          }}
          type="button"
        >
          {isFullscreen ? "Salir" : "Pantalla completa"}
        </button>
      </div>

      <div className="deck-scroll" ref={scrollRef}>
        {children}
      </div>
    </main>
  );
}