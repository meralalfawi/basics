/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function getMin(arr: number[]): number {
  let min = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return min;
}

function getSecondSmallest(arr: number[]) {
  let newARR = [...arr].sort((a, b) => a - b);
  for (let i = 1; i < newARR.length; i++) {
    if (newARR[i] > newARR[0]) {
      return newARR[i];
    }
  }
}

function containsValue(arr: number[], x: number): string {
  let contained = 'no';

  for (let i = 0; i < arr.length; i++) {
    if (x === arr[i]) {
      return 'yes';
    }
  }

  return contained;
}

function calculate(arr: number[]): number {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }
  return sum;
}

function assignGrades(scores: number[]): void {
  if (scores.length === 0) return;

  const best = Math.max(...scores);

  for (let i = 0; i < scores.length; i++) {
    const score = scores[i];
    let grade: string;

    if (score >= best - 10) {
      grade = 'A';
    } else if (score >= best - 20) {
      grade = 'B';
    } else if (score >= best - 30) {
      grade = 'C';
    } else if (score >= best - 40) {
      grade = 'D';
    } else {
      grade = 'F';
    }

    console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
  }
}

function analyzeScores(scores: number[]): void {
  if (scores.length === 0) return;

  const sum = scores.reduce((acc, val) => acc + val, 0);
  const average = sum / scores.length;

  let above = 0;
  let below = 0;
  let equal = 0;

  for (const score of scores) {
    if (score > average) {
      above++;
    } else if (score < average) {
      below++;
    } else {
      equal++;
    }
  }

  console.log(`Above average: ${above}`);
  console.log(`Below average: ${below}`);
  console.log(`Equal average: ${equal}`);
}

function reverseArray(arr: number[]): void {
  const reversed = [...arr].reverse();
  console.log(reversed.join(' '));
}

function getDistinctNumbers(arr: number[]): void {
  const distinct: number[] = [];

  for (const num of arr) {
    if (!distinct.includes(num)) {
      distinct.push(num);
    }
  }

  console.log(`The number of distinct numbers is ${distinct.length}`);
  console.log(`The distinct numbers are: ${distinct.join(' ')}`);
}

function countGeneral(arr: number[]): void {
  const counts: { [key: number]: number } = {};

  for (const num of arr) {
    counts[num] = (counts[num] || 0) + 1;
  }

  const seen = new Set<number>();
  for (const num of arr) {
    if (!seen.has(num)) {
      console.log(`${num}->${counts[num]}`);
      seen.add(num);
    }
  }
}

function selectionSort(arr: number[]): number[] {
  const result = [...arr];

  for (let i = 0; i < result.length - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < result.length; j++) {
      if (result[j] < result[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      const temp = result[i];
      result[i] = result[minIndex];
      result[minIndex] = temp;
    }
  }

  return result;
}

console.log(calculate([1, 2, 3, 4]));
console.log(containsValue([15, 5, 7, 4], 10));
console.log(containsValue([15, 5, 7, 4], 15));
console.log(getSecondSmallest([2, 8, 7, 6, 4]));
console.log(getMin([8, 0, 1, 5]));
assignGrades([40, 55, 70, 58]);
analyzeScores([8, 5, 1, 3]);
reverseArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
getDistinctNumbers([1, 2, 3, 2, 1, 6, 3, 4, 5, 2]);
countGeneral([1, 2, 3, 1, 3, 6]);
console.log(selectionSort([1, 0, 3, 6, 2, 5]));

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <NewAppScreen
        templateFileName="App.tsx"
        safeAreaInsets={safeAreaInsets}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;