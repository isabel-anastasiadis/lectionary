# Validating a new year of data

After generating a new year (`ReadingsBuilder/Data/Result/Result.csv`), compare key dates against the published NZ lectionary PDF.

The published PDF contains plenty of scripture typos, so differences in verse formatting (dashes, spacing, `a`/`b` verse letters) are usually theirs, not ours. Focus on **structural** differences, which usually mean a rule hasn't handled a collision correctly:

- a different day name / feast on a date
- a feast on a different date (transfers)
- RCL readings, daily prayer readings and the day name that don't agree with each other
- a missing or wrong "Eve of ..." evening name

**Feasts are shown on their actual date.** The PDF often lets a festival be kept on the day it falls or on the nearest Sunday, or on an alternative date (e.g. Epiphany, Presentation, All Saints, St Stephen / St John / Holy Innocents). We only show the actual day, so those options aren't differences. A feast that genuinely falls on a Sunday is still a clash worth checking.

## Collisions to look for each year

These are the clashes that have caught us before. Each year, work out which actual dates trigger them.

| Rule | What to check |
| --- | --- |
| Feast on a Sunday (Christmas season, e.g. St John, Holy Innocents) | Feast readings in Track 1 (ANZPB), the Sunday's readings moved to Track 2 (labelled "RCL"). Day name and MP/EP are the feast's |
| Feast on a Sunday in Epiphany / Ordinary Time (e.g. Conversion of St Paul, St James, St Mary, St Luke) | Feast readings in Track 1 (ANZPB), the Sunday's Related/Continuous readings in Tracks 2 and 3. Fixed 13 Dec 2026 |
| Feast in Holy Week / Easter Week (e.g. Annunciation, St Mark) | Transferred to the right day; eve name follows it |
| Feast on a Sunday of Easter (e.g. St Mark) | Sunday wins; feast transferred to the Monday |
| St Matthias | NZ keeps it on 24 Feb or 14 May. Check which one we used |
| Visitation (31 May) vs Trinity Sunday / Pentecost | Pushed off the Sunday when they clash |
| Extra Sundays after Epiphany vs Sundays before Lent | Sundays before Lent readings trump the extra Epiphany weeks |
| Te Pouhere Sunday (Sunday after Trinity) | Known gap: we don't output Te Pouhere readings yet |
| Ordinary Time Sunday numbering | Labels match the proper used (fixed in #45) |
| All Saints (1 Nov) vs Sunday | RCL should be All Saints only when it replaces the Sunday |
| Christmas Day | Propers I, II and III all present |
| Eve names | Every feast has a correctly named eve the day before (including Sundays) |
| Year boundary | 1st Sunday of Advent at start and end; Eve of St Andrew |

## 2026–27 key dates (results)

Easter 28 March 2027. Ash Wednesday 10 Feb. RCL Year B. Compared against `2027 Lectionary Final -LK.pdf` on 13 Dec 2026, along with every Ordinary Time Sunday's RCL tracks.

Small text differences (verse ranges like `Ps 80:1-7,17-19` vs `80:1-8,18-20`, optional psalms in brackets, `or` alternatives) are ignored unless noted.

| Date | Day name | Clash / rule | Looks ok? | Notes |
| --- | --- | --- | --- | --- |
| 29 November 2026 | First Sunday of Advent | Eve of St Andrew on a Sunday | TRUE | |
| 30 November 2026 | St Andrew the Apostle | | TRUE | |
| 6 December 2026 | Second Sunday of Advent | | TRUE | |
| 13 December 2026 | Third Sunday of Advent | | TRUE | |
| 20 December 2026 | Fourth Sunday of Advent | | TRUE | |
| 24 December 2026 | Christmas Eve | | TRUE | |
| 25 December 2026 | Christmas Day | Propers I/II/III | TRUE | Fixed: Proper I now has Isaiah 9:2-7. Propers II and III were already correct |
| 26 December 2026 | St Stephen | Saturday | TRUE | |
| 27 December 2026 | St John, Apostle & Evangelist | **Falls on 1st Sunday of Christmas** | TRUE | Fixed: Track 1 is St John (ANZPB: Exod 33:17-23; Ps 97; 1 John 1:1-5; John 21:20-25), Track 2 the 1st Sunday of Christmas ("RCL"). The Sunday gospel is Luke 2:15-21 (CW); PDF has Luke 2:22-40, part of the CW vs RCL decision |
| 28 December 2026 | The Holy Innocents | | TRUE | |
| 31 December 2026 | Eve of the Naming of Jesus | | TRUE | |
| 1 January 2027 | The Naming of Jesus | | TRUE | PDF also lists New Year's Day readings (we don't) |
| 3 January 2027 | Second Sunday of Christmas | | TRUE | Epiphany kept on 6 Jan, so this Sunday stays |
| 6 January 2027 | Epiphany | Wednesday | TRUE | Rest of the week is labelled "Week of 2nd Sunday of Christmas". Cosmetic |
| 10 January 2027 | Baptism of Christ | | TRUE | |
| 17 January 2027 | Second Sunday after Epiphany | | TRUE? | Epistle differs: ours Rev 5:1-10, PDF 1 Cor 6:12-20 (RCL). Ours matches Common Worship |
| 24 January 2027 | Third Sunday after Epiphany | Eve of Conversion of St Paul | TRUE? | RCL differs completely. Ours Gen 14:17-20 / John 2:1-11 (CW); PDF Jonah 3 / Mark 1:14-20 (RCL). Same as last year's note on the 4th Sunday after Epiphany |
| 25 January 2027 | Conversion of St Paul | Monday (no clash this year) | TRUE | |
| 31 January 2027 | Fourth Sunday after Epiphany | | TRUE? | Epistle differs: ours Rev 12:1-5a (CW), PDF 1 Cor 8:1-13 |
| 2 February 2027 | The Presentation of Christ | | TRUE | |
| 6 February 2027 | Waitangi Day | Saturday | TRUE | PDF only adds a day name and FAS eucharist readings. MP/EP unchanged. We don't show the name |
| 7 February 2027 | The Sunday before Lent | Only 5 Sundays after Epiphany | TRUE | PDF uses 5th Sunday in Ordinary Time for the RCL, but its MP/EP match our Sunday-before-Lent readings. Consistent with last year's decision |
| 9 February 2027 | Shrove Tuesday | | TRUE | |
| 10 February 2027 | Ash Wednesday | | TRUE | |
| 14 February 2027 | First Sunday of Lent | | TRUE | |
| 21 February 2027 | Second Sunday of Lent | | TRUE | |
| 24 February 2027 | (St Matthias not here) | | TRUE | PDF also keeps St Matthias on 14 May |
| 28 February 2027 | Third Sunday of Lent | | TRUE | |
| 7 March 2027 | Fourth Sunday of Lent | | TRUE | PDF also offers Mothering Sunday (CW) |
| 14 March 2027 | Fifth Sunday of Lent | | TRUE | |
| 19 March 2027 | St Joseph | Friday in Lent | TRUE | Fixed: "St Joseph of Nazareth" and "Eve of St Joseph" |
| 21 March 2027 | Palm Sunday | | TRUE | Fixed: Passion track's Philippians is 2:5-11. **Outstanding:** Palms track has empty slots (`Psalm 118:1-2,19-24*; ; ; Mark 11:1-11`). Formatting, in the code |
| 22–24 March 2027 | Mon–Wed in Holy Week | | TRUE | |
| 25 March 2027 | Maundy Thursday | **Annunciation falls in Holy Week** | TRUE | |
| 26 March 2027 | Good Friday | | TRUE | |
| 27 March 2027 | Holy Saturday | | TRUE | **Outstanding:** Vigil track has a `;;` formatting glitch. In the code |
| 28 March 2027 | Easter Day | | TRUE | |
| 29 March–3 April 2027 | Easter Week | | TRUE | |
| 4 April 2027 | Second Sunday of Easter | Eve of transferred Annunciation | TRUE | |
| 5 April 2027 | The Annunciation (transferred) | | TRUE | Matches the PDF |
| 11 April 2027 | Third Sunday of Easter | | TRUE | |
| 18 April 2027 | Fourth Sunday of Easter | | TRUE | |
| 25 April 2027 | Fifth Sunday of Easter | **St Mark and ANZAC Day fall on a Sunday** | TRUE | PDF: the Sunday takes precedence; ANZAC Day readings optional |
| 26 April 2027 | St Mark (transferred) | | TRUE | Matches the PDF |
| 1 May 2027 | St Philip & St James | Saturday | TRUE | Fixed: "Phillip" typo |
| 2 May 2027 | Sixth Sunday of Easter | | TRUE | |
| 6 May 2027 | Ascension Day | | TRUE | |
| 9 May 2027 | Seventh Sunday of Easter | | TRUE | |
| 14 May 2027 | St Matthias | Between Ascension and Pentecost | TRUE | |
| 16 May 2027 | Pentecost | | TRUE | |
| 23 May 2027 | Trinity Sunday | | TRUE | |
| 30 May 2027 | Te Pouhere Sunday | Sunday after Trinity | FALSE | Known gap. PDF has Te Pouhere readings (Isa 42:10-20; 2 Cor 5:14-19 or Acts 10:34-43; John 15:9-17 etc.) **or** 9th Sunday in OT. Our 9th Sunday is correct |
| 31 May 2027 | Visitation | Monday (no clash this year) | TRUE | |
| 1–5 June 2027 | Weekdays | | TRUE | Fixed: "Week of 9th Sunday in Ordinary Time" |
| 6 June 2027 | 10th Sunday in Ordinary Time | | TRUE | Fixed: Continuous track is now 1 Samuel 8:4-11,(12-15),16-20,(11:14-15) |
| 11 June 2027 | St Barnabas | | TRUE | |
| 13 June–18 July 2027 | Sundays in Ordinary Time | | TRUE | Both tracks match |
| 24 June 2027 | Birth of St John the Baptist | | TRUE | |
| 29 June 2027 | St Peter & St Paul | | TRUE | |
| 2 July 2027 | Eve of St Thomas | | TRUE | Fixed: eve name was "Eve of the Annunciation" |
| 3 July 2027 | St Thomas | Saturday | TRUE | Day name now "St Thomas the Apostle" (was "Thomas the Apostle") |
| 22 July 2027 | St Mary Magdalene | | TRUE | |
| 25 July 2027 | St James the Apostle | **Falls on 17th Sunday in Ordinary Time** | TRUE | Fixed: Track 1 is St James (ANZPB), Tracks 2/3 the 17th Sunday's Related/Continuous. PDF calls the day "St James and St John, Apostles" |
| 1 August 2027 | 18th Sunday in Ordinary Time | | TRUE | |
| 6 August 2027 | Transfiguration | Friday | TRUE | |
| 8 August 2027 | 19th Sunday in Ordinary Time | | TRUE | Fixed: duplicated `41-51` in the gospel |
| 15 August 2027 | St Mary the Virgin | **Falls on 20th Sunday in Ordinary Time** | TRUE | Fixed: Track 1 is St Mary (ANZPB), Tracks 2/3 the 20th Sunday's Related/Continuous. PDF calls the day "St Mary, the Mother of Jesus" |
| 22 August–24 October 2027 | Sundays in Ordinary Time | | TRUE | Both tracks match |
| 24 August 2027 | St Bartholomew | | TRUE | |
| 1 September 2027 | The Builders of the Anglican Church | Wednesday | TRUE | Added (NZ-only festival). MP/EP fall back to the weekday readings, as in the PDF. No eve name on 31 Aug (deliberate). **Outstanding:** the Sirach alternative isn't output; only Proverbs shows (code doesn't output RCL Apocrypha columns) |
| 14 September 2027 | Holy Cross Day | | TRUE | |
| 21 September 2027 | St Matthew | | TRUE | |
| 29 September 2027 | St Michael & All Angels | | TRUE | Fixed: EP typo "Revelations 5" |
| 18 October 2027 | St Luke | Monday (no clash this year) | TRUE | |
| 23 October 2027 | St James of Jerusalem | Saturday | TRUE | Added (NZ-only festival): name and eucharist readings. MP/EP fall back to the weekday readings, as in the PDF. 22 Oct shows "Eve of St James" (kept deliberately) |
| 28 October 2027 | St Simon & St Jude | | TRUE | |
| 31 October 2027 | 4th Sunday before Advent | Eve of All Saints on a Sunday | TRUE | Readings match. PDF says "31st Sunday in Ordinary Time"; we deliberately use "Nth Sunday before Advent" (see below). Fixed: EP typo "Revelations" |
| 1 November 2027 | All Saints' Day | Monday | TRUE | Fixed: Revelation 21:1-6a |
| 2 November 2027 | All Souls' Day | | TRUE | |
| 7 November 2027 | 3rd Sunday before Advent | | TRUE? | Fixed: Continuous track is now Ruth 3:1-5;4:13-17, Ps 127, Heb 9:24-28, Mark 12:38-44, matching the PDF. Track 1 stays the CW reading (Jonah 3:1-5,10 / Mark 1:14-20), which matches the CofE site. The PDF's Related track is 1 Kgs 17:8-16 / Mark 12:38-44. Part of the CW vs RCL decision below |
| 14 November 2027 | 33rd Sunday in Ordinary Time | | TRUE | |
| 21 November 2027 | Christ the King | | TRUE | Fixed: Continuous track added (2 Samuel 23:1-7; Ps 132:1-12,(13-19)). Continuous tracks for Years A and C added too |
| 28 November 2027 | First Sunday of Advent | Year boundary | TRUE | |

