using System;
using System.Collections.Generic;
using Moq;
using NUnit.Framework;
using ReadingsBuilder.Model;
using ReadingsBuilder.Data.Result;
using ReadingsBuilder.Model.Result;
using ReadingsBuilder.Pipeline.Steps.Utility;

#pragma warning disable CS8602 // Dereference of a possibly null reference.
#pragma warning disable CS8625

namespace Tests.Pipeline.Steps.Utility
{

    public class RuleApplierTests
    {

        private Mock<ILiturgicalYearFactory>? rotatingReadingMappingProviderMock;

        private RuleApplier ClassUnderTest(LiturgicalYear? rotatingReadingMapping = null)
        {
            LiturgicalYear mappingToUse = rotatingReadingMapping
                ?? new Mock<LiturgicalYear>().Object;

            rotatingReadingMappingProviderMock = new Mock<ILiturgicalYearFactory>();

            rotatingReadingMappingProviderMock
                .Setup(m => m.Get(It.IsAny<DateOnly>(), It.IsAny<DateOnly>()))
                .Returns(mappingToUse);

            return new RuleApplier();
        }

        [TestCase("6", null, "Psalm 6", Description = "Happy path")]
        [TestCase(null, "Psalm 6", "Psalm 6", Description = "Preexisting day value not overridden")]
        [TestCase("8", "Psalm 6", "Psalm 8", Description = "Rule value trumps preexisting day value")]
        public void AppliesMorningPsalmsCorrectly(string? ruleValue, string? dayValue, string? expectedValue)
        {
            // arrange
            var day = new Day()
            {
            };

            day.MorningReadings.OptionOne.Psalms.OptionOne.RawString = dayValue;


            var rule = new Rule()
            {
                MorningPsalmsMain = ruleValue,
            };

            // act
            ClassUnderTest().ApplyPsalms(rule, day, true, true);

            // assert
            Assert.AreEqual(expectedValue, day.MorningReadings.OptionOne.Psalms.OptionOne.RawString);

        }

        [TestCase("6", null, "Psalm 6", Description = "Happy path")]
        [TestCase(null, "Psalm 6", "Psalm 6", Description = "Preexisting day value not overridden")]
        [TestCase("8", "Psalm 6", "Psalm 8", Description = "Rule value trumps preexisting day value")]
        public void AppliesEveningPsalmsCorrectly(string? ruleValue, string? dayValue, string? expectedValue)
        {
            // arrange
            var day = new Day()
            {
            };
            day.EveningReadings.OptionOne.Psalms.OptionOne.RawString = dayValue;

            var rule = new Rule()
            {
                EveningPsalmsMain = ruleValue,
            };


            // act
            ClassUnderTest().ApplyPsalms(rule, day, true, true);

            // assert
            Assert.AreEqual(expectedValue, day.EveningReadings.OptionOne.Psalms.OptionOne.RawString);

        }

        [TestCase("Christmas day", null, "Christmas day", Description = "Happy path")]
        [TestCase("Christmas eve", "Week of 4th Sunday in Advent", "Christmas eve", Description = "Rule value trumps preexisting value")]
        [TestCase(null, "Christmas day", "Christmas day", Description = "Preexisting value is not overridden by the rule not having a value")]
        public void AppliesDayDescriptionCorrectly(string? ruleValue, string? dayPreexistingValue, string? expectedValue)
        {
            // arrange

            var day = new Day()
            {
                DayDescription = dayPreexistingValue,
            };

            var rule = new Rule()
            {
                DayName = ruleValue
            };

            var liturgicalYear = Mock.Of<LiturgicalYear>();

            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expectedValue, day.DayDescription);
        }

        [TestCase(true, null, true, Description = "Happy path")]
        [TestCase(true, false, true, Description = "Rule value trumps preexisting value")]
        [TestCase(null, true, true, Description = "Preexisting value is not overridden by the rule not having a value")]
        public void AppliesIsSeasonalTimeCorrectly(bool? ruleValue, bool? dayPreexistingValue, bool? expectedValue)
        {
            // arrange

            var day = new Day()
            {
                IsSeasonalTime = dayPreexistingValue,
            };

            var rule = new Rule()
            {
                IsSeasonalTime = ruleValue
            };


            // act
            ClassUnderTest().ApplyIsSeasonalTime(rule, day);

            // assert
            Assert.AreEqual(expectedValue, day.IsSeasonalTime);
        }

