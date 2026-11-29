import { styled } from "@stitches/react";
import { toSnakeCase } from "../../helpers/stringHelpers";


export const DefaultLinkStyles = {
    fontWeight: '700',
    color: '$foreground',
    textDecoration: 'none',
    lineHeight: '25px',
    transition: 'all 0.1s ease',
    outline: 'none',
    '&:hover, &:focus': {
        opacity: '0.8',
    },
    '&:active': {
        opacity: '0.6',
    },
};

// Links in running text: not bold, a 0.3 underline that goes full on hover,
// and the whole link drops to 0.6 on click
export const ProseLinkStyles = {
    fontWeight: 'inherit',
    color: 'inherit',
    textDecoration: 'underline',
    textDecorationColor: 'color-mix(in srgb, currentColor 30%, transparent)',
    textUnderlineOffset: '0.15em',
    transition: 'all 0.1s ease',
    outline: 'none',
    '&:hover, &:focus-visible': {
        color: '$foreground',
        textDecorationColor: 'currentColor',
    },
    '&:active': {
        opacity: '0.6',
    },
};

const StyledLink = styled('a', DefaultLinkStyles);
const StyledProseLink = styled('a', ProseLinkStyles);

interface LinkProps {
  href: string,
  text: string,
  dataLabelOverride?: string
}

export const ProseLink = ({href, text, dataLabelOverride}: LinkProps) => {
  return (
    <StyledProseLink href={href} data-category="link" data-action="click" data-label={dataLabelOverride ?? toSnakeCase(text)}>{text}</StyledProseLink>
  )
}

export const Link = ({href, text, dataLabelOverride}: LinkProps) => {
  return (
    <StyledLink href={href} data-category="link" data-action="click" data-label={dataLabelOverride ?? toSnakeCase(text)}>{text}</StyledLink>
  )
}

