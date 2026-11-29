import { useId } from "react";
import { styled } from "../../stitches.config";
import { toSnakeCase } from "../../helpers/stringHelpers";

const SEGMENT_WIDTH = 98;
const GAP = 2;

// The whole track tints on hover and tap; unselected segments never tint on their own.
const Track = styled("div", {
  display: "inline-flex",
  background: "$tintRest",
  borderRadius: "12px",
  zIndex: "0",
  position: "relative",
  alignItems: "center",
  height: "40px",
  padding: "2px",
  transition: "background-color 0.1s ease",
  "&:hover": {
    background: "$tintHover",
  },
  "&:active": {
    background: "$tintActive",
  },
});

const Thumb = styled("div", {
  boxSizing: "border-box",
  display: "block",
  width: `${SEGMENT_WIDTH}px`,
  height: "36px",
  marginLeft: "2px",
  top: "2px",
  position: "absolute",
  borderRadius: "10px",
  zIndex: "1",
  background: "$toggleCheckedBase",
  transition: "all 0.1s ease",
});

const Label = styled("label", {
  width: `${SEGMENT_WIDTH}px`,
  borderRadius: "10px",
  height: "36px",
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  lineHeight: "18px",
  cursor: "pointer",
  background: "transparent",
  color: "$foreground",
  transition: "all 0.1s ease",
  userSelect: "none",
  position: "relative",
  zIndex: "2",
  "&:before": {
    content: "",
    display: "block",
    width: "100%",
    height: "100%",
    left: "0px",
    top: "0px",
    position: "absolute",
    borderRadius: "10px",
    pointerEvents: "none",
    zIndex: "-1",
    background: "transparent",
  },
});

// Small title stacked above the segment's label, e.g. "RCL" above "Related"
const LabelTitle = styled("span", {
  fontSize: "11px",
  lineHeight: "12px",
  opacity: "0.6",
  letterSpacing: "0.02em",
});

const LabelText = styled("span", {
  lineHeight: "16px",
  fontWeight: "600",
  whiteSpace: "nowrap",
});

const Input = styled("input", {
  opacity: "0",
  width: "0",
  height: "0",
  position: "absolute",
  [`&:checked + ${Label}`]: {
    color: "$background",
  },
  [`&:checked + ${Label}:hover:before, &:checked + ${Label}:focus:before`]: {
    background: "$toggleCheckedStage",
  },
  [`&:checked + ${Label}:active:before`]: {
    background: "$toggleCheckedSelect",
  },
  [`&:focus-visible + ${Label}`]: {
    outline: "2px solid $foreground",
    outlineOffset: "-2px",
  },
});

interface ToggleProps {
  onChange: (value: any) => void;
  selected: string;
  options: IToggleOption[];
}

export interface IToggleOption {
  value: string;
  content: string;
  // optional small line stacked above the content
  title?: string;
}

const Toggle = ({ options, selected, onChange }: ToggleProps) => {
  const groupId = useId();
  const trackWidth = options.length * (SEGMENT_WIDTH + GAP) + "px";
  const selectedIndex = Math.max(0, options.findIndex((item) => item.value === selected));
  const leftOffset = selectedIndex * SEGMENT_WIDTH + "px";

  return (
    <Track css={{ width: trackWidth }}>
      {options.map((item) => {
        const checked = item.value === selected;
        const inputId = `${groupId}-${item.value}`;
        return (
          <div key={item.value}>
            <Input
              id={inputId}
              type="radio"
              name={groupId}
              value={item.value}
              checked={checked}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                return e.target.checked && onChange(e.target.value);
              }}
              data-category="radio"
              data-action="click"
              data-label={toSnakeCase(item.title ? `${item.title} ${item.content}` : item.content)}
            />
            <Label htmlFor={inputId}>
              {item.title ? <LabelTitle>{item.title}</LabelTitle> : null}
              <LabelText>{item.content}</LabelText>
            </Label>
          </div>
        );
      })}
      <Thumb css={{ left: leftOffset }}></Thumb>
    </Track>
  );
};

export default Toggle;
