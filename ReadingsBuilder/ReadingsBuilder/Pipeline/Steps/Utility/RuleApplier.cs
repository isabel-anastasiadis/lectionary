using ReadingsBuilder.Model;
using ReadingsBuilder.Model.Result;


#pragma warning disable CS8602 // Dereference of a possibly null reference.
namespace ReadingsBuilder.Pipeline.Steps.Utility
{
    public class RuleApplier : IRuleApplier
    {
        public void ApplyRuleToDay(Rule rule, Day day, LiturgicalYear liturgicalYear)
        {
            // NOTE: most of the time, the higher priority things get applied later, but sometimes a higher step
            // applies a rule that is trumped by one that has already been applied.
            //
            // Also, evening can be different to morning (because of 1st EP of ...).
            //
            // Sometimes the readings apply in the Morning but not in the evening.
            // 11/06/2022 is an example where morning readings are from Feast of St barnabas,
            // but evening readings are the 1st EP of of Trinity Sunday (which has already
            // been applied by an eariler rule)
            //
            // Eg. 2022-06-11
            //   1st EP of Trinity Sunday(a principal feast) is applied by Step 8
            //   Feast of St Barnabas is applied in Step 12
            // In this case, we only want to apply feast of St Barnabas readings to the morning and not the evening.
            var applyToMorning = CanApplyTo(rule, day, "Morning");
            var applyToEvening = CanApplyTo(rule, day, "Evening");

            if (!applyToMorning && !applyToEvening)
            {
                return;
            }

            ApplyDayDescription(rule, day);

            ApplyEveningName(rule, day, applyToEvening);

            ApplyIsSeasonalTime(rule, day); // NOTE: this needs to happen before rotating readings

            ApplyFeastOrSeasonType(rule, day, applyToEvening);

            ApplyPsalms(rule, day, applyToMorning, applyToEvening);

            ApplyRotatingReadings(liturgicalYear, rule, day, applyToMorning, applyToEvening);

            ApplySetReadings(rule, day, applyToMorning, applyToEvening);

            if (ShouldOfferFestivalAlongsideExistingRclReadings(rule, day))
            {
                MoveRclTracksDownOneSlot(day);
            }

            ApplyRclTrack1(rule, day);

            ApplyRclTrack2(rule, day);

            ApplyRclTrack3(rule, day);
        }

        /// <summary>
        /// A festival (eg. St James, 25 July) can fall on a Sunday, which already has its own RCL readings.
        /// The NZ lectionary offers either set, so rather than mixing them we put the festival's readings first (Track 1)
        /// and move the Sunday's readings down a slot as the alternative.
        ///
        /// Only applies when the festival has RCL readings of its own; otherwise the Sunday's readings are left alone.
        /// Principal feasts aren't included: they replace the Sunday entirely (see ApplyRclTrack2).
        /// </summary>
        public bool ShouldOfferFestivalAlongsideExistingRclReadings(Rule rule, Day day)
        {
            var isFestival = rule.FeastOrSeasonFlags.HasFlag(FeastOrSeasonType.Festival);
            var isPrincipalFeastOrHolyDay = rule.FeastOrSeasonFlags.HasFlag(FeastOrSeasonType.PrincipalFeast)
                || rule.FeastOrSeasonFlags.HasFlag(FeastOrSeasonType.PrincipalHolyDay);

            if (!isFestival || isPrincipalFeastOrHolyDay)
            {
                return false;
            }

            var ruleHasRclTrack1Readings = rule.RclTrack1Psalm != null
                || rule.RclTrack1Canticle != null
                || rule.RclTrack1OldTestament != null
                || rule.RclTrack1NewTestament != null
                || rule.RclTrack1Gospel != null;

            var dayHasRclTrack1Readings = !day.RclTrack1Readings.OptionOne.IsEmpty();

            return ruleHasRclTrack1Readings && dayHasRclTrack1Readings;
        }