### Summary of issues found

Rule bugs:
1. ~~**Feast on a Sunday is inconsistent**~~ **Fixed 13 Dec 2026.** When a festival with its own RCL readings lands on a day that already has RCL readings, `RuleApplier` moves the existing tracks down a slot (with explicit "RCL (Related)" / "RCL (Continuous)" / "RCL" labels) and puts the festival in Track 1. Festivals without readings leave the Sunday alone; principal feasts still replace it. This also fixes last year's 28 Dec 2025, 25 Jan 2026 and 18 Oct 2026 clashes.
2. **Outstanding:** empty `; ;` slots in the Palm Sunday Palms track and the Easter Vigil track. Probably from how the code joins empty cells.
3. **Outstanding:** RCL Apocrypha and "-alt" columns aren't output (e.g. the Builders' and St Luke's Sirach alternatives).

Data bugs: **all fixed** in the Google Sheet and confirmed in the regenerated Result.csv (13 Dec 2026):
- Christmas Proper I Isaiah 9:2-7; 6 Jun Continuous track (1 Samuel 8, also its `8.4`/`(2-15)` typos); 7 Nov Continuous track (Ruth 3); 1 Nov Revelation 21:1-6a; 8 Aug duplicated `41-51`; Christ the King Continuous tracks for A/B/C (B corrected from `23:1-17` to `23:1-7`); Eve of St Thomas; Palm Sunday Philippians 2:5-11.
- Added St James of Jerusalem (23 Oct) and the Builders of the Anglican Church (1 Sep).
- Typos: "Week or", "Nazereth", "Eve of Joseph", "Phillip", "Revelations" (×2), "Thomas the Apostle".

