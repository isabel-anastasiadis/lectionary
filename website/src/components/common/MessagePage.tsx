import { styled } from "../../stitches.config";
import { ButtonStyle } from "./Button";

// Same as the sheet titles
const Title = styled("h1", {
  margin: "0 0 8px",
  fontSize: "20px",
  lineHeight: "24px",
  fontWeight: "700",
  color: "$foreground",
});

const Body = styled("p", {
  margin: 0,
  maxWidth: "340px",
  lineHeight: "26px",
  color: "$foreground",
  opacity: "0.6",
});

const Wrapper = styled("div", {
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  textAlign: "center",
});

// Tinted, 20px under the text
const BackButton = styled("button", {
  ...ButtonStyle.secondary,
  marginTop: "20px",
  minHeight: "50px",
  padding: "0 30px",
  border: "none",
  borderRadius: "12px",
  fontFamily: "inherit",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  outline: "none",
  transition: "background-color 0.1s ease",
});

// "2026/11/12" → "12 November 2026"
function formatDateKey(dateKey: string): string {
  const [year, month, day] = dateKey.split("/").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// A title and a line of text, centred on the page (used for error pages)
const MessagePage = ({ title, children, onBack }: { title: string, children: React.ReactNode, onBack: () => void }) => {
  return (
    <Wrapper>
      <Title>{title}</Title>
      <Body>{children}</Body>
      <BackButton onClick={onBack} data-category="button" data-action="click" data-label="error_back">Back</BackButton>
    </Wrapper>
  );
};

interface NoReadingsProps {
  dateKey: string;
  onBack: () => void;
}

const NoReadings = ({ dateKey, onBack }: NoReadingsProps) => {
  return (
    <MessagePage title="No readings yet" onBack={onBack}>
      Sorry, but it looks like we haven&apos;t published the readings for {formatDateKey(dateKey)} yet! Check back soon and try again.
    </MessagePage>
  );
};

export const NotFound = ({ onBack }: { onBack: () => void }) => {
  return (
    <MessagePage title="Page not found" onBack={onBack}>
      Sorry, but that page doesn&apos;t exist yet, or never did.
    </MessagePage>
  );
};

export default NoReadings;