        /// <summary>
        /// Moves Track 2 to Track 3 and Track 1 to Track 2, leaving Track 1 empty.
        /// Moved tracks get explicit names, so they aren't mislabelled by their new position.
        /// </summary>
        public void MoveRclTracksDownOneSlot(Day day)
        {
            if (!day.RclTrack3Readings.OptionOne.IsEmpty())
            {
                throw new InvalidOperationException($"Can't add festival readings on {day.Date}: all three RCL tracks are already in use.");
            }

            var hasTrack2 = !day.RclTrack2Readings.OptionOne.IsEmpty();

            // Track 2 -> Track 3
            if (hasTrack2)
            {
                day.RclTrack3ShortNameOverride = day.RclTrack2ShortNameOverride ?? "RCL (Continuous)";
                day.RclTrack3FullNameOverride = day.RclTrack2FullNameOverride ?? "Revised Common Lectionary (Continuous)";
                day.RclTrack3Note = day.RclTrack2Note;
                day.RclTrack3Readings.OptionOne = day.RclTrack2Readings.OptionOne;
            }

            // Track 1 -> Track 2
            day.RclTrack2ShortNameOverride = day.RclTrack1ShortNameOverride ?? (hasTrack2 ? "RCL (Related)" : "RCL");
            day.RclTrack2FullNameOverride = day.RclTrack1FullNameOverride ?? (hasTrack2 ? "Revised Common Lectionary (Related)" : "Revised Common Lectionary");
            day.RclTrack2Note = day.RclTrack1Note;
            day.RclTrack2Readings.OptionOne = day.RclTrack1Readings.OptionOne;

            // Empty Track 1, ready for the festival
            day.RclTrack1ShortNameOverride = null;
            day.RclTrack1FullNameOverride = null;
            day.RclTrack1Note = null;
            day.RclTrack1Readings.OptionOne = new RclReadings();
        }

        private bool CanApplyTo(Rule rule, Day day, string timeOfDay)
        {
            var isEvening = timeOfDay == "Evening";

            int rulePriority = GetPriority(rule.FeastOrSeasonFlags, isEvening);
            int existingReadingsPriority = GetPriority(day.FeastOrSeasonType, isEvening);

            var existingReadingsTrumpCurrentRule = existingReadingsPriority > rulePriority;

            return !existingReadingsTrumpCurrentRule;
        }

        private int GetPriority(FeastOrSeasonType flags, bool isEvening)
        {
            int priority = 0;

            if (flags.HasFlag(FeastOrSeasonType.Festival))
            {
                priority = 1;
            }

            if (isEvening && flags.HasFlag(FeastOrSeasonType.EveningBeforeFestival))
            {
                priority = 1;
            }

            if (flags.HasFlag(FeastOrSeasonType.PrincipalFeast))
            {
                priority = 2;
            }

            if (flags.HasFlag(FeastOrSeasonType.PrincipalHolyDay))
            {
                priority = 2;
            }

            if (isEvening && flags.HasFlag(FeastOrSeasonType.EveningBeforePrincipalFeast))
            {
                priority = 2;
            }

            if (isEvening && flags.HasFlag(FeastOrSeasonType.EveningBeforePrincipalHolyDay))
            {
                priority = 2;
            }

            return priority;
        }

        public void ApplyDayDescription(Rule rule, Day day)
        {

            if (rule.DayName != null)
            {
                day.DayDescription = rule.DayName;
            }
        }

        public void ApplyEveningName(Rule rule, Day day, bool applyToEvening)
        {
            if (applyToEvening && rule.EveningName != null)
            {
                day.EveningName = rule.EveningName;
            }
        }

        public void ApplyIsSeasonalTime(Rule rule, Day day)
        {
            if (rule.IsSeasonalTime != null)
            {
                day.IsSeasonalTime = rule.IsSeasonalTime;
            }
        }

        public void ApplyFeastOrSeasonType(Rule rule, Day day, bool applyToEvening)
        {
            if (rule.FeastOrSeasonFlags == FeastOrSeasonType.None)
            {
                return;
            }

            var flagsToAdd = rule.FeastOrSeasonFlags;
            if (!applyToEvening)
            {
                flagsToAdd &= ~FeastOrSeasonType.EveningBeforeFestival;
                flagsToAdd &= ~FeastOrSeasonType.EveningBeforePrincipalFeast;
                flagsToAdd &= ~FeastOrSeasonType.EveningBeforePrincipalHolyDay;
            }

            day.FeastOrSeasonType |= flagsToAdd;
        }

