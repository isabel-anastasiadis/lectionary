import { toSnakeCase } from "../../helpers/stringHelpers";
import { styled, fontFamily } from "../../stitches.config";
import { Link } from "react-router-dom";

const StyledNav = styled("nav", {
  color: "$foreground",
  height: "25px",
  fontSize: "14px",
  fontFamily,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "baseline",
  opacity: 0.6,
  margin: "0 30px 30px",
  // medium and up: sits under the panel, inset by the panel's corner radius
  "@medium": {
    width: "100%",
    maxWidth: "500px",
    margin: "20px 0 0",
    padding: "0 24px",
  },
});

const StyledNavLink = styled(Link, {
  // NOTE: has to be a react Link or it will refresh the app each route change
  color: "$foreground",
  textDecoration: "none",
  fontSize: "14px",
  lineHeight: "25px",
  transition: "all 0.1s ease",
  outline: "none",
  "&:hover, &:focus": {
    opacity: "0.8",
  },
  "&:active": {
    opacity: "0.6",
  },
});

interface IFooterProps {
  links: Array<{to: string, label: string}>
}

const Footer = ({links}: IFooterProps) => {

  return (
    <StyledNav>
      New Zealand Anglican Lectionary

      {links.map((link, i) => {
        return <StyledNavLink key={link.label} to={link.to} data-category="navigation" data-action="click" data-label={toSnakeCase("footer_" + link.to)}>{link.label}</StyledNavLink>
      })}
      
    </StyledNav>
  );
};

export default Footer;
