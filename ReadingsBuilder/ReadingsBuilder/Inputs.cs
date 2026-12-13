

using ReadingsBuilder.Pipeline;

namespace ReadingsBuilder
{
    public class Inputs
    {
        public static readonly Input FOR_2021_TO_2022 = new()
        {
            StartDate = new DateOnly(2021, 11, 28),  // first sun of advent
            EndDate = new DateOnly(2022, 11, 26),
            FifthSundayAfterEpiphany = new DateOnly(2022, 2, 6),
            AshWednesday = new DateOnly(2022, 3, 2),
            PalmSunday = new DateOnly(2022, 4, 10),
            FirstSundayOfAdventTheFollowingYear = new DateOnly(2022, 11, 27),
        };

        public static readonly Input FOR_2022_TO_2023 = new()
        {
            StartDate = new DateOnly(2022, 11, 27), // first sun of advent
            EndDate = new DateOnly(2023, 12, 2),
            FifthSundayAfterEpiphany = new DateOnly(2023, 2, 5),
            AshWednesday = new DateOnly(2023, 2, 22),
            PalmSunday = new DateOnly(2023, 4, 2),
            FirstSundayOfAdventTheFollowingYear = new DateOnly(2023, 12, 3),
        };

        public static readonly Input FOR_2023_TO_2024 = new()
        {
            StartDate = new DateOnly(2023, 12, 3), // first sun of advent
            EndDate = new DateOnly(2024, 11, 30), 
            FifthSundayAfterEpiphany = new DateOnly(2024, 2, 4),
            AshWednesday = new DateOnly(2024, 2, 14),
            PalmSunday = new DateOnly(2024, 3, 24),
            FirstSundayOfAdventTheFollowingYear = new DateOnly(2024, 12, 1),
        };

        public static readonly Input FOR_2024_TO_2025 = new()
        {
            StartDate = new DateOnly(2024, 12, 1), // first sun of advent
            EndDate = new DateOnly(2025, 11, 29),
            FifthSundayAfterEpiphany = new DateOnly(2025, 2, 9),
            AshWednesday = new DateOnly(2025, 3, 5),
            PalmSunday = new DateOnly(2025, 4, 13),
            FirstSundayOfAdventTheFollowingYear = new DateOnly(2025, 11, 30),
        };

        public static readonly Input FOR_2025_TO_2026 = new()
        {
            StartDate = new DateOnly(2025, 11, 30), // first sun of advent
            EndDate = new DateOnly(2026, 11, 28),
            FifthSundayAfterEpiphany = new DateOnly(2026, 2, 8),
            AshWednesday = new DateOnly(2026, 2, 18),
            PalmSunday = new DateOnly(2026, 3, 29),
            FirstSundayOfAdventTheFollowingYear = new DateOnly(2026, 11, 29),
        };

        public static readonly Input FOR_2026_TO_2027 = new()
        {
            StartDate = new DateOnly(2026, 11, 29), // first sun of advent
            EndDate = new DateOnly(2027, 11, 27),
            FifthSundayAfterEpiphany = new DateOnly(2027, 2, 7),
            AshWednesday = new DateOnly(2027, 2, 10),
            PalmSunday = new DateOnly(2027, 3, 21),
            FirstSundayOfAdventTheFollowingYear = new DateOnly(2027, 11, 28),
        };

        public static readonly List<Input> All = new()
        {
            FOR_2021_TO_2022,
            FOR_2022_TO_2023,
            FOR_2023_TO_2024,
            FOR_2024_TO_2025,
            FOR_2025_TO_2026,
            FOR_2026_TO_2027
        };
    }
}