        public void ApplyPsalms(Rule rule, Day day, bool applyToMorning, bool applyToEvening)
        {
            if (rule.HasMorningPsalms && applyToMorning)
            {
                day.MorningReadings.OptionOne.Psalms.OptionOne.RawString = "Psalm " + rule.MorningPsalmsMain;
            }

            if (rule.HasEveningPsalms && applyToEvening)
            {
                day.EveningReadings.OptionOne.Psalms.OptionOne.RawString = "Psalm " + rule.EveningPsalmsMain;
            }

        }

        public void ApplyRotatingReadings(LiturgicalYear rotatingReadingMapping, Rule rule, Day day, bool applyToMorning, bool applyToEvening)
        {
            if (!rule.HasRotatingReadings)
            {
                return;
            }

            if (rotatingReadingMapping == null)
            {
                throw new ArgumentNullException(nameof(rotatingReadingMapping));
            }

            if (day.IsSeasonalTime == null)
            {
                throw new ArgumentNullException($"Expected {nameof(day)}.{nameof(day.IsSeasonalTime)} to be set for day {day} in order to apply rotating rules.");
            }


            if (applyToMorning)
            {
                // morning old testament
                var value = day.IsSeasonalTime.Value
                    ? rule.RotatingReadings[rotatingReadingMapping.MorningOldTestamentSeasonal]
                    : rule.RotatingReadings[rotatingReadingMapping.MorningOldTestamentOrdinary];

                day.MorningReadings.OptionOne.OldTestament.OptionOne.RawString = value;

                // morning new testament
                value = rule.RotatingReadings[rotatingReadingMapping.MorningNewTestament];
                day.MorningReadings.OptionOne.NewTestament.OptionOne.RawString = value;
            }

            if (applyToEvening)
            {
                // evening old testament
                var value = day.IsSeasonalTime.Value
                    ? rule.RotatingReadings[rotatingReadingMapping.EveningOldTestamentSeasonal]
                    : rule.RotatingReadings[rotatingReadingMapping.EveningOldTestamentOrdinary];
                day.EveningReadings.OptionOne.OldTestament.OptionOne.RawString = value;

                // evening new testament
                value = rule.RotatingReadings[rotatingReadingMapping.EveningNewTestament];
                day.EveningReadings.OptionOne.NewTestament.OptionOne.RawString = value;
            }
        }

        public void ApplySetReadings(Rule rule, Day day, bool applyToMorning, bool applyToEvening)
        {
            if (rule.MorningOldTestament != null && applyToMorning)
            {
                day.MorningReadings.OptionOne.OldTestament.OptionOne.RawString = rule.MorningOldTestament;
            }

            if (rule.MorningNewTestament != null && applyToMorning)
            {
                day.MorningReadings.OptionOne.NewTestament.OptionOne.RawString = rule.MorningNewTestament;
            }

            if (rule.EveningOldTestament != null && applyToEvening)
            {
                day.EveningReadings.OptionOne.OldTestament.OptionOne.RawString = rule.EveningOldTestament;
            }

            if (rule.EveningNewTestament != null && applyToEvening)
            {
                day.EveningReadings.OptionOne.NewTestament.OptionOne.RawString = rule.EveningNewTestament;
            }
        }

        public void ApplyRclTrack1(Rule rule, Day day)
        {
            if (rule.RclTrack1ShortNameOverride != null)
            {
                day.RclTrack1ShortNameOverride = rule.RclTrack1ShortNameOverride;
            }

            if (rule.RclTrack1FullNameOverride != null)
            {
                day.RclTrack1FullNameOverride = rule.RclTrack1FullNameOverride;
            }

            if (rule.RclTrack1Note != null)
            {
                day.RclTrack1Note = rule.RclTrack1Note;
            }

            if (rule.RclTrack1Psalm != null)
            {
                day.RclTrack1Readings.OptionOne.Psalms.OptionOne.RawString = "Psalm " + rule.RclTrack1Psalm;
            }

            if (rule.RclTrack1Canticle != null)
            { 
                day.RclTrack1Readings.OptionOne.Canticle.OptionOne.RawString = rule.RclTrack1Canticle;
            }

            if (rule.RclTrack1OldTestament != null)
            {
                day.RclTrack1Readings.OptionOne.OldTestament.OptionOne.RawString = rule.RclTrack1OldTestament;
            }

            if (rule.RclTrack1NewTestament != null)
            {
                day.RclTrack1Readings.OptionOne.NewTestament.OptionOne.RawString = rule.RclTrack1NewTestament;
            }

            if (rule.RclTrack1Gospel != null)
            {
                day.RclTrack1Readings.OptionOne.Gospel.OptionOne.RawString = rule.RclTrack1Gospel;
            }
        }

