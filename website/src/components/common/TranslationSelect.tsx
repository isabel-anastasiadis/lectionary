import { useCallback, useState } from 'react';
import { styled } from '../../stitches.config';
import Icon from './Icon';
import { ButtonStyle } from './Button';
import Sheet, { SheetOption } from './Sheet';

// Button showing the short code (eg. "ESV"); the full names are in the sheet.
// "attached" sits on the right of a button group: square inner corners, 12px outer.
const Trigger = styled('button', {
  minHeight: '50px',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  padding: '0 20px',
  border: 'none',
  borderRadius: '12px',
  fontFamily: 'inherit',
  fontSize: 'inherit',
  fontWeight: '600',
  cursor: 'pointer',
  outline: 'none',
  transition: 'background-color 0.1s ease',
  variants: {
    style: {
      primary: ButtonStyle.primary,
      secondary: ButtonStyle.secondary,
    },
    attached: {
      // as wide as its content, with equal 20px padding either side
      true: { flex: 'none', borderRadius: '0 12px 12px 0' },
      false: { flex: 1 },
    },
  },
  // in a group, a 1px line on the left splits it from the button beside it
  compoundVariants: [
    { style: 'secondary', attached: true, css: { borderLeft: '1px solid $groupDivider' } },
    { style: 'primary', attached: true, css: { borderLeft: '1px solid $groupDividerSolid' } },
  ],
  defaultVariants: { style: 'secondary', attached: false },
});

// "MSG - The Message" → { title: "MSG", subtitle: "The Message" }
// "ESV - by Max McLean" → { title: "ESV", subtitle: "Max McLean" }
function toSheetOption(option: { text: string, value: string }): SheetOption {
  const [title, ...rest] = option.text.split(' - ');
  const subtitle = rest.join(' - ').replace(/^by /, '');
  return { value: option.value, title, subtitle: subtitle || undefined };
}

interface TranslationSelectProps {
  title: string,
  icon?: string,
  buttonStyle?: 'primary' | 'secondary',
  attached?: boolean,
  options: Array<{text: string, value: string}>,
  value: string,
  onChange: (value: string) => void,
  dataContext: string,
}

const TranslationSelect = ({ title, icon, buttonStyle, attached, options, value, onChange, dataContext }: TranslationSelectProps) => {
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  const sheetOptions = options.map(toSheetOption);
  const current = sheetOptions.find(option => option.value === value) ?? sheetOptions[0];

  return (
    <>
      <Trigger
        style={buttonStyle}
        attached={attached}
        onClick={() => setSheetOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={sheetOpen}
        aria-label={`${title}: ${current.title}`}
        data-category="dropdown"
        data-action="open"
        data-label={`${dataContext}_options`}
      >
        {icon ? <Icon name={icon} size={16} /> : null}
        {current.title}
        <Icon name="chevron" />
      </Trigger>
      <Sheet
        open={sheetOpen}
        title={title}
        options={sheetOptions}
        selected={value}
        onSelect={onChange}
        onClose={closeSheet}
        dataContext={dataContext}
      />
    </>
  );
};

export default TranslationSelect;
