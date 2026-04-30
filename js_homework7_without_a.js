var flowers = "Amaryllis, rose, tulip, lily, sunflower, daisy, chamomile, orchid, iris, lavender, jasmine, marigold";
var pattern = /\b[b-z]{6,}\b/gi;
var result = flowers.match(pattern);

console.log(result);