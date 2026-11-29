import { ReactNode, RefObject, useCallback, useEffect, useRef, useState } from "react";
import { styled } from "../../stitches.config";
import Icon from "./Icon";
import { ButtonStyle } from "./Button";
import { toSnakeCase } from "../../helpers/stringHelpers";

const EASE = "cubic-bezier(0.32, 0.72, 0, 1)";

const Scrim = styled("div", {
  position: "fixed",
  inset: 0,
  background: "$scrim",
  zIndex: 10,
  transition: `opacity 0.3s ${EASE}, visibility 0s linear 0.3s`,
  variants: {
    open: {
      true: { opacity: 1, visibility: "visible", transition: `opacity 0.3s ${EASE}` },
      false: { opacity: 0, visibility: "hidden" },
    },
  },
});

// Comes up from the bottom, centred horizontally, 24px top corners (same as the page panel).
// Matches its content's height and scrolls within when there's too much.
const Panel = styled("div", {
  position: "fixed",
  bottom: 0,
  left: "50%",
  width: "100%",
  maxHeight: "calc(100dvh - 40px)",
  display: "flex",
  flexDirection: "column",
  background: "$panelBackground",
  color: "$foreground",
  borderRadius: "24px 24px 0 0",
  outline: "none",
  boxShadow: "0 0 0 1px $colors$panelRing",
  zIndex: 11,
  transition: `transform 0.3s ${EASE}, visibility 0s linear 0.3s`,
  "@medium": {
    width: "500px",
  },
  variants: {
    open: {
      true: {
        transform: "translate(-50%, 0)",
        visibility: "visible",
        transition: `transform 0.3s ${EASE}`,
      },
      false: { transform: "translate(-50%, 100%)", visibility: "hidden" },
    },
  },
});

// Header is 70px high with 15px padding on every side except the bottom.
// The title is centred across the sheet, level with the close button.
const Header = styled("div", {
  position: "relative",
  flex: "none",
  height: "70px",
  padding: "15px 15px 0",
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "flex-start",
  borderBottom: "1px solid transparent",
  transition: "border-color 0.1s ease",
  variants: {
    // the list has scrolled under the header
    divided: { true: { borderBottomColor: "$panelRing" } },
  },
});

const Title = styled("h2", {
  position: "absolute",
  top: "23px", // centres the 24px line on the 40px close button
  left: 0,
  right: 0,
  margin: 0,
  padding: "0 70px",
  fontSize: "20px",
  lineHeight: "24px",
  fontWeight: "700",
  textAlign: "center",
  pointerEvents: "none",
});

// Transparent at rest, like the page's top bar buttons
const CloseButton = styled("button", {
  ...ButtonStyle.clear,
  position: "relative",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "40px",
  height: "40px",
  padding: 0,
  border: "none",
  borderRadius: "999px",
  cursor: "pointer",
  outline: "none",
  transition: "background-color 0.1s ease",
});

// The scroll area under the header
const Body = styled("div", {
  overflowY: "auto",
  overscrollBehavior: "contain",
  padding: "0 0 calc(20px + env(safe-area-inset-bottom))",
  flex: "0 1 auto",
  variants: {
    // for text content rather than edge-to-edge rows
    padded: { true: { padding: "10px 30px calc(40px + env(safe-area-inset-bottom))" } },
  },
});

// Rows hover edge to edge
const Row = styled("button", {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  width: "100%",
  padding: "15px 30px 15px 20px",
  border: "none",
  borderRadius: 0,
  background: "transparent",
  color: "inherit",
  fontFamily: "inherit",
  fontSize: "16px",
  textAlign: "left",
  cursor: "pointer",
  outline: "none",
  transition: "background-color 0.1s ease",
  "&:hover, &:focus-visible": { background: "$clearHover" },
  "&:active": { background: "$clearActive" },
});

// Fixed-width slot so the text lines up whether or not the check is showing
const CheckSlot = styled("span", {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "18px",
  height: "18px",
  flex: "none",
  transition: "opacity 0.1s ease",
});

