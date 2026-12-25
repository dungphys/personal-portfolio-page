// Hooks: useState stores values that change over time;
// useRef stores a value that persists between renders without causing a re-render;
// useEffect runs side effects (here, cleanup when the component is removed).
import { useEffect, useRef, useState } from "react";
// Type-only import: describes the React event object passed to onTransitionEnd.
import type { TransitionEvent } from "react";
// Arrow icons used by the navigation controls.
import { ChevronRight, ChevronLeft } from "lucide-react";
// Page content comes from the CV data file, so text can be edited without touching this component.
import { bookEducation, bookExperience } from "../data/cv";
// Site-wide settings (name, location, ...).
import { siteConfig } from "../data/site";

// "Anh Dung Le" -> ["Anh", "Dung", "Le"] -> "ADL": the cover monogram.
const initials = siteConfig.name.split(' ').map((part)=>part[0]).join("");

// The paper pages in reading order.
// The cover is not listed here: it is always sheet 0, so these entries map to sheets 1 and 2.
const pages = [
    {id: "experience", label: "Experience"},
    {id: "education", label: "Education"},
] as const // `as const` keeps `id` and `label` as literal types instead of plain `string`.

// Total stack size = 1 cover + number of pages.
const sheetCount = pages.length + 1; // include 1 cover
// How long the CSS flip animation takes. JS uses the same value so it resets
// its "currently flipping" state when the animation is expected to be done.
const FLIP_MS = 600; //flip time in ms

/** Cover page: the dark green "book cover" shown first (sheet index 0). */
function Cover() {
    return (
        // Outer cover: background, rounded corners and flex layout come from CSS.
        <div className="book-cover">
            {/* Top strip: the three focus areas, like a running header on a book cover. */}
            <div className="book-cover-head">
                <span>Software</span>
                <span>Data & ML</span>
                <span>Physics</span>
            </div>
            {/***/}
            {/* Center block: big initials + short subtitle of what is inside. */}
            <div className="book-cover-center">
                {/* aria-hidden: the initials are decorative; the real title is elsewhere on the page. */}
                <span className="book-cover-monogram" aria-hidden='true'>
                    {initials}
                </span>
                {/* &bull; is the HTML entity for a bullet character: "•". */}
                <span className="book-cover-sub"> Experience &bull; Education </span>
            </div>
            {/***/}
            {/* Bottom strip: where I live on the left, "Open book" hint on the right. */}
            <div className="book-cover-foot">
                <span> {siteConfig.location} </span>
                <span className="book-cover-cue">
                    Open My Short CV
                    {/* Decorative icon; the text "Open book" already explains the action. */}
                    <ChevronRight aria-hidden='true'/>
                </span>
            </div>
        </div>
    )
}

/** Experience page: sheet index 1. Lists each experience entry from cv.ts. */
function ExperiencePage() {
    return (
        // <article> is the semantic element for a self-contained piece of content (one page).
        <article className="book-page">
            {/* Running header: page label on the left, empty span reserved for the issue number. */}
            <header className="book-page-head">
                <span> Page 01 - Experience </span>
                <span></span>
            </header>
            {/* h3, not h1: the page sits inside the home hero, where h1 is the person's name. */}
            <h3 className="book-page-title">
                My working history
            </h3>
            {/* Ordered list: experience entries have a natural order (newest first). */}
            <ol className="book-exp">
                {/* .map() turns each data object into one <li>. React needs a unique, stable `key`
                    per item so it can tell items apart between renders. */}
                {bookExperience.map((entry)=> (
                    <li key={`${entry.role} - ${entry.org}`}>
                        {/* Top row: role on the left, period on the right (laid out by CSS). */}
                        <div className="book-entry-top">
                            <strong> {entry.role} </strong>
                            <span className="book-entry-period"> {entry.period} </span>
                        </div>
                        {/* Organization, then a one-line description of the work. */}
                        <p className="book-entry-org"> {entry.org} </p>
                        <p className="book-entry-detail"> {entry.detail} </p>
                    </li>
                ))}
            </ol>
            {/* Footer: current page number and a hint that flipping works.
                `sheetCount` includes the cover, so it inserts the current total dynamically. */}
            <footer className="book-page-foot">
                <span> 01 / {String(pages.length).padStart(2, '0')} </span>
                <span> Turn the page </span>
            </footer>
        </article>
    )
}

/** Education page: sheet index 2. Lists each education entry from cv.ts. */
function EducationPage() {
    return (
        <article className="book-page">
            {/* Running header, same pattern as the Experience page. */}
            <header className="book-page-head">
                <span> Page 02 - Education </span>
                <span></span>
            </header>
            <h3 className="book-page-title">
                My education history
            </h3>
            {/* One <li> per education entry*/}
            <ol className="book-edu">
                {bookEducation.map((entry)=> (
                    <li key={`${entry.degree} - ${entry.school}`}>
                        <div className="book-entry-top">
                            <strong> {entry.degree} </strong>
                            <span className="book-entry-period"> {entry.period} </span>
                        </div>
                        <p className="book-entry-org"> {entry.school} </p>
                        <p className="book-entry-detail"> {entry.detail} </p>
                    </li>
                ))}
            </ol>
            {/* Footer page counter; the hard-coded "02 / 03" should match sheetCount. */}
            <footer className="book-page-foot">
                <span> 02 / {String(pages.length).padStart(2, '0')} </span>
                <span> Turn the page </span>
            </footer>
        </article>
    )
}

