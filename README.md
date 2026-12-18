# The PEC audit

**Reader interests and the topic concentration gap between personalized news recommendations and consumption**

[Woojin Park](https://github.com/WoojinPark-Jay) · Korea University

[Project page](https://woojinpark-jay.github.io/pec-audit/) · [Interactive example](https://woojinpark-jay.github.io/pec-audit/#example) · [Other datasets](#what-changes-in-other-datasets) · [Research materials](#research-materials)

## How does the counting rule change the measured gap?

Suppose a reader opens three stories. One generates three records and the others generate one each. To describe how opening activity is distributed across topics, we count all five records. To describe the topic mix of the three distinct stories, we count each story once.

We compared articles opened across the Insightea app with recommendations in each reader’s personal newsroom. We applied three counting rules to the same **717 reader-days from 237 readers**, holding the recommendation lists fixed. Each reader opened at least two distinct articles on each eligible day.

[![Insightea mean topic concentration gaps in percentage points, with simultaneous 95% intervals. All records 18.27 (14.08–22.46), 50 ms pairing 9.19 (4.55–13.83), once per article per reader per day 6.99 (2.31–11.68).](media/counting-rules.svg)](https://woojinpark-jay.github.io/pec-audit/#findings)

**How to read the gap.** Draw two openings from the same reader’s day without replacement. How often do they share a topic? Subtract the corresponding probability for two recommended articles. We average each reader’s daily gaps, then give every reader equal weight.

The mean gap fell from **18.27 to 6.99 percentage points** when each article counted once per reader per day. The paired reduction was 11.27 points (simultaneous 95% interval 9.15–13.40). The middle row tests sensitivity to possible duplicate logging by counting compatible pairs of records within 50 milliseconds as one.

**Whose gap changed sign?** For [75 of 237 readers](https://woojinpark-jay.github.io/pec-audit/#paired), the measured gap changed from positive to negative. When each article counted once, 130 readers had a negative gap, 106 a positive gap and one a gap of zero. The positive gaps were large enough to keep the mean above zero.

## A worked example

The newsroom recommends three sports stories and one science story. Three of the six possible pairs share a topic, so the benchmark is **50%**. We report gaps in percentage points (pp). The reader opens two sports stories (A and B) and one science story (C).

| Opening records | Pairs sharing a topic | Gap from the newsroom |
| :--- | ---: | ---: |
| A B C | 1 of 3 | −16.67 pp |
| A A B C | 3 of 6 | 0.00 pp |
| A A A B C | 6 of 10 | +10.00 pp |

Only the number of records for A changes. Counting distinct articles gives the first row every time. A return visit and an extra logging call can both produce another record.

[Move the slider](https://woojinpark-jay.github.io/pec-audit/#example) or run the [standalone example](examples/one_day.py) from the repository root with Python 3.8 or later. It uses fictional articles and the Python standard library.

```sh
python3 examples/one_day.py
```

## What does PEC measure?

A sports fan can open only sports stories and still have every opening match a stated interest. The [Preference–Exposure–Consumption audit](https://woojinpark-jay.github.io/pec-audit/#method) separates three questions.

| Question | Records compared | Interpretation |
| :--- | :--- | :--- |
| **Preference** | Topics selected in the current profile and topics of earlier openings | How closely does recorded use match stated interests? Interests may have changed since the opening. |
| **Exposure** | Opened article IDs and earlier newsroom lists | Was the article recommended in the preceding 24 hours? A match alone cannot establish which screen the reader saw. |
| **Consumption** | Topics of app-wide openings and same-day newsroom recommendations | How much more or less concentrated were the topics opened across the service? |

## What changes in other datasets?

A reader can click several articles about one topic without clicking any article twice. In [PENS](https://aclanthology.org/2021.acl-long.7/) and [EB-NeRD Small](https://recsys.eb.dk/), the distinct articles clicked within a list were more concentrated by topic, on average, than the full list. Yet counting each article once made little difference to the daily gap.

| Daily comparison | All records (pp) | Once per article (pp) | Paired reduction (pp) |
| :--- | ---: | ---: | ---: |
| Insightea | 18.27 | 6.99 | 11.27 |
| PENS | 7.908 | 7.906 | 0.002 |
| EB-NeRD Small | 5.829 | 5.465 | 0.364 |

Two clicks drawn from the same reader’s day referred to the same article less than 0.01% of the time in PENS and 0.49% in EB-NeRD Small. The corresponding figure for Insightea opening records was 14.71%.

Each row keeps readers and dates fixed within that dataset. Insightea uses the personal newsroom as the benchmark. PENS and EB-NeRD Small use candidates pooled across the day’s recorded lists. We calculated all reductions before rounding.

[IDEA](https://github.com/Informfully/Datasets) addresses a separate question. Participants selected interests before receiving recommendations. Holding participants and observation intervals fixed, we examined how the gap changed when we matched observation counts or accounted for selected categories.

[Explore the within-list and daily comparisons](https://woojinpark-jay.github.io/pec-audit/#datasets)

## Research materials

These findings are preliminary and have not yet undergone peer review. We plan to release aggregate statistics and analysis code on Zenodo upon publication. Individual reading histories will remain restricted.

This repository hosts the interactive project page and the fictional example. Open [`index.html`](index.html) in a browser after downloading the repository to explore the page offline. The interactive lines use group counts and show the direction of each gap. Their heights are illustrative.

**Disclosure.** Woojin Park founded the company that operated Insightea.
