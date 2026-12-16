import { useEffect, useRef } from "react";
import { thoughts } from "@/data/content";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { formatDate } from "@/lib/format";
import { ArrowRight, CloseIcon } from "./Icons";

export default function ArticleDialog({ thought, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const closeCallbackRef = useRef(onClose);
  const open = Boolean(thought);

  useLockBodyScroll(open);

  useEffect(() => {
    closeCallbackRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleNativeClose = () => closeCallbackRef.current?.();
    dialog.addEventListener("close", handleNativeClose);
    return () => dialog.removeEventListener("close", handleNativeClose);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="article-dialog"
      onClick={handleBackdropClick}
      aria-labelledby={
        thought ? `article-title-${thought.id}` : undefined
      }
    >
      {thought ? (
        <div className="article-dialog-inner">
          <div className="article-top">
            <div className="article-meta">
              <span className="article-category">{thought.category}</span>
              <span>{formatDate(thought.date)}</span>
              <span>{thought.readingTime}</span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              className="icon-button article-close"
              onClick={onClose}
              aria-label="Close note"
            >
              <CloseIcon className="size-[1.1rem]" />
            </button>
          </div>

          {thought.isSample ? (
            <p className="sample-banner">{thoughts.sampleNote}</p>
          ) : null}

          <h2
            id={`article-title-${thought.id}`}
            className="article-title"
          >
            {thought.title}
          </h2>
          <p className="article-excerpt">{thought.excerpt}</p>

          <div className="article-body">
            {thought.body.map((paragraph, index) => (
              <div className="article-block" key={`${thought.id}-${index}`}>
                <p>{paragraph}</p>
                {thought.pullQuote && thought.pullQuote.after === index ? (
                  <blockquote className="article-pullquote">
                    {thought.pullQuote.text}
                  </blockquote>
                ) : null}
              </div>
            ))}
          </div>

          <div className="article-footer">
            <span className="mono-label">End of note</span>
            <button
              type="button"
              className="text-link article-back"
              onClick={onClose}
            >
              <ArrowRight className="size-4 rotate-180" />
              Back to notes
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
