"""Compare two counting rules for a fictional reader. Run with Python 3.8+."""

from fractions import Fraction
from itertools import combinations
from math import comb

TOPIC = {"A": "sports", "B": "sports", "C": "science", "D": "sports"}
NEWSROOM = ("A", "B", "D", "C")


def pair_counts(articles):
    """Draw two different positions. The same article can occupy both."""
    if len(articles) < 2:
        raise ValueError("At least two observations are needed for a pair.")
    same = sum(TOPIC[a] == TOPIC[b] for a, b in combinations(articles, 2))
    return same, comb(len(articles), 2)


def compare(copies_of_a):
    records = ("A",) * copies_of_a + ("B", "C")
    distinct = tuple(dict.fromkeys(records))
    benchmark = Fraction(*pair_counts(NEWSROOM))
    same, total = pair_counts(records)
    all_gap = Fraction(same, total) - benchmark
    distinct_gap = Fraction(*pair_counts(distinct)) - benchmark
    return records, same, total, all_gap, distinct_gap


def points(gap):
    return f"{float(100 * gap):+.2f}" if gap else "0.00"


if __name__ == "__main__":
    print("A, B, D = sports    C = science")
    same, total = pair_counts(NEWSROOM)
    print(f"Newsroom: {same}/{total} pairs share a topic ({same / total:.0%}).")
    print("Gaps in percentage points relative to the newsroom.\n")
    print(f"{'Records':<22}{'Same/total':>10}{'All records':>15}{'Once per article':>20}")
    for copies in range(1, 9):
        records, same, total, all_gap, distinct_gap = compare(copies)
        pairs = f"{same}/{total}"
        print(f"{' '.join(records):<22}{pairs:>10}{points(all_gap):>15}{points(distinct_gap):>20}")
