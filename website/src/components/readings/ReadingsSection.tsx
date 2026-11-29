import { styled, subtextOpacity } from '../../stitches.config';
import { IReadingsList } from "../../data/interfaces";
import { combineReadingSets, getSetHeading } from "../../helpers/readingsSectionHelpers";
import ReadingsList from "./ReadingsList";
import Actions from "./Actions";

const ReadingsListWrapper = styled('div', {
  margin: "32px 0 50px 0", // at least 50px under the last reading; flexGrow adds more on tall screens
  flexGrow: 100,
  display: "flex",
  flexDirection: "column",
  gap: "24px",
})

const SetHeading = styled('p', {
  color: '$foreground',
  opacity: subtextOpacity,
  margin: '0 0 4px 0',
})

interface ReadingsSectionProps {
  readingSets: IReadingsList[];
  hasBothRclTracks: boolean;
  audioTranslation: string,
  readingTranslation: string,
  setAudioTranslation(translation: string): void,
  setReadingTranslation(translation: string): void
}

const ReadingsSection = ({
  readingSets,
  hasBothRclTracks,
  audioTranslation,
  readingTranslation,
  setAudioTranslation,
  setReadingTranslation
}: ReadingsSectionProps) => {
  const showHeadings = readingSets.length > 1;

  return (
    <>
      <ReadingsListWrapper>
        {readingSets.map((readingSet) => (
          <div key={readingSet.readingSetTab}>
            {showHeadings ? <SetHeading>{getSetHeading(readingSet.readingSetSubtitle, hasBothRclTracks)}</SetHeading> : null}
            <ReadingsList
              readingsList={readingSet}
              readingTranslation={readingTranslation}
            />
          </div>
        ))}
      </ReadingsListWrapper>

      <Actions readings={combineReadingSets(readingSets)}
        audioTranslation={audioTranslation}
        readingTranslation={readingTranslation}
        setAudioTranslation={setAudioTranslation}
        setReadingTranslation={setReadingTranslation}
      />
    </>
  )
}

export default ReadingsSection;
