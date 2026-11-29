import { styled, interactiveSubtext } from "../../stitches.config";
import Icon from "./Icon";
import { toSnakeCase } from "../../helpers/stringHelpers";

// Subtext-styled native select: 0.6 at rest, full on hover, back to 0.6 on tap.
const Wrapper = styled("div", {
  position: "relative",
  display: "inline-flex",
  alignItems: "center",
  maxWidth: "100%",
  color: "$foreground",
  ...interactiveSubtext,
});

const IconWrapper = styled("div", {
  position: "absolute",
  right: "4px",
  display: "inline-flex",
  pointerEvents: "none",
});

const StyledSelect = styled("select", {
  // Sizes the select to the selected option natively, no measuring needed.
  // Browsers without field-sizing fall back to the widest option.
  fieldSizing: "content",
  maxWidth: "100%",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
  fontFamily: "inherit",
  fontSize: "inherit",
  fontWeight: "inherit",
  // same line height and no vertical padding, so it spaces like the subtext lines under it
  lineHeight: "26px",
  height: "26px", // selects ignore line-height for their own height, so pin it to match the lines below
  margin: "0",
  padding: "0 20px 0 0",
  color: "inherit",
  background: "none",
  outline: "none",
  appearance: "none",
  cursor: "pointer",
  border: "none",
} as any);

const StyledOption = styled("option", {
  color: "$foreground",
  backgroundColor: "$background",
});

interface FlexibleSelectProps {
  options: Array<{ value: string; text: string }>;
  newExternalValue: string;
  onChange: (value: string) => void;
  dataContext: string;
  ariaLabel?: string;
}

const FlexibleSelect = ({ options, newExternalValue, onChange, dataContext, ariaLabel }: FlexibleSelectProps) => {
  return (
    <Wrapper>
      <StyledSelect
        value={newExternalValue}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value)}
        aria-label={ariaLabel}
        data-category="dropdown"
        data-action="select"
      >
        {options.map((option) => (
          <StyledOption
            key={option.value}
            value={option.value}
            data-label={`${dataContext}_${toSnakeCase(option.value)}`}
          >
            {option.text}
          </StyledOption>
        ))}
      </StyledSelect>
      <IconWrapper>
        <Icon name="chevron" />
      </IconWrapper>
    </Wrapper>
  );
};

export default FlexibleSelect;