        public void ApplyRclTrack2(Rule rule, Day day)
        {
            // Sometimes a principal feast can fall on a Sunday which normally has RCL track 2 readings (eg. All Saints Day).
            // Principal feasts and holy days have RCL readings, but only for Track 1, so we need a way to reset preexisting Track 2 readings.
            // 
            // NOTE: all principal holy days are principal feasts, but Trinity Sunday is not.  So PrincipalFeast is a catch all.
            if (rule.FeastOrSeasonFlags.HasFlag(FeastOrSeasonType.PrincipalFeast))
            {
                day.ResetRclTrack2();
            }


            if (rule.RclTrack2ShortNameOverride != null)
            {
                day.RclTrack2ShortNameOverride = rule.RclTrack2ShortNameOverride;
            }

            if (rule.RclTrack2FullNameOverride != null)
            {
                day.RclTrack2FullNameOverride = rule.RclTrack2FullNameOverride;
            }

            if (rule.RclTrack2Note != null)
            {
                day.RclTrack2Note = rule.RclTrack2Note;
            }

            if (rule.RclTrack2Psalm != null)
            {
                day.RclTrack2Readings.OptionOne.Psalms.OptionOne.RawString = "Psalm " + rule.RclTrack2Psalm;
            }

            if (rule.RclTrack2Canticle != null)
            {
                day.RclTrack2Readings.OptionOne.Canticle.OptionOne.RawString = rule.RclTrack2Canticle;
            }

            if (rule.RclTrack2OldTestament != null)
            {
                day.RclTrack2Readings.OptionOne.OldTestament.OptionOne.RawString = rule.RclTrack2OldTestament;
            }

            if (rule.RclTrack2NewTestament != null)
            {
                day.RclTrack2Readings.OptionOne.NewTestament.OptionOne.RawString = rule.RclTrack2NewTestament;
            }

            if (rule.RclTrack2Gospel != null)
            {
                day.RclTrack2Readings.OptionOne.Gospel.OptionOne.RawString = rule.RclTrack2Gospel;
            }
        }

        public void ApplyRclTrack3(Rule rule, Day day)
        {
            if (rule.RclTrack3ShortNameOverride != null)
            {
                day.RclTrack3ShortNameOverride = rule.RclTrack3ShortNameOverride;
            }

            if (rule.RclTrack3FullNameOverride != null)
            {
                day.RclTrack3FullNameOverride = rule.RclTrack3FullNameOverride;
            }

            if (rule.RclTrack3Note != null)
            {
                day.RclTrack3Note = rule.RclTrack3Note;
            }

            if (rule.RclTrack3Psalm != null)
            {
                day.RclTrack3Readings.OptionOne.Psalms.OptionOne.RawString = "Psalm " + rule.RclTrack3Psalm;
            }

            if (rule.RclTrack3Canticle != null)
            {
                day.RclTrack3Readings.OptionOne.Canticle.OptionOne.RawString = rule.RclTrack3Canticle;
            }

            if (rule.RclTrack3OldTestament != null)
            {
                day.RclTrack3Readings.OptionOne.OldTestament.OptionOne.RawString = rule.RclTrack3OldTestament;
            }

            if (rule.RclTrack3NewTestament != null)
            {
                day.RclTrack3Readings.OptionOne.NewTestament.OptionOne.RawString = rule.RclTrack3NewTestament;
            }

            if (rule.RclTrack3Gospel != null)
            {
                day.RclTrack3Readings.OptionOne.Gospel.OptionOne.RawString = rule.RclTrack3Gospel;
            }
        }
    }
}

#pragma warning restore CS8602 // Dereference of a possibly null reference.