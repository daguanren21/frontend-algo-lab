export function longestIncreasingSubsequenceIndexes(values: number[]): number[] {
  const predecessors = new Array<number>(values.length).fill(-1);
  const resultIndexes: number[] = [];

  for (let index = 0; index < values.length; index += 1) {
    const value = values[index];

    if (value < 0) {
      continue;
    }

    let low = 0;
    let high = resultIndexes.length;

    while (low < high) {
      const middle = (low + high) >> 1;
      if (values[resultIndexes[middle]] < value) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }

    if (low > 0) {
      predecessors[index] = resultIndexes[low - 1];
    }

    resultIndexes[low] = index;
  }

  let cursor = resultIndexes[resultIndexes.length - 1];
  const sequence = new Array<number>(resultIndexes.length);

  for (let index = resultIndexes.length - 1; index >= 0; index -= 1) {
    sequence[index] = cursor;
    cursor = predecessors[cursor];
  }

  return sequence;
}
