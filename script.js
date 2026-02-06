function analyzeSentiment(){

  let text = document.getElementById("userText").value.toLowerCase();

  let positiveWords = ["good","great","happy","love","awesome","excellent"];
  let negativeWords = ["bad","sad","angry","hate","worst","terrible"];

  let score = 0;

  for(let word of positiveWords){
    if(text.includes(word)) score++;
  }

  for(let word of negativeWords){
    if(text.includes(word)) score--;
  }

  let sentiment = "";
  if(score > 0) sentiment = "Positive 😊";
  else if(score < 0) sentiment = "Negative 😠";
  else sentiment = "Neutral 😐";

  document.getElementById("sentiment").innerText = "Sentiment: " + sentiment;
  document.getElementById("confidence").innerText = "Score: " + score;
}
