const quotes = [
  {
    quote: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney"
  },
  {
    quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    quote: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
  },
  {
    quote: "Everything you’ve ever wanted is on the other side of fear.",
    author: "George Addair"
  },
  {
    quote: "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis"
  },
  {
    quote: "Be yourself; everyone else is already taken.",
    author: " Oscar Wilde",
  },
  {
    quote: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    author : "Albert Einstein",
  },
  {
    quote: "So many books, so little time",
    author: "Frank Zappa",
  },
  {
    quote: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero"
  },
  {
    quote: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost"
  },
  {
    quote: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi"
  },
  {
    quote: "If you tell the truth, you don't have to remember anything",
    author: "Mark Twain"
  },
  {
    quote: "To live is the rarest thing in the world. Most people exist, that is all",
    author: "Oscar Wilde"
  },
  {
    quote: "The only thing necessary for the triumph of evil is for good men to do nothing.",
    author : "Edmund Burke"
  },
  {
    quote: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author : "Winston Churchill",
  }
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const selectedQuote = quotes[randomIndex];

  document.getElementById("quote").textContent = `"${selectedQuote.quote}"`;
  document.getElementById("author").textContent = `- ${selectedQuote.author}`;

  const imgElement = document.getElementById("author-img");
  imgElement.src = selectedQuote.image;
  imgElement.style.display = "block";
}
