import { readingUrl, audioUrl, AUDIO_TRANSLATIONS, READING_TRANSLATIONS } from '../../data/urls';
import { styled } from '../../stitches.config';
import { ButtonStyle } from '../common/Button';
import Icon from '../common/Icon';
import TranslationSelect from '../common/TranslationSelect';

const AllActionsDiv = styled("div", {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
});

// [Play all | ESV ▾]: no gap, a 1px line splits the halves; square inner corners, 12px outer
const ButtonGroup = styled("div", {
    minHeight: "50px",
    display: "flex",
    fontWeight: "600",
});

const GroupLink = styled("a", {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    borderRadius: "12px 0 0 12px",
    textDecoration: "none",
    transition: "background-color 0.1s ease",
    variants: {
        tone: {
            primary: ButtonStyle.primary,
            secondary: ButtonStyle.secondary,
        }
    }
});

interface ActionsProps {
    readings: { readQS: string, audioQS: string },
    audioTranslation: string,
    readingTranslation: string,
    setAudioTranslation(translation: string): void,
    setReadingTranslation(translation: string): void
}

const Actions = ({
        readings,
        audioTranslation,
        readingTranslation,
        setAudioTranslation,
        setReadingTranslation
    }: ActionsProps) => {

    return (
        <AllActionsDiv>
            {/* BibleGateway queues every reading in the URL as a playlist */}
            <ButtonGroup>
                <GroupLink tone="secondary" href={audioUrl(audioTranslation, readings.audioQS)} data-category="link" data-action="click" data-label="play_all">
                    <Icon name="play" rotate="90" size={12} />
                    Play all
                </GroupLink>
                <TranslationSelect
                    title="Audio"
                    buttonStyle="secondary"
                    attached
                    options={AUDIO_TRANSLATIONS}
                    value={audioTranslation}
                    onChange={setAudioTranslation}
                    dataContext="audio_translation"
                />
            </ButtonGroup>
            <ButtonGroup>
                <GroupLink tone="primary" href={readingUrl(readingTranslation, readings.readQS)} data-category="link" data-action="click" data-label="read_all">
                    <Icon name="book" />
                    Read all
                </GroupLink>
                <TranslationSelect
                    title="Translation"
                    buttonStyle="primary"
                    attached
                    options={READING_TRANSLATIONS}
                    value={readingTranslation}
                    onChange={setReadingTranslation}
                    dataContext="reading_translation"
                />
            </ButtonGroup>
        </AllActionsDiv>
    )
};

export default Actions;
