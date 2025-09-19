import { formatSize } from './app/lib/utils';

// Test cases for formatSize function
const testCases = [
  { input: 0, expected: '0 B' },
  { input: 512, expected: '512 B' },
  { input: 1024, expected: '1 KB' },
  { input: 1536, expected: '1.5 KB' },
  { input: 1048576, expected: '1 MB' },
  { input: 1572864, expected: '1.5 MB' },
  { input: 1073741824, expected: '1 GB' },
  { input: 1610612736, expected: '1.5 GB' },
  { input: 20971520, expected: '20 MB' }, // 20MB max file size from FileUploader
];

console.log('Testing formatSize function:');
console.log('================================');

testCases.forEach(({ input, expected }, index) => {
  try {
    const result = formatSize(input);
    const passed = result === expected;
    console.log(`Test ${index + 1}: ${passed ? 'PASS' : 'FAIL'}`);
    console.log(`  Input: ${input} bytes`);
    console.log(`  Expected: ${expected}`);
    console.log(`  Got: ${result}`);
    if (!passed) {
      console.log(`  ❌ MISMATCH`);
    } else {
      console.log(`  ✅ CORRECT`);
    }
    console.log('');
  } catch (error) {
    console.log(`Test ${index + 1}: ERROR`);
    console.log(`  Input: ${input} bytes`);
    console.log(`  Error: ${error}`);
    console.log('');
  }
});