/**
 * Index 0 is the cover; 1 and 2 are the paper pages.
 * Anything greater than 1 currently falls through to EducationPage.
 */
function SheetContent({ index }: { index: number }) {
    if (index === 0) return <Cover />;
    if (index === 1) return <ExperiencePage />;
    return <EducationPage />;
}

/**
 * FieldBook tracks which sheet is on top,
 * runs the flip animation and renders the navigation controls.
 */
function FieldBook() {
    // `active` = index of the sheet currently on top: 0 cover, 1 experience, 2 education.
    const [active, setActive] = useState(0);
    // `flip` = index of the sheet currently turning, or null when nothing is moving.
    // While it is non-null, extra clicks are ignored so two flips cannot overlap.
    const [flip, setFlip] = useState<number|null>(null);
    // `flipTimer` stores the timer ID returned by setTimeout so it can be cancelled/reset.
    // useRef is used because changing it must not trigger a re-render.
    const flipTimer = useRef<number|null>(null);

    // the place to clear `flipTimer`
    // so a pending timeout cannot call setState after the component is gone.
    useEffect(()=>{
        return () => {
            if (flipTimer.current !== null) window.clearTimeout(flipTimer.current);
        }
    }, []);
    
    const clearFlipTimer = () => {
        if (flipTimer.current !== null) {
            window.clearTimeout(flipTimer.current);
            flipTimer.current = null;
        }
    }

    const flipTo = (target:number) => {
        if (flip!==null || target===active || target<0 || target>=sheetCount) {
            return;
        }
        setFlip(Math.min(active, target));
        setActive(target);

        clearFlipTimer();
        flipTimer.current = window.setTimeout(() => {
            setFlip(null);
            flipTimer.current = null;
        }, FLIP_MS);
    }

    const finishFlip = (index: number, event: TransitionEvent<HTMLDivElement>) => {
        if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
        if (flip !== index) return;
        clearFlipTimer();
        setFlip(null);
    }

    const isLastPage = active === sheetCount - 1;




    // Return the book JSX: the 3D stage with one layer per sheet (cover + pages)
    // plus the bottom controls (previous/next buttons, page label, dots).
    return (
        <div
            className='field-book'
            role='group'
            aria-roledescription='flip book'
            aria-label='Field notes: experience and education'
        >
            <div
                className={`book-stage${active < sheetCount - 1 ? ' is-clickable' : ''}`}
                onClick={() => flipTo(active + 1)}
            >
                {Array.from({ length: sheetCount }, (_, index) => {
                    const isCurrent = index === active

                    return (
                        <div
                            key={index}
                            className={[
                                'book-sheet',
                                index < active ? 'is-flipped' : '',
                                flip === index ? 'is-flipping' : '',
                            ]
                                .filter(Boolean)
                                .join(' ')}
                            style={{
                                zIndex: flip === index ? sheetCount + 1 : sheetCount - index,
                            }}
                            aria-hidden={!isCurrent}
                            inert={!isCurrent}
                            onTransitionEnd={(event) => finishFlip(index, event)}
                        >
                            <SheetContent index={index} />
                        </div>
                    )
                })}
            </div>

            <div className='book-controls'>
                <button
                    type='button'
                    className='book-nav'
                    onClick={() => flipTo(active - 1)}
                    disabled={active === 0}
                    aria-label='Previous page'
                >
                    <ChevronLeft aria-hidden='true' />
                </button>

                <div className='book-progress'>
                    <span className='book-progress-label' aria-live='polite'>
                        {active === 0
                            ? 'Cover'
                            : `${String(active).padStart(2, '0')} / 0${pages.length} · ${pages[active - 1].label}`}
                    </span>

                    <div className='book-dots'>
                        {pages.map((page, index) => (
                            <button
                                key={page.id}
                                type='button'
                                className={`book-dot${active === index + 1 ? ' is-active' : ''}`}
                                onClick={() => flipTo(index + 1)}
                                aria-label={`Go to page ${index + 1}: ${page.label}`}
                                aria-current={active === index + 1 ? 'page' : undefined}
                            />
                        ))}
                    </div>
                </div>

                <button
                    type='button'
                    className='book-nav'
                    onClick={() => flipTo(active + 1)}
                    disabled={isLastPage}
                    aria-label='Next page'
                >
                    <ChevronRight aria-hidden='true' />
                </button>
            </div>
        </div>
    );
}
export default FieldBook
