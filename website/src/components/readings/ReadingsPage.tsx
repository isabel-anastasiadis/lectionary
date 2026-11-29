import { styled, subtextOpacity } from "../../stitches.config";
import { IAvailableDates, IReadingsForDay, Theme } from "../../data/interfaces";
import Button from "../common/Button";
import Toggle from "../common/Toggle";
import Nav from "../common/Nav";
import Message from "../common/Message";
import Date from "../common/Date";
import ReadingsSection from "./ReadingsSection";
import { getReadingSetsToDisplay, getSetHeading, hasBothRclTracks } from "../../helpers/readingsSectionHelpers";

// The arrows have no background now, so they shift out 15px to line up optically with the content
const NavButtonWrapper = styled("div", {
  variants: {
    side: {
      left: { marginLeft: "-15px" },
      right: { marginRight: "-15px" },
    },
  },
});

// Lines under the date: the calendar day and the reading set title
const Subtext = styled("p", {
  color: "$foreground",
  opacity: subtextOpacity,
  margin: "0",
  lineHeight: "26px",
});

interface ReadingsPageProps {
  theme: Theme;
  dateKey: string;
  availableDates: IAvailableDates;
  todaysReadings: IReadingsForDay;
  audioTranslation: string,
  readingTranslation: string,
  setAudioTranslation(translation: string): void,
  setReadingTranslation(translation: string): void
  yesterdayOnClick(): void;
  tomorrowOnClick(): void;
  updateDate(dateKey: string): void;
  updateTheme(theme: Theme): void;
}

const ReadingsPage = ({
  theme,
  dateKey,
  availableDates,
  todaysReadings,
  audioTranslation,
  readingTranslation,
  setAudioTranslation,
  setReadingTranslation,
  yesterdayOnClick,
  tomorrowOnClick,
  updateDate,
  updateTheme,
}: ReadingsPageProps) => {
  const readingSets = getReadingSetsToDisplay(todaysReadings.readingSets, theme);
  const bothRclTracks = hasBothRclTracks(readingSets);
  // With one set, its title joins the lines under the date. With more, each set gets a heading above its readings.
  const subtitle = readingSets.length === 1 ? getSetHeading(readingSets[0].readingSetSubtitle, bothRclTracks) : null;

  return (
    <>
      <Nav>
        <NavButtonWrapper side="left">
          <Button
            shape="circ"
            buttonStyle="clear"
            icon={"arrow"}
            iconRotate={"90"}
            onClick={yesterdayOnClick}
            dataLabel="yesterday"
            ariaLabel="Previous day"
          />
        </NavButtonWrapper>
        <Toggle
          options={[
            { value: Theme.MORNING, content: "Morning" },
            { value: Theme.EVENING, content: "Evening" },
          ]}
          selected={theme}
          onChange={updateTheme}
        />
        <NavButtonWrapper side="right">
          <Button
            shape="circ"
            buttonStyle="clear"
            icon={"arrow"}
            iconRotate={"-90"}
            onClick={tomorrowOnClick}
            dataLabel="tomorrow"
            ariaLabel="Next day"
          />
        </NavButtonWrapper>
      </Nav>
      <Message time={theme === Theme.EVENING ? "Po" : "Ata"} />
      <Date
        dates={availableDates}
        currentDate={dateKey}
        setCurrentDate={updateDate}
      />
      <Subtext>{todaysReadings.calendar}</Subtext>
      {subtitle ? <Subtext>{subtitle}</Subtext> : null}

      <ReadingsSection
        readingSets={readingSets}
        hasBothRclTracks={bothRclTracks}
        audioTranslation={audioTranslation}
        readingTranslation={readingTranslation}
        setAudioTranslation={setAudioTranslation}
        setReadingTranslation={setReadingTranslation}
      />
    </>
  );
};

export default ReadingsPage;
