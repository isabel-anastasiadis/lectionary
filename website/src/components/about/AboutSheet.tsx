import { styled } from "../../stitches.config";
import { ProseLink } from "../common/Link";
import { SheetFrame } from "../common/Sheet";

interface AboutSheetProps {
  open: boolean;
  onClose: () => void;
}

// One even gap between every paragraph, including the sources
const StyledAbout = styled("div", {
  color: "$foreground",
  // body text at 0.6 (as a colour, so links can still go full on hover)
  "& p": {
    margin: "0 0 16px",
    lineHeight: "26px",
    color: "color-mix(in srgb, $colors$foreground 60%, transparent)",
  },
});

const Sources = styled("div", {
  "& p:last-child": {
    marginBottom: 0,
  },
});

const AboutSheet = ({ open, onClose }: AboutSheetProps) => {
  return (
    <SheetFrame open={open} title="About" onClose={onClose} dataContext="about" padded>
    <StyledAbout>
      <p>Made with aroha by Isabel Anastasiadis &amp; Isaac Minogue.</p>

      <p>
        The readings are used with permission from The Lectionary Te Maramataka, which is also available on the <ProseLink href="http://www.anglican.org.nz/Resources/Lectionary-and-Worship" text="General Synod website"/>.
      </p>

      <p>
        We&apos;re always looking for ways to improve. To provide your feedback, please visit this <ProseLink href="https://docs.google.com/forms/d/e/1FAIpQLSckYvSTMfR3okNZcPsur7dX2WDzhhNOKVkQkxXQCphKaQjgzA/viewform" text="feedback form" dataLabelOverride="feedback_form"/>, or email us directly at <ProseLink href="mailto:feedback@lectionary.co.nz" text="feedback@lectionary.co.nz" dataLabelOverride="feedback_email"/>.
      </p>

      <Sources>
        <p>
          The Revised Common Lectionary is copyright © the Consultation on
          Common Texts, 1992 and is reproduced with permission.
        </p>
        <p>
          The Church of England&apos;s adapted form of The Revised Common Lectionary,
          published as the Principal Service Lectionary in Common Worship:
          Services and Prayers for the Church of England is copyright © The
          Archbishops&apos; Council of the Church of England, 1995, 1997 and is reproduced with permission.
        </p>
      </Sources>
    </StyledAbout>
    </SheetFrame>
  );
};

export default AboutSheet;
