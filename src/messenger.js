// add event listeners to both buttons
document.querySelector("#refresh").addEventListener("click", getMessages);
document.querySelector("#send").addEventListener("click", postMessage);

// get messages on page load
getMessages();

async function getMessages() {
  // get root element
  const messageList = document.querySelector("ul");

  // clear list before appending more data
  messageList.innerHTML = "";

  // fetch data
  const response = await fetch("/messages");
  const messages = await response.json();

  // loop through data
  for (const message of messages) {
    // create HTML elements
    const container = document.createElement("li");
    const messageContent = document.createElement("p");
    const messageAuthor = document.createElement("p");

    // add classes for styling
    messageContent.className = "message-content";
    messageAuthor.className = "message-author";

    // add data from fetch response
    messageContent.innerText = message.content;
    messageAuthor.innerText = message.author;

    container.appendChild(messageContent);

    messageList.appendChild(container);
    messageList.appendChild(messageAuthor);
  }
}

async function postMessage() {
  // get data
  const content = document.querySelector("textarea");
  const author = document.querySelector("input");

  // send POST request
  await fetch("/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      content: content.value,
      author: author.value,
    }),
  });

  // clear content after sending
  content.value = "";

  // refresh
  getMessages();
}