// Code and name on one line, same size; the name is regular weight at 0.6
const RowText = styled("span", {
  display: "flex",
  alignItems: "baseline",
  gap: "6px",
  minWidth: 0,
  fontWeight: "700",
  lineHeight: "20px",
});

const RowTitle = styled("span", {
  flex: "none",
});

const RowSubtitle = styled("span", {
  fontWeight: "400",
  opacity: "0.6",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
});

export interface SheetOption {
  value: string;
  title: string;
  subtitle?: string;
}

interface SheetProps {
  open: boolean;
  title: string;
  options: SheetOption[];
  selected: string;
  onSelect: (value: string) => void;
  onClose: () => void;
  dataContext: string;
}

interface SheetFrameProps {
  open: boolean;
  title: string;
  onClose: () => void;
  dataContext: string;
  children: ReactNode;
  // what gets focus when the sheet opens (the sheet itself otherwise)
  initialFocusRef?: RefObject<HTMLElement>;
  padded?: boolean;
  bodyRole?: string;
}

// Shared sheet: scrim, panel from the bottom, header with title and close, scrolling body
export const SheetFrame = ({ open, title, onClose, dataContext, children, initialFocusRef, padded, bodyRole }: SheetFrameProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Escape to close, lock page scroll, move focus in and back out again
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // focus moves into the sheet itself (not the close button) so nothing is highlighted on open
    const focusTarget = initialFocusRef?.current ?? panelRef.current;
    focusTarget?.focus({ preventScroll: true });
    initialFocusRef?.current?.scrollIntoView({ block: "nearest" });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, onClose, initialFocusRef]);

  // Divider under the header once the body is scrolled
  const bodyRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const updateDividers = useCallback(() => {
    const body = bodyRef.current;
    if (!body) return;
    setScrolled(body.scrollTop > 0);
  }, []);

  useEffect(() => {
    if (!open || !bodyRef.current) return;
    updateDividers();
    const observer = new ResizeObserver(updateDividers);
    observer.observe(bodyRef.current);
    return () => observer.disconnect();
  }, [open, updateDividers]);

  const titleId = `${dataContext}-sheet-title`;

  return (
    <>
      <Scrim open={open} onClick={onClose} aria-hidden="true" />
      <Panel
        ref={panelRef}
        tabIndex={-1}
        open={open}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={!open}
      >
        <Header divided={scrolled}>
          <Title id={titleId}>{title}</Title>
          <CloseButton onClick={onClose} aria-label="Close" data-category="button" data-action="click" data-label={`${dataContext}_sheet_close`}>
            <Icon name="close" />
          </CloseButton>
        </Header>
        <Body ref={bodyRef} onScroll={updateDividers} padded={padded} role={bodyRole} aria-labelledby={bodyRole ? titleId : undefined}>
          {children}
        </Body>
      </Panel>
    </>
  );
};

// Sheet for picking one option from a list
const Sheet = ({ open, title, options, selected, onSelect, onClose, dataContext }: SheetProps) => {
  const selectedRef = useRef<HTMLButtonElement>(null);

  return (
    <SheetFrame open={open} title={title} onClose={onClose} dataContext={dataContext} initialFocusRef={selectedRef} bodyRole="listbox">
      {options.map((option) => {
        const isSelected = option.value === selected;
        return (
          <Row
            key={option.value}
            ref={isSelected ? selectedRef : undefined}
            role="option"
            aria-selected={isSelected}
            onClick={() => { onSelect(option.value); onClose(); }}
            data-category="dropdown"
            data-action="select"
            data-label={`${dataContext}_${toSnakeCase(option.value)}`}
          >
            <CheckSlot css={{ opacity: isSelected ? 1 : 0 }}><Icon name="check" /></CheckSlot>
            <RowText>
              <RowTitle>{option.title}</RowTitle>
              {option.subtitle ? <RowSubtitle>{option.subtitle}</RowSubtitle> : null}
            </RowText>
          </Row>
        );
      })}
    </SheetFrame>
  );
};

export default Sheet;