        [TestCase(FeastOrSeasonType.None, FeastOrSeasonType.None, FeastOrSeasonType.None, Description = "Happy path")]
        [TestCase(FeastOrSeasonType.Lent, FeastOrSeasonType.None, FeastOrSeasonType.Lent, Description = "Rule value trumps preexisting value")]
        [TestCase(FeastOrSeasonType.None, FeastOrSeasonType.Advent, FeastOrSeasonType.Advent, Description = "Preexisting value is not overridden by the rule not having a value")]
        [TestCase(FeastOrSeasonType.Lent, FeastOrSeasonType.Advent, FeastOrSeasonType.Advent | FeastOrSeasonType.Lent, Description = "New rule values are added to existing ones")]
        public void AppliesFeastOrSeasonTypeCorrectly(FeastOrSeasonType ruleValue, FeastOrSeasonType dayPreexistingValue, FeastOrSeasonType expectedValue)
        {
            // arrange

            var day = new Day()
            {
                FeastOrSeasonType = dayPreexistingValue,
            };

            var rule = new Rule()
            {
                FeastOrSeasonFlags = ruleValue
            };

            var liturgicalYear = Mock.Of<LiturgicalYear>();

            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expectedValue, day.FeastOrSeasonType);
        }


        [Test]
        public void AppliesRotatingNewTestamentReadingsCorrectly()
        {

            // arrange
            var liturgicalYear = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var rule = new Rule()
            {
                RotatingReadings = new Dictionary<RotatingReadingType, string?> {
                    { RotatingReadingType.OldTestament1, "Job 2:1-2;"},
                    { RotatingReadingType.OldTestament2a, "Isaiah 20:1-5;"},
                    { RotatingReadingType.OldTestament2b, "Exodus 2:2-5;"},
                    { RotatingReadingType.NewTestament1, "Matthew 3:12-15"},
                    { RotatingReadingType.NewTestament2, "Mark 2:1-4;"},
                }
            };

            var day = new Day()
            {
                IsSeasonalTime = true, // any value
            };

            // act
            ClassUnderTest().ApplyRotatingReadings(liturgicalYear, rule, day, true, true);

            // assert
            Assert.AreEqual(rule.RotatingReadings[RotatingReadingType.NewTestament1], day?.MorningReadings?.OptionOne?.NewTestament?.OptionOne?.RawString);
            Assert.AreEqual(rule.RotatingReadings[RotatingReadingType.NewTestament2], day?.EveningReadings?.OptionOne?.NewTestament?.OptionOne?.RawString);
        }

        [Test]
        public void AppliesOldTestamentReadingsInSeasonalTimeCorrectly()
        {

            // arrange
            var rotatingReadingMapping = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var rule = new Rule()
            {
                RotatingReadings = new Dictionary<RotatingReadingType, string?> {
                    { RotatingReadingType.OldTestament1, "Job 2:1-2;"},
                    { RotatingReadingType.OldTestament2a, "Isaiah 20:1-5;"},
                    { RotatingReadingType.OldTestament2b, "Exodus 2:2-5;"},
                    { RotatingReadingType.NewTestament1, "Matthew 3:12-15"},
                    { RotatingReadingType.NewTestament2, "Mark 2:1-4;"},
                }
            };

            var day = new Day()
            {
                IsSeasonalTime = true
            };

            // act
            ClassUnderTest().ApplyRotatingReadings(rotatingReadingMapping, rule, day, true, true);

            // assert
            Assert.AreEqual(rule.RotatingReadings[RotatingReadingType.OldTestament2a], day?.MorningReadings?.OptionOne?.OldTestament?.OptionOne?.RawString);
            Assert.AreEqual(rule.RotatingReadings[RotatingReadingType.OldTestament1], day?.EveningReadings?.OptionOne?.OldTestament?.OptionOne?.RawString);
        }

        [Test]
        public void AppliesOldTestamentReadingsInOrdinaryTimeCorrectly()
        {

            // arrange
            var rotatingReadingMapping = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var rule = new Rule()
            {
                RotatingReadings = new Dictionary<RotatingReadingType, string?> {
                    { RotatingReadingType.OldTestament1, "Job 2:1-2;"},
                    { RotatingReadingType.OldTestament2a, "Isaiah 20:1-5;"},
                    { RotatingReadingType.OldTestament2b, "Exodus 2:2-5;"},
                    { RotatingReadingType.NewTestament1, "Matthew 3:12-15"},
                    { RotatingReadingType.NewTestament2, "Mark 2:1-4;"},
                }
            };

            var day = new Day()
            {
                IsSeasonalTime = false
            };

            // act
            ClassUnderTest().ApplyRotatingReadings(rotatingReadingMapping, rule, day, true, true);

            // assert
            Assert.AreEqual(rule.RotatingReadings[RotatingReadingType.OldTestament2b], day?.MorningReadings?.OptionOne?.OldTestament?.OptionOne?.RawString);
            Assert.AreEqual(rule.RotatingReadings[RotatingReadingType.OldTestament1], day?.EveningReadings?.OptionOne?.OldTestament?.OptionOne?.RawString);
        }

        [TestCase("Job 2:3-4", null, "Job 2:3-4", Description = "Happy path")]
        [TestCase(null, "Existing reading", "Existing reading", Description = "Existing day value not overwritten by null rule value")]
        [TestCase("Job 2:3-4", "Existing reading", "Job 2:3-4", Description = "Rule value should overwrite the existing day value")]
        public void AppliesMorningOldTestamentSetReadingsCorrectly(string? ruleValue, string? existingDayValue, string? expected)
        {
            // arrange
            var liturgicalYear = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var day = new Day()
            {
            };
            day.MorningReadings.OptionOne.OldTestament.OptionOne.RawString = existingDayValue;

            var rule = new Rule()
            {
                MorningOldTestament = ruleValue,
            };


            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expected, day.MorningReadings.OptionOne.OldTestament.OptionOne.RawString);
        }

        [TestCase("Job 2:3-4", null, "Job 2:3-4", Description = "Happy path")]
        [TestCase(null, "Existing reading", "Existing reading", Description = "Existing day value not overwritten by null rule value")]
        [TestCase("Job 2:3-4", "Existing reading", "Job 2:3-4", Description = "Rule value should overwrite the existing day value")]
        public void AppliesMorningNewTestamentSetReadingsCorrectly(string? ruleValue, string? existingDayValue, string? expected)
        {
            // arrange
            var liturgicalYear = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var day = new Day()
            {
            };
            day.MorningReadings.OptionOne.NewTestament.OptionOne.RawString = existingDayValue;

            var rule = new Rule()
            {
                MorningNewTestament = ruleValue,
            };


            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expected, day.MorningReadings.OptionOne.NewTestament.OptionOne.RawString);
        }

        [TestCase("Job 2:3-4", null, "Job 2:3-4", Description = "Happy path")]
        [TestCase(null, "Existing reading", "Existing reading", Description = "Existing day value not overwritten by null rule value")]
        [TestCase("Job 2:3-4", "Existing reading", "Job 2:3-4", Description = "Rule value should overwrite the existing day value")]
        public void AppliesEveningOldTestamentSetReadingsCorrectly(string? ruleValue, string? existingDayValue, string? expected)
        {
            // arrange
            var liturgicalYear = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var day = new Day()
            {
            };
            day.EveningReadings.OptionOne.OldTestament.OptionOne.RawString = existingDayValue;

            var rule = new Rule()
            {
                EveningOldTestament = ruleValue,
            };


            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expected, day.EveningReadings.OptionOne.OldTestament.OptionOne.RawString);
        }

        [TestCase("Job 2:3-4", null, "Job 2:3-4", Description = "Happy path")]
        [TestCase(null, "Existing reading", "Existing reading", Description = "Existing day value not overwritten by null rule value")]
        [TestCase("Job 2:3-4", "Existing reading", "Job 2:3-4", Description = "Rule value should overwrite the existing day value")]
        public void AppliesEveningNewTestamentSetReadingsCorrectly(string? ruleValue, string? existingDayValue, string? expected)
        {
            // arrange
            var liturgicalYear = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var day = new Day()
            {
            };
            day.EveningReadings.OptionOne.NewTestament.OptionOne.RawString = existingDayValue;

            var rule = new Rule()
            {
                EveningNewTestament = ruleValue,
            };


            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expected, day.EveningReadings.OptionOne.NewTestament.OptionOne.RawString);
        }

        [Test]
        public void SetReadingsOverrideRotatingReadingsWhenBothAreProvided()
        {
            // arrange
            var expectedMorningOldTestament = "Job 2:3-4";
            var expectedMorningNewTestament = "Mark 4:2-6";
            var expectedEveningOldTestament = "Exodus 12:23-27";
            var expectedEveningNewTestament = "John 3:16-19";

            var liturgicalYear = new LiturgicalYear()
            {
                MorningNewTestament = RotatingReadingType.NewTestament1,
                MorningOldTestamentOrdinary = RotatingReadingType.OldTestament2b,
                MorningOldTestamentSeasonal = RotatingReadingType.OldTestament2a,
                EveningNewTestament = RotatingReadingType.NewTestament2,
                EveningOldTestamentOrdinary = RotatingReadingType.OldTestament1,
                EveningOldTestamentSeasonal = RotatingReadingType.OldTestament1
            };

            var day = new Day();

            var rule = new Rule()
            {
                IsSeasonalTime = true,
                MorningOldTestament = expectedMorningOldTestament,
                MorningNewTestament = expectedMorningNewTestament,
                EveningOldTestament = expectedEveningOldTestament,
                EveningNewTestament = expectedEveningNewTestament,
                RotatingReadings = new Dictionary<RotatingReadingType, string?>()
                {
                    { RotatingReadingType.OldTestament1, "Rotating reading" },
                    { RotatingReadingType.OldTestament2a, "Rotating reading" },
                    { RotatingReadingType.OldTestament2b, "Rotating reading" },
                    { RotatingReadingType.NewTestament1, "Rotating reading" },
                    { RotatingReadingType.NewTestament2, "Rotating reading" }
                }
            };


            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, liturgicalYear);

            // assert
            Assert.AreEqual(expectedMorningOldTestament, day.MorningReadings.OptionOne.OldTestament.OptionOne.RawString);
            Assert.AreEqual(expectedMorningNewTestament, day.MorningReadings.OptionOne.NewTestament.OptionOne.RawString);
            Assert.AreEqual(expectedEveningOldTestament, day.EveningReadings.OptionOne.OldTestament.OptionOne.RawString);
            Assert.AreEqual(expectedEveningNewTestament, day.EveningReadings.OptionOne.NewTestament.OptionOne.RawString);
        }

        private static Day SundayWithRclReadings(bool withTrack2)
        {
            var day = new Day() { Date = new DateOnly(2027, 7, 25), DayDescription = "17th Sunday in Ordinary Time" };
            day.RclTrack1Readings.OptionOne.Psalms.OptionOne.RawString = "Psalm 145:10-19";
            day.RclTrack1Readings.OptionOne.OldTestament.OptionOne.RawString = "2 Kings 4:42-44";
            day.RclTrack1Readings.OptionOne.Gospel.OptionOne.RawString = "John 6:1-21";

            if (withTrack2)
            {
                day.RclTrack2Readings.OptionOne.Psalms.OptionOne.RawString = "Psalm 14";
                day.RclTrack2Readings.OptionOne.OldTestament.OptionOne.RawString = "2 Samuel 11:1-15";
                day.RclTrack2Readings.OptionOne.Gospel.OptionOne.RawString = "John 6:1-21";
            }

            return day;
        }

        private static Rule FestivalWithRclReadings()
        {
            return new Rule()
            {
                FeastOrSeasonFlags = FeastOrSeasonType.Festival,
                DayName = "St James the Apostle",
                RclTrack1ShortNameOverride = "ANZPB",
                RclTrack1Psalm = "126",
                RclTrack1OldTestament = "Jeremiah 45:1-5",
                RclTrack1NewTestament = "2 Corinthians 4:7-15",
                RclTrack1Gospel = "Matthew 20:20-28",
            };
        }

        [Test]
        public void FestivalOnSundayWithTwoTracksGoesFirstAndSundayReadingsMoveDown()
        {
            // arrange
            var day = SundayWithRclReadings(withTrack2: true);

            // act
            ClassUnderTest().ApplyRuleToDay(FestivalWithRclReadings(), day, new LiturgicalYear());

            // assert
            Assert.AreEqual("St James the Apostle", day.DayDescription);

            Assert.AreEqual("ANZPB", day.RclTrack1ShortNameOverride);
            Assert.AreEqual("Psalm 126; Jeremiah 45:1-5; 2 Corinthians 4:7-15; Matthew 20:20-28", day.RclTrack1Readings.OptionOne.ToString());

            Assert.AreEqual("RCL (Related)", day.RclTrack2ShortNameOverride);
            Assert.AreEqual("Revised Common Lectionary (Related)", day.RclTrack2FullNameOverride);
            Assert.AreEqual("Psalm 145:10-19; 2 Kings 4:42-44; ; John 6:1-21", day.RclTrack2Readings.OptionOne.ToString());

            Assert.AreEqual("RCL (Continuous)", day.RclTrack3ShortNameOverride);
            Assert.AreEqual("Revised Common Lectionary (Continuous)", day.RclTrack3FullNameOverride);
            Assert.AreEqual("Psalm 14; 2 Samuel 11:1-15; ; John 6:1-21", day.RclTrack3Readings.OptionOne.ToString());
        }

        [Test]
        public void FestivalOnSundayWithOneTrackGoesFirstAndSundayReadingsMoveToTrack2()
        {
            // arrange
            var day = SundayWithRclReadings(withTrack2: false);

            // act
            ClassUnderTest().ApplyRuleToDay(FestivalWithRclReadings(), day, new LiturgicalYear());

            // assert
            Assert.AreEqual("Psalm 126; Jeremiah 45:1-5; 2 Corinthians 4:7-15; Matthew 20:20-28", day.RclTrack1Readings.OptionOne.ToString());

            Assert.AreEqual("RCL", day.RclTrack2ShortNameOverride);
            Assert.AreEqual("Psalm 145:10-19; 2 Kings 4:42-44; ; John 6:1-21", day.RclTrack2Readings.OptionOne.ToString());

            Assert.IsTrue(day.RclTrack3Readings.OptionOne.IsEmpty());
            Assert.IsNull(day.RclTrack3ShortNameOverride);
        }

        [Test]
        public void FestivalWithoutRclReadingsLeavesSundayReadingsAlone()
        {
            // arrange
            var day = SundayWithRclReadings(withTrack2: true);
            var rule = new Rule() { FeastOrSeasonFlags = FeastOrSeasonType.Festival, DayName = "All Souls' Day" };

            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, new LiturgicalYear());

            // assert
            Assert.AreEqual("Psalm 145:10-19; 2 Kings 4:42-44; ; John 6:1-21", day.RclTrack1Readings.OptionOne.ToString());
            Assert.AreEqual("Psalm 14; 2 Samuel 11:1-15; ; John 6:1-21", day.RclTrack2Readings.OptionOne.ToString());
            Assert.IsNull(day.RclTrack1ShortNameOverride);
            Assert.IsTrue(day.RclTrack3Readings.OptionOne.IsEmpty());
        }

        [Test]
        public void FestivalOnWeekdayWithoutRclReadingsJustUsesTrack1()
        {
            // arrange
            var day = new Day() { Date = new DateOnly(2027, 8, 24) };

            // act
            ClassUnderTest().ApplyRuleToDay(FestivalWithRclReadings(), day, new LiturgicalYear());

            // assert
            Assert.AreEqual("ANZPB", day.RclTrack1ShortNameOverride);
            Assert.AreEqual("Psalm 126; Jeremiah 45:1-5; 2 Corinthians 4:7-15; Matthew 20:20-28", day.RclTrack1Readings.OptionOne.ToString());
            Assert.IsTrue(day.RclTrack2Readings.OptionOne.IsEmpty());
            Assert.IsNull(day.RclTrack2ShortNameOverride);
        }

        [Test]
        public void PrincipalFeastOnSundayStillReplacesSundayReadings()
        {
            // arrange
            var day = SundayWithRclReadings(withTrack2: true);
            var rule = FestivalWithRclReadings();
            rule.FeastOrSeasonFlags = FeastOrSeasonType.PrincipalFeast | FeastOrSeasonType.PrincipalHolyDay;
            rule.RclTrack1ShortNameOverride = null;

            // act
            ClassUnderTest().ApplyRuleToDay(rule, day, new LiturgicalYear());

            // assert
            Assert.AreEqual("Psalm 126; Jeremiah 45:1-5; 2 Corinthians 4:7-15; Matthew 20:20-28", day.RclTrack1Readings.OptionOne.ToString());
            Assert.IsTrue(day.RclTrack2Readings.OptionOne.IsEmpty());
            Assert.IsTrue(day.RclTrack3Readings.OptionOne.IsEmpty());
        }
    }
}

#pragma warning restore CS8602 // Dereference of a possibly null reference.
#pragma warning restore CS8625