To decide:
4. Epiphany Sundays use Common Worship rather than RCL readings (17 Jan, 24 Jan, 31 Jan), and so does Track 1 on the 3rd Sunday before Advent (7 Nov). Last year you judged ours correct; still to be looked into.
5. Waitangi Day name not shown. Te Pouhere is still a known gap.

Decided:
- **"Nth Sunday before Advent" labels are intentional.** The PDF says "31st/32nd/33rd Sunday in Ordinary Time", but our naming helps people see Advent coming. Don't flag it.
- **Feasts are shown on their actual date** (see the top of this file).
- **Festival Eucharist readings come from the NZ PDF** (ANZPB/HKMOA, added for every festival on 13 Dec 2026 from the 2027 PDF). The RCL doesn't cover saints' days, so the Church of England's readings differ. We use the NZ ones, so festival readings should match the PDF (allowing for PDF typos).
- **No eve names for the NZ-only festivals** unless they have their own eve readings (22 Oct "Eve of St James" kept as is).

## 2025–26 key dates (results)

| Date | Day name | Looks ok? | Notes |
| --- | --- | --- | --- |
| 30 November 2025 | First Sunday of Advent | FALSE | Missing the EP of St Andrew |
| 30 November 2025 | St Andrew the Apostle | TRUE | |
| 7 December 2025 | Second Sunday of Advent | TRUE | |
| 14 December 2025 | Third Sunday of Advent | TRUE | RCL psalm verses slightly different |
| 21 December 2025 | Fourth Sunday of Advent | TRUE | RCL psalm verses slightly different |
| 25 December 2025 | Christmas Day | FALSE | Proper I is missing the Isaiah reading. Also missing Proper III |
| 26 December 2025 | St Stephen, the First Martyr | TRUE | |
| 27 December 2025 | St John, Apostle & Evangelist | TRUE | |
| 28 December 2025 | The Holy Innocents | FALSE | Holy Innocents and First Sunday after Christmas clashed. We need both options, or at least for them to be consistent. The RCL, prayers and day name don't match |
| 28 December 2025 | First Sunday after Christmas | FALSE | As above |
| 1 January 2026 | The Naming & Circumcision of Jesus | TRUE | Missing RCL. Data issue |
| 4 January 2026 | Second Sunday of Christmas | TRUE | |
| 6 January 2026 | Epiphany | TRUE | |
| 11 January 2026 | First Sunday after Epiphany (Baptism of Christ) | TRUE | |
| 18 January 2026 | Second Sunday after Epiphany | TRUE | |
| 25 January 2026 | Third Sunday after Epiphany | FALSE | Clash. We need both options, or at least for them to be consistent. The RCL, prayers and day name don't match |
| 25 January 2026 | Conversion of St Paul | FALSE | As above |
| 1 February 2026 | Fourth Sunday after Epiphany | TRUE | RCL is very different. As far as I can tell, mine is correct; no idea where their RCL readings came from |
| 2 February 2026 | The Presentation of Christ (Candlemas) | TRUE | |
| 8 February 2026 | Fifth Sunday after Epiphany | TRUE | The 2nd Sunday before Lent readings trump the extra weeks after Epiphany (mine is correct) |
| 15 February 2026 | Sixth Sunday after Epiphany | TRUE | As above |
| 18 February 2026 | Ash Wednesday | TRUE | |
| 22 February 2026 | First Sunday of Lent | TRUE | RCL funky formatting for Genesis. Data issue |
| 24 February 2026 | St Matthias the Apostle | TRUE | Could be celebrated here because this year it clashes with Ascension Day. Think that's ok |
| 1 March 2026 | Second Sunday of Lent | TRUE | |
| 8 March 2026 | Third Sunday of Lent | TRUE | |
| 15 March 2026 | Fourth Sunday of Lent (Mothering Sunday) | TRUE | |
| 19 March 2026 | St Joseph, Husband of Mary | TRUE | |
| 22 March 2026 | Fifth Sunday of Lent (Passion Sunday) | TRUE | |
| 25 March 2026 | The Annunciation | TRUE | |
| 29 March 2026 | Palm Sunday | TRUE | |
| 30 March–1 April 2026 | Mon–Wed in Holy Week | TRUE | |
| 2 April 2026 | Maundy Thursday | TRUE | |
| 3 April 2026 | Good Friday | TRUE | |
| 4 April 2026 | Holy Saturday | TRUE | FEAT: missing extra text about a minimum of three OT readings, and the extra readings |
| 5 April 2026 | Easter Day | FALSE | Evening readings: John has funny text that breaks it. Data issue |
| 12 April 2026 | Second Sunday of Easter | TRUE | |
| 19 April 2026 | Third Sunday of Easter | TRUE | |
| 25 April 2026 | St Mark the Evangelist | TRUE | |
| 26 April 2026 | Fourth Sunday of Easter | TRUE | |
| 1 May 2026 | St Philip & St James, Apostles | TRUE | |
| 3 May 2026 | Fifth Sunday of Easter | TRUE | |
| 10 May 2026 | Sixth Sunday of Easter | TRUE | |
| 14 May 2026 | Ascension Day | TRUE | |
| 17 May 2026 | Seventh Sunday of Easter | TRUE | |
| 24 May 2026 | Pentecost (Whitsunday) | TRUE | |
| 31 May 2026 | Trinity Sunday | TRUE | |
| 1 June 2026 | Visitation of Mary to Elizabeth | FALSE | Normally falls on 31st, but should be pushed because of Trinity Sunday. Wasn't |
| 7 June 2026 | Te Pouhere Sunday | TRUE | Missing the readings for Te Pouhere Sunday. Can't work out what shape the data should be |
| 7 June–25 October 2026 | Sundays after Pentecost | TRUE | Labelled X+2 instead of X, but the readings are correct (fixed in #45) |
| 11 June 2026 | St Barnabas the Apostle | TRUE | |
| 24 June 2026 | The Birth of St John the Baptist | TRUE | |
| 29 June 2026 | St Peter & St Paul, Apostles | TRUE | |
| 22 July 2026 | St Mary Magdalene | TRUE | |
| 25 July 2026 | St James the Apostle | TRUE | |
| 6 August 2026 | The Transfiguration of Christ | TRUE | |
| 15 August 2026 | St Mary the Virgin | TRUE | |
| 24 August 2026 | St Bartholomew the Apostle | TRUE | |
| 14 September 2026 | Holy Cross Day | TRUE | |
| 21 September 2026 | St Matthew, Apostle & Evangelist | TRUE | |
| 29 September 2026 | St Michael & All Angels (Michaelmas) | TRUE | |
| 18 October 2026 | Twenty-first Sunday after Pentecost | FALSE | Funny mix between the Sunday and St Luke's Day |
| 18 October 2026 | St Luke the Evangelist | FALSE | As above |
| 28 October 2026 | St Simon & St Jude, Apostles | TRUE | |
| 1 November 2026 | Twenty-third Sunday after Pentecost | TRUE | Should be replaced by All Saints' Day |
| 1 November 2026 | All Saints' Day | TRUE | RCL is wrong. Should just be for All Saints |
| 2 November 2026 | All Souls' Day | TRUE | Missing the name of the day, but the readings are correct. Data issue |
| 8 November 2026 | Twenty-fourth Sunday after Pentecost | TRUE | |
| 15 November 2026 | Twenty-fifth Sunday after Pentecost | TRUE | |
| 22 November 2026 | Christ the King | TRUE | |
| 29 November 2026 | First Sunday of Advent | TRUE | |
