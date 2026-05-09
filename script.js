function whaleTranslate() {
  const input = document.getElementById('phrase-input').value.toLowerCase();
  if (!input) return;

  const vowels = ['a', 'e', 'i', 'o', 'u'];
  const resultArray = [];

  for (let i = 0; i < input.length; i++) {
    if (input[i] === 'e') resultArray.push(input[i]);
    if (input[i] === 'u') resultArray.push(input[i]);
    for (let j = 0; j < vowels.length; j++) {
      if (input[i] === vowels[j]) resultArray.push(input[i]);
    }
  }

  const resultString = resultArray.join('').toUpperCase();

  document.getElementById('result-original').textContent = `"${input}"`;
  document.getElementById('result-whale').textContent = resultString || '...';
  document.getElementById('result').style.display = 'block';
}

document.getElementById('phrase-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') whaleTranslate();